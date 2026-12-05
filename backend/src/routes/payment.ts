import { Router, Request, Response } from 'express'
import Razorpay from 'razorpay'
import crypto from 'crypto'
import mongoose from 'mongoose'
import nodemailer from 'nodemailer'
import path from 'path'
import fs from 'fs'
import rateLimit from 'express-rate-limit'
import { EbookPurchase } from '../models/EbookPurchase'

export const paymentRouter = Router()

// ─────────────────────────────────────────────────────────────
// Catalog: the server is the ONLY source of truth for prices.
// ─────────────────────────────────────────────────────────────
type SingleBookId = 'jivan-jitvu-che' | 'man-haryu-to-badhu-haryu'
type CatalogId = SingleBookId | 'combo-bundle'

const SINGLE_BOOKS: SingleBookId[] = ['jivan-jitvu-che', 'man-haryu-to-badhu-haryu']

const CATALOG: Record<CatalogId, { priceInRupees: number; name: string; includes: SingleBookId[] }> = {
  'jivan-jitvu-che': {
    priceInRupees: 199,
    name: 'Jivan Jitvu Che To Parivar Thi Sharu Karo (Gujarati E-Book)',
    includes: ['jivan-jitvu-che'],
  },
  'man-haryu-to-badhu-haryu': {
    priceInRupees: 199,
    name: 'Man Haryu To Badhu Haryu (Gujarati E-Book)',
    includes: ['man-haryu-to-badhu-haryu'],
  },
  'combo-bundle': {
    priceInRupees: 349,
    name: 'Manish Vaghasiya Combo Bundle (Both Gujarati E-Books)',
    includes: ['jivan-jitvu-che', 'man-haryu-to-badhu-haryu'],
  },
}

// Price for the combo when the buyer already owns exactly one of the two books
const COMBO_UPGRADE_PRICE_IN_RUPEES = 150

const BOOK_FILES: Record<SingleBookId, { fileName: string; title: string }> = {
  'jivan-jitvu-che': {
    fileName: 'Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Gujarati_Master.pdf',
    title: 'Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo-Master-Edition.pdf',
  },
  'man-haryu-to-badhu-haryu': {
    fileName: 'Man-Haryu-To-Badhu-Haryu_Gujarati_Master.pdf',
    title: 'Man-Haryu-To-Badhu-Haryu-Master-Edition.pdf',
  },
}

function isCatalogId(value: unknown): value is CatalogId {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(CATALOG, value)
}

function isSingleBookId(value: unknown): value is SingleBookId {
  return typeof value === 'string' && (SINGLE_BOOKS as string[]).includes(value)
}

function normalizeEmail(email: unknown): string {
  return typeof email === 'string' ? email.toLowerCase().trim() : ''
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254
}

