import { Schema, model, models } from 'mongoose'

export interface EbookPurchaseDocument {
  buyerName: string
  buyerEmail: string
  buyerPhone?: string
  bookId?: string
  amount: number
  razorpayOrderId: string
  razorpayPaymentId: string
  razorpaySignature?: string
  status: 'created' | 'paid' | 'failed'
  source?: string
  medium?: string
  campaign?: string
  createdAt: Date
}

export const ebookPurchaseSchema = new Schema<EbookPurchaseDocument>({
  buyerName: { type: String, required: true, trim: true },
  buyerEmail: { type: String, required: true, lowercase: true, trim: true },
  buyerPhone: { type: String, trim: true },
  bookId: { type: String, trim: true, default: 'jivan-jitvu-che' },
  amount: { type: Number, required: true },
  razorpayOrderId: { type: String, required: true },
  razorpayPaymentId: { type: String, required: true },
  razorpaySignature: { type: String },
  status: { type: String, default: 'paid' },
  // Marketing channel the buyer first came from (utm_source / referrer)
  source: { type: String, trim: true },
  medium: { type: String, trim: true },
  campaign: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now },
})

export const EbookPurchase =
  models.EbookPurchase || model<EbookPurchaseDocument>('EbookPurchase', ebookPurchaseSchema)
export const EbookPurchaseModel = EbookPurchase

