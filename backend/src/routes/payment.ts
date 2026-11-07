import { Router, Request, Response } from 'express'
import Razorpay from 'razorpay'
import crypto from 'crypto'
import mongoose from 'mongoose'
import nodemailer from 'nodemailer'
import path from 'path'
import fs from 'fs'
import { EbookPurchase } from '../models/EbookPurchase'

export const paymentRouter = Router()

// Helper to locate storage directory across environments
function getStorageBooksDir(): string {
  const candidates = [
    path.resolve(process.cwd(), 'storage/books'),
    path.resolve(process.cwd(), 'backend/storage/books'),
    path.resolve(__dirname, '../../storage/books'),
    path.resolve(__dirname, '../../../storage/books'),
  ]
  for (const dir of candidates) {
    if (fs.existsSync(dir)) return dir
  }
  return path.resolve(process.cwd(), 'storage/books')
}

// Strictly use environment variables for Razorpay configuration
function getRazorpayInstance() {
  const key_id = process.env.RAZORPAY_KEY_ID
  const key_secret = process.env.RAZORPAY_KEY_SECRET

  if (!key_id || !key_secret) {
    throw new Error('Razorpay credentials (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are missing from environment.')
  }

  return new Razorpay({
    key_id,
    key_secret,
  })
}

// Generate signed download token (valid for 30 days)
export function generateDownloadToken(orderId: string, bookId: string, email: string): string {
  const secret = process.env.RAZORPAY_KEY_SECRET || 'manish_vaghasiya_secure_token_secret_2026'
  const payload = {
    orderId,
    bookId,
    email: (email || '').toLowerCase().trim(),
    expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
  }
  const payloadStr = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const signature = crypto.createHmac('sha256', secret).update(payloadStr).digest('hex')
  return `${payloadStr}.${signature}`
}

// Verify download token
export function verifyDownloadToken(token: string): { orderId: string; bookId: string; email: string; expiresAt: number } | null {
  try {
    const [payloadStr, signature] = token.split('.')
    if (!payloadStr || !signature) return null

    const secret = process.env.RAZORPAY_KEY_SECRET || 'manish_vaghasiya_secure_token_secret_2026'
    const expectedSignature = crypto.createHmac('sha256', secret).update(payloadStr).digest('hex')

    if (signature !== expectedSignature) return null

    const payload = JSON.parse(Buffer.from(payloadStr, 'base64url').toString('utf8'))
    if (!payload || !payload.expiresAt || Date.now() > payload.expiresAt) return null

    return payload
  } catch {
    return null
  }
}

// 1. Create Razorpay E-Book Order
paymentRouter.post('/payment/create-ebook-order', async (req: Request, res: Response) => {
  const { amountInRupees = 199, buyerEmail, buyerName, buyerPhone, bookId = 'jivan-jitvu-che', itemName = '' } = req.body || {}
  const amountInPaise = Math.round(Number(amountInRupees) * 100)

  try {
    const razorpay = getRazorpayInstance()
    const options = {
      amount: amountInPaise,
      currency: 'INR',
      receipt: `ebook_rcpt_${Date.now()}`,
      notes: {
        buyerEmail: buyerEmail || '',
        buyerName: buyerName || '',
        buyerPhone: buyerPhone || '',
        bookId: bookId || 'jivan-jitvu-che',
        itemName: itemName || '',
      },
    }

    const order = await razorpay.orders.create(options)

    return res.status(200).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    })
  } catch (error: any) {
    console.error('Error creating Razorpay E-Book order:', error)
    const razorpayErrorMsg =
      error?.error?.description ||
      error?.message ||
      'Razorpay order creation failed. Please check server configuration.'
    return res.status(error?.statusCode || 500).json({ error: razorpayErrorMsg })
  }
})