function cleanTag(value: unknown, max: number): string {
  return typeof value === 'string' ? value.replace(/[^\w.\-]/g, '').slice(0, max) : ''
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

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

function getRazorpayInstance() {
  const key_id = process.env.RAZORPAY_KEY_ID
  const key_secret = process.env.RAZORPAY_KEY_SECRET

  if (!key_id || !key_secret) {
    throw new Error('Razorpay credentials (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are missing from environment.')
  }

  return new Razorpay({ key_id, key_secret })
}

// ─────────────────────────────────────────────────────────────
// Download tokens: signed, expiring, and locked to specific books.
// DOWNLOAD_TOKEN_SECRET is preferred; RAZORPAY_KEY_SECRET is kept as a
// fallback so links already emailed to customers keep working.
// There is deliberately NO hardcoded fallback secret.
// ─────────────────────────────────────────────────────────────
function getTokenSecret(): string | null {
  return process.env.DOWNLOAD_TOKEN_SECRET || process.env.RAZORPAY_KEY_SECRET || null
}

interface DownloadTokenPayload {
  orderId: string
  bookIds: SingleBookId[]
  email: string
  expiresAt: number
}

const TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000

export function generateDownloadToken(orderId: string, bookIds: SingleBookId[], email: string): string {
  const secret = getTokenSecret()
  if (!secret) throw new Error('Download token secret is not configured on the server.')

  const payload: DownloadTokenPayload = {
    orderId,
    bookIds: Array.from(new Set(bookIds)),
    email: normalizeEmail(email),
    expiresAt: Date.now() + TOKEN_TTL_MS,
  }
  const payloadStr = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const signature = crypto.createHmac('sha256', secret).update(payloadStr).digest('hex')
  return `${payloadStr}.${signature}`
}

export function verifyDownloadToken(token: string): DownloadTokenPayload | null {
  try {
    const secret = getTokenSecret()
    if (!secret || typeof token !== 'string') return null

    const [payloadStr, signature] = token.split('.')
    if (!payloadStr || !signature) return null

    const expected = crypto.createHmac('sha256', secret).update(payloadStr).digest('hex')
    const a = Buffer.from(signature, 'utf8')
    const b = Buffer.from(expected, 'utf8')
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null

    const raw = JSON.parse(Buffer.from(payloadStr, 'base64url').toString('utf8'))
    if (!raw || typeof raw.expiresAt !== 'number' || Date.now() > raw.expiresAt) return null

    // New tokens carry `bookIds`; older emailed tokens carry a single `bookId`.
    let bookIds: SingleBookId[] = []
    if (Array.isArray(raw.bookIds)) {
      bookIds = raw.bookIds.filter(isSingleBookId)
    } else if (raw.bookId === 'combo-bundle') {
      bookIds = [...CATALOG['combo-bundle'].includes]
    } else if (isSingleBookId(raw.bookId)) {
      bookIds = [raw.bookId]
    }
    if (bookIds.length === 0) return null

    return {
      orderId: String(raw.orderId || ''),
      bookIds,
      email: normalizeEmail(raw.email),
      expiresAt: raw.expiresAt,
    }
  } catch {
    return null
  }
}

function getPublicApiBaseUrl(): string {
  const baseUrl = process.env.PING_URL || process.env.RENDER_EXTERNAL_URL || 'https://manishvaghasiya.onrender.com'
  return baseUrl.replace(/\/$/, '')
}

function buildDownloadUrl(token: string, bookId: SingleBookId): string {
  return `${getPublicApiBaseUrl()}/api/payment/download-book?token=${encodeURIComponent(token)}&bookId=${bookId}`
}

function getMailer() {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!user || !pass) return null
  return { user, transport: nodemailer.createTransport({ service: 'gmail', auth: { user, pass } }) }
}

function renderDownloadButtons(token: string, bookIds: SingleBookId[]): string {
  return bookIds
    .map(
      (id) => `
        <div style="text-align: center; margin: 16px 0;">
          <a href="${buildDownloadUrl(token, id)}" style="background: #d97706; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 10px; font-weight: bold; font-size: 15px; display: inline-block;">
            📥 Download: ${escapeHtml(CATALOG[id].name)}
          </a>
        </div>`
    )
    .join('')
}

/** Price for an order, decided only by the server. */
function resolveOrderPrice(bookId: CatalogId, upgradeToken: unknown): { priceInRupees: number; isUpgrade: boolean } {
  if (bookId === 'combo-bundle' && typeof upgradeToken === 'string' && upgradeToken) {
    const owned = verifyDownloadToken(upgradeToken)
    // Upgrade price only if the token proves ownership of exactly one of the two books
    if (owned && owned.bookIds.length === 1) {
      return { priceInRupees: COMBO_UPGRADE_PRICE_IN_RUPEES, isUpgrade: true }
    }
  }
  return { priceInRupees: CATALOG[bookId].priceInRupees, isUpgrade: false }
}

