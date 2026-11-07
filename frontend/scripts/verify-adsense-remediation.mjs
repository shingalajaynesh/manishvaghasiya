import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '../..')
const frontendDir = path.resolve(__dirname, '..')

let failures = []
let successes = []

function assert(condition, message) {
  if (condition) {
    successes.push(message)
    console.log(`  ✓ ${message}`)
  } else {
    failures.push(message)
    console.error(`  ❌ FAILED: ${message}`)
  }
}

console.log('\n--- 1. AUDITING ADSENSE OWNERSHIP MODE IN INDEX.HTML ---')
const indexHtmlPath = path.join(frontendDir, 'index.html')
const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8')
const metaMatches = (indexHtml.match(/<meta[^>]*name=["']google-adsense-account["'][^>]*content=["']ca-pub-6303291083449043["']/gi) || []).length
const pageadMatches = (indexHtml.match(/pagead2\.googlesyndication\.com/gi) || []).length
const adsbygoogleMatches = (indexHtml.match(/adsbygoogle\.js/gi) || []).length
const insMatches = (indexHtml.match(/<ins[^>]*class=["'][^"']*adsbygoogle[^"']*["']/gi) || []).length

assert(metaMatches === 1, `Exact 1 google-adsense-account meta tag present (found ${metaMatches})`)
assert(pageadMatches === 0, `Active pagead2.googlesyndication.com script removed (found ${pageadMatches})`)
assert(adsbygoogleMatches === 0, `Runtime adsbygoogle.js removed (found ${adsbygoogleMatches})`)
assert(insMatches === 0, `No active ad slot <ins class="adsbygoogle"> found in index.html (found ${insMatches})`)

console.log('\n--- 2. AUDITING ADS.TXT INTEGRITY ---')
const adsTxtPath = path.join(frontendDir, 'public/ads.txt')
assert(fs.existsSync(adsTxtPath), 'public/ads.txt exists')
if (fs.existsSync(adsTxtPath)) {
  const adsTxt = fs.readFileSync(adsTxtPath, 'utf8').trim()
  assert(adsTxt === 'google.com, pub-6303291083449043, DIRECT, f08c47fec0942fa0', `ads.txt exact valid record verified: "${adsTxt}"`)
}

console.log('\n--- 3. AUDITING EDITORIAL ARTICLES & CANONICAL INVENTORY ---')
const editorialPath = path.join(frontendDir, 'src/content/editorial.ts')
const editorialSrc = fs.readFileSync(editorialPath, 'utf8')

// Parse articles
const matchArticles = editorialSrc.match(/export const articles:\s*ArticleSummary\[\]\s*=\s*(\[[\s\S]*?\n\]);?\s*export const topicHubs/)
assert(!!matchArticles, 'Successfully parsed articles array from editorial.ts')
if (matchArticles) {
  const cleaned = matchArticles[1].replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  const articles = new Function(`return ${cleaned}`)()
  assert(articles.length === 14, `Canonical article count is exactly 14 (found ${articles.length})`)

  const slugs = articles.map(a => a.slug)
  assert(!slugs.includes('building-emotional-intelligence-in-children'), 'Thin draft "building-emotional-intelligence-in-children" removed')
  assert(!slugs.includes('mother-child-emotional-bonding-habits'), 'Thin draft "mother-child-emotional-bonding-habits" removed')
  assert(!slugs.includes('mastering-time-management-for-board-exams'), 'Thin draft "mastering-time-management-for-board-exams" removed')
  assert(!slugs.includes('mindset-shift-from-fear-to-growth'), 'Thin draft "mindset-shift-from-fear-to-growth" removed')
  assert(!slugs.includes('what-15-years-of-parent-teen-counseling-taught-me'), 'Outdated counseling slug removed from active articles')
  assert(slugs.includes('what-years-of-guiding-parents-and-teenagers-taught-me'), 'Renamed guidance slug "what-years-of-guiding-parents-and-teenagers-taught-me" present')

  // Check Category D de-templating
  const syntheticPhrases = [
    'The Mutual Respect Reconciliation Matrix',
    'The No-Comparison Emotional Protection Shield',
    'The 4-Step Career Clarity Compass',
    'The 72-Hour Pre-Board Protocol',
    'The Consistency Playbook',
    'The Bounce-Back Mindset',
    'The 3-Minute Circuit Breaker'
  ]
  syntheticPhrases.forEach(phrase => {
    assert(!editorialSrc.includes(phrase), `Synthetic framework label removed: "${phrase}"`)
  })
}

console.log('\n--- 4. AUDITING UNSUPPORTED SOCIAL PROOF SITE-WIDE ---')
const srcDir = path.join(frontendDir, 'src')
function scanDir(dir, forbidden, hits = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      scanDir(full, forbidden, hits)
    } else if (entry.isFile() && /\.(tsx|ts|html)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8')
      for (const pattern of forbidden) {
        if (pattern.test(content)) {
          hits.push({ file: path.relative(rootDir, full), pattern: pattern.toString() })
        }
      }
    }
  }
  return hits
}

const forbiddenSocialProof = [/4\.9\s*\/\s*5/i, /35[,.]?000\+\s*Readers/i]
const socialProofHits = scanDir(srcDir, forbiddenSocialProof)
assert(socialProofHits.length === 0, `Zero occurrences of unverified "4.9 / 5" or "35,000+ Readers" found (hits: ${JSON.stringify(socialProofHits)})`)

console.log('\n--- 5. AUDITING FAKE REVIEWS & CITATIONS ---')
const fakeNames = [/Prakash Patel/i, /પ્રકાશ પટેલ/, /Jayesh Shah/i, /જયેશ શાહ/, /Bhavnaben Vaghela/i, /ભાવનાબેન વાઘેલા/]
const fakeReviewHits = scanDir(srcDir, fakeNames)
assert(fakeReviewHits.length === 0, `Zero unverified testimonials or fake names found in src (hits: ${JSON.stringify(fakeReviewHits)})`)

console.log('\n--- 6. AUDITING ACCURATE BOOK PAGE COUNTS & FLAT PRICING ---')
const falsePageCounts = [/250\+\s*Pages/i, /526\+\s*Total/i, /525\+\s*pages/i]
const pageCountHits = scanDir(srcDir, falsePageCounts)
assert(pageCountHits.length === 0, `Zero references to inflated 250+ / 526+ page counts found (hits: ${JSON.stringify(pageCountHits)})`)

const fakeDiscounts = [/SAVE 65%/i, /₹998/i, /60%\s*OFF/i]
const discountHits = scanDir(srcDir, fakeDiscounts)
assert(discountHits.length === 0, `Zero references to fake crossed-out prices or discount tags (₹998, 60% OFF, SAVE 65%) found (hits: ${JSON.stringify(discountHits)})`)

console.log('\n--- 7. AUDITING SITEMAP CANONICAL URLS ---')
const sitemapPath = path.join(frontendDir, 'public/sitemap.xml')
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8')
const sitemapUrls = (sitemapXml.match(/<loc>(.*?)<\/loc>/g) || []).map(u => u.replace(/<\/?loc>/g, ''))
assert(sitemapUrls.length === 37, `Sitemap has exactly 37 canonical URLs including dedicated books (found ${sitemapUrls.length})`)
assert(!sitemapUrls.some(u => u.includes('what-15-years-of-parent-teen-counseling-taught-me')), 'Old counseling slug absent from sitemap')
assert(sitemapUrls.some(u => u.includes('what-years-of-guiding-parents-and-teenagers-taught-me')), 'New guidance slug present in sitemap')
assert(!sitemapUrls.some(u => u.includes('student-confidence-starter-guide')), 'Lead magnet absent from sitemap')

console.log('\n--- 8. AUDITING PERMANENT 301/308 REDIRECT CONFIGURATION ---')
const vercelPath = path.join(rootDir, 'vercel.json')
const vercelConfig = JSON.parse(fs.readFileSync(vercelPath, 'utf8'))
const redirects = vercelConfig.redirects || []

const requiredRedirects = [
  { from: '/blog/what-15-years-of-parent-teen-counseling-taught-me', to: '/blog/what-years-of-guiding-parents-and-teenagers-taught-me' },
  { from: '/blog/how-parents-can-better-understand-teenagers', to: '/blog/what-years-of-guiding-parents-and-teenagers-taught-me' },
  { from: '/blog/parent-teen-communication-rules', to: '/blog/what-years-of-guiding-parents-and-teenagers-taught-me' },
  { from: '/blog/building-emotional-intelligence-in-children', to: '/blog/common-parenting-mistakes-in-indian-homes' },
  { from: '/blog/mother-child-emotional-bonding-habits', to: '/blog/what-years-of-guiding-parents-and-teenagers-taught-me' },
  { from: '/blog/mastering-time-management-for-board-exams', to: '/blog/daily-habits-of-highly-focused-students' },
  { from: '/blog/mindset-shift-from-fear-to-growth', to: '/blog/handling-failure-in-business-and-career' },
  { from: '/resources/student-confidence-starter-guide', to: '/topics/students-and-career-guidance' },
  { from: '/resources/student-confidence-starter-guide/thank-you', to: '/topics/students-and-career-guidance' }
]

requiredRedirects.forEach(req => {
  const found = redirects.find(r => r.source === req.from && r.destination === req.to && r.permanent === true)
  assert(!!found, `Vercel permanent redirect exists: ${req.from} -> ${req.to}`)
})

console.log('\n=============================================')
console.log(`TOTAL AUDIT CHECKS: ${successes.length + failures.length}`)
console.log(`SUCCESSES: ${successes.length}`)
console.log(`FAILURES: ${failures.length}`)
if (failures.length > 0) {
  console.error('\n❌ REMEDIATION AUDIT DETECTED FAILURES. FIX BEFORE PROCEEDING.')
  process.exit(1)
} else {
  console.log('\n🎉 ALL 100% OF REMEDIATION CHECKS PASSED DETERMINISTICALLY!')
  process.exit(0)
}

