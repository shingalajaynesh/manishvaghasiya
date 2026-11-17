import { Router, Request, Response } from 'express'
import mongoose from 'mongoose'
import { BookLead } from '../models/BookLead'

export const leadsRouter = Router()

// 1. Claim Free Chapter & Capture Email Lead
leadsRouter.post('/leads/claim-free-chapter', async (req: Request, res: Response) => {
  try {
    const { name, email, whatsapp, bookId = 'jivan-jitvu-che', source = 'exit-intent' } = req.body || {}

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({ error: 'કૃપા કરીને તમારું નામ દાખલ કરો (Please enter your name).' })
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ error: 'કૃપા કરીને માન્ય ઈમેલ દાખલ કરો (Please enter a valid email address).' })
    }

    const cleanEmail = email.trim().toLowerCase()
    const cleanPhone = whatsapp ? whatsapp.toString().replace(/\D/g, '') : undefined

    // Save lead to MongoDB if connected
    const isMongoConnected = mongoose.connection.readyState === 1
    if (isMongoConnected) {
      try {
        await BookLead.create({
          name: name.trim(),
          email: cleanEmail,
          whatsapp: cleanPhone || undefined,
          bookId: bookId.trim(),
          source: source.trim(),
          status: 'free_claimed',
        })
        console.log(`✅ Saved new lead: ${name} (${cleanEmail}) for book: ${bookId}`)
      } catch (dbErr) {
        console.error('Error saving lead to MongoDB:', dbErr)
      }
    }

    // Determine the sample preview download path
    const sampleFiles: Record<string, string> = {
      'jivan-jitvu-che': '/books/pdf/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Sample_Preview.pdf',
      'man-haryu-to-badhu-haryu': '/books/pdf/Man-Haryu-To-Badhu-Haryu_Sample_Preview.pdf',
      'combo-bundle': '/books/pdf/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Sample_Preview.pdf',
    }

    const downloadPath = sampleFiles[bookId] || sampleFiles['jivan-jitvu-che']

    return res.status(200).json({
      success: true,
      message: 'તમારું મફત પ્રકરણ સફળતાપૂર્વક તૈયાર છે!',
      downloadUrl: downloadPath,
      name: name.trim(),
      email: cleanEmail,
    })
  } catch (error: any) {
    console.error('Error capturing lead:', error)
    return res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
})

// 2. Export / List Leads for Admin Broadcast
leadsRouter.get('/leads/list', async (req: Request, res: Response) => {
  const adminKey = req.headers['x-admin-key'] || req.query.adminKey
  const expectedKey = process.env.ADMIN_KEY || 'admin_secret_key_1908'

  if (adminKey !== expectedKey) {
    return res.status(403).json({ error: 'Unauthorized' })
  }

  const isMongoConnected = mongoose.connection.readyState === 1
  if (!isMongoConnected) {
    return res.status(200).json({ leads: [] })
  }

  try {
    const leads = await BookLead.find().sort({ createdAt: -1 }).limit(500)
    return res.status(200).json({ success: true, count: leads.length, leads })
  } catch (err: any) {
    return res.status(500).json({ error: err.message })
  }
})
