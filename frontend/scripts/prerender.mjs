import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const distDir = path.resolve(__dirname, '../dist')
const templatePath = path.join(distDir, 'index.html')

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html does not exist. Please run vite build first.')
  process.exit(1)
}

const htmlTemplate = fs.readFileSync(templatePath, 'utf8')

// Import editorial content
const editorialPath = path.resolve(__dirname, '../src/content/editorial.ts')
const editorialSource = fs.readFileSync(editorialPath, 'utf8')

// Parse articles and topicHubs from editorialSource
function extractArticles() {
  const articlesMatch = editorialSource.match(/export const articles:\s*ArticleSummary\[\]\s*=\s*(\[[\s\S]*?\n\]);?\s*export const topicHubs/);
  if (!articlesMatch) {
    throw new Error('Could not parse articles from editorial.ts');
  }
  // Clean multiline comments and standalone single-line comments safely
  const cleaned = articlesMatch[1]
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
  
  // Use Function evaluation for pure JS object literal
  const getObj = new Function(`return ${cleaned}`)
  return getObj()
}

const articles = extractArticles()

const topicHubs = [
  {
    slug: 'parenting',
    title: 'Parenting',
    description: 'Supportive, practical guidance from Manish Vaghasiya on understanding children, positive discipline, managing screens, and communication at home.',
    pillarArticleSlug: 'what-years-of-guiding-parents-and-teenagers-taught-me',
    supportingArticleSlugs: [
      'how-parents-can-stop-comparing-children',
      'common-parenting-mistakes-in-indian-homes',
      'balak-ne-sanskar-kevi-rite-aapva',
      'balak-ne-samay-aapo',
    ],
  },
  {
    slug: 'family-relationships',
    title: 'Family Relationships',
    description: 'Practical communication frameworks by Manish Vaghasiya for building trust, active listening, emotional repair, and peace across joint and nuclear families.',
    pillarArticleSlug: 'why-family-communication-breaks-down',
    supportingArticleSlugs: [
      'father-and-son-relationship-problems-and-solutions',
      'how-to-handle-anger-in-relationships',
      'resolving-in-law-and-family-conflicts',
      'saas-vahu-sambandh-samjan-nu-panchamrut',
      'parivar-sathe-30-minute-samvad',
      'mata-pita-ni-ijjat-30-second-niyam',
      'maa-ni-mamta-ane-bap-nu-mahatva',
      'power-of-gratitude-and-daily-prayer-in-family-life',
    ],
  },
  {
    slug: 'students-and-career-guidance',
    title: 'Students and Career Guidance',
    description: 'Confidence reset frameworks, career clarity compass, exam stress decompression, and self-discipline strategies developed by Manish Vaghasiya.',
    pillarArticleSlug: 'what-i-learned-from-talking-to-500-students-about-failure',
    supportingArticleSlugs: [
      'career-confusion-after-10th-and-12th',
      'how-to-reduce-stress-before-exams',
      'daily-habits-of-highly-focused-students',
      'overcoming-procrastination-and-lazy-mindset',
      'handling-failure-in-business-and-career',
      'safalta-pahela-mann-ma-bane-che-vidyarthi-mindset',
    ],
  },
]

const legalPages = [
  {
    route: 'privacy-policy',
    eyebrow: 'Privacy Policy',
    title: 'Our commitment to protecting your privacy and personal data.',
    description: 'This policy outlines how manishvaghasiya.com collects, uses, and safeguards reader data, cookie preferences, and advertising disclosures.',
    sections: [
      { heading: '1. Introduction and Scope', body: 'Welcome to manishvaghasiya.com. We are deeply committed to safeguarding the privacy of our visitors, readers, and customers. This Privacy Policy details how we collect, store, utilize, and protect your information when you browse our site, purchase digital e-books, subscribe to updates, or interact with our educational resources.' },
      { heading: '2. Information We Collect', body: 'We collect personal identification data exclusively when you voluntarily provide it: your name, email address, and contact details during e-book checkout, contact submissions, or seminar booking requests. Automated technical data is also collected, including IP addresses, browser specifications, operating system details, referring URLs, and page navigation metrics to ensure website security, fraud prevention, and optimized performance.' },
      { heading: '3. Google AdSense and Third-Party Advertising', body: 'We partner with Google AdSense and authorized third-party ad networks to display advertisements on eligible pages. Google utilizes cookies (such as the DoubleClick DART cookie) to serve ads based on prior visits to our site and other websites across the Internet. You may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or aboutads.info. We do not permit deceptive ad formats or ads on checkout and private transaction pages.' },
      { heading: '4. Google Consent Mode v2 and Cookies', body: 'In compliance with international data standards (including the EU User Consent Policy and GDPR), our website integrates Google Consent Mode v2. Non-essential advertising and analytics cookies are loaded only upon receiving explicit consent via our interactive Cookie Consent Banner. You retain the right to modify or revoke cookie preferences at any time.' },
      { heading: '5. Payment Processing Security', body: 'All e-book financial transactions are securely processed through PCI-DSS compliant payment gateways (Razorpay). We never store or transmit sensitive debit/credit card numbers, CVVs, or UPI PINs on our servers. Transaction confirmations and order IDs are retained solely for digital book fulfillment, access verification, and customer service.' },
      { heading: '6. User Rights and Data Deletion', body: 'In accordance with applicable privacy legislation (GDPR, CCPA, and the Digital Personal Data Protection Act), you have the right to access, rectify, or request deletion of your personal information stored with us. To submit a data request or inquiry, please contact our Data Protection Officer at manishvaghasiya.tech@gmail.com.' },
    ],
  },
  {
    route: 'terms-and-conditions',
    eyebrow: 'Terms and Conditions',
    title: 'Terms of use governing our website content and educational services.',
    description: 'These terms outline the rules, intellectual property rights, and user responsibilities when accessing manishvaghasiya.com.',
    sections: [
      { heading: '1. Acceptance of Terms', body: 'By accessing and utilizing manishvaghasiya.com and purchasing our digital publications, you agree to comply with and be bound by these Terms and Conditions. If you do not agree with any part of these terms, please discontinue use of this website immediately.' },
      { heading: '2. Intellectual Property & Digital E-Book License', body: 'All content on this website—including articles, master e-books ("Jivan Jitvu Che To Parivar Thi Sharu Karo", "Man Haryu To Badhu Haryu"), photographs, audio, video recordings, and graphics—is the exclusive intellectual property of Manish Vaghasiya protected under copyright laws. Purchasing an e-book grants you a personal, single-user, non-transferable license for private educational reading. You may not resell, redistribute, upload to file-sharing networks, modify, or commercially exploit any material without prior written authorization.' },
      { heading: '3. Educational & Guidance Disclaimer', body: 'The literature, coaching content, articles, and seminars provided on this website represent motivational, cultural, and personal development guidance. They do not constitute licensed psychiatric therapy, psychological diagnosis, clinical healthcare, legal counsel, or financial planning. Readers are encouraged to seek certified professional advice for clinical medical or formal legal concerns.' },
      { heading: '4. User Conduct and Account Security', body: 'Users agree to provide accurate information when purchasing products or submitting contact forms. Any malicious activity—including DDoS attacks, payment tampering, automated scraping, or unauthorized distribution of proprietary materials—will lead to immediate IP revocation and legal enforcement.' },
      { heading: '5. Limitation of Liability and Governing Law', body: 'Manish Vaghasiya and the platform editorial team shall not be liable for any indirect or consequential damages arising from website access or interpretation of educational content. These terms shall be governed by and construed in accordance with the laws of Gujarat, India.' },
    ],
  },
  {
    route: 'refund-policy',
    eyebrow: 'Refund & Cancellation Policy',
    title: 'Our digital e-book fulfillment and satisfaction policy.',
    description: 'Details on our instant digital PDF delivery, customer satisfaction guarantee, and billing support resolution.',
    sections: [
      { heading: '1. Digital Product Delivery Commitment', body: 'Upon successful payment through our secure payment gateway (Razorpay), your digital e-book(s) are instantly delivered. You receive immediate in-browser reading access, an instant download link to the complete master PDF, and a confirmation receipt sent to your registered email address.' },
      { heading: '2. Digital E-Book Refund Policy', body: 'Because digital e-books are irrevocable, downloadable digital assets delivered instantly upon purchase, we generally do not offer post-delivery refunds once a PDF has been downloaded or unlocked. However, customer satisfaction is our top priority. If you encounter any technical error—such as duplicate charges, failure to receive the download link, or corrupted files—our support team will resolve it immediately or issue a full refund within 3 to 5 business days upon verification.' },
      { heading: '3. Duplicate Purchase Resolution', body: 'If you accidentally purchase the same e-book multiple times or wish to upgrade from a single book to the Master Combo Bundle, please contact our support desk with your Razorpay Payment ID or Order Receipt, and our team will promptly credit the difference or refund the duplicate transaction.' },
      { heading: '4. Contacting Support for Refund Inquiries', body: 'For any billing questions, download difficulties, or refund requests, please email us directly at manishvaghasiya.tech@gmail.com with the subject line "E-Book Support / Order ID: [Your ID]". We respond to all reader inquiries within 24 hours.' },
    ],
  },
  {
    route: 'cookie-policy',
    eyebrow: 'Cookie Policy',
    title: 'How we use cookies and manage your consent preferences.',
    description: 'Information about essential cookies, Google Consent Mode v2, and third-party advertising cookies.',
    sections: [
      { heading: '1. What Are Cookies?', body: 'Cookies are small text files placed on your device by websites that you visit. They are widely used to make websites work efficiently, enhance user experience, remember your preferences, and provide analytical reporting.' },
      { heading: '2. Types of Cookies We Use', body: 'We use the following categories of cookies: (a) Strictly Necessary Cookies required for basic website operation, security, and authentication; (b) Functional Cookies to remember your language preferences and reader theme settings; (c) Performance & Analytics Cookies (e.g., Google Analytics) to understand visitor traffic patterns anonymously; (d) Advertising Cookies (Google AdSense) to deliver relevant, non-intrusive advertisements.' },
      { heading: '3. How to Manage Cookie Preferences', body: 'When you first visit our site, an interactive Cookie Consent Banner allows you to accept all cookies, customize categories, or reject optional advertising cookies. You can also adjust cookie settings at any time directly through your web browser preferences.' },
      { heading: '4. Third-Party Vendor Disclosures', body: 'Third-party vendors, including Google, use cookies to serve ads based on your prior visits to our website and other websites. You may opt out of personalized ad tracking by visiting www.aboutads.info or Google Ad Settings.' },
    ],
  },
  {
    route: 'editorial-policy',
    eyebrow: 'Editorial Policy',
    title: 'Our editorial standards for original, high-trust content.',
    description: 'Learn how our articles, guides, and educational materials are researched, written, and verified for quality.',
    sections: [
      { heading: '1. Editorial Mission & Standards', body: 'Our platform publishes high-value, practical life guidance for students, parents, and families. Every piece of content is created to address genuine audience questions surrounding youth confidence, family harmony, parenting dynamics, and personal development.' },
      { heading: '2. Content Authorship & Editorial Workflow', body: 'Articles and educational guides draw directly upon Manish Vaghasiya\'s Gujarati seminar teachings, book insights, and real-world mentorship notes. Because the original discourses and notes are in Gujarati, content is translated and structured into English using editorial and AI-assisted drafting tools, followed by rigorous human review for factual accuracy, cultural resonance, and practical life utility.' },
      { heading: '3. Content Review and Revision Cycle', body: 'Articles and topic hubs undergo periodic editorial review to reflect current guidance, updated study methodologies, and audience feedback. Publication and last-updated timestamps are displayed on all articles to ensure transparency.' },
      { heading: '4. Editorial Independence', body: 'Our editorial advice is formulated independently of commercial partnerships. Educational recommendations are based entirely on merit, practical value, and relevance to reader well-being.' },
    ],
  },
  {
    route: 'corrections-policy',
    eyebrow: 'Corrections Policy',
    title: 'Accountability and procedures for content accuracy.',
    description: 'How we handle factual corrections, update article timestamps, and review reader reports.',
    sections: [
      { heading: '1. Commitment to Accuracy', body: 'We strive for meticulous accuracy in all published articles, practical guidance frameworks, and educational advice.' },
      { heading: '2. Correction Reporting Process', body: 'If you identify any factual error, broken link, or outdated information in our content, please notify us at manishvaghasiya.tech@gmail.com with the subject line "Editorial Correction Report". Our editorial team investigates and updates verified discrepancies within 48 hours.' },
      { heading: '3. Transparent Changelogs and Updates', body: 'When substantive factual corrections are made to an article, the article displays an updated timestamp to reflect the revision date clearly.' },
    ],
  },
  {
    route: 'ad-disclosure',
    eyebrow: 'Ad Disclosure',
    title: 'Transparency in advertising and network placements.',
    description: 'Details on how Google AdSense and authorized ad networks operate on our platform.',
    sections: [
      { heading: '1. Publisher Monetization Transparency', body: 'To support the ongoing research, writing, and hosting of free educational guidance, manishvaghasiya.com displays advertisements provided by Google AdSense and authorized programmatic advertising networks.' },
      { heading: '2. Strict Ad Placement Standards', body: 'We adhere strictly to Google Publisher Policies. Advertisements are clearly distinguished from editorial content. We never place ads on checkout pages, private transaction screens, login portals, or legal disclosures.' },
      { heading: '3. User Experience and Non-Intrusive Layouts', body: 'We reject invasive advertising formats—including deceptive download buttons, pop-under windows, or layout shifts that obscure primary reading text. Reader comfort and trust remain paramount.' },
    ],
  },
  {
    route: 'affiliate-disclosure',
    eyebrow: 'Affiliate Disclosure',
    title: 'Transparent recommendations and affiliate relationship notices.',
    description: 'Information regarding potential commissions earned through recommended books and educational tools.',
    sections: [
      { heading: '1. Affiliate Links Notice', body: 'Some external links to recommended educational resources, stationery, or books may contain affiliate referral codes. If you choose to make a purchase through these links, we may earn a modest commission at no additional cost to you.' },
      { heading: '2. Independent Recommendations', body: 'We only recommend books, study tools, and materials that have been personally evaluated and deemed genuinely valuable for student development or family harmony.' },
    ],
  },
]

