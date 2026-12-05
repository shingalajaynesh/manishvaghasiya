import { Layout } from 'antd'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { CookieConsentBanner } from '../site/CookieConsentBanner'
import { Footer } from '../site/Footer'
import { SiteHeader } from '../site/SiteHeader'
import { ExitIntentModal } from '../site/ExitIntentModal'
import { isAdEligibleRoute } from '../../lib/adEligibility'
import { loadAdSenseScript } from '../../lib/adsense'

const { Content } = Layout

export function SiteLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  // Load the AdSense script only once a visitor reaches a content page
  // (blog, topics, videos, photos). Store and checkout pages never load it.
  useEffect(() => {
    if (isAdEligibleRoute(pathname)) loadAdSenseScript()
  }, [pathname])

  return (
    <Layout className="app-shell overflow-hidden text-[var(--text-strong)]">
      <SiteHeader />
      <Content className="relative z-[1]">
        <Outlet />
      </Content>
      <Footer />
      <ExitIntentModal />
      <CookieConsentBanner />
    </Layout>
  )
}
