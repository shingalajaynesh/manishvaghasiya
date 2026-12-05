import { routePaths } from '../../content/routes'

/**
 * Routes explicitly allowed to display Google AdSense ads.
 * Default is FALSE for all unlisted, transactional, private, form, or utility routes.
 */
export const ADS_ALLOWED_ROUTES: string[] = [
  // Ads only on reading/content pages. The homepage, About and the e-book store
  // stay ad-free so ads never pull a buyer away from a ₹199 sale.
  // Photos and Videos are left out: ads on pages that are mostly images or
  // embeds count as "ads on screens without publisher content" for AdSense.
  routePaths.blog,
  routePaths.topics,
]

/**
 * Dynamic route prefix rules allowed for ads
 */
export const ADS_ALLOWED_PREFIXES: string[] = [
  '/blog/',
  '/topics/',
]

/**
 * Routes explicitly forbidden from showing ads under Google AdSense policies:
 * - Login, signup, account pages
 * - Legal policies / disclaimers
 * - Contact forms & thank-you pages
 * - Private dashboards or admin screens
 */
export const ADS_FORBIDDEN_ROUTES: string[] = [
  routePaths.contact,
  routePaths.studentGuide,
  routePaths.studentGuideThanks,
  routePaths.privacy,
  routePaths.terms,
  routePaths.refund,
  routePaths.cookies,
  routePaths.editorial,
  routePaths.corrections,
  routePaths.adDisclosure,
  routePaths.affiliateDisclosure,
  routePaths.dashboard,
  '/1908/admin',
  '/admin-portal-v1908',
  '/sign-in',
  '/sign-up',
]

export function isAdEligibleRoute(pathname: string): boolean {
  const cleanPath = pathname.split('?')[0].split('#')[0]

  // Check explicit forbidden list first
  if (ADS_FORBIDDEN_ROUTES.some((route) => cleanPath === route || cleanPath.endsWith('/thank-you'))) {
    return false
  }

  // Check exact allowed list
  if (ADS_ALLOWED_ROUTES.includes(cleanPath)) {
    return true
  }

  // Check allowed prefix rules (e.g. /blog/article-slug)
  if (ADS_ALLOWED_PREFIXES.some((prefix) => cleanPath.startsWith(prefix))) {
    return true
  }

  // Default to FALSE for unknown routes
  return false
}
