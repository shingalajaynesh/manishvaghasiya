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

    // Show only after the visitor has engaged: scrolled 40% of the page or spent
    // 30 seconds. An instant popup on mobile counts as an "intrusive interstitial"
    // for Google (hurts rankings) and annoys new visitors.
    let shown = false
    const show = () => {
      if (shown) return
      shown = true
      setOpen(true)
      cleanup()
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max > 0 && window.scrollY / max >= 0.4) show()
    }
    const timer = setTimeout(show, forceShow ? 300 : 30000)
    window.addEventListener('scroll', onScroll, { passive: true })
    function cleanup() {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }

    return cleanup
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
      width={400}
      style={{
        maxWidth: 'min(360px, calc(100vw - 24px))',
        margin: '0 auto',
      }}
      styles={{
        body: { padding: '14px 16px' },
        mask: { backgroundColor: 'rgba(28, 18, 10, 0.62)', backdropFilter: 'blur(3px)' },
        container: {
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 45px -10px rgba(0, 0, 0, 0.25)',
        },
      }}
      closeIcon={<CloseOutlined className="text-slate-400 hover:text-slate-700 text-sm" />}
      className="homepage-book-buy-modal"
    >
      <div>
        {/* Top Header Row with Badge & padding for close icon */}
        <div className="mb-2.5 flex items-center pr-6">
          <Tag
            className="!rounded-full !px-2 !py-0.5 !text-[10px] sm:!text-[11px] !font-bold !uppercase flex items-center gap-1 border-0 !bg-amber-100 !text-amber-900"
          >
            <FireOutlined className="text-amber-600" />
            <span>મોસ્ટ પોપ્યુલર ઈ-બુક</span>
          </Tag>
        </div>

        {/* Compact Book Thumbnail + Title + Price Row */}
        <div className="flex gap-2.5 items-center mb-2.5">
          {/* Book Mockup Thumbnail */}
          <div className="shrink-0">
            <div className="w-14 sm:w-16 rounded-lg overflow-hidden shadow-sm border border-amber-200">
              <img
                src="/books/images/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Gujarati.png"
                alt="Jivan Jitvu Che To Parivar Thi Sharu Karo Cover"
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>
          </div>

          {/* Details & Price */}
          <div className="flex-1 min-w-0">
            <h3 className="font-serif font-bold text-slate-900 text-xs sm:text-sm leading-snug line-clamp-2 mb-0.5">
              જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો
            </h3>
            <p className="text-[10px] sm:text-[11px] text-slate-500 mb-1">
              મનીષ વાઘાસિયા • ૨૭૬ પૃષ્ઠો
            </p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-xl font-black text-amber-800">₹૧૯૯</span>
              <span className="text-[9px] sm:text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                ઇન્સ્ટન્ટ એક્સેસ
              </span>
            </div>
          </div>
        </div>

        {/* 2 Clean Micro-Benefits */}
        <div className="rounded-lg bg-amber-50/70 border border-amber-200/60 px-2.5 py-1.5 mb-2.5 space-y-1 text-[10px] sm:text-[11px] text-slate-700">
          <div className="flex items-center gap-1.5">
            <CheckCircleFilled className="text-emerald-600 shrink-0 text-[10px]" />
            <span>સંપૂર્ણ ૨૭૬ પૃષ્ઠોની PDF • આજીવન ઑફલાઇન વાંચન</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircleFilled className="text-emerald-600 shrink-0 text-[10px]" />
            <span>ખરીદી થતાં જ તમારા ઈમેલ પર તુરંત ડિલિવરી (UPI/Cards)</span>
          </div>
        </div>

        {/* Primary Checkout Button */}
        <RazorpayCheckout
          amountInRupees={199}
          itemName="જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો (Master E-Book)"
          bookId="jivan-jitvu-che"
          buttonText="હમણાં ખરીદો માત્ર ₹૧૯૯ માં"
          buttonClassName="!w-full max-w-full !min-h-[42px] !h-auto !rounded-xl !bg-gradient-to-r !from-amber-600 !via-amber-500 !to-yellow-500 !px-3 !py-2 !text-xs sm:!text-sm !font-bold !text-white hover:!opacity-95 !shadow-md !border-0 flex items-center justify-center gap-1.5 transition-all cursor-pointer text-center leading-tight"
          onSuccess={() => {
            setOpen(false)
            if (typeof window !== 'undefined') {
              sessionStorage.setItem('mv_homepage_book_modal_dismissed', 'true')
            }
          }}
        />

        {/* Secondary Free Sample Link */}
        <div className="mt-2 text-center flex items-center justify-center gap-2 text-[10px] sm:text-[11px]">
          <Link
            to="/reader/jivan-jitvu-che"
            onClick={handleClose}
            className="text-slate-600 hover:text-amber-800 font-medium flex items-center gap-1 hover:underline"
          >
            <EyeOutlined className="text-amber-600 text-xs" />
            <span>પ્રથમ ૧૫ પૃષ્ઠો મફત વાંચો →</span>
          </Link>
          <span className="text-slate-300">•</span>
          <Link
            to="/books/combo-bundle"
            onClick={handleClose}
            className="text-amber-700 hover:text-amber-900 font-semibold hover:underline"
          >
            કોમ્બો બંડલ (₹૩૪૯) →
          </Link>
        </div>
      </div>
    </Modal>
  )
}
