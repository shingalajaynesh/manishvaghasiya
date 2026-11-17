import React, { useState, useEffect } from 'react'
import { Modal, Tag } from 'antd'
import {
  CheckCircleFilled,
  CloseOutlined,
  EyeOutlined,
  FireOutlined,
  ThunderboltFilled,
} from '@ant-design/icons'
import { Link, useLocation } from 'react-router-dom'
import { RazorpayCheckout } from '../payment/RazorpayCheckout'
import { isBookOwned } from '../../lib/userPurchases'
import { useUser } from '@clerk/clerk-react'

export const HomePageBookBuyModal: React.FC = () => {
  const [open, setOpen] = useState(false)
  const { user } = useUser()
  const location = useLocation()

  useEffect(() => {
    // Only display on the homepage
    if (location.pathname !== '/') return

    // Support instant URL debugging or manual testing: ?popup=true or ?reset_popup=true
    const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
    const forceShow = urlParams?.get('popup') === 'true'
    const resetDismissed = urlParams?.get('reset_popup') === 'true'

    if (resetDismissed && typeof window !== 'undefined') {
      sessionStorage.removeItem('mv_homepage_book_modal_dismissed')
    }

    const isLocalhost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname.includes('192.168.'))

    // In production, don't show to visitors who already own this book (unless previewing on localhost or forceShow)
    if (!isLocalhost && !forceShow && isBookOwned(user?.id, 'jivan-jitvu-che')) {
      return
    }

    // Check if dismissed explicitly by clicking 'X' in this session
    const dismissed = typeof window !== 'undefined' ? sessionStorage.getItem('mv_homepage_book_modal_dismissed') : null
    if (dismissed && !forceShow) return

    // Trigger fast (900ms) on both mobile and desktop so the visitor sees the book offer immediately
    const timer = setTimeout(() => {
      setOpen(true)
    }, 900)

    return () => {
      clearTimeout(timer)
    }
  }, [location.pathname, user?.id])

  const handleClose = () => {
    setOpen(false)
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('mv_homepage_book_modal_dismissed', 'true')
    }
  }

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      centered
      zIndex={10050}
      width={480}
      style={{ maxWidth: 'calc(100vw - 20px)', margin: '0 auto' }}
      styles={{
        body: { padding: '16px 18px', maxHeight: 'calc(100vh - 60px)', overflowY: 'auto' },
        content: { borderRadius: '24px', overflow: 'hidden' },
      }}
      closeIcon={<CloseOutlined className="text-base text-slate-700 hover:text-amber-700" />}
      className="homepage-book-buy-modal"
    >
      <div className="pt-0.5 pb-1">
        {/* Top Highlight Badge */}
        <div className="mb-2.5 flex items-center justify-between">
          <Tag
            color="volcano"
            className="!rounded-full !px-2.5 !py-0.5 !text-[11px] !font-bold !uppercase flex items-center gap-1 shadow-2xs border-0"
          >
            <FireOutlined />
            <span>મોસ્ટ પોપ્યુલર માસ્ટર ઈ-બુક</span>
          </Tag>
          <span className="text-[10px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            ઇન્સ્ટન્ટ એક્સેસ
          </span>
        </div>

        {/* Visual & Book Details Grid */}
        <div className="flex gap-3 items-center mb-3">
          {/* Book Mockup Thumbnail */}
          <div className="shrink-0 relative">
            <div className="w-18 sm:w-24 rounded-xl overflow-hidden shadow-md border border-amber-200">
              <img
                src="/books/images/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Gujarati.png"
                alt="Jivan Jitvu Che To Parivar Thi Sharu Karo Cover"
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>
          </div>

          {/* Core Value Proposition */}
          <div className="flex-1 min-w-0">
            <h3 className="font-serif font-bold text-slate-900 text-base sm:text-lg leading-snug mb-1">
              જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો
            </h3>
            <p className="text-xs font-semibold text-amber-800 mb-1">
              મનીષ વાઘાણિયા (Manish Vaghasiya)
            </p>
            <p className="text-[11px] sm:text-xs text-slate-600 line-clamp-2 leading-relaxed mb-0">
              વિદ્યાર્થી, માતા-પિતા અને સમગ્ર પરિવાર માટે ૧૨ વ્યવહારુ પાઠ અને ૨૧-દિવસનો પરિવાર સુધારણા પડકાર.
            </p>
          </div>
        </div>

        {/* Value Checklist */}
        <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 p-2.5 sm:p-3 mb-3 space-y-1.5 text-[11px] sm:text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <CheckCircleFilled className="text-emerald-600 shrink-0 text-xs" />
            <span>સંપૂર્ણ ૨૭૬ પૃષ્ઠોની માસ્ટર PDF • આજીવન ઑફલાઇન એક્સેસ</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircleFilled className="text-emerald-600 shrink-0 text-xs" />
            <span>મોબાઈલ, આઈફોન, ટેબ્લેટ અને કોમ્પ્યુટરમાં તુરંત ડાઉનલોડ</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircleFilled className="text-emerald-600 shrink-0 text-xs" />
            <span>પેમેન્ટ થતાં જ તમારા ઈમેલ પર તુરંત PDF ડિલિવરી</span>
          </div>
        </div>

        {/* Pricing Header */}
        <div className="flex items-baseline justify-between mb-2.5 px-0.5">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-800">₹૧૯૯</span>
            <span className="text-[11px] text-slate-500 font-medium">(ઓલ-ઇન્ક્લુઝિવ કિંમત)</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-amber-700">
            <ThunderboltFilled className="text-amber-500" />
            <span>Google Pay / PhonePe / Cards</span>
          </div>
        </div>

        {/* Primary Checkout Button */}
        <RazorpayCheckout
          amountInRupees={199}
          itemName="જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો (Master E-Book)"
          bookId="jivan-jitvu-che"
          buttonText="હમણાં ખરીદો માત્ર ₹૧૯૯ માં • Instant Access"
          buttonClassName="!w-full max-w-full !min-h-[48px] !h-auto !rounded-xl !bg-gradient-to-r !from-amber-600 !via-amber-500 !to-yellow-500 !px-4 !py-2.5 !text-sm sm:!text-base !font-bold !text-white hover:!opacity-95 !shadow-lg !border-0 flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-normal text-center"
          onSuccess={() => {
            setOpen(false)
            if (typeof window !== 'undefined') {
              sessionStorage.setItem('mv_homepage_book_modal_dismissed', 'true')
            }
          }}
        />

        {/* Secondary Free Sample & Combo Links */}
        <div className="mt-3 text-center flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs">
          <Link
            to="/reader/jivan-jitvu-che"
            onClick={handleClose}
            className="text-slate-600 hover:text-amber-800 font-medium flex items-center gap-1 hover:underline"
          >
            <EyeOutlined className="text-amber-600" />
            <span>પ્રથમ ૧૫ પૃષ્ઠો મફત સેમ્પલ વાંચો →</span>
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