// Stricter limit for endpoints that send email
const emailLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: { error: 'Too many requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

// ─────────────────────────────────────────────────────────────
// 1. Create Razorpay order (price is set here, never by the client)
// ─────────────────────────────────────────────────────────────
paymentRouter.post('/payment/create-ebook-order', async (req: Request, res: Response) => {
  const { buyerEmail, buyerName, buyerPhone, bookId = 'jivan-jitvu-che', upgradeToken, attribution } = req.body || {}

  if (!isCatalogId(bookId)) {
    return res.status(400).json({ error: 'Unknown book selected.' })
  }

  const email = normalizeEmail(buyerEmail)
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' })
  }

  const { priceInRupees, isUpgrade } = resolveOrderPrice(bookId, upgradeToken)

  try {
    const razorpay = getRazorpayInstance()
    const order = await razorpay.orders.create({
      amount: priceInRupees * 100,
      currency: 'INR',
      receipt: `ebook_rcpt_${Date.now()}`,
      notes: {
        buyerEmail: email,
        buyerName: String(buyerName || '').slice(0, 100),
        buyerPhone: String(buyerPhone || '').slice(0, 20),
        bookId,
        expectedAmountInPaise: String(priceInRupees * 100),
        isUpgrade: isUpgrade ? 'true' : 'false',
        source: cleanTag(attribution?.source, 40),
        medium: cleanTag(attribution?.medium, 40),
        campaign: cleanTag(attribution?.campaign, 60),
      },
    })

    return res.status(200).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      amountInRupees: priceInRupees,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    })
  } catch (error: any) {
    console.error('Error creating Razorpay E-Book order:', error)
    const razorpayErrorMsg =
      error?.error?.description || error?.message || 'Razorpay order creation failed. Please check server configuration.'
    return res.status(error?.statusCode || 500).json({ error: razorpayErrorMsg })
  }
})

