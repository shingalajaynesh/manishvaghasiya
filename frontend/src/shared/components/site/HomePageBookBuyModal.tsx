import React, { useState, useEffect } from 'react'
import { Modal, Tag, Typography } from 'antd'
import {
  CheckCircleFilled,
  CloseOutlined,
  EyeOutlined,
  FireOutlined,
  SafetyCertificateFilled,
  ThunderboltFilled,
} from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { RazorpayCheckout } from '../payment/RazorpayCheckout'
import { isBookOwned } from '../../lib/userPurchases'
import { useUser } from '@clerk/clerk-react'

const { Title, Paragraph } = Typography

export const HomePageBookBuyModal: React.FC = () => {
  const [open, setOpen] = useState(false)
  const { user } = useUser()

  useEffect(() => {
    // If user already owns this book, never show the purchase popup
    if (isBookOwned(user?.id, 'jivan-jitvu-che')) {
      return
    }

    // Check if dismissed in this browsing session
    const seen = sessionStorage.getItem('mv_homepage_book_promo_seen')
    if (seen) return

    // Trigger after 5 seconds of visitor engagement
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem('mv_homepage_book_promo_seen')) {
        setOpen(true)
        sessionStorage.setItem('mv_homepage_book_promo_seen', 'true')
        sessionStorage.setItem('mv_exit_intent_seen', 'true')
      }
    }, 5000)

    // Also trigger on 25% scroll if user starts browsing immediately
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      if (scrollPercent > 20) {
        if (!sessionStorage.getItem('mv_homepage_book_promo_seen')) {
          setOpen(true)
          sessionStorage.setItem('mv_homepage_book_promo_seen', 'true')
          sessionStorage.setItem('mv_exit_intent_seen', 'true')
          window.removeEventListener('scroll', handleScroll)
          clearTimeout(timer)
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [user?.id])

  const handleClose = () => {
    setOpen(false)
    sessionStorage.setItem('mv_homepage_book_promo_seen', 'true')
  }

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      centered
      width={520}
      style={{ maxWidth: 'calc(100vw - 24px)', margin: '0 auto' }}
      closeIcon={<CloseOutlined className="text-base text-slate-700 hover:text-amber-700" />}
      className="homepage-book-buy-modal"
    >
      <div className="pt-1 pb-2">
        {/* Top Highlight Badge */}
        <div className="mb-3 flex items-center justify-between">
          <Tag color="volcano" className="!rounded-full !px-3 !py-0.5 !text-xs !font-bold !uppercase flex items-center gap-1 shadow-2xs">
            <FireOutlined />
            <span>મોસ્ટ પોપ્યુલર માસ્ટર ઈ-બુક</span>
          </Tag>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            ઇન્સ્ટન્ટ એક્સેસ
          </span>
        </div>

        {/* Visual & Book Details Grid */}
        <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start mb-4">
          {/* Book Mockup Thumbnail */}
          <div className="shrink-0 relative group">
            <div className="w-24 sm:w-28 rounded-xl overflow-hidden shadow-lg border border-amber-200">
              <img
                src="/books/images/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Gujarati.png"
                alt="Jivan Jitvu Che To Parivar Thi Sharu Karo Cover"
                className="w-full h-auto object-cover"
              />
            </div>
            <span className="absolute -bottom-2 inset-x-0 mx-auto w-fit bg-amber-700 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow">
              ૨૭૬ પૃષ્ઠો
            </span>
          </div>

          {/* Core Value Proposition */}
          <div className="flex-1 text-center sm:text-left min-w-0">
            <Title level={4} className="!font-serif !mb-1 text-slate-900 !text-lg sm:!text-xl leading-snug">
              જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો
            </Title>
            <p className="text-xs font-semibold text-amber-800 mb-2">
              મનીષ વાઘાણિયા (Manish Vaghasiya)
            </p>
            <Paragraph className="!mb-0 text-xs text-slate-600 leading-relaxed">
              વિદ્યાર્થી, માતા-પિતા અને દરેક પરિવાર માટે જીવન બદલતા ૧૨ વ્યવહારુ પાઠ અને ૨૧-દિવસનો પરિવાર સુધારણા પડકાર.
            </Paragraph>
          </div>
        </div>

        {/* Value Checklist */}
        <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-3.5 mb-4 space-y-2 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <CheckCircleFilled className="text-emerald-600 shrink-0" />
            <span>સંપૂર્ણ ૨૭૬ પૃષ્ઠોની માસ્ટર PDF • આજીવન ઑફલાઇન એક્સેસ</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircleFilled className="text-emerald-600 shrink-0" />
            <span>મોબાઈલ, આઈફોન, ટેબ્લેટ અને લેપટોપમાં વાંચી શકાય તેવી ફોર્મેટ</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircleFilled className="text-emerald-600 shrink-0" />
            <span>ખરીદી પછી તરત તમારા ઈમેલ પર PDF ડિલિવરી</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1 border-t border-amber-200/50">
            <SafetyCertificateFilled className="text-blue-600 shrink-0" />
            <span>૧૦૦% સુરક્ષિત Razorpay UPI (Google Pay, PhonePe, Paytm, Cards)</span>
          </div>
        </div>

        {/* Pricing Header */}
        <div className="flex items-baseline justify-between mb-3 px-1">
          <div>
            <span className="text-3xl font-extrabold text-amber-800">₹૧૯૯</span>
            <span className="text-xs text-slate-500 font-medium ml-2">(ફ્લેટ કિંમત • All Inclusive)</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-amber-700">
            <ThunderboltFilled className="text-amber-500" />
            <span>માત્ર ૧-ક્લિક પેમેન્ટ</span>
          </div>
        </div>

        {/* Primary Checkout Button */}
        <RazorpayCheckout
          amountInRupees={199}
          itemName="જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો (Master E-Book)"
          bookId="jivan-jitvu-che"
          buttonText="હમણાં ખરીદો માત્ર ₹૧૯૯ માં (Instant Access)"
          buttonClassName="!w-full max-w-full !min-h-[50px] !h-auto !rounded-2xl !bg-gradient-to-r !from-amber-600 !via-amber-500 !to-yellow-500 !px-4 !py-3 !text-sm sm:!text-base !font-bold !text-white hover:!opacity-95 !shadow-xl !border-0 flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-normal text-center"
          onSuccess={() => {
            setOpen(false)
          }}
        />

        {/* Secondary Free Sample Link */}
        <div className="mt-3.5 text-center flex flex-col sm:flex-row items-center justify-center gap-3 text-xs">
          <Link
            to="/reader/jivan-jitvu-che"
            onClick={handleClose}
            className="text-slate-600 hover:text-amber-800 font-medium flex items-center gap-1 hover:underline"
          >
            <EyeOutlined className="text-amber-600" />
            <span>પહેલાં સેમ્પલ વાંચવું છે? પ્રથમ ૧૫ પૃષ્ઠો મફત વાંચો →</span>
          </Link>
          <span className="hidden sm:inline text-slate-300">•</span>
          <Link
            to="/books/combo-bundle"
            onClick={handleClose}
            className="text-amber-700 hover:text-amber-900 font-bold hover:underline"
          >
            બંને પુસ્તકો કોમ્બો (₹349) →
          </Link>
        </div>
      </div>
    </Modal>
  )
}