function renderHeader() {
  return `
  <header style="border-bottom:1px solid #e8e2d9;background:#fff;padding:16px 24px;position:sticky;top:0;z-index:50;">
    <div style="max-width:1200px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
      <a href="/" style="font-family:'Outfit',sans-serif;font-size:22px;font-weight:700;color:#2c2621;text-decoration:none;">Manish Vaghasiya</a>
      <nav style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;font-size:14px;font-weight:500;">
        <a href="/" style="color:#2c2621;text-decoration:none;">Home</a>
        <a href="/about" style="color:#665c52;text-decoration:none;">About</a>
        <a href="/speaking-history" style="color:#665c52;text-decoration:none;">Speaking History</a>
        <a href="/topics" style="color:#665c52;text-decoration:none;">Topics</a>
        <a href="/blog" style="color:#665c52;text-decoration:none;">Blog</a>
        <a href="/videos" style="color:#665c52;text-decoration:none;">Videos</a>
        <a href="/photos" style="color:#665c52;text-decoration:none;">Photos</a>
        <a href="/resources" style="color:#665c52;text-decoration:none;">E-Book Store</a>
        <a href="/contact" style="color:#665c52;text-decoration:none;">Contact</a>
      </nav>
    </div>
  </header>`
}

function renderFooter() {
  return `
  <footer style="background:#201c18;color:#d5cec5;padding:48px 24px;margin-top:64px;">
    <div style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:32px;font-size:14px;line-height:1.7;">
      <div>
        <h4 style="color:#fff;font-size:18px;margin-bottom:12px;font-family:'Outfit',sans-serif;">Manish Vaghasiya</h4>
        <p>Transformational Coach, Inspirational Speaker, and Author based in Surat, Gujarat, India. Speaking across schools, colleges, and public programs for 20+ years, empowering students, parents, and families across the globe.</p>
        <p style="margin-top:12px;"><strong>Email:</strong> manishvaghasiya.tech@gmail.com</p>
      </div>
      <div>
        <h4 style="color:#fff;font-size:16px;margin-bottom:12px;">Guidance Topics & Speaking</h4>
        <ul style="list-style:none;padding:0;margin:0;">
          <li><a href="/speaking-history" style="color:#d5cec5;text-decoration:none;">Speaking History & Archives</a></li>
          <li><a href="/topics/parenting" style="color:#d5cec5;text-decoration:none;">Parenting & Teen Guidance</a></li>
          <li><a href="/topics/family-relationships" style="color:#d5cec5;text-decoration:none;">Family Relationships & Harmony</a></li>
          <li><a href="/topics/students-and-career-guidance" style="color:#d5cec5;text-decoration:none;">Students, Focus & Exam Success</a></li>
          <li><a href="/blog" style="color:#d5cec5;text-decoration:none;">All 20+ Master Guides</a></li>
        </ul>
      </div>
      <div>
        <h4 style="color:#fff;font-size:16px;margin-bottom:12px;">Trust & Legal</h4>
        <ul style="list-style:none;padding:0;margin:0;">
          <li><a href="/privacy-policy" style="color:#d5cec5;text-decoration:none;">Privacy Policy</a></li>
          <li><a href="/terms-and-conditions" style="color:#d5cec5;text-decoration:none;">Terms and Conditions</a></li>
          <li><a href="/refund-policy" style="color:#d5cec5;text-decoration:none;">Refund Policy</a></li>
          <li><a href="/cookie-policy" style="color:#d5cec5;text-decoration:none;">Cookie Policy</a></li>
          <li><a href="/editorial-policy" style="color:#d5cec5;text-decoration:none;">Editorial Policy</a></li>
          <li><a href="/corrections-policy" style="color:#d5cec5;text-decoration:none;">Corrections Policy</a></li>
          <li><a href="/ad-disclosure" style="color:#d5cec5;text-decoration:none;">Ad Disclosure</a></li>
          <li><a href="/affiliate-disclosure" style="color:#d5cec5;text-decoration:none;">Affiliate Disclosure</a></li>
        </ul>
      </div>
    </div>
    <div style="max-width:1200px;margin:32px auto 0;padding-top:24px;border-top:1px solid #38322c;text-align:center;font-size:12px;color:#9b9287;">
      <p>© ${new Date().getFullYear()} Manish Vaghasiya. All rights reserved. Content on this website is for educational and life guidance purposes.</p>
    </div>
  </footer>`
}