// ─────────────────────────────────────────────────────────────
// 2. Verify payment & grant access
// Book and amount come from the Razorpay order the server created,
// never from the request body.
// ─────────────────────────────────────────────────────────────
paymentRouter.post('/payment/verify-ebook-order', async (req: Request, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, buyerName } = req.body || {}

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

    const sigA = Buffer.from(String(razorpay_signature), 'utf8')
    const sigB = Buffer.from(generatedSignature, 'utf8')
    if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
      console.error('❌ Invalid Razorpay signature!')
      return res.status(400).json({ error: 'Payment signature verification failed' })
    }

    // Load the order from Razorpay: this is the trusted record of what was paid for
    const razorpay = getRazorpayInstance()
    const order: any = await razorpay.orders.fetch(razorpay_order_id)
    const notes = order?.notes || {}
    const orderBookId = notes.bookId

    if (!isCatalogId(orderBookId)) {
      console.error('❌ Order has no valid bookId in notes:', razorpay_order_id)
      return res.status(400).json({ error: 'Order does not match any product.' })
    }

    // The signature proves this payment is for this order, and the order amount was
    // set by the server. amount_paid is not checked because it can still be 0 at
    // this moment while Razorpay finishes capturing the payment.
    const fullPriceInPaise = CATALOG[orderBookId].priceInRupees * 100
    const allowedAmounts = [fullPriceInPaise]
    if (orderBookId === 'combo-bundle' && notes.isUpgrade === 'true') {
      allowedAmounts.push(COMBO_UPGRADE_PRICE_IN_RUPEES * 100)
    }
    if (!allowedAmounts.includes(Number(order.amount))) {
      console.error(`❌ Amount mismatch for ${razorpay_order_id}: amount=${order.amount}`)
      return res.status(400).json({ error: 'Payment amount does not match the product price.' })
    }

    const buyerEmail = normalizeEmail(notes.buyerEmail)
    const bookIds = CATALOG[orderBookId].includes
    const itemName = CATALOG[orderBookId].name
    const amountInRupees = Number(order.amount) / 100
    const downloadToken = generateDownloadToken(razorpay_order_id, bookIds, buyerEmail)
    const downloadUrl = buildDownloadUrl(downloadToken, bookIds[0])

    // Save purchase record (idempotent: one record per order)
    let alreadyRecorded = false
    if (mongoose.connection.readyState === 1) {
      try {
        const existing = await EbookPurchase.findOne({ razorpayOrderId: razorpay_order_id })
        if (existing) {
          alreadyRecorded = true
        } else {
          await EbookPurchase.create({
            buyerName: String(buyerName || notes.buyerName || 'Valued Reader').slice(0, 100),
            buyerEmail: buyerEmail || 'unknown@unknown.invalid',
            buyerPhone: notes.buyerPhone || '',
            bookId: orderBookId,
            amount: amountInRupees,
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
            status: 'paid',
            source: notes.source || 'direct',
            medium: notes.medium || '',
            campaign: notes.campaign || '',
          })
          console.log(`✅ Saved EbookPurchase for order ${razorpay_order_id} (bookId: ${orderBookId})`)
        }
      } catch (dbErr) {
        console.error('Error saving purchase record to MongoDB:', dbErr)
      }
    }

    // Confirmation email with one download link per book
    const mailer = getMailer()
    if (mailer && buyerEmail && !alreadyRecorded) {
      try {
        const safeName = escapeHtml(buyerName || notes.buyerName || 'પ્રિય વાચક')
        await mailer.transport.sendMail({
          from: `"Manish Vaghasiya" <${mailer.user}>`,
          to: buyerEmail,
          subject: `Payment Successful: ${itemName} — Download Links`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 580px; margin: 0 auto; color: #222; border: 1px solid #e5e7eb; padding: 28px; border-radius: 16px; background: #ffffff;">
              <div style="text-align: center; margin-bottom: 24px;">
                <h1 style="color: #92400e; margin: 0; font-size: 22px;">Manish Vaghasiya E-Book Store</h1>
                <p style="color: #6b7280; font-size: 13px; margin: 4px 0 0 0;">Official Digital Publication & Fulfillment</p>
              </div>
              <p style="font-size: 16px;">નમસ્તે <strong>${safeName}</strong>,</p>
              <p style="font-size: 15px; line-height: 1.6; color: #374151;">
                તમારી ખરીદી સફળ થઈ છે. <strong>${escapeHtml(itemName)}</strong> નું સંપૂર્ણ PDF નીચેની લિંક પરથી ડાઉનલોડ કરો.
              </p>
              <div style="background: #fdfbf7; padding: 18px; border-radius: 12px; margin: 20px 0; border: 1px solid #fde68a;">
                <p style="margin: 0; font-size: 14px; color: #78350f;"><strong>Item:</strong> ${escapeHtml(itemName)}</p>
                <p style="margin: 6px 0 0 0; font-size: 13px; color: #4b5563;"><strong>Amount Paid:</strong> ₹${amountInRupees}</p>
                <p style="margin: 4px 0 0 0; font-size: 13px; color: #4b5563;"><strong>Order ID:</strong> ${escapeHtml(razorpay_order_id)}</p>
                <p style="margin: 4px 0 0 0; font-size: 13px; color: #4b5563;"><strong>Payment ID:</strong> ${escapeHtml(razorpay_payment_id)}</p>
              </div>
              ${renderDownloadButtons(downloadToken, bookIds)}
              <p style="font-size: 12px; color: #9ca3af; text-align: center;">
                These secure links are active for 30 days. Need new links later? Use "Find my purchases" on
                <a href="https://www.manishvaghasiya.com/resources" style="color: #d97706;">manishvaghasiya.com/resources</a>.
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
      bookId: orderBookId,
      bookIds,
      downloadToken,
      downloadUrl,
    })
  } catch (error: any) {
    console.error('Error verifying Razorpay E-Book payment:', error)
    return res.status(500).json({ error: 'Payment verification failed. Please contact support with your payment ID.' })
  }
})

