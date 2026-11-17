import { Router } from 'express'
import { z } from 'zod'
import { ContactSubmission } from '../models/ContactSubmission'
import nodemailer from 'nodemailer'
import mongoose from 'mongoose'

export const contactRouter = Router()

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name cannot exceed 100 characters'),
  email: z.string().email('Please provide a valid email address'),
  phone: z.string().max(20, 'Phone cannot exceed 20 characters').optional(),
  city: z.string().max(100, 'City cannot exceed 100 characters').optional(),
  subject: z.string().min(2, 'Subject must be at least 2 characters').max(200, 'Subject cannot exceed 200 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(3000, 'Message cannot exceed 3000 characters'),
})

let transporter: nodemailer.Transporter | null = null

function getTransporter() {
  if (transporter) return transporter

  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!user || !pass) {
    console.warn('⚠️ SMTP_USER and SMTP_PASS environment variables are not set. Email notifications are disabled.')
    return null
  }

  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  })
  return transporter
}

import rateLimit from 'express-rate-limit'

const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Max 5 submissions per 15 minutes per IP
  message: {
    success: false,
    error: 'Too many contact messages submitted from this IP. Please wait 15 minutes before sending another inquiry.',
  },
  standardHeaders: true,
  legacyHeaders: false,
})

contactRouter.post('/contact', contactRateLimiter, async (req, res) => {
  const parsed = contactSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      error: parsed.error.errors[0]?.message || 'Invalid contact form data',
    })
  }

  const { name, email, phone, city, subject, message } = parsed.data
  const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress

  try {
    // Strictly persist to MongoDB - throw if database is unavailable
    const submission = await ContactSubmission.create({
      name,
      email,
      phone,
      city,
      subject,
      message,
      ip,
      createdAt: new Date(),
    })

    // Optional email dispatch to site owner
    const mailer = getTransporter()
    if (mailer) {
      const adminEmail = process.env.ADMIN_EMAIL || 'manishvaghasiya.tech@gmail.com'
      mailer.sendMail({
        from: `"Manish Vaghasiya Website" <${process.env.SMTP_USER}>`,
        to: adminEmail,
        replyTo: email,
        subject: `New Contact Inquiry: ${subject} (${name})`,
        text: `New contact inquiry received on manishvaghasiya.com:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nSubject: ${subject}\n\nMessage:\n${message}\n\nIP: ${ip}\nTime: ${new Date().toISOString()}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #2c2621;">
            <h2 style="color: #c0471b;">New Contact Inquiry Received</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <div style="background: #faf8f5; border-left: 4px solid #c0471b; padding: 15px; margin: 20px 0;">
              <p style="white-space: pre-wrap; margin: 0;">${message}</p>
            </div>
            <p style="font-size: 12px; color: #8c8275;">IP: ${ip} | Sent via manishvaghasiya.com contact form</p>
          </div>
        `,
      }).catch((mailErr) => {
        console.error('Failed to send admin contact notification email:', mailErr.message)
      })
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you for reaching out. Your message has been received, and our team will get back to you promptly.',
      id: submission._id,
    })
  } catch (error: any) {
    console.error('Contact submission error:', error)
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing your message. Please try again or email us directly at manishvaghasiya.tech@gmail.com.',
    })
  }
})
