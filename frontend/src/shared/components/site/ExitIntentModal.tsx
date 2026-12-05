import React, { useState, useEffect } from 'react'
import { Modal, Input, Button, Typography, notification } from 'antd'
import {
  DownloadOutlined,
  GiftFilled,
  SafetyCertificateOutlined,
  UserOutlined,
  MailOutlined,
} from '@ant-design/icons'
import { useLocation } from 'react-router-dom'
import { API_URL } from '../../lib/api'

const { Title, Paragraph } = Typography

export const ExitIntentModal: React.FC = () => {
  const location = useLocation()
  const path = location.pathname
  // Homepage has its own book offer. Articles stay popup-free (AdSense reviewers and
  // readers dislike popups on content), and store/checkout/reader/account pages
  // must not be interrupted.
  const suppressed =
    path === '/' ||
    path.startsWith('/blog/') ||
    path.startsWith('/books/') ||
    path.startsWith('/resources') ||
    path.startsWith('/reader') ||
    path.startsWith('/dashboard') ||
    path.startsWith('/sign-') ||
    path.startsWith('/sso-callback') ||
    path.includes('admin')

  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [downloaded, setDownloaded] = useState(false)

  useEffect(() => {
    if (suppressed) return

    // Check if user already saw or dismissed in this session
    const seen = sessionStorage.getItem('mv_exit_intent_seen')
    if (seen) return

    // Desktop only: mouse leaving the viewport toward the tab bar.
    // No mobile trigger: timed/scroll popups on mobile are treated by Google
    // as intrusive interstitials.
    const isTouch = window.matchMedia?.('(hover: none)').matches
    if (isTouch) return

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 15) {
        setOpen(true)
        sessionStorage.setItem('mv_exit_intent_seen', 'true')
        document.removeEventListener('mouseleave', handleMouseLeave)
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [suppressed])

  if (suppressed) return null

  const handleSubmit = async () => {
    if (!name.trim()) {
      notification.warning({ message: 'કૃપા કરીને તમારું નામ દાખલ કરો' })
      return
    }
    if (!email.trim() || !email.includes('@')) {
      notification.warning({ message: 'કૃપા કરીને માન્ય ઈમેલ આઈડી દાખલ કરો' })
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/leads/claim-free-chapter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          bookId: 'jivan-jitvu-che',
          source: 'exit-intent',
        }),
      })

      const data = await res.json()
      if (res.ok && data.success) {
        setDownloaded(true)
        // Trigger download of the sample PDF
        const link = document.createElement('a')
        link.href = data.downloadUrl || '/books/pdf/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Sample_Preview.pdf'
        link.download = 'Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo-Sample-Chapter.pdf'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        notification.success({
          message: 'પ્રકરણ ૧ સફળતાપૂર્વક ડાઉનલોડ થયું!',
          description: 'તમારા ફોન અથવા કોમ્પ્યુટરમાં સેમ્પલ પ્રકરણ સાચવવામાં આવી રહ્યું છે.',
        })
      } else {
        notification.error({ message: data.error || 'Failed to download sample' })
      }
    } catch {
      // Fallback: direct download even if backend is offline
      const link = document.createElement('a')
      link.href = '/books/pdf/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Sample_Preview.pdf'
      link.download = 'Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo-Sample-Chapter.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      setDownloaded(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      open={open}
      onCancel={() => setOpen(false)}
      footer={null}
      centered
      zIndex={10050}
      width={460}
      style={{ maxWidth: 'calc(100vw - 24px)', margin: '0 auto' }}
      className="exit-intent-modal"
    >
      <div className="pt-2 pb-1 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 shadow-sm">
          <GiftFilled className="text-2xl" />
        </div>

        <Title level={3} className="!mb-1 !font-serif text-slate-900 !text-xl sm:!text-2xl">
          રૂકો! ખાલી હાથે ન જાઓ
        </Title>
        <Paragraph className="text-xs sm:text-sm text-slate-600 mb-4">
          મનીષ વાઘાસિયાનું પુસ્તક <strong>'જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો'</strong> નું પ્રથમ પ્રકરણ (૧૫ પૃષ્ઠો) મફત ડાઉનલોડ કરો.
        </Paragraph>

        {!downloaded ? (
          <div className="space-y-3 text-left">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                તમારું નામ (Your Name) *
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
                તમારું ઈમેલ આઈડી (Email Address) *
              </label>
              <Input
                size="large"
                type="email"
                prefix={<MailOutlined className="text-amber-500" />}
                placeholder="yourname@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="!rounded-xl"
              />
              <span className="text-[11px] text-slate-400">ઇન્સ્ટન્ટ સેમ્પલ પીડીએફ ડાઉનલોડ માટે</span>
            </div>

            <Button
              type="primary"
              size="large"
              block
              loading={loading}
              icon={<DownloadOutlined />}
              onClick={handleSubmit}
              className="!mt-4 !h-12 !rounded-xl !bg-gradient-to-r !from-amber-600 !to-yellow-500 !text-sm !font-bold hover:!opacity-95 shadow-md"
            >
              📥 Download Chapter 1 Free (મફત ડાઉનલોડ કરો)
            </Button>

            <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <SafetyCertificateOutlined className="text-emerald-600" />
              <span>૧૦૦% મફત • કોઈ છુપો ચાર્જ નથી</span>
            </div>
          </div>
        ) : (
          <div className="my-4 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center">
            <p className="text-sm font-bold text-emerald-800 m-0">
              ✓ તમારું પ્રકરણ ડાઉનલોડ થઈ રહ્યું છે!
            </p>
            <p className="text-xs text-emerald-700 mt-1 mb-4">
              તમે તમારા ફોનમાં સેમ્પલ PDF વાંચી શકો છો.
            </p>
            <a href="/books/jivan-jitvu-che">
              <Button
                type="primary"
                size="middle"
                className="!rounded-xl !bg-amber-600 !font-bold text-xs"
              >
                સંપૂર્ણ ૨૭૬ પૃષ્ઠોનું પુસ્તક જુઓ (માત્ર ₹૧૯૯) →
              </Button>
            </a>
          </div>
        )}
      </div>
    </Modal>
  )
}
