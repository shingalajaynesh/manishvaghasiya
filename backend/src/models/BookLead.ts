import { Schema, model, models } from 'mongoose'

export interface BookLeadDocument {
  name: string
  email: string
  whatsapp?: string
  bookId: string
  source: string
  createdAt: Date
  status: string
}

export const bookLeadSchema = new Schema<BookLeadDocument>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  whatsapp: { type: String, trim: true },
  bookId: { type: String, default: 'jivan-jitvu-che', trim: true },
  source: { type: String, default: 'lead-magnet', trim: true },
  createdAt: { type: Date, default: Date.now },
  status: { type: String, default: 'free_claimed' },
})

export const BookLead =
  models.BookLead || model<BookLeadDocument>('BookLead', bookLeadSchema)
