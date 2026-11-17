import { useState, useMemo } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  MenuOutlined,
  UserOutlined,
  BookOutlined,
  HomeOutlined,
  UserSwitchOutlined,
  PictureOutlined,
  ReadOutlined,
  VideoCameraOutlined,
  MailOutlined,
  DashboardOutlined,
  CloseOutlined,
  DownOutlined,
} from '@ant-design/icons'
import { Drawer, Select, Dropdown } from 'antd'
import type { MenuProps } from 'antd'
import { primaryNavigation, routePaths } from '../../../content/routes'
import { languageOptions, siteDictionary, translate } from '../../../content/i18n'
import { speakerMedia } from '../../../content/speakerMedia'
import { useLanguage } from '../../lib/language'
import { SignedIn, SignedOut, useUser } from '../../lib/clerk'
import { CustomUserProfile } from '../auth/CustomUserProfile'

const NAV_ICONS: Record<string, React.ReactNode> = {
  home: <HomeOutlined />,
  about: <UserSwitchOutlined />,
  photos: <PictureOutlined />,
  blog: <ReadOutlined />,
  videos: <VideoCameraOutlined />,
  resources: <BookOutlined />,
  dashboard: <DashboardOutlined />,
  contact: <MailOutlined />,
}

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileModalOpen, setProfileModalOpen] = useState(false)
  const location = useLocation()
  const { language, setLanguage } = useLanguage()
  const { user } = useUser()

  const selectedKey = useMemo(() => {
    const match = [...primaryNavigation]
      .reverse()
      .find((item) => item.to !== '/' && location.pathname.startsWith(item.to))
    return match?.to ?? routePaths.home
  }, [location.pathname])

  const mediaItems: MenuProps['items'] = [
    {
      key: 'photos',
      label: (
        <Link to={routePaths.photos} className="flex items-center gap-2 py-1 text-sm font-medium">
          <PictureOutlined className="text-amber-600" />
          <span>{translate(siteDictionary.navigation.photos, language)}</span>
        </Link>
      ),
    },
    {
      key: 'videos',
      label: (
        <Link to={routePaths.videos} className="flex items-center gap-2 py-1 text-sm font-medium">
          <VideoCameraOutlined className="text-amber-600" />
          <span>{translate(siteDictionary.navigation.videos, language)}</span>
        </Link>
      ),
    },
  ]

  const isMediaActive = location.pathname.startsWith('/photos') || location.pathname.startsWith('/videos')

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--line-soft)] bg-[var(--bg-layout)]/95 backdrop-blur-md transition-all duration-300 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <CustomUserProfile open={profileModalOpen} onClose={() => setProfileModalOpen(false)} />
      <div className="editorial-container flex h-16 flex-nowrap items-center justify-between gap-2 sm:gap-4 px-2 sm:px-6">

        {/* Left: Brand Logo & Name */}
        <Link to={routePaths.home} className="flex items-center gap-2 shrink min-w-0">
          <div className="relative h-8 w-8 sm:h-9 sm:w-9 shrink-0 overflow-hidden rounded-full border-2 border-[#D4A017] shadow-sm">
            <img
              src={speakerMedia.heroStage}
              alt="Manish Vaghasiya"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="font-playfair text-sm sm:text-base font-bold tracking-tight text-[var(--text-strong)] truncate">
            Manish Vaghasiya
          </span>
        </Link>

        {/* Center: Desktop Nav Items (Clean, Editorial, Zero Horizontal Scroll) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
          <NavLink
            to={routePaths.home}
            className={({ isActive }) =>
              `text-sm font-medium transition-colors py-1 ${
                isActive
                  ? 'text-amber-800 font-bold border-b-2 border-amber-600'
                  : 'text-slate-700 hover:text-amber-700'
              }`
            }
          >
            {translate(siteDictionary.navigation.home, language)}
          </NavLink>

          <NavLink
            to={routePaths.resources}
            className={({ isActive }) =>
              `text-sm font-medium transition-colors py-1 ${
                isActive
                  ? 'text-amber-800 font-bold border-b-2 border-amber-600'
                  : 'text-slate-700 hover:text-amber-700'
              }`
            }
          >
            {translate(siteDictionary.navigation.resources, language)}
          </NavLink>

          <NavLink
            to={routePaths.blog}
            className={({ isActive }) =>
              `text-sm font-medium transition-colors py-1 ${
                isActive
                  ? 'text-amber-800 font-bold border-b-2 border-amber-600'
                  : 'text-slate-700 hover:text-amber-700'
              }`
            }
          >
            {translate(siteDictionary.navigation.blog, language)}
          </NavLink>

          <NavLink
            to={routePaths.about}
            className={({ isActive }) =>
              `text-sm font-medium transition-colors py-1 ${
                isActive
                  ? 'text-amber-800 font-bold border-b-2 border-amber-600'
                  : 'text-slate-700 hover:text-amber-700'
              }`
            }
          >
            {translate(siteDictionary.navigation.about, language)}
          </NavLink>

          {/* Media Dropdown */}
          <Dropdown menu={{ items: mediaItems }} placement="bottom" arrow>
            <button
              type="button"
              className={`flex items-center gap-1 text-sm font-medium transition-colors py-1 cursor-pointer bg-transparent border-0 outline-none ${
                isMediaActive
                  ? 'text-amber-800 font-bold border-b-2 border-amber-600'
                  : 'text-slate-700 hover:text-amber-700'
              }`}
            >
              <span>{translate({ en: 'Media', hi: 'मीडिया', gu: 'મીડિયા' }, language)}</span>
              <DownOutlined className="text-[10px] opacity-70" />
            </button>
          </Dropdown>

          <NavLink
            to={routePaths.contact}
            className={({ isActive }) =>
              `text-sm font-medium transition-colors py-1 ${
                isActive
                  ? 'text-amber-800 font-bold border-b-2 border-amber-600'
                  : 'text-slate-700 hover:text-amber-700'
              }`
            }
          >
            {translate(siteDictionary.navigation.contact, language)}
          </NavLink>
        </nav>

        {/* Right: Actions & Clerk Auth Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 flex-nowrap">

          {/* High-Converting Direct Book CTA */}
          <Link to="/books/jivan-jitvu-che" className="shrink-0">
            <button className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-600 to-yellow-500 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:opacity-95 transition-all whitespace-nowrap cursor-pointer border-0">
              <BookOutlined />
              <span className="hidden sm:inline">ખરીદો પુસ્તક (₹199)</span>
              <span className="sm:hidden">₹199 Book</span>
            </button>
          </Link>

          {/* Language Selector (Desktop / Tablet - hidden on small mobile to prevent overflow) */}
          <div className="hidden sm:block">
            <Select
              value={language}
              onChange={setLanguage}
              options={languageOptions}
              className="w-[82px] sm:w-[92px] !rounded-lg"
              size="small"
            />
          </div>

          {/* Signed In State (Desktop / Tablet) */}
          <SignedIn>
            <div className="hidden sm:block">
              <button
                onClick={() => setProfileModalOpen(true)}
                className="flex items-center gap-1.5 rounded-full border border-amber-400 bg-amber-50 p-1 pr-2.5 text-xs font-bold text-slate-800 shadow-sm hover:bg-amber-100 transition-all cursor-pointer"
                title="Open My Profile & Dashboard"
              >
                {user?.imageUrl ? (
                  <img src={user.imageUrl} alt="Profile" className="h-6 w-6 rounded-full object-cover border border-amber-500" />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D4A017] text-white text-xs font-bold">
                    {user?.firstName ? user.firstName[0] : 'U'}
                  </div>
                )}
                <span className="max-w-[70px] truncate">{user?.firstName || 'Account'}</span>
              </button>
            </div>
          </SignedIn>

          {/* Signed Out State (Desktop / Tablet) */}
          <SignedOut>
            <div className="hidden sm:block">
              <Link to="/sign-in">
                <button className="flex items-center gap-1 rounded-lg border border-[var(--line-strong)] bg-white px-2.5 py-1.5 text-xs font-bold text-[var(--text-strong)] shadow-sm hover:bg-amber-50 transition-all whitespace-nowrap cursor-pointer">
                  <UserOutlined />
                  <span>Sign In</span>
                </button>
              </Link>
            </div>
          </SignedOut>

          {/* Mobile / Tablet Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--line-soft)] bg-white text-[var(--text-strong)] shadow-xs hover:bg-amber-50 lg:hidden cursor-pointer"
            aria-label="Toggle Menu"
          >
            <MenuOutlined className="text-base" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Navigation Drawer */}
      <Drawer
        placement="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        closeIcon={<CloseOutlined className="text-base text-[var(--text-strong)]" />}
        size="default"
        title={
          <div className="flex items-center gap-2">
            <span className="font-playfair text-base font-bold text-[var(--text-strong)]">
              {translate({ en: 'Menu & Language', hi: 'मेनू और भाषा', gu: 'મેનૂ અને ભાષા' }, language)}
            </span>
          </div>
        }
        styles={{
          wrapper: { width: '86%', maxWidth: '360px' },
          body: { background: '#FAF5ED', padding: '16px' },
          header: { background: '#FAF5ED', borderBottom: '1px solid var(--line-soft)' },
        }}
      >
        <div className="flex flex-col gap-2">
          {/* Mobile Language Selector Widget */}
          <div className="mb-3 flex items-center justify-between rounded-xl bg-white p-3 border border-amber-200/80 shadow-xs">
            <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <span>🌐</span>
              <span>{translate({ en: 'Language', hi: 'भाषा', gu: 'ભાષા' }, language)}</span>
            </span>
            <Select
              value={language}
              onChange={setLanguage}
              options={languageOptions}
              className="w-[120px] !rounded-lg"
              size="middle"
            />
          </div>

          {/* Navigation Links */}
          {primaryNavigation.map((item) => {
            const isActive = selectedKey === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#D4A017] text-white shadow-md font-bold'
                    : 'bg-white text-[var(--text-strong)] border border-[var(--line-soft)] hover:bg-amber-50'
                }`}
              >
                <span className="text-base">{NAV_ICONS[item.labelKey]}</span>
                <span>{translate(siteDictionary.navigation[item.labelKey], language)}</span>
              </Link>
            )
          })}

          <div className="mt-4 pt-4 border-t border-[var(--line-soft)] space-y-3">
            <SignedIn>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  setProfileModalOpen(true)
                }}
                className="w-full flex items-center justify-between rounded-xl bg-amber-50 border border-amber-300 p-3 text-sm font-bold text-slate-800 shadow-xs cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {user?.imageUrl ? (
                    <img src={user.imageUrl} alt="Profile" className="h-8 w-8 rounded-full object-cover border border-amber-500" />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A017] text-white text-xs font-bold">
                      {user?.firstName ? user.firstName[0] : 'U'}
                    </div>
                  )}
                  <span className="truncate">{user?.fullName || user?.firstName || 'My Account'}</span>
                </div>
                <span className="text-xs text-amber-700 font-semibold underline shrink-0">Profile →</span>
              </button>

              <Link
                to={routePaths.dashboard}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#D4A017] p-3 text-sm font-bold text-white shadow-md"
              >
                <DashboardOutlined />
                <span>Go to User Dashboard</span>
              </Link>
            </SignedIn>

            <SignedOut>
              <Link
                to="/sign-in"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-white p-3 text-sm font-bold text-[var(--text-strong)] shadow-xs"
              >
                <UserOutlined className="text-base text-amber-600" />
                <span>Sign In / Register Account</span>
              </Link>

              <Link
                to="/books/jivan-jitvu-che"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 p-3 text-sm font-bold text-white shadow-md"
              >
                <BookOutlined />
                <span>ખરીદો પુસ્તક (માત્ર ₹199)</span>
              </Link>
            </SignedOut>
          </div>
        </div>
      </Drawer>
    </header>
  )
}