// 2. Verify Razorpay Payment & Grant E-Book Download
paymentRouter.post('/payment/verify-ebook-order', async (req: Request, res: Response) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      buyerName,
      buyerEmail,
      buyerPhone,
      amount = 199,
      bookId = 'jivan-jitvu-che',
      itemName = 'Manish Vaghasiya Gujarati E-Book',
    } = req.body

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing required Razorpay payment signature parameters' })
    }

    const secret = process.env.RAZORPAY_KEY_SECRET
    if (!secret) {
      return res.status(500).json({ error: 'Payment gateway configuration missing on server' })
    }

    const generatedSignature = crypto
      .createHmac('sha256', secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    const isValidSignature = generatedSignature === razorpay_signature

    if (!isValidSignature) {
      console.error('❌ Invalid Razorpay signature!')
      return res.status(400).json({ error: 'Payment signature verification failed' })
    }

    // Generate authenticated download token
    const downloadToken = generateDownloadToken(razorpay_order_id, bookId, buyerEmail || '')
    const baseUrl = process.env.PING_URL || process.env.RENDER_EXTERNAL_URL || 'https://manishvaghasiya.onrender.com'
    const downloadUrl = `${baseUrl.replace(/\/$/, '')}/api/payment/download-book?token=${downloadToken}&bookId=${bookId}`

    // Save purchase record to MongoDB if connected
    const isMongoConnected = mongoose.connection.readyState === 1
    if (isMongoConnected) {
      try {
        await EbookPurchase.create({
          buyerName: buyerName || 'Valued Reader',
          buyerEmail: buyerEmail || 'customer@example.com',
          buyerPhone: buyerPhone || '',
          bookId: bookId || 'jivan-jitvu-che',
          amount: Number(amount),
          razorpayOrderId: razorpay_order_id,
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
          status: 'paid',
        })
        console.log(`✅ Saved EbookPurchase to MongoDB for ${buyerEmail} (bookId: ${bookId})`)
      } catch (dbErr) {
        console.error('Error saving purchase record to MongoDB:', dbErr)
      }
    }

    // Send confirmation email via Nodemailer if configured
    const user = process.env.SMTP_USER
    const pass = process.env.SMTP_PASS
    if (user && pass && buyerEmail) {
      try {
        const mailer = nodemailer.createTransport({
          service: 'gmail',
          auth: { user, pass },
        })

        await mailer.sendMail({
          from: `"Manish Vaghasiya" <${user}>`,
          to: buyerEmail,
          subject: `Payment Successful: ${itemName} — Instant Access Link`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 580px; margin: 0 auto; color: #222; border: 1px solid #e5e7eb; padding: 28px; border-radius: 16px; background: #ffffff;">
              <div style="text-align: center; margin-bottom: 24px;">
                <h1 style="color: #92400e; margin: 0; font-size: 22px;">મનીષ વાઘાણિયા માસ્ટર ઈ-બુક સ્ટોર</h1>
                <p style="color: #6b7280; font-size: 13px; margin: 4px 0 0 0;">Official Digital Publication & Fulfillment</p>
              </div>

              <p style="font-size: 16px;">નમસ્તે <strong>${buyerName || 'પ્રિય વાચક'}</strong>,</p>
              <p style="font-size: 15px; line-height: 1.6; color: #374151;">
                તમારી ખરીદી સફળ થઈ છે. તમારા માટે <strong>${itemName}</strong> નું સંપૂર્ણ માસ્ટર PDF એડિશન તૈયાર છે.
              </p>
              
              <div style="background: #fdfbf7; padding: 18px; border-radius: 12px; margin: 20px 0; border: 1px solid #fde68a;">
                <p style="margin: 0; font-size: 14px; color: #78350f;"><strong>Item:</strong> ${itemName}</p>
                <p style="margin: 6px 0 0 0; font-size: 13px; color: #4b5563;"><strong>Amount Paid:</strong> ₹${amount}</p>
                <p style="margin: 4px 0 0 0; font-size: 13px; color: #4b5563;"><strong>Order ID:</strong> ${razorpay_order_id}</p>
                <p style="margin: 4px 0 0 0; font-size: 13px; color: #4b5563;"><strong>Payment ID:</strong> ${razorpay_payment_id}</p>
              </div>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${downloadUrl}" style="background: #d97706; color: #ffffff; text-decoration: none; padding: 16px 32px; border-radius: 10px; font-weight: bold; font-size: 16px; display: inline-block; box-shadow: 0 4px 12px rgba(217, 119, 6, 0.3);">
                  📥 Download Master PDF Now (ઇન્સ્ટન્ટ ડાઉનલોડ)
                </a>
                <p style="font-size: 12px; color: #9ca3af; margin-top: 10px;">
                  (This secure download link is active for 30 days. You can also re-download any time from your device.)
                </p>
              </div>

              <p style="font-size: 14px; color: #4b5563; line-height: 1.5;">
                તમે <strong><a href="https://manishvaghasiya.com/resources" style="color: #d97706;">manishvaghasiya.com/resources</a></strong> પર પણ તમારા બ્રાઉઝરમાં કોઈપણ સમયે આ પુસ્તક વાંચી શકો છો.
              </p>

              <hr style="border: 0; border-top: 1px solid #f3f4f6; margin: 24px 0;" />
              <p style="color: #9ca3af; font-size: 11px; text-align: center; margin-bottom: 0;">
                Manish Vaghasiya | Transformational Speaker & Author<br />
                Surat, Gujarat, India • Support: manishvaghasiya.tech@gmail.com
              </p>
            </div>
          `,
        })
      } catch (mailErr) {
        console.error('Failed sending E-Book purchase email:', mailErr)
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Payment verified successfully! E-Book access granted.',
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      bookId,
      downloadToken,
      downloadUrl,
    })
  } catch (error: any) {
    console.error('Error verifying Razorpay E-Book payment:', error)
    return res.status(500).json({ error: error.message || 'Payment verification failed' })
  }
})

// 3. Secure Master E-Book Download Endpoint
paymentRouter.get('/payment/download-book', (req: Request, res: Response) => {
  try {
    const token = req.query.token as string
    const requestedBookId = (req.query.bookId as string) || ''
    const isInline = req.query.inline === 'true'

    if (!token) {
      return res.status(403).json({ error: 'Access denied: missing download authorization token.' })
    }

    const payload = verifyDownloadToken(token)
    if (!payload) {
      return res.status(403).json({ error: 'Access denied: invalid or expired download token.' })
    }

    const targetBookId = requestedBookId || payload.bookId
    const storageDir = getStorageBooksDir()

    const bookFiles: Record<string, { fileName: string; title: string }> = {
      'jivan-jitvu-che': {
        fileName: 'Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Gujarati_Master.pdf',
        title: 'Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo-Master-Edition.pdf',
      },
      'man-haryu-to-badhu-haryu': {
        fileName: 'Man-Haryu-To-Badhu-Haryu_Gujarati_Master.pdf',
        title: 'Man-Haryu-To-Badhu-Haryu-Master-Edition.pdf',
      },
    }

    let fileInfo = bookFiles[targetBookId]
    if (!fileInfo && payload.bookId === 'combo-bundle') {
      fileInfo = bookFiles['jivan-jitvu-che']
    }

    if (!fileInfo) {
      return res.status(404).json({ error: 'Book file not found.' })
    }

    const filePath = path.join(storageDir, fileInfo.fileName)
    if (!fs.existsSync(filePath)) {
      console.error('Master PDF file missing on disk:', filePath)
      return res.status(500).json({ error: 'Book file temporarily unavailable. Please contact support.' })
    }

    if (isInline) {
      res.setHeader('Content-Type', 'application/pdf')
      res.setHeader('Content-Disposition', `inline; filename="${fileInfo.title}"`)
      const stream = fs.createReadStream(filePath)
      return stream.pipe(res)
    }

    return res.download(filePath, fileInfo.title)
  } catch (err: any) {
    console.error('Download error:', err)
    return res.status(500).json({ error: 'Internal download error' })
  }
})

// 4. Secure Purchase Restoration / Sync (Supports email lookup or token verification)
paymentRouter.get('/payment/my-purchased-books', async (req: Request, res: Response) => {
  try {
    const email = req.query.email as string
    const orderId = req.query.orderId as string

    if (!email && !orderId) {
      return res.status(200).json({ purchasedBooks: [] })
    }

    const isMongoConnected = mongoose.connection.readyState === 1
    if (!isMongoConnected) {
      return res.status(200).json({ purchasedBooks: [] })
    }

    const query: any = { status: 'paid' }
    if (orderId) {
      query.razorpayOrderId = orderId.trim()
    } else if (email) {
      query.buyerEmail = { $regex: new RegExp(`^${email.trim()}$`, 'i') }
    }

    const purchases = await EbookPurchase.find(query)

    const bookIds = new Set<string>()
    let latestOrderId = ''

    purchases.forEach((p) => {
      latestOrderId = p.razorpayOrderId
      if (p.bookId === 'combo-bundle') {
        bookIds.add('jivan-jitvu-che')
        bookIds.add('man-haryu-to-badhu-haryu')
        bookIds.add('combo-bundle')
      } else if (p.bookId) {
        bookIds.add(p.bookId)
      }
    })

    const bookIdsArray = Array.from(bookIds)
    let token = ''
    if (bookIdsArray.length > 0 && email) {
      token = generateDownloadToken(latestOrderId || 'restored', bookIdsArray[0], email)
    }

    return res.status(200).json({
      success: true,
      purchasedBooks: bookIdsArray,
      downloadToken: token,
    })
  } catch (err: any) {
    console.error('Error fetching purchased books:', err)
    return res.status(500).json({ error: err.message })
  }
})
