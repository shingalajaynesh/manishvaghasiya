import { Schema, model, models } from 'mongoose'

export interface ContactSubmissionDocument {
  name: string
  email: string
  phone?: string
  city?: string
  subject: string
  message: string
  createdAt: Date
  ip?: string
  status: string
}

export const contactSubmissionSchema = new Schema<ContactSubmissionDocument>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  city: { type: String, trim: true },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
  ip: { type: String },
  status: { type: String, default: 'new' },
})

export const ContactSubmission =
  models.ContactSubmission || model<ContactSubmissionDocument>('ContactSubmission', contactSubmissionSchema)
export const ContactSubmissionModel = ContactSubmission
