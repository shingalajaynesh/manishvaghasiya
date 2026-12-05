/**
 * Google AdSense setup.
 *
 * - The AdSense script is loaded only on ad-eligible content routes
 *   (see adEligibility.ts), never on the store, checkout, reader or legal pages.
 * - Ad units only render when a real numeric slot ID is configured in the
 *   environment. Create the units in AdSense → Ads → By ad unit, then set:
 *     VITE_ADSENSE_SLOT_ARTICLE_TOP, VITE_ADSENSE_SLOT_ARTICLE_MIDDLE,
 *     VITE_ADSENSE_SLOT_ARTICLE_BOTTOM, VITE_ADSENSE_SLOT_LISTING
 * - Set VITE_ADSENSE_ENABLED=false to switch everything off.
 */

export const ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT || 'ca-pub-6303291083449043'

export const ADSENSE_ENABLED = import.meta.env.VITE_ADSENSE_ENABLED !== 'false'

export type AdPlacement = 'article-top' | 'article-middle' | 'article-bottom' | 'listing'

const SLOT_IDS: Record<AdPlacement, string | undefined> = {
  'article-top': import.meta.env.VITE_ADSENSE_SLOT_ARTICLE_TOP,
  'article-middle': import.meta.env.VITE_ADSENSE_SLOT_ARTICLE_MIDDLE,
  'article-bottom': import.meta.env.VITE_ADSENSE_SLOT_ARTICLE_BOTTOM,
  listing: import.meta.env.VITE_ADSENSE_SLOT_LISTING,
}

/** Returns the numeric AdSense slot ID for a placement, or null if not configured. */
export function getAdSlotId(placement: AdPlacement): string | null {
  const id = (SLOT_IDS[placement] || '').trim()
  return /^\d{6,}$/.test(id) ? id : null
}

const SCRIPT_ID = 'adsbygoogle-js'

/** Injects the AdSense script once. Safe to call repeatedly. */
export function loadAdSenseScript(): void {
  if (!ADSENSE_ENABLED || typeof document === 'undefined') return
  if (document.getElementById(SCRIPT_ID)) return

  const script = document.createElement('script')
  script.id = SCRIPT_ID
  script.async = true
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`
  script.crossOrigin = 'anonymous'
  document.head.appendChild(script)
}
