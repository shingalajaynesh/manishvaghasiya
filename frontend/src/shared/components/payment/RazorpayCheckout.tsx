import React, { useState } from 'react'
import { App, Button, Modal, Input, Typography, Space, Divider } from 'antd'
import {
  ShoppingCartOutlined,
  LockOutlined,
  CheckCircleFilled,
  SafetyCertificateOutlined,
  ThunderboltFilled,
  DownloadOutlined,
  BookOutlined,
  MailOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { useUser } from '@clerk/clerk-react'
import { API_URL } from '../../lib/api'
import { recordSuccessfulPurchase, getDownloadToken } from '../../lib/userPurchases'
import { getAttribution, trackEvent } from '../../lib/attribution'

const { Title, Text, Paragraph } = Typography

export interface RazorpayCheckoutProps {
  amountInRupees: number
  itemName: string
  bookId?: string
  customerName?: string
  customerEmail?: string
  customerPhone?: string
  buttonText?: string
  buttonClassName?: string
  onSuccess?: (data: {
    paymentId: string
    orderId: string
    bookId?: string
    downloadToken?: string
    downloadUrl?: string
  }) => void
}

declare global {
  interface Window {
    Razorpay: any
  }
}

export const RazorpayCheckout: React.FC<RazorpayCheckoutProps> = ({
  amountInRupees,
  itemName,
  bookId = 'jivan-jitvu-che',
  customerName = '',
  customerEmail = '',
  buttonText,
  buttonClassName,
  onSuccess,
}) => {
  const { message } = App.useApp()
  const { user } = useUser()

  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [successModalOpen, setSuccessModalOpen] = useState(false)

  // Form states for guest checkout (Name + Email only, zero phone required)
  const [name, setName] = useState(customerName || user?.fullName || user?.firstName || '')
  const [email, setEmail] = useState(customerEmail || user?.primaryEmailAddress?.emailAddress || '')

  // Success state for immediate post-purchase fulfillment
  const [completedPurchase, setCompletedPurchase] = useState<{
    orderId: string
    paymentId: string
    downloadToken?: string
    downloadUrl?: string
  } | null>(null)

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window === 'undefined') {
        resolve(false)
        return
      }
      const existingScript = document.querySelector(
        'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
      )
      if (existingScript) {
        resolve(true)
        return
      }
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  const handleStartCheckout = () => {
    // If user details are already fully supplied, proceed directly to payment
    const activeEmail = email || user?.primaryEmailAddress?.emailAddress
    const activeName = name || user?.fullName || user?.firstName
    if (activeEmail && activeName && activeEmail.includes('@')) {
      executeRazorpay(activeName, activeEmail)
    } else {
      // Pre-fill from Clerk if available
      if (user?.primaryEmailAddress?.emailAddress && !email) {
        setEmail(user.primaryEmailAddress.emailAddress)
      }
      if ((user?.fullName || user?.firstName) && !name) {
        setName(user.fullName || user.firstName || '')
      }
      setModalOpen(true)
      trackEvent('checkout_open', { bookId })
    }
  }

  const executeRazorpay = async (buyerName: string, buyerEmail: string) => {
    if (!buyerEmail || !buyerEmail.includes('@')) {
      message.error('કૃપા કરીને માન્ય ઈમેલ દાખલ કરો (Please enter a valid email address)')
      return
    }

    setLoading(true)

    try {
      const resLoaded = await loadRazorpayScript()
      if (!resLoaded) {
        message.error('Razorpay SDK failed to load. Please check your internet connection.')
        setLoading(false)
        return
      }

      // 1. Create order on backend
      const response = await fetch(`${API_URL}/api/payment/create-ebook-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          // Price is decided by the server from bookId. For the combo, a token from a
          // previously bought single book lets the server apply the upgrade price.
          buyerName: buyerName.trim() || 'Valued Reader',
          buyerEmail: buyerEmail.trim(),
          bookId,
          attribution: getAttribution() || undefined,
          upgradeToken:
            bookId === 'combo-bundle'
              ? getDownloadToken('jivan-jitvu-che') || getDownloadToken('man-haryu-to-badhu-haryu') || undefined
              : undefined,
        }),
      })

      if (!response.ok) {
        let errorMsg = 'Failed to create payment order. Server may be initializing, please retry.'
        try {
          const errData = await response.json()
          errorMsg = errData.error || errorMsg
        } catch {}
        throw new Error(errorMsg)
      }

      const orderData = await response.json()
      if (!orderData.orderId) {
        throw new Error(orderData.error || 'Failed to create Razorpay order')
      }

      trackEvent('checkout_start', { bookId, amount: orderData.amountInRupees || amountInRupees })
      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID || orderData.keyId

      // 2. Open Razorpay Modal with Native UPI support (no phone number required)
      const options = {
        key: razorpayKey,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'Manish Vaghasiya',
        description: itemName,
        order_id: orderData.orderId,
        prefill: {
          name: buyerName.trim(),
          email: buyerEmail.trim(),
        },
        theme: {
          color: '#d97706',
        },
        handler: async (razorpayResponse: any) => {
          try {
            message.loading({ content: 'Verifying payment and unlocking e-book...', key: 'verify' })

            const verifyRes = await fetch(`${API_URL}/api/payment/verify-ebook-order`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: razorpayResponse.razorpay_order_id,
                razorpay_payment_id: razorpayResponse.razorpay_payment_id,
                razorpay_signature: razorpayResponse.razorpay_signature,
                buyerName: buyerName.trim(),
              }),
            })

            let verifyData: any = {}
            try {
              verifyData = await verifyRes.json()
            } catch {}

            if (verifyRes.ok && verifyData.success) {
              trackEvent('purchase', { bookId, amount: Number(orderData.amountInRupees || amountInRupees) })
              // Save purchase to persistent local storage immediately
              recordSuccessfulPurchase({
                bookId,
                orderId: razorpayResponse.razorpay_order_id,
                paymentId: razorpayResponse.razorpay_payment_id,
                downloadToken: verifyData.downloadToken,
                downloadUrl: verifyData.downloadUrl,
                buyerEmail: buyerEmail.trim(),
                userId: user?.id,
              })

              setCompletedPurchase({
                orderId: razorpayResponse.razorpay_order_id,
                paymentId: razorpayResponse.razorpay_payment_id,
                downloadToken: verifyData.downloadToken,
                downloadUrl: verifyData.downloadUrl,
              })

              setModalOpen(false)
              setSuccessModalOpen(true)
              message.success({ content: 'ખરીદી સફળ થઈ! પુસ્તક અનલોક થઈ ગયું છે.', key: 'verify' })

              if (onSuccess) {
                onSuccess({
                  paymentId: razorpayResponse.razorpay_payment_id,
                  orderId: razorpayResponse.razorpay_order_id,
                  bookId,
                  downloadToken: verifyData.downloadToken,
                  downloadUrl: verifyData.downloadUrl,
                })
              }
            } else {
              message.error({ content: verifyData.error || 'Payment verification failed.', key: 'verify' })
            }
          } catch (err: any) {
            message.error({ content: err.message || 'Payment verification failed.', key: 'verify' })
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false)
          },
        },
      }

      const paymentObject = new window.Razorpay(options)
      paymentObject.open()
    } catch (err: any) {
      console.error('Payment error:', err)
      message.error(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPurchasedPdf = () => {
    if (completedPurchase?.downloadUrl) {
      window.open(completedPurchase.downloadUrl, '_blank')
    } else {
      const baseUrl = API_URL || 'https://manishvaghasiya.onrender.com'
      const url = `${baseUrl}/api/payment/download-book?token=${completedPurchase?.downloadToken}&bookId=${bookId}`
      window.open(url, '_blank')
    }
  }

  const defaultBtnClass =
    buttonClassName ||
    '!w-full max-w-full !min-h-[50px] !h-auto !rounded-2xl !bg-gradient-to-r !from-amber-600 !via-amber-500 !to-yellow-500 !px-4 sm:!px-6 !py-3 !text-sm sm:!text-base !font-bold !text-white hover:!opacity-95 !shadow-lg !border-0 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] text-center whitespace-normal'

  return (
    <>
      <Button
        type="primary"
        size="large"
        icon={<ShoppingCartOutlined className="text-base sm:text-lg shrink-0" />}
        loading={loading}
        onClick={handleStartCheckout}
        className={defaultBtnClass}
      >
        <span className="leading-snug break-words text-center">{buttonText || `ખરીદો માત્ર ₹${amountInRupees} માં (Instant Access)`}</span>
        <LockOutlined className="text-xs opacity-80 shrink-0" />
      </Button>

      {/* Frictionless 1-Click Guest Checkout Modal */}
      <Modal
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        centered
        className="frictionless-checkout-modal"
        width={440}
        style={{ maxWidth: 'calc(100vw - 24px)', margin: '0 auto' }}
      >
        <div className="pt-2 pb-1 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <LockOutlined className="text-xl" />
          </div>
          <Title level={4} className="!mb-1 !font-serif text-slate-900">
            સુરક્ષિત ઈ-બુક ખરીદી
          </Title>
          <Text type="secondary" className="text-xs sm:text-sm">
            Instant UPI Payment (Google Pay, PhonePe, Paytm, Cards)
          </Text>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-left">
            <div className="flex items-center justify-between text-sm font-semibold text-amber-900">
              <span className="truncate pr-2">{itemName}</span>
              <span className="text-base font-bold text-amber-700">₹{amountInRupees}</span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-xs text-amber-800/80">
              <ThunderboltFilled className="text-amber-500" />
              <span>ઇન્સ્ટન્ટ PDF ડાઉનલોડ + વેબ રીડર લાઇફટાઇમ એક્સેસ</span>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-left">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                તમારું પૂરું નામ (Full Name) *
              </label>
              <Input
                size="large"
                prefix={<UserOutlined className="text-slate-400" />}
                placeholder="उदा. મનીષ પટેલ / Manish Patel"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="!rounded-xl"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                ઈમેલ આઈડી (Email Address for Instant Access & Receipt) *
              </label>
              <Input
                size="large"
                type="email"
                prefix={<MailOutlined className="text-slate-400" />}
                placeholder="yourname@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="!rounded-xl"
              />
              <span className="text-[11px] text-slate-400">પુસ્તકની ડાઉનલોડ લિંક અને રસીદ ઈમેલ પર મોકલવામાં આવશે</span>
            </div>
          </div>

          <Button
            type="primary"
            size="large"
            block
            loading={loading}
            onClick={() => executeRazorpay(name, email)}
            className="!mt-5 !h-12 !rounded-xl !bg-gradient-to-r !from-amber-600 !to-yellow-500 !text-base !font-bold hover:!opacity-95 !shadow-md"
          >
            Pay ₹{amountInRupees} via UPI / Card
          </Button>

          <div className="mt-4 flex items-center justify-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <SafetyCertificateOutlined className="text-emerald-600" />
              100% Secure Razorpay
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ThunderboltFilled className="text-amber-500" />
              Instant Delivery
            </span>
          </div>
        </div>
      </Modal>

      {/* Post-Purchase Success Modal */}
      <Modal
        open={successModalOpen}
        onCancel={() => setSuccessModalOpen(false)}
        footer={null}
        centered
        width={480}
        style={{ maxWidth: 'calc(100vw - 24px)', margin: '0 auto' }}
      >
        <div className="py-3 text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircleFilled className="text-3xl" />
          </div>
          <Title level={3} className="!mb-1 !font-serif text-slate-900">
            ખરીદી સફળ થઈ! (Payment Successful)
          </Title>
          <Paragraph className="text-slate-600 text-sm">
            તમારું પુસ્તક <strong>{itemName}</strong> સફળતાપૂર્વક અનલોક થઈ ગયું છે.
          </Paragraph>

          <div className="my-5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-left">
            <p className="text-xs text-emerald-800 m-0 font-medium">
              ✓ એક કૉપી તમારા ઈમેલ <strong>{email}</strong> પર મોકલી દેવામાં આવી છે.
            </p>
            <p className="text-xs text-emerald-800 mt-1 mb-0 font-medium">
              ✓ તમે તમારા ફોન કે લેપટોપમાં કાયમ માટે PDF સાચવી શકો છો.
            </p>
          </div>

          <Space orientation="vertical" size="middle" className="w-full">
            <Button
              type="primary"
              size="large"
              block
              icon={<DownloadOutlined />}
              onClick={handleDownloadPurchasedPdf}
              className="!h-13 !rounded-xl !bg-emerald-600 hover:!bg-emerald-700 !font-bold !text-base !shadow-md"
            >
              📥 Download Master PDF Now (હમણાં ડાઉનલોડ કરો)
            </Button>

            <a href={`/reader/${bookId}`} className="block w-full">
              <Button
                size="large"
                block
                icon={<BookOutlined />}
                className="!h-12 !rounded-xl !border-slate-300 !font-semibold text-slate-700 hover:!border-amber-500 hover:!text-amber-700"
              >
                બ્રાઉઝરમાં વાંચો (Open in Web Reader)
              </Button>
            </a>
          </Space>
        </div>
      </Modal>
    </>
  )
}
