/**
 * Remembers where a visitor first came from (Instagram, YouTube, Google, WhatsApp…)
 * so every sale can be credited to a channel. Use links like:
 *   https://www.manishvaghasiya.com/books/jivan-jitvu-che?utm_source=instagram&utm_medium=bio
 * The source is saved with the Razorpay order notes and the purchase record.
 */
import { track } from '@vercel/analytics'

const KEY = 'mv_first_touch_v1'
const TTL_MS = 30 * 24 * 60 * 60 * 1000

export interface Attribution {
  source: string
  medium: string
  campaign: string
  landingPage: string
  capturedAt: number
}

function referrerSource(ref: string): string {
  if (!ref) return 'direct'
  try {
    const host = new URL(ref).hostname.replace(/^www\./, '')
    if (host.endsWith('manishvaghasiya.com')) return ''
    if (host.includes('instagram')) return 'instagram'
    if (host.includes('youtube') || host === 'youtu.be') return 'youtube'
    if (host.includes('facebook') || host === 'fb.me' || host.startsWith('l.facebook')) return 'facebook'
    if (host.includes('whatsapp') || host === 'wa.me') return 'whatsapp'
    if (host.includes('google')) return 'google'
    if (host.includes('bing')) return 'bing'
    return host
  } catch {
    return 'unknown'
  }
}

/** Call once on app start. Keeps the first touch for 30 days. */
export function captureAttribution(): void {
  if (typeof window === 'undefined') return
  try {
    const existing = getAttribution()
    const params = new URLSearchParams(window.location.search)
    const utmSource = params.get('utm_source')
    // A new tagged link overrides; otherwise keep the first touch
    if (existing && !utmSource) return

    const source = (utmSource || referrerSource(document.referrer)).slice(0, 40)
    if (!source) return

    const data: Attribution = {
      source,
      medium: (params.get('utm_medium') || '').slice(0, 40),
      campaign: (params.get('utm_campaign') || '').slice(0, 60),
      landingPage: window.location.pathname.slice(0, 120),
      capturedAt: Date.now(),
    }
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    // storage unavailable: ignore
  }
}

export function getAttribution(): Attribution | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as Attribution
    if (!data?.capturedAt || Date.now() - data.capturedAt > TTL_MS) return null
    return data
  } catch {
    return null
  }
}

/** Funnel events (show in Vercel Analytics → Events on plans that support custom events). */
export function trackEvent(name: 'checkout_open' | 'checkout_start' | 'purchase', props: Record<string, string | number> = {}) {
  try {
    const a = getAttribution()
    track(name, { ...props, source: a?.source || 'direct' })
  } catch {
    // analytics unavailable: ignore
  }
}