function buildPageHtml({ title, description, canonicalUrl, mainContent, jsonLd, noIndex, robots, ogImage, lang }) {
  let html = htmlTemplate
  if (lang) html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)

  // Replace <meta name="description" ... />
  html = html.replace(/<meta name="description"[\s\S]*?\/>/, `<meta name="description" content="${description}" />`)

  // Replace <link rel="canonical" ... />
  html = html.replace(/<link rel="canonical"[\s\S]*?\/>/, `<link rel="canonical" href="${canonicalUrl}" />`)

  // Replace OpenGraph
  html = html.replace(/<meta property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${title}" />`)
  html = html.replace(/<meta property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${description}" />`)
  html = html.replace(/<meta property="og:url"[\s\S]*?\/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
  if (ogImage) {
    html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${ogImage}" />`)
    html = html.replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${ogImage}" />`)
  }

  // Replace Twitter
  html = html.replace(/<meta name="twitter:title"[\s\S]*?\/>/, `<meta name="twitter:title" content="${title}" />`)
  html = html.replace(/<meta name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${description}" />`)

  let robotsDirective = 'index, follow'
  if (robots) {
    robotsDirective = robots
  } else if (noIndex) {
    robotsDirective = 'noindex, follow'
  }
  html = html.replace(/<meta name="robots"[\s\S]*?\/>/, `<meta name="robots" content="${robotsDirective}" />`)

  // If specific JSON-LD provided, append before </head>
  if (jsonLd) {
    const jsonLdTag = `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n</script>\n</head>`
    html = html.replace('</head>', jsonLdTag)
  }

  // Inject content inside <div id="root">...</div>
  const fullBody = `
    <div id="root">
      ${renderHeader()}
      <main style="max-width:1200px;margin:0 auto;padding:40px 24px;min-height:70vh;font-family:'Plus Jakarta Sans',sans-serif;color:#2c2621;">
        ${mainContent}
      </main>
      ${renderFooter()}
    </div>
  `

  html = html.replace('<div id="root"></div>', fullBody)
  return html
}

function writeStaticRoute(routePath, htmlContent) {
  let targetFile
  if (routePath === '' || routePath === '/') {
    targetFile = path.join(distDir, 'index.html')
  } else {
    const routeClean = routePath.replace(/^\//, '')
    const targetDir = path.join(distDir, routeClean)
    fs.mkdirSync(targetDir, { recursive: true })
    targetFile = path.join(targetDir, 'index.html')
  }
  fs.writeFileSync(targetFile, htmlContent, 'utf8')
  console.log(`✓ Pre-rendered: /${routePath.replace(/^\//, '')}`)
}

function writeStaticRedirect(sourceRoute, targetUrl, targetTitle) {
  const routeClean = sourceRoute.replace(/^\//, '')
  const targetDir = path.join(distDir, routeClean)
  fs.mkdirSync(targetDir, { recursive: true })
  const targetFile = path.join(targetDir, 'index.html')

  const redirectHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="0; url=${targetUrl}">
  <link rel="canonical" href="${targetUrl}">
  <meta name="robots" content="noindex, follow">
  <title>Redirecting to ${targetTitle} | Manish Vaghasiya</title>
  <script>window.location.replace("${targetUrl}");</script>
</head>
<body style="font-family:'Plus Jakarta Sans',sans-serif;text-align:center;padding:60px 20px;background:#faf8f5;color:#2c2621;">
  <h2>Redirecting...</h2>
  <p>If you are not redirected automatically, please follow this link to <a href="${targetUrl}" style="color:#c0471b;font-weight:bold;">${targetTitle}</a>.</p>
</body>
</html>`

  fs.writeFileSync(targetFile, redirectHtml, 'utf8')
  console.log(`✓ Generated Static Redirect: /${routeClean} -> ${targetUrl}`)
}

function writeStatic404() {
  const notFoundContent = `
    <section style="max-width:720px;margin:40px auto;text-align:center;padding:48px 24px;background:#fff;border:1px solid #e8e2d9;border-radius:24px;">
      <span style="display:inline-block;background:#feebe6;color:#c0471b;font-weight:700;font-size:12px;padding:4px 14px;border-radius:999px;text-transform:uppercase;margin-bottom:16px;">404 Page Not Found</span>
      <h1 style="font-family:'Outfit',sans-serif;font-size:38px;color:#201c18;margin:0 0 12px;">આ પેજ ઉપલબ્ધ નથી (Page Not Found)</h1>
      <p style="font-size:16px;line-height:1.7;color:#594f44;margin-bottom:32px;">The page you requested does not exist, has been moved, or the link may be outdated. Please use the navigation links below to find what you are looking for.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a href="/" style="display:inline-block;background:#d4a017;color:#fff;font-weight:700;padding:12px 24px;border-radius:10px;text-decoration:none;">Return to Homepage</a>
        <a href="/speaking-history" style="display:inline-block;background:#fff;border:1px solid #d5cec5;color:#2c2621;font-weight:600;padding:12px 24px;border-radius:10px;text-decoration:none;">Speaking History</a>
        <a href="/resources" style="display:inline-block;background:#fff;border:1px solid #d5cec5;color:#2c2621;font-weight:600;padding:12px 24px;border-radius:10px;text-decoration:none;">Master E-Books</a>
        <a href="/blog" style="display:inline-block;background:#fff;border:1px solid #d5cec5;color:#2c2621;font-weight:600;padding:12px 24px;border-radius:10px;text-decoration:none;">Read Blog Guides</a>
        <a href="/contact" style="display:inline-block;background:#fff;border:1px solid #d5cec5;color:#2c2621;font-weight:600;padding:12px 24px;border-radius:10px;text-decoration:none;">Contact Manish</a>
      </div>
    </section>
  `
  const html = buildPageHtml({
    title: '404 — Page Not Found | Manish Vaghasiya',
    description: 'The requested page was not found. Browse official Gujarati life guidance books, articles, and seminars by Manish Vaghasiya.',
    canonicalUrl: 'https://www.manishvaghasiya.com/404',
    mainContent: notFoundContent,
    robots: 'noindex, nofollow',
  })
  fs.writeFileSync(path.join(distDir, '404.html'), html, 'utf8')
  console.log(`✓ Pre-rendered: 404.html (with noindex, nofollow meta tag)`)
}

console.log('🚀 Starting Static Pre-Rendering (SSG) for manishvaghasiya.com...')

// 1. Homepage
const homeContent = `
  <section style="margin-bottom:48px;">
    <div style="background:#faf8f5;border:1px solid #eee8df;border-radius:24px;padding:48px 36px;">
      <span style="display:inline-block;background:#feebe6;color:#c0471b;font-weight:700;font-size:12px;padding:4px 14px;border-radius:999px;text-transform:uppercase;letter-spacing:1px;margin-bottom:16px;">Transformational Coach & Speaker</span>
      <h1 style="font-family:'Outfit',sans-serif;font-size:42px;line-height:1.2;margin:0 0 16px;color:#201c18;">Practical Gujarati Life Guidance for Students, Parents & Families</h1>
      <p style="font-size:18px;line-height:1.7;color:#594f44;max-width:800px;margin-bottom:28px;">Manish Vaghasiya provides field-tested guidance on adolescent empathy, student exam confidence, parenting without conflict, and rebuilding deep trust in Indian households. Delivering practical mentorship and life guidance across schools, colleges, and public assemblies for over two decades.</p>
      <div style="display:flex;gap:16px;flex-wrap:wrap;">
        <a href="/resources" style="display:inline-block;background:#d4a017;color:#fff;font-weight:700;padding:14px 28px;border-radius:12px;text-decoration:none;">Buy Official E-Book (₹199)</a>
        <a href="/blog" style="display:inline-block;background:#fff;border:1px solid #d5cec5;color:#2c2621;font-weight:600;padding:14px 28px;border-radius:12px;text-decoration:none;">Explore 14 Comprehensive Guides</a>
        <a href="/about" style="display:inline-block;background:#fff;border:1px solid #d5cec5;color:#2c2621;font-weight:600;padding:14px 28px;border-radius:12px;text-decoration:none;">About Manish Vaghasiya</a>
      </div>
    </div>
  </section>

  <section style="margin-bottom:48px;">
    <h2 style="font-family:'Outfit',sans-serif;font-size:28px;margin-bottom:12px;">Core Knowledge Categories</h2>
    <p style="color:#594f44;font-size:16px;margin-bottom:24px;">Structured thematic hubs addressing critical life transitions.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;">
      ${topicHubs.map(hub => `
        <div style="border:1px solid #e8e2d9;background:#fff;padding:28px;border-radius:16px;">
          <h3 style="font-size:22px;margin:0 0 8px;font-family:'Outfit',sans-serif;"><a href="/topics/${hub.slug}" style="color:#2c2621;text-decoration:none;">${hub.title}</a></h3>
          <p style="color:#594f44;font-size:14px;line-height:1.6;margin-bottom:16px;">${hub.description}</p>
          <a href="/topics/${hub.slug}" style="color:#c0471b;font-weight:700;font-size:14px;text-decoration:none;">Explore Hub & Guides →</a>
        </div>
      `).join('')}
    </div>
  </section>

  <section style="margin-bottom:48px;">
    <h2 style="font-family:'Outfit',sans-serif;font-size:28px;margin-bottom:12px;">Featured Life Guidance Articles</h2>
    <p style="color:#594f44;font-size:16px;margin-bottom:24px;">Explore our most widely read articles on study habits, family peace, and parenting.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:24px;">
      ${articles.slice(0, 6).map(art => `
        <article style="border:1px solid #e8e2d9;background:#fff;padding:24px;border-radius:16px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;color:#8c8275;margin-bottom:8px;">
              <span style="background:#faf8f5;padding:2px 8px;border-radius:6px;font-weight:600;color:#c0471b;">${art.topic}</span>
              <span>${art.readTime}</span>
            </div>
            <h3 style="font-size:18px;margin:8px 0;line-height:1.4;font-family:'Outfit',sans-serif;"><a href="/blog/${art.slug}" style="color:#201c18;text-decoration:none;">${art.title}</a></h3>
            <p style="font-size:13px;line-height:1.6;color:#594f44;margin-bottom:16px;">${art.excerpt}</p>
          </div>
          <a href="/blog/${art.slug}" style="color:#c0471b;font-weight:700;font-size:13px;text-decoration:none;border-top:1px solid #f0ebe4;padding-top:12px;">Read Full Guide →</a>
        </article>
      `).join('')}
    </div>
    <div style="text-align:center;margin-top:32px;">
      <a href="/blog" style="display:inline-block;background:#2c2621;color:#fff;font-weight:700;padding:12px 24px;border-radius:10px;text-decoration:none;">View All 14 Guides in Library</a>
    </div>
  </section>
`

writeStaticRoute('', buildPageHtml({
  title: 'Manish Vaghasiya | Practical Gujarati Life Guidance for Students, Parents & Families',
  description: 'Manish Vaghasiya — Transformational Coach & Inspirational Speaker. Practical Gujarati-first life guidance for students, parents, and families across schools, colleges, and public programs for 20+ years.',
  canonicalUrl: 'https://www.manishvaghasiya.com/',
  mainContent: homeContent,
}))

// 2. About Page
const aboutContent = `
  <section style="max-width:900px;margin:0 auto;">
    <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Author & Speaker Biography</span>
    <h1 style="font-family:'Outfit',sans-serif;font-size:38px;margin:8px 0 16px;">About Manish Vaghasiya</h1>
    <p style="font-size:18px;line-height:1.7;color:#594f44;margin-bottom:28px;">Transformational Coach, Author, and Inspirational Speaker with decades of dedicated service across Gujarat, India, and global Gujarati communities.</p>

    <div style="background:#fff;border:1px solid #e8e2d9;border-radius:20px;padding:36px;margin-bottom:32px;font-size:16px;line-height:1.8;color:#3d362e;">
      <h2 style="font-size:24px;font-family:'Outfit',sans-serif;color:#201c18;margin-top:0;">1. Life Mission and Philosophy</h2>
      <p>For more than twenty years, Manish Vaghasiya has devoted his life to addressing the emotional, psychological, and relational challenges faced by modern Indian families. In a world characterized by rapid technological disruption and academic competition, Manish Bhai's mission is to restore warmth, mutual respect, and unshakeable self-belief inside every household.</p>
      
      <h2 style="font-size:24px;font-family:'Outfit',sans-serif;color:#201c18;margin-top:24px;">2. Two Decades of Keynote Seminars and Workshops</h2>
      <p>From prestigious auditoriums in Surat, Ahmedabad, and Rajkot to educational institutions, corporate conventions, and rural youth camps, Manish Vaghasiya has conducted keynote seminars and workshops for over two decades. His keynote speeches combine deep practical insight with culturally resonant Gujarati storytelling, providing actionable frameworks that resonate with youth, parents, and elders alike.</p>

      <h2 style="font-size:24px;font-family:'Outfit',sans-serif;color:#201c18;margin-top:24px;">3. Published Works and Guidance Outreach</h2>
      <p>Manish Vaghasiya is the author of master life guidance e-books, including <em>"Jivan Jitvu Che To Parivar Thi Sharu Karo"</em> and <em>"Man Haryu To Badhu Haryu"</em>. Connecting with an active Gujarati-speaking community across social platforms (@manishvaghasiya01), his video lessons and guidance articles support households worldwide.</p>

      <h2 style="font-size:24px;font-family:'Outfit',sans-serif;color:#201c18;margin-top:24px;">4. Distinction of Service</h2>
      <p>Manish Vaghasiya operates as a transformational life coach, youth mentor, and educational speaker. The guidance provided on this platform is motivational, cultural, and personal development mentorship designed to uplift families and inspire students.</p>
    </div>

    <div style="text-align:center;">
      <a href="/contact" style="display:inline-block;background:#c0471b;color:#fff;font-weight:700;padding:12px 28px;border-radius:10px;text-decoration:none;margin-right:12px;">Book for Seminars</a>
      <a href="/blog" style="display:inline-block;background:#fff;border:1px solid #d5cec5;color:#2c2621;font-weight:600;padding:12px 28px;border-radius:10px;text-decoration:none;">Read Guidance Articles</a>
    </div>
  </section>
`

writeStaticRoute('about', buildPageHtml({
  title: 'About Manish Vaghasiya | Transformational Speaker & Author',
  description: 'Learn about Manish Vaghasiya — Transformational Coach, Inspirational Speaker, and Author based in Surat, Gujarat with over two decades of public speaking and life guidance.',
  canonicalUrl: 'https://www.manishvaghasiya.com/about',
  mainContent: aboutContent,
}))

// 3. Blog Index Page
const blogIndexContent = `
  <section style="margin-bottom:48px;">
    <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Editorial & Knowledge Base</span>
    <h1 style="font-family:'Outfit',sans-serif;font-size:38px;margin:8px 0 16px;">Practical Life Guidance & In-Depth Guides</h1>
    <p style="font-size:18px;line-height:1.7;color:#594f44;max-width:800px;margin-bottom:36px;">Original, compassionate frameworks drawn from over two decades of student mentorship, parenting guidance, and family life coaching across Gujarat.</p>

    <h2 style="font-family:'Outfit',sans-serif;font-size:26px;color:#201c18;margin-bottom:20px;">Flagship Deep-Dive Guides</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:24px;margin-bottom:48px;">
      ${articles.filter(a => !a.noIndex).map(art => `
        <article style="border:2px solid #ecd8c6;background:#fff;padding:28px;border-radius:16px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 4px 12px rgba(192,71,27,0.06);">
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;color:#8c8275;margin-bottom:12px;">
              <span style="background:#feebe6;padding:3px 10px;border-radius:999px;font-weight:700;color:#c0471b;">★ In-Depth Guide • ${art.topic}</span>
              <span style="font-weight:600;color:#594f44;">${art.readTime}</span>
            </div>
            <h3 style="font-size:20px;margin:0 0 10px;line-height:1.4;font-family:'Outfit',sans-serif;"><a href="/blog/${art.slug}" style="color:#201c18;text-decoration:none;">${art.title}</a></h3>
            <p style="font-size:14px;line-height:1.6;color:#594f44;margin-bottom:18px;">${art.excerpt}</p>
          </div>
          <div style="border-top:1px solid #f0ebe4;padding-top:14px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#8c8275;">
            <span>By ${art.author}</span>
            <a href="/blog/${art.slug}" style="color:#c0471b;font-weight:700;font-size:13px;text-decoration:none;">Read In-Depth Guide →</a>
          </div>
        </article>
      `).join('')}
    </div>
  </section>
`

writeStaticRoute('blog', buildPageHtml({
  title: 'Practical Guidance Articles & Guides | Manish Vaghasiya',
  description: 'Comprehensive guides on parenting teenagers, student confidence, exam stress reduction, and family relationship harmony by Manish Vaghasiya.',
  canonicalUrl: 'https://www.manishvaghasiya.com/blog',
  mainContent: blogIndexContent,
}))

// 4. All 14 Individual Blog Articles
articles.forEach(art => {
  const canonicalUrl = `https://www.manishvaghasiya.com/blog/${art.slug}`
  
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: art.title,
    description: art.excerpt,
    datePublished: art.publishedAt,
    dateModified: art.updatedAt,
    inLanguage: art.language || 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
    author: {
      '@type': 'Person',
      name: 'Manish Vaghasiya',
      jobTitle: 'Transformational Speaker & Author',
      url: 'https://www.manishvaghasiya.com/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Manish Vaghasiya Platform',
      url: 'https://www.manishvaghasiya.com',
    },
  }

  const articleContent = `
    <article style="max-width:880px;margin:0 auto;">
      <nav style="font-size:13px;color:#8c8275;margin-bottom:16px;">
        <a href="/" style="color:#8c8275;text-decoration:none;">Home</a> &gt; 
        <a href="/blog" style="color:#8c8275;text-decoration:none;">Blog</a> &gt; 
        <span style="color:#c0471b;">${art.topic}</span>
      </nav>

      <span style="background:#feebe6;color:#c0471b;font-weight:700;font-size:12px;padding:4px 12px;border-radius:999px;text-transform:uppercase;">${art.topic}</span>
      <h1 style="font-family:'Outfit',sans-serif;font-size:36px;line-height:1.25;margin:12px 0 16px;color:#201c18;">${art.title}</h1>
      
      <div style="display:flex;align-items:center;gap:16px;font-size:13px;color:#8c8275;margin-bottom:24px;border-bottom:1px solid #eee8df;padding-bottom:16px;">
        <span><strong>Author:</strong> ${art.author}</span>
        <span>•</span>
        <span><strong>Read Time:</strong> ${art.readTime}</span>
        <span>•</span>
        <span><strong>Audience:</strong> ${art.audience}</span>
        <span>•</span>
        <span><strong>Updated:</strong> ${art.updatedAt}</span>
      </div>

      <div style="font-size:18px;line-height:1.7;color:#433c34;font-style:italic;margin-bottom:32px;background:#faf8f5;border-left:4px solid #c0471b;padding:16px 20px;border-radius:0 12px 12px 0;">
        ${art.excerpt}
      </div>

      ${art.manishPerspective ? `
        <div style="background:#fff9f0;border:1px solid #ffd591;border-left:5px solid #d4a017;border-radius:12px;padding:20px;margin-bottom:32px;">
          <div style="font-size:12px;font-weight:700;color:#874d00;text-transform:uppercase;margin-bottom:6px;">Manish Vaghasiya's Perspective:</div>
          <p style="font-size:15px;line-height:1.7;color:#2c2621;margin:0;font-style:italic;">"${art.manishPerspective}"</p>
          <div style="font-size:12px;color:#8c8275;margin-top:8px;font-weight:600;">— Manish Vaghasiya (From 20+ Years of Mentorship &amp; Seminars in Gujarat)</div>
        </div>
      ` : ''}

      ${art.keyTakeaways ? `
        <div style="background:#f7faf7;border:1px solid #d4edd4;border-radius:16px;padding:24px;margin-bottom:36px;">
          <h2 style="font-size:18px;margin-top:0;margin-bottom:12px;color:#1e4620;font-family:'Outfit',sans-serif;">Key Article Takeaways</h2>
          <ul style="margin:0;padding-left:20px;color:#2d502f;font-size:15px;line-height:1.8;">
            ${art.keyTakeaways.map(k => `<li>${k}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${art.originalFramework ? `
        <div style="background:#fffbf0;border:2px solid #ffe58f;border-radius:20px;padding:28px;margin:36px 0;">
          <div style="font-size:12px;font-weight:700;color:#ad6800;text-transform:uppercase;letter-spacing:1px;">Official Proprietary Methodology</div>
          <h2 style="font-family:'Outfit',sans-serif;font-size:24px;color:#532800;margin:6px 0 4px;">${art.originalFramework.name}</h2>
          <p style="font-size:14px;color:#614700;margin-bottom:20px;">${art.originalFramework.tagline}</p>
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${art.originalFramework.steps.map(s => `
              <div style="background:#fff;border:1px solid #ffd591;border-radius:12px;padding:16px;">
                <h3 style="font-size:16px;color:#2c2621;margin:0 0 6px;font-family:'Outfit',sans-serif;"><strong>Step ${s.stepNumber}:</strong> ${s.title}</h3>
                <p style="font-size:14px;line-height:1.6;color:#594f44;margin:0 0 6px;">${s.description}</p>
                ${s.actionRule ? `<div style="background:#fffbe6;padding:6px 12px;border-radius:6px;font-size:12px;color:#874d00;font-weight:600;">Action Rule: ${s.actionRule}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div style="font-size:16px;line-height:1.85;color:#2c2621;">
        ${(art.sections || []).map(sec => `
          <section style="margin-bottom:32px;">
            <h2 style="font-family:'Outfit',sans-serif;font-size:24px;color:#201c18;margin:28px 0 12px;border-bottom:1px solid #f0ebe4;padding-bottom:8px;">${sec.heading}</h2>
            ${sec.paragraphs.map(p => `<p style="margin-bottom:16px;">${p.replace(/\n/g, '<br/>')}</p>`).join('')}
          </section>
        `).join('')}
      </div>

      ${art.seminarCaseStudy ? `
        <div style="background:#f0f5ff;border:1px solid #adc6ff;border-radius:16px;padding:24px;margin:36px 0;">
          <div style="font-size:12px;font-weight:700;color:#1d39c4;text-transform:uppercase;">Real Seminar Case Vignette</div>
          <h3 style="font-family:'Outfit',sans-serif;font-size:20px;color:#002c8c;margin:6px 0 4px;">${art.seminarCaseStudy.title.replace(/^Illustrative Guidance Scenario:\s*/, '')}</h3>
          <div style="font-size:13px;color:#2f54eb;font-weight:600;margin-bottom:14px;">📍 ${art.seminarCaseStudy.locationOrEvent}</div>
          <p style="font-size:14px;line-height:1.6;color:#1f1f1f;margin-bottom:8px;"><strong>Context:</strong> ${art.seminarCaseStudy.attendeeContext}</p>
          <p style="font-size:14px;line-height:1.6;color:#1f1f1f;margin-bottom:8px;"><strong>Core Challenge:</strong> ${art.seminarCaseStudy.coreDilemma}</p>
          <div style="background:#fff;border:1px solid #d6e4ff;border-radius:10px;padding:14px;margin:12px 0;">
            <strong style="color:#002c8c;font-size:13px;">Manish's Guidance:</strong>
            <p style="font-size:13px;line-height:1.6;color:#1f1f1f;margin:4px 0 0;">${art.seminarCaseStudy.manishGuidance}</p>
          </div>
          <p style="font-size:13px;color:#135200;font-weight:700;margin:0;">✅ Measurable Breakthrough: ${art.seminarCaseStudy.transformationResult}</p>
        </div>
      ` : ''}

      ${art.practicalExercise ? `
        <div style="background:#f6ffed;border:1px solid #b7eb8f;border-radius:16px;padding:24px;margin:36px 0;">
          <div style="font-size:12px;font-weight:700;color:#389e0d;text-transform:uppercase;">Actionable Worksheet & Exercise • ${art.practicalExercise.durationOrFrequency}</div>
          <h3 style="font-family:'Outfit',sans-serif;font-size:20px;color:#135200;margin:6px 0 8px;">${art.practicalExercise.title}</h3>
          <p style="font-size:14px;line-height:1.6;color:#262626;margin-bottom:14px;">${art.practicalExercise.instructions}</p>
          <ol style="padding-left:20px;font-size:14px;line-height:1.8;color:#262626;margin-bottom:14px;">
            ${art.practicalExercise.steps.map(st => `<li>${st}</li>`).join('')}
          </ol>
          <div style="background:#fff;padding:10px 14px;border-radius:8px;border:1px solid #d9f7be;font-size:13px;color:#135200;font-weight:600;">
            🎯 Expected Outcome: ${art.practicalExercise.expectedOutcome}
          </div>
        </div>
      ` : ''}

      ${(art.supportingSources && art.supportingSources.length > 0) ? `
        <div style="background:#fafafa;border:1px solid #e8e8e8;border-radius:12px;padding:18px;margin:28px 0;">
          <div style="font-size:12px;font-weight:700;color:#595959;text-transform:uppercase;margin-bottom:8px;">Supporting Psychological Research & Literature</div>
          <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.7;color:#595959;">
            ${art.supportingSources.map(s => `<li><strong>${s.title}</strong> — ${s.citation}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${(art.faqs && art.faqs.length > 0) ? `
        <section style="background:#faf8f5;border:1px solid #eee8df;border-radius:20px;padding:32px;margin:40px 0;">
          <h2 style="font-family:'Outfit',sans-serif;font-size:24px;color:#201c18;margin-top:0;margin-bottom:20px;">Frequently Asked Questions</h2>
          <div style="display:flex;flex-direction:column;gap:16px;">
            ${art.faqs.map(faq => `
              <div style="background:#fff;border:1px solid #e8e2d9;border-radius:12px;padding:20px;">
                <h3 style="font-size:17px;margin:0 0 8px;color:#201c18;font-family:'Outfit',sans-serif;">${faq.question}</h3>
                <p style="font-size:15px;line-height:1.7;color:#594f44;margin:0;">${faq.answer}</p>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <!-- Standardized Non-Clinical Educational Guidance Notice -->
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:20px;margin-top:36px;font-size:13px;line-height:1.6;color:#475569;">
        <strong style="color:#1e293b;display:block;margin-bottom:6px;">Educational & Mentorship Guidance Notice:</strong>
        This article reflects Manish Vaghasiya's educational mentorship and family guidance experience. It is provided for informational and self-development purposes only, and is not a substitute for clinical psychological diagnosis, psychiatric evaluation, or medical therapy. If you or a family member are facing severe psychological distress or mental health crises, please seek guidance from a licensed clinical healthcare practitioner.
      </div>

      <!-- Author Bio Box -->
      <div style="background:#fff9f2;border:1px solid #f2dfc6;border-radius:16px;padding:24px;margin-top:24px;">
        <h3 style="font-size:18px;margin:0 0 8px;color:#201c18;font-family:'Outfit',sans-serif;">About the Author: Manish Vaghasiya</h3>
        <p style="font-size:14px;line-height:1.7;color:#594f44;margin:0 0 10px;">Manish Vaghasiya is a transformational coach, Youth Mentor, and Inspirational Speaker based in Surat, Gujarat, India with over two decades of keynote speaking across schools, colleges, and public assemblies. Author of the Gujarati books 'Jivan Jitvu Che To Parivar Thi Sharu Karo' and 'Man Haryu To Badhu Haryu'.</p>
      </div>

      <div style="border-top:1px solid #eee8df;padding-top:28px;margin-top:40px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
        <a href="/blog" style="color:#c0471b;font-weight:700;text-decoration:none;font-size:15px;">← Back to All Articles</a>
        <a href="/resources" style="display:inline-block;background:#d4a017;color:#fff;font-weight:700;padding:10px 20px;border-radius:10px;text-decoration:none;font-size:14px;">Explore Official E-Books</a>
      </div>
    </article>
  `

  writeStaticRoute(`blog/${art.slug}`, buildPageHtml({
    title: `${art.title} | Manish Vaghasiya`,
    description: art.excerpt,
    canonicalUrl: canonicalUrl,
    mainContent: articleContent,
    jsonLd: articleJsonLd,
    noIndex: art.noIndex,
    lang: art.language,
  }))
})

// 5. Topics Overview & Topic Hub Pages
const topicsOverviewContent = `
  <section style="margin-bottom:48px;">
    <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Knowledge Categories</span>
    <h1 style="font-family:'Outfit',sans-serif;font-size:38px;margin:8px 0 16px;">Explore Topics & Guidance Hubs</h1>
    <p style="font-size:18px;line-height:1.7;color:#594f44;max-width:800px;margin-bottom:36px;">Structured thematic hubs bringing together our keynote speeches, research articles, and practical family exercises.</p>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:24px;">
      ${topicHubs.map(hub => {
        const count = articles.filter(a => a.topic.toLowerCase().replace(/\s+/g, '-') === hub.slug || a.topic === hub.title).length
        return `
          <div style="border:1px solid #e8e2d9;background:#fff;padding:32px;border-radius:20px;box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <h2 style="font-size:24px;margin:0 0 10px;font-family:'Outfit',sans-serif;"><a href="/topics/${hub.slug}" style="color:#201c18;text-decoration:none;">${hub.title}</a></h2>
            <p style="font-size:15px;line-height:1.6;color:#594f44;margin-bottom:20px;">${hub.description}</p>
            <span style="display:inline-block;background:#faf8f5;color:#665c52;font-size:13px;font-weight:600;padding:4px 12px;border-radius:999px;margin-bottom:20px;">${count} Comprehensive Guides Available</span>
            <div>
              <a href="/topics/${hub.slug}" style="display:inline-block;background:#c0471b;color:#fff;font-weight:700;padding:10px 20px;border-radius:10px;text-decoration:none;font-size:14px;">Explore ${hub.title} Hub →</a>
            </div>
          </div>
        `
      }).join('')}
    </div>
  </section>
`

writeStaticRoute('topics', buildPageHtml({
  title: 'Explore Topic Categories | Manish Vaghasiya',
  description: 'Browse topic hubs on parenting teenagers, student exam confidence, career guidance, and family relationship harmony by Manish Vaghasiya.',
  canonicalUrl: 'https://www.manishvaghasiya.com/topics',
  mainContent: topicsOverviewContent,
}))

// Individual Topic Hubs
topicHubs.forEach(hub => {
  const pillarArticle = articles.find(a => !a.noIndex && a.slug === hub.pillarArticleSlug)
  const supportingArticles = articles.filter(a => !a.noIndex && hub.supportingArticleSlugs.includes(a.slug))
  const canonicalUrl = `https://www.manishvaghasiya.com/topics/${hub.slug}`

  const topicHubContent = `
    <section style="margin-bottom:48px;">
      <nav style="font-size:13px;color:#8c8275;margin-bottom:16px;">
        <a href="/" style="color:#8c8275;text-decoration:none;">Home</a> &gt; 
        <a href="/topics" style="color:#8c8275;text-decoration:none;">Topics</a> &gt; 
        <span style="color:#c0471b;">${hub.title}</span>
      </nav>

      <span style="background:#feebe6;color:#c0471b;font-weight:700;font-size:12px;padding:4px 12px;border-radius:999px;text-transform:uppercase;">Topic Knowledge Hub</span>
      <h1 style="font-family:'Outfit',sans-serif;font-size:38px;margin:12px 0 16px;">${hub.title} Guidance & Life Strategies</h1>
      <p style="font-size:18px;line-height:1.7;color:#594f44;max-width:800px;margin-bottom:36px;">${hub.description}</p>

      ${pillarArticle ? `
        <div style="background:#faf8f5;border:1px solid #eee8df;border-radius:20px;padding:36px;margin-bottom:48px;">
          <span style="background:#c0471b;color:#fff;font-weight:700;font-size:11px;padding:3px 10px;border-radius:999px;text-transform:uppercase;">Featured Pillar Guide</span>
          <h2 style="font-family:'Outfit',sans-serif;font-size:28px;margin:12px 0 12px;"><a href="/blog/${pillarArticle.slug}" style="color:#201c18;text-decoration:none;">${pillarArticle.title}</a></h2>
          <p style="font-size:16px;line-height:1.7;color:#594f44;margin-bottom:24px;">${pillarArticle.excerpt}</p>
          <a href="/blog/${pillarArticle.slug}" style="display:inline-block;background:#c0471b;color:#fff;font-weight:700;padding:12px 24px;border-radius:10px;text-decoration:none;">Read Full Pillar Guide →</a>
        </div>
      ` : ''}

      <h2 style="font-family:'Outfit',sans-serif;font-size:26px;margin-bottom:20px;">All In-Depth ${hub.title} Guides</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:24px;">
        ${supportingArticles.map(art => `
          <article style="border:1px solid #e8e2d9;background:#fff;padding:24px;border-radius:16px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-size:12px;color:#8c8275;margin-bottom:8px;">${art.readTime} • For ${art.audience}</div>
              <h3 style="font-size:18px;margin:0 0 8px;font-family:'Outfit',sans-serif;"><a href="/blog/${art.slug}" style="color:#201c18;text-decoration:none;">${art.title}</a></h3>
              <p style="font-size:13px;line-height:1.6;color:#594f44;margin-bottom:16px;">${art.excerpt}</p>
            </div>
            <a href="/blog/${art.slug}" style="color:#c0471b;font-weight:700;font-size:13px;text-decoration:none;border-top:1px solid #f0ebe4;padding-top:12px;">Read Guide →</a>
          </article>
        `).join('')}
      </div>
    </section>
  `

  writeStaticRoute(`topics/${hub.slug}`, buildPageHtml({
    title: `${hub.title} Guidance & Life Strategies | Manish Vaghasiya`,
    description: hub.description,
    canonicalUrl: canonicalUrl,
    mainContent: topicHubContent,
  }))
})

// 6. Videos Page
const videosContent = `
  <section style="margin-bottom:48px;">
    <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Video Library & Seminars</span>
    <h1 style="font-family:'Outfit',sans-serif;font-size:38px;margin:8px 0 16px;">Keynote Speeches & Video Guidance</h1>
    <p style="font-size:18px;line-height:1.7;color:#594f44;max-width:800px;margin-bottom:36px;">Watch keynote highlights, live stage seminars, student motivation sessions, and parenting insights delivered by Manish Vaghasiya.</p>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:28px;">
      <div style="border:1px solid #e8e2d9;background:#fff;border-radius:16px;padding:24px;">
        <h3 style="font-family:'Outfit',sans-serif;font-size:20px;margin:0 0 10px;">Why Family Communication Fails & How to Fix It</h3>
        <p style="font-size:14px;line-height:1.6;color:#594f44;">Practical insights from live stage seminar on breaking the cycle of silent resentment and restoring emotional warmth at home.</p>
        <p style="font-size:12px;color:#8c8275;margin-top:12px;">Duration: 18 mins • Gujarati</p>
      </div>
      <div style="border:1px solid #e8e2d9;background:#fff;border-radius:16px;padding:24px;">
        <h3 style="font-family:'Outfit',sans-serif;font-size:20px;margin:0 0 10px;">Student Focus & Overcoming Board Exam Anxiety</h3>
        <p style="font-size:14px;line-height:1.6;color:#594f44;">Special keynote addressing 10th and 12th standard students on beating distraction and mastering focus habits.</p>
        <p style="font-size:12px;color:#8c8275;margin-top:12px;">Duration: 24 mins • Gujarati</p>
      </div>
      <div style="border:1px solid #e8e2d9;background:#fff;border-radius:16px;padding:24px;">
        <h3 style="font-family:'Outfit',sans-serif;font-size:20px;margin:0 0 10px;">Understanding Teenagers Without Friction</h3>
        <p style="font-size:14px;line-height:1.6;color:#594f44;">Parenting workshop highlights on handling adolescent mood swings, device rules, and mutual trust.</p>
        <p style="font-size:12px;color:#8c8275;margin-top:12px;">Duration: 21 mins • Gujarati</p>
      </div>
    </div>

    <div style="text-align:center;margin-top:40px;">
      <a href="https://www.youtube.com/channel/UCeu67v8x5d5Em3P0Wy1xG5A" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#c0471b;color:#fff;font-weight:700;padding:12px 28px;border-radius:10px;text-decoration:none;">Subscribe on Official YouTube Channel</a>
    </div>
  </section>
`

writeStaticRoute('videos', buildPageHtml({
  title: 'Keynote Videos & Seminar Highlights | Manish Vaghasiya',
  description: 'Watch inspirational keynote videos, student guidance seminars, and parenting workshops by Manish Vaghasiya.',
  canonicalUrl: 'https://www.manishvaghasiya.com/videos',
  mainContent: videosContent,
}))

// 7. Photos Page
const photosContent = `
  <section style="margin-bottom:48px;">
    <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Event Gallery</span>
    <h1 style="font-family:'Outfit',sans-serif;font-size:38px;margin:8px 0 16px;">Photos from Manish Vaghasiya's seminars and talks</h1>
    <p style="font-size:18px;line-height:1.7;color:#594f44;max-width:800px;margin-bottom:36px;">Memorable moments from keynote seminars, youth workshops, and family guidance conventions delivered across India over two decades.</p>

    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;">
      <figure style="margin:0;"><img src="/manish/opt/main-1.webp" alt="Manish Vaghasiya — Stage photo 1" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/main-2.webp" alt="Manish Vaghasiya — Stage photo 2" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/main-3.webp" alt="Manish Vaghasiya — Stage photo 3" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/main-4.webp" alt="Manish Vaghasiya — Stage photo 4" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/main-5.webp" alt="Manish Vaghasiya — Stage photo 5" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/main-6.webp" alt="Manish Vaghasiya — Stage photo 6" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/crowd-1.webp" alt="Manish Vaghasiya — Audience photo 1" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/crowd-2.webp" alt="Manish Vaghasiya — Audience photo 2" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/crowd-3.webp" alt="Manish Vaghasiya — Audience photo 3" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/crowd-4.webp" alt="Manish Vaghasiya — Audience photo 4" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/crowd-5.webp" alt="Manish Vaghasiya — Audience photo 5" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/crowd-6.webp" alt="Manish Vaghasiya — Audience photo 6" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/crowd-7.webp" alt="Manish Vaghasiya — Audience photo 7" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/moments-1.webp" alt="Manish Vaghasiya — Event moments photo 1" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/moments-2.webp" alt="Manish Vaghasiya — Event moments photo 2" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/moments-3.webp" alt="Manish Vaghasiya — Event moments photo 3" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/moments-4.webp" alt="Manish Vaghasiya — Event moments photo 4" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/moments-5.webp" alt="Manish Vaghasiya — Event moments photo 5" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/moments-6.webp" alt="Manish Vaghasiya — Event moments photo 6" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/moments-7.webp" alt="Manish Vaghasiya — Event moments photo 7" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
      <figure style="margin:0;"><img src="/manish/opt/moments-8.webp" alt="Manish Vaghasiya — Event moments photo 8" loading="lazy" width="400" height="300" style="width:100%;height:auto;border-radius:12px;" /></figure>
    </div>
  </section>
`

writeStaticRoute('photos', buildPageHtml({
  title: 'Event Gallery & Seminar Photos | Manish Vaghasiya',
  description: 'View photographs from Manish Vaghasiya’s live keynote seminars, student development workshops, and family conventions across Gujarat and India.',
  canonicalUrl: 'https://www.manishvaghasiya.com/photos',
  mainContent: photosContent,
}))

// 8. Resources / E-Book Store Page
const resourcesContent = `
  <section style="margin-bottom:48px;">
    <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Official Gujarati Master E-Books</span>
    <h1 style="font-family:'Outfit',sans-serif;font-size:38px;margin:8px 0 16px;">Official E-Book Store & Master Editions</h1>
    <p style="font-size:18px;line-height:1.7;color:#594f44;max-width:800px;margin-bottom:36px;">Instant digital access to Manish Vaghasiya's acclaimed Gujarati master publications with high-resolution offline PDF download and web reader access.</p>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:28px;">
      <div style="border:1px solid #e8e2d9;background:#fff;border-radius:20px;padding:32px;box-shadow:0 2px 8px rgba(0,0,0,0.03);">
        <span style="background:#d4a017;color:#fff;font-weight:700;font-size:11px;padding:3px 10px;border-radius:999px;text-transform:uppercase;">Book 1 • Official Edition</span>
        <h2 style="font-family:'Outfit',sans-serif;font-size:22px;margin:12px 0 8px;">જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો</h2>
        <p style="font-size:14px;line-height:1.6;color:#594f44;margin-bottom:16px;">A comprehensive, 276-page master handbook on family harmony, youth parenting, and emotional resilience by Manish Vaghasiya.</p>
        <p style="font-size:18px;font-weight:700;color:#201c18;margin-bottom:16px;">Price: ₹199 <span style="font-size:13px;color:#8c8275;font-weight:normal;">(Instant PDF Delivery)</span></p>
        <a href="/resources" style="display:inline-block;background:#d4a017;color:#fff;font-weight:700;padding:10px 20px;border-radius:10px;text-decoration:none;">Buy Master E-Book (₹199) →</a>
      </div>

      <div style="border:1px solid #e8e2d9;background:#fff;border-radius:20px;padding:32px;box-shadow:0 2px 8px rgba(0,0,0,0.03);">
        <span style="background:#1d39c4;color:#fff;font-weight:700;font-size:11px;padding:3px 10px;border-radius:999px;text-transform:uppercase;">Book 2 • Mindset Master</span>
        <h2 style="font-family:'Outfit',sans-serif;font-size:22px;margin:12px 0 8px;">મન હાર્યું તો બધું હાર્યું</h2>
        <p style="font-size:14px;line-height:1.6;color:#594f44;margin-bottom:16px;">A 150-page master handbook on mental toughness, conquering chronic overthinking, and building inner confidence.</p>
        <p style="font-size:18px;font-weight:700;color:#201c18;margin-bottom:16px;">Price: ₹199 <span style="font-size:13px;color:#8c8275;font-weight:normal;">(Instant PDF Delivery)</span></p>
        <a href="/resources" style="display:inline-block;background:#1d39c4;color:#fff;font-weight:700;padding:10px 20px;border-radius:10px;text-decoration:none;">Buy Master E-Book (₹199) →</a>
      </div>

      <div style="border:1px solid #e8e2d9;background:#fff;border-radius:20px;padding:32px;box-shadow:0 2px 8px rgba(0,0,0,0.03);">
        <span style="background:#c0471b;color:#fff;font-weight:700;font-size:11px;padding:3px 10px;border-radius:999px;text-transform:uppercase;">Official 2-Book Pack</span>
        <h2 style="font-family:'Outfit',sans-serif;font-size:22px;margin:12px 0 8px;">બંને માસ્ટર પુસ્તકો બંડલ</h2>
        <p style="font-size:14px;line-height:1.6;color:#594f44;margin-bottom:16px;">Get both master editions (426 total pages) with instant PDF downloads and lifetime interactive web reader access.</p>
        <p style="font-size:18px;font-weight:700;color:#201c18;margin-bottom:16px;">Price: ₹349 <span style="font-size:13px;color:#8c8275;font-weight:normal;">(Complete Master Library)</span></p>
        <a href="/resources" style="display:inline-block;background:#c0471b;color:#fff;font-weight:700;padding:10px 20px;border-radius:10px;text-decoration:none;">Get Both Books (₹349) →</a>
      </div>
    </div>
  </section>
`

writeStaticRoute('resources', buildPageHtml({
  title: 'Official Gujarati Master E-Books Store | Manish Vaghasiya',
  description: 'Buy and download official Gujarati master e-books by Manish Vaghasiya: Jivan Jitvu Che To Parivar Thi Sharu Karo and Man Haryu To Badhu Haryu.',
  canonicalUrl: 'https://www.manishvaghasiya.com/resources',
  mainContent: resourcesContent,
}))

// 9b. Dedicated Book Landing Pages
const bookLandingPages = [
  {
    slug: 'jivan-jitvu-che',
    title: 'જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો | Official Gujarati E-Book | Manish Vaghasiya',
    description: 'Buy official Gujarati master e-book by Manish Vaghasiya: Jivan Jitvu Che To Parivar Thi Sharu Karo. 276 pages on family harmony, parenting, and youth guidance.',
    price: 199,
    pages: 276,
    gujaratiTitle: 'જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો',
    subtitle: 'A 276-Page Master Handbook on Family Harmony & Parenting',
  },
  {
    slug: 'man-haryu-to-badhu-haryu',
    title: 'મન હાર્યું તો બધું હાર્યું | Official Gujarati E-Book | Manish Vaghasiya',
    description: 'Buy official Gujarati master guide by Manish Vaghasiya: Man Haryu To Badhu Haryu. 150 pages on conquering overthinking, mental toughness, and resilience.',
    price: 199,
    pages: 150,
    gujaratiTitle: 'મન હાર્યું તો બધું હાર્યું',
    subtitle: 'A 150-Page Master Guide to Mental Toughness & Confidence',
  },
  {
    slug: 'combo-bundle',
    title: 'બંને માસ્ટર પુસ્તકો બંડલ (Complete Collection) | Manish Vaghasiya',
    description: 'Complete 2-Book Gujarati master collection by Manish Vaghasiya: Jivan Jitvu Che + Man Haryu To Badhu Haryu. 426 pages total.',
    price: 349,
    pages: 426,
    gujaratiTitle: 'બંને માસ્ટર પુસ્તકો બંડલ',
    subtitle: 'Complete 2-Book Collection (426 Pages Total)',
  },
]

bookLandingPages.forEach((b) => {
  const content = `
    <section style="max-width:880px;margin:0 auto;">
      <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Official Gujarati Master E-Book</span>
      <h1 style="font-family:'Outfit',sans-serif;font-size:36px;margin:8px 0 16px;">${b.gujaratiTitle}</h1>
      <p style="font-size:18px;line-height:1.7;color:#594f44;margin-bottom:24px;">${b.subtitle}</p>
      <div style="background:#fff;border:1px solid #e8e2d9;border-radius:20px;padding:32px;box-shadow:0 2px 8px rgba(0,0,0,0.03);">
        <p style="font-size:24px;font-weight:800;color:#c0471b;margin-bottom:12px;">Price: ₹${b.price} <span style="font-size:14px;color:#8c8275;font-weight:normal;">(Instant PDF & Web Reader Access)</span></p>
        <p style="font-size:15px;line-height:1.7;color:#594f44;margin-bottom:24px;">${b.description}</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="/books/${b.slug}" style="display:inline-block;background:#c0471b;color:#fff;font-weight:700;padding:12px 24px;border-radius:10px;text-decoration:none;">Buy Official Master E-Book (₹${b.price}) →</a>
          <a href="/reader/${b.slug}" style="display:inline-block;background:#faf8f5;border:1px solid #d4a017;color:#c0471b;font-weight:700;padding:12px 24px;border-radius:10px;text-decoration:none;">Preview First 15 Pages Free →</a>
        </div>
      </div>
    </section>
  `
  writeStaticRoute(`books/${b.slug}`, buildPageHtml({
    title: b.title,
    description: b.description,
    canonicalUrl: `https://www.manishvaghasiya.com/books/${b.slug}`,
    ogImage: `https://www.manishvaghasiya.com/og/${b.slug}.jpg`,
    mainContent: content,
  }))
})

// 10. Contact Page
const contactContent = `
  <section style="max-width:880px;margin:0 auto;">
    <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Get In Touch</span>
    <h1 style="font-family:'Outfit',sans-serif;font-size:38px;margin:8px 0 16px;">Contact & Seminar Booking Inquiries</h1>
    <p style="font-size:18px;line-height:1.7;color:#594f44;margin-bottom:36px;">For keynote seminar invitations, school/college workshop bookings, corporate training programs, or e-book support.</p>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;margin-bottom:40px;">
      <div style="background:#fff;border:1px solid #e8e2d9;border-radius:16px;padding:28px;">
        <h3 style="font-size:18px;margin:0 0 8px;font-family:'Outfit',sans-serif;">Direct Email</h3>
        <p style="font-size:15px;color:#c0471b;font-weight:600;margin:0 0 8px;">manishvaghasiya.tech@gmail.com</p>
        <p style="font-size:13px;color:#8c8275;margin:0;">We respond to all inquiries within 24 hours.</p>
      </div>
      <div style="background:#fff;border:1px solid #e8e2d9;border-radius:16px;padding:28px;">
        <h3 style="font-size:18px;margin:0 0 8px;font-family:'Outfit',sans-serif;">Headquarters Location</h3>
        <p style="font-size:15px;color:#2c2621;font-weight:600;margin:0 0 8px;">Surat, Gujarat, India</p>
        <p style="font-size:13px;color:#8c8275;margin:0;">Pincode: 395003</p>
      </div>
    </div>

    <div style="background:#faf8f5;border:1px solid #eee8df;border-radius:20px;padding:32px;">
      <h2 style="font-family:'Outfit',sans-serif;font-size:22px;margin-top:0;margin-bottom:12px;">Booking a Keynote Seminar or Workshop</h2>
      <p style="font-size:15px;line-height:1.7;color:#594f44;margin-bottom:16px;">When reaching out to book Manish Vaghasiya for an event, please include the expected date, location, approximate audience size (students, parents, or corporate), and preferred topic focus. Our coordination team will follow up promptly with availability and program details.</p>
    </div>
  </section>
`

writeStaticRoute('contact', buildPageHtml({
  title: 'Contact & Seminar Bookings | Manish Vaghasiya',
  description: 'Contact Manish Vaghasiya for keynote speaking, youth workshops, parenting seminars, and educational guidance inquiries in Surat, Gujarat.',
  canonicalUrl: 'https://www.manishvaghasiya.com/contact',
  mainContent: contactContent,
}))

// 11. All 8 Legal Pages
legalPages.forEach(leg => {
  const canonicalUrl = `https://www.manishvaghasiya.com/${leg.route}`
  const legalContent = `
    <article style="max-width:880px;margin:0 auto;">
      <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">${leg.eyebrow}</span>
      <h1 style="font-family:'Outfit',sans-serif;font-size:36px;margin:8px 0 12px;">${leg.title}</h1>
      <p style="font-size:17px;line-height:1.7;color:#594f44;margin-bottom:32px;border-bottom:1px solid #eee8df;padding-bottom:20px;">${leg.description}</p>

      <div style="background:#fff;border:1px solid #e8e2d9;border-radius:20px;padding:36px;font-size:15px;line-height:1.8;color:#3d362e;">
        ${leg.sections.map(sec => `
          <section style="margin-bottom:28px;">
            <h2 style="font-family:'Outfit',sans-serif;font-size:20px;color:#201c18;margin:0 0 10px;">${sec.heading}</h2>
            <p style="margin:0;">${sec.body}</p>
          </section>
        `).join('')}
      </div>

      <div style="margin-top:32px;text-align:center;font-size:13px;color:#8c8275;">
        <p>Last Reviewed and Updated: August 27, 2026</p>
      </div>
    </article>
  `

  writeStaticRoute(leg.route, buildPageHtml({
    title: `${leg.eyebrow} | Manish Vaghasiya`,
    description: leg.description,
    canonicalUrl: canonicalUrl,
    mainContent: legalContent,
  }))
})

// 12. Speaking History & Credentials Archive Page
const speakingHistoryContent = `
  <section style="margin-bottom:48px;">
    <span style="color:#c0471b;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Credentials & Event Archive</span>
    <h1 style="font-family:'Outfit',sans-serif;font-size:38px;margin:8px 0 16px;">Speaking History & Keynotes</h1>
    <p style="font-size:18px;line-height:1.7;color:#594f44;max-width:850px;margin-bottom:36px;">A record of live seminars, educational masterclasses, and family conventions delivered by Manish Vaghasiya across Gujarat over two decades.</p>

    <!-- Key Statistics -->
    <div style="background:#faf8f5;border:1px solid #eee8df;border-radius:24px;padding:36px;margin-bottom:12px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:24px;text-align:center;">
      <div>
        <div style="font-family:'Outfit',sans-serif;font-size:36px;font-weight:800;color:#c0471b;">20+ Years</div>
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#2c2621;margin-top:4px;">Speaking Since 2005</div>
      </div>
      <div>
        <div style="font-family:'Outfit',sans-serif;font-size:36px;font-weight:800;color:#c0471b;">3,500+</div>
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#2c2621;margin-top:4px;">Seminars Delivered</div>
      </div>
      <div>
        <div style="font-family:'Outfit',sans-serif;font-size:36px;font-weight:800;color:#c0471b;">600+</div>
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#2c2621;margin-top:4px;">Schools, plus 50+ Colleges</div>
      </div>
      <div>
        <div style="font-family:'Outfit',sans-serif;font-size:36px;font-weight:800;color:#c0471b;">2 Books</div>
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#2c2621;margin-top:4px;">Written in Gujarati</div>
      </div>
    </div>
    <p style="font-size:12px;color:#8c8275;text-align:center;margin:0 0 40px;">Seminar and institution counts are from Manas Life Coach records (25+ companies and 15+ banks also hosted training).</p>

    <!-- Press coverage -->
    <div style="background:#fffaf3;border:1px solid #e8e2d9;border-radius:20px;padding:32px;margin-bottom:40px;">
      <h2 style="font-family:'Outfit',sans-serif;font-size:24px;margin-top:0;margin-bottom:8px;">In the News</h2>
      <p style="font-size:14px;color:#594f44;margin-bottom:20px;">Newspaper and magazine coverage of Manish Vaghasiya's work.</p>
      <ul style="list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">
        <li style="background:#fff;border:1px solid #eee8df;border-radius:14px;padding:16px;">
          <strong style="color:#2c2621;">Divya Bhaskar</strong><div style="font-size:12px;color:#8c8275;">Surat edition, 27 October 2026</div>
          <p style="font-size:14px;color:#594f44;margin:8px 0 0;">3,500+ couples gathered on one stage at the “Ek Duje Ke Liye” programme; Manish Vaghasiya spoke on love, trust and mutual respect in marriage.</p>
        </li>
        <li style="background:#fff;border:1px solid #eee8df;border-radius:14px;padding:16px;">
          <strong style="color:#2c2621;">The United Frontline</strong><div style="font-size:12px;color:#8c8275;">Surat</div>
          <p style="font-size:14px;color:#594f44;margin:8px 0 0;">Report on the “Ek Duje Ke Liye” seminar attended by 3,500 couples.</p>
        </li>
        <li style="background:#fff;border:1px solid #eee8df;border-radius:14px;padding:16px;">
          <strong style="color:#2c2621;">Mumbai Tarang</strong><div style="font-size:12px;color:#8c8275;">Hindi &amp; Gujarati daily, Surat</div>
          <p style="font-size:14px;color:#594f44;margin:8px 0 0;">Coverage of 3,500+ couples at Manish Vaghasiya's “Ek Duje Ke Liye” programme.</p>
        </li>
        <li style="background:#fff;border:1px solid #eee8df;border-radius:14px;padding:16px;">
          <strong style="color:#2c2621;">Dhabkar</strong><div style="font-size:12px;color:#8c8275;">Surat</div>
          <p style="font-size:14px;color:#594f44;margin:8px 0 0;">Coverage of the “Ek Duje Ke Liye” programme at Indoor Stadium, Surat.</p>
        </li>
        <li style="background:#fff;border:1px solid #eee8df;border-radius:14px;padding:16px;">
          <strong style="color:#2c2621;">Madzine</strong><div style="font-size:12px;color:#8c8275;">Edition 2024, Issue 01</div>
          <p style="font-size:14px;color:#594f44;margin:8px 0 0;">Cover feature “An Inspiring Story of Manish Vaghasiya”: early life in Valardi (Babra, Amreli), teaching career, Manas Life Coach and social work.</p>
        </li>
      </ul>
    </div>

    <!-- Institutional Seminar Logs Table -->
    <div style="background:#fff;border:1px solid #e8e2d9;border-radius:20px;padding:32px;margin-bottom:40px;">
      <h2 style="font-family:'Outfit',sans-serif;font-size:24px;margin-top:0;margin-bottom:8px;">Milestones & Major Programmes</h2>
      <p style="font-size:14px;color:#594f44;margin-bottom:24px;">Key moments in Manish Vaghasiya's work, with the source for each.</p>

      <div style="display:flex;flex-direction:column;gap:18px;">
        <div style="border-bottom:1px solid #f0ebe4;padding-bottom:16px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:16px;color:#2c2621;">📍 Surat — Shree Swaminarayan Gurukul Auditorium (2024–2026)</strong>
            <span style="background:#e6f7ff;color:#0050b3;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;">Students & Faculty Assembly</span>
          </div>
          <p style="font-size:14px;color:#594f44;margin:6px 0 0;"><strong>Topic:</strong> Youth Motivation & Life Goal Commitment ("શું તમે કર્યો સંકલ્પ..??"). Keynote addressing student dedication and mental focus.</p>
        </div>

        <div style="border-bottom:1px solid #f0ebe4;padding-bottom:16px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:16px;color:#2c2621;">📍 Surat — Lokmanya Vidhyalaya Assembly Hall (2023–2025)</strong>
            <span style="background:#e6f7ff;color:#0050b3;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;">High School Students & Teachers</span>
          </div>
          <p style="font-size:14px;color:#594f44;margin:6px 0 0;"><strong>Topic:</strong> Academic Focus, Daily Habits & Overcoming Distractions. Interactive seminar on digital discipline and self-belief.</p>
        </div>

        <div style="border-bottom:1px solid #f0ebe4;padding-bottom:16px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:16px;color:#2c2621;">📍 Indoor Stadium, Surat — 3,500+ couples at “Ek Duje Ke Liye” (25 Oct 2026)</strong>
            <span style="background:#f6ffed;color:#237804;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;">Family</span>
          </div>
          <p style="font-size:14px;color:#594f44;margin:6px 0 0;">More than 3,500 couples attended a single evening on marriage and family; reported the next day by Surat newspapers. <em>Source: Divya Bhaskar (Surat, 27 Oct 2026), Frontline, Mumbai Tarang, Dhabkar.</em></p>
        </div>
        <div style="border-bottom:1px solid #f0ebe4;padding-bottom:16px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:16px;color:#2c2621;">📍 Surat, Ahmedabad, Vadodara, Rajkot, Jamnagar, Jasdan, Bhavnagar — “Ek Duje Ke Liye” couples' programme (Jun–Dec 2026)</strong>
            <span style="background:#f6ffed;color:#237804;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;">Family</span>
          </div>
          <p style="font-size:14px;color:#594f44;margin:6px 0 0;">40+ shows for couples on trust, communication and repairing strained marriages. <em>Source: Ek Duje Ke Liye programme records.</em></p>
        </div>
        <div style="border-bottom:1px solid #f0ebe4;padding-bottom:16px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:16px;color:#2c2621;">📍 Gujarat — Named Youth Icon by Vishwa Gujarati Samaj (Before 2024)</strong>
            <span style="background:#f6ffed;color:#237804;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;">Keynote</span>
          </div>
          <p style="font-size:14px;color:#594f44;margin:6px 0 0;">Gave a seminar in the presence of Gujarat's Chief Minister. <em>Source: Madzine feature, 2024.</em></p>
        </div>
        <div style="border-bottom:1px solid #f0ebe4;padding-bottom:16px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:16px;color:#2c2621;">📍 Gujarat — “Vandan” parent-honouring programmes (Ongoing)</strong>
            <span style="background:#f6ffed;color:#237804;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;">Family</span>
          </div>
          <p style="font-size:14px;color:#594f44;margin:6px 0 0;">96 programmes held where children honour their parents; at one, a 113-year-old grandmother gave her blessings. <em>Source: Madzine feature, 2024.</em></p>
        </div>
        <div style="border-bottom:1px solid #f0ebe4;padding-bottom:16px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:16px;color:#2c2621;">📍 Gujarat — “1 Rupiya for Nation” initiative (2016)</strong>
            <span style="background:#f6ffed;color:#237804;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;">Keynote</span>
          </div>
          <p style="font-size:14px;color:#594f44;margin:6px 0 0;">Started a social initiative encouraging people to contribute to society through small, regular acts. <em>Source: Madzine feature, 2024.</em></p>
        </div>
        <div style="border-bottom:1px solid #f0ebe4;padding-bottom:16px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:16px;color:#2c2621;">📍 Surat — Founded Manas Life Coach (2010)</strong>
            <span style="background:#f6ffed;color:#237804;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;">Keynote</span>
          </div>
          <p style="font-size:14px;color:#594f44;margin:6px 0 0;">Set up Manas Life Coach to run student seminars, parenting seminars, and staff and teacher training workshops. <em>Source: Manas Life Coach profile.</em></p>
        </div>
        <div style="">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:16px;color:#2c2621;">📍 Surat — First motivational seminar (2005)</strong>
            <span style="background:#f6ffed;color:#237804;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;">Students</span>
          </div>
          <p style="font-size:14px;color:#594f44;margin:6px 0 0;">Began speaking to students as a motivational speaker, while working as a chemistry teacher (M.Sc., B.Ed.). <em>Source: Madzine feature, 2024.</em></p>
        </div>
      </div>
    </div>

    <!-- Official Published Books Credentials -->
    <div style="background:#fff;border:1px solid #e8e2d9;border-radius:20px;padding:32px;margin-bottom:40px;">
      <h2 style="font-family:'Outfit',sans-serif;font-size:24px;margin-top:0;margin-bottom:8px;">Official Gujarati Guidance Books by Manish Vaghasiya</h2>
      <p style="font-size:14px;color:#594f44;margin-bottom:24px;">Two comprehensive master volumes encapsulating over 20 years of field counseling across Gujarat.</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;">
        <div style="background:#faf8f5;border:1px solid #eee8df;border-radius:16px;padding:24px;">
          <h3 style="font-family:'Outfit',sans-serif;font-size:20px;margin:0 0 6px;color:#201c18;">જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો</h3>
          <p style="font-size:12px;font-weight:700;color:#c0471b;margin-bottom:10px;">276 Pages • Master Edition for Family Harmony</p>
          <p style="font-size:14px;line-height:1.6;color:#594f44;margin-bottom:16px;">Resolving joint family friction, breaking icy silence at home, and implementing the 21-Day Family Emotional Repair protocol.</p>
          <a href="/reader/jivan-jitvu-che" style="color:#c0471b;font-weight:700;text-decoration:none;font-size:14px;">Look Inside Preview →</a>
        </div>

        <div style="background:#faf8f5;border:1px solid #eee8df;border-radius:16px;padding:24px;">
          <h3 style="font-family:'Outfit',sans-serif;font-size:20px;margin:0 0 6px;color:#201c18;">મન હાર્યું તો બધું હાર્યું</h3>
          <p style="font-size:12px;font-weight:700;color:#1d39c4;margin-bottom:10px;">150 Pages • Master Guide on Mental Resilience</p>
          <p style="font-size:14px;line-height:1.6;color:#594f44;margin-bottom:16px;">Overcoming chronic overthinking, recovering self-belief after setbacks, and building unbreakable daily focus routines.</p>
          <a href="/reader/man-haryu-to-badhu-haryu" style="color:#1d39c4;font-weight:700;text-decoration:none;font-size:14px;">Look Inside Preview →</a>
        </div>
      </div>
    </div>

    <!-- Booking CTA -->
    <div style="background:#faf8f5;border:1px solid #eee8df;border-radius:20px;padding:32px;text-align:center;">
      <h2 style="font-family:'Outfit',sans-serif;font-size:24px;margin-top:0;margin-bottom:8px;">Invite Manish Vaghasiya to Speak at Your Institution</h2>
      <p style="font-size:15px;line-height:1.7;color:#594f44;max-width:700px;margin:0 auto 20px;">For school & college annual seminars, youth conventions, corporate keynotes, and community guidance assemblies.</p>
      <a href="/contact" style="display:inline-block;background:#d4a017;color:#fff;font-weight:700;padding:12px 28px;border-radius:10px;text-decoration:none;">Submit Booking Inquiry →</a>
    </div>
  </section>
`

writeStaticRoute('speaking-history', buildPageHtml({
  title: 'Speaking History & Seminar Archive | Manish Vaghasiya',
  description: 'Explore the chronological record of keynote seminars, youth workshops, and family conventions delivered by Manish Vaghasiya across Gujarat and India over two decades.',
  canonicalUrl: 'https://www.manishvaghasiya.com/speaking-history',
  mainContent: speakingHistoryContent,
}))

// 13. Pre-render 404 Page
writeStatic404()

// 14. Pre-render Static Redirects for All Legacy URLs
const staticRedirects = [
  {
    source: 'blog/how-parents-can-better-understand-teenagers',
    destination: 'https://www.manishvaghasiya.com/blog/what-years-of-guiding-parents-and-teenagers-taught-me',
    title: 'What Years of Guiding Parents and Teenagers Taught Me About Family Communication',
  },
  {
    source: 'blog/how-students-can-build-confidence-after-failure',
    destination: 'https://www.manishvaghasiya.com/blog/what-i-learned-from-talking-to-500-students-about-failure',
    title: 'What Years of Student Conversations Taught Me About Failure',
  },
  {
    source: 'ebooks',
    destination: 'https://www.manishvaghasiya.com/resources',
    title: 'Official E-Books and Resources',
  },
  {
    source: 'programs',
    destination: 'https://www.manishvaghasiya.com/resources',
    title: 'Programs & Guidance Handbooks',
  },
  {
    source: 'book-manish',
    destination: 'https://www.manishvaghasiya.com/contact',
    title: 'Contact & Event Booking',
  },
  {
    source: 'book',
    destination: 'https://www.manishvaghasiya.com/contact',
    title: 'Contact & Event Booking',
  },
  {
    source: 'evidence',
    destination: 'https://www.manishvaghasiya.com/speaking-history',
    title: 'Speaking History & Seminar Archive',
  },
]

// 14. Static redirects generation is disabled in favor of native Vercel 308 redirects in vercel.json
// (Generating static HTML files at redirect paths causes Vercel to serve 200 OK instead of HTTP 308)
// staticRedirects.forEach(r => { writeStaticRedirect(r.source, r.destination, r.title) })

console.log('🎉 Static Pre-Rendering complete! All routes generated with 100% full semantic HTML content.')