// ─────────────────────────────────────────────────────────────
// 3. Secure download: the token decides which books may be downloaded
// ─────────────────────────────────────────────────────────────
paymentRouter.get('/payment/download-book', (req: Request, res: Response) => {
  try {
    const token = req.query.token as string
    const requestedBookId = req.query.bookId as string | undefined
    const isInline = req.query.inline === 'true'

    if (!token) {
      return res.status(403).json({ error: 'Access denied: missing download authorization token.' })
    }

    const payload = verifyDownloadToken(token)
    if (!payload) {
      return res.status(403).json({ error: 'Access denied: invalid or expired download link.' })
    }

    // Requested book must be one the token was issued for
    let targetBookId: SingleBookId
    if (requestedBookId && requestedBookId !== 'combo-bundle') {
      if (!isSingleBookId(requestedBookId) || !payload.bookIds.includes(requestedBookId)) {
        return res.status(403).json({ error: 'Access denied: this link is not valid for that book.' })
      }
      targetBookId = requestedBookId
    } else {
      targetBookId = payload.bookIds[0]
    }

    const fileInfo = BOOK_FILES[targetBookId]
    const filePath = path.join(getStorageBooksDir(), fileInfo.fileName)
    if (!fs.existsSync(filePath)) {
      console.error('Master PDF file missing on disk:', filePath)
      return res.status(500).json({ error: 'Book file temporarily unavailable. Please contact support.' })
    }

    res.setHeader('Cache-Control', 'private, no-store')
    if (isInline) {
      res.setHeader('Content-Type', 'application/pdf')
      res.setHeader('Content-Disposition', `inline; filename="${fileInfo.title}"`)
      return fs.createReadStream(filePath).pipe(res)
    }

    return res.download(filePath, fileInfo.title)
  } catch (err: any) {
    console.error('Download error:', err)
    return res.status(500).json({ error: 'Internal download error' })
  }
})

// ─────────────────────────────────────────────────────────────
// 4. Restore purchases: download links are emailed to the buyer's
// inbox and never returned in the response. The reply is the same
// whether or not purchases exist, so the endpoint can't be used to
// check who has bought.
// ─────────────────────────────────────────────────────────────
paymentRouter.post('/payment/restore-purchases', emailLimiter, async (req: Request, res: Response) => {
  const genericReply = {
    success: true,
    message: 'If this email has any purchases, the download links have been sent to it.',
  }

  try {
    const email = normalizeEmail(req.body?.email)
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' })
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Service temporarily unavailable. Please try again shortly.' })
    }

    // Exact match: emails are stored lowercase, so no regex is needed
    const purchases = await EbookPurchase.find({ status: 'paid', buyerEmail: email })
    const owned = new Set<SingleBookId>()
    purchases.forEach((p: any) => {
      if (isCatalogId(p.bookId)) CATALOG[p.bookId as CatalogId].includes.forEach((b) => owned.add(b))
    })

    const mailer = getMailer()
    if (owned.size > 0 && mailer) {
      const bookIds = Array.from(owned)
      const token = generateDownloadToken('restored', bookIds, email)
      await mailer.transport.sendMail({
        from: `"Manish Vaghasiya" <${mailer.user}>`,
        to: email,
        subject: 'Your Manish Vaghasiya E-Book Download Links',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 580px; margin: 0 auto; color: #222; border: 1px solid #e5e7eb; padding: 28px; border-radius: 16px; background: #ffffff;">
            <h1 style="color: #92400e; font-size: 20px; text-align: center;">Your E-Book Download Links</h1>
            <p style="font-size: 15px; color: #374151;">Someone (hopefully you) asked to restore the purchases for this email. Here are your links:</p>
            ${renderDownloadButtons(token, bookIds)}
            <p style="font-size: 12px; color: #9ca3af; text-align: center;">Links are active for 30 days. If you didn't request this, you can ignore this email.</p>
          </div>
        `,
      })
    }

    return res.status(200).json(genericReply)
  } catch (err: any) {
    console.error('Error restoring purchases:', err)
    return res.status(500).json({ error: 'Could not process the request. Please try again later.' })
  }
})

// Old email-lookup endpoint returned download tokens to anyone. Disabled.
paymentRouter.get('/payment/my-purchased-books', (_req: Request, res: Response) => {
  return res.status(410).json({
    error: 'This endpoint has been retired. Use POST /api/payment/restore-purchases.',
    purchasedBooks: [],
  })
})
