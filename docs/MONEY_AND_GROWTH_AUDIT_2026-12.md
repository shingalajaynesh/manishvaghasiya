# manishvaghasiya.com: Money, Book Sales, SEO & AdSense Audit

**Date:** 5 Dec 2026 · **Scope:** full repo (frontend, backend, prerendered `dist/`, configs, git history)

---

## 0. The short version

1. **You are losing book money right now, before any marketing.** The GitHub repo is **public** and both full paid PDFs are committed in it. On top of that, the payment API lets a buyer choose their own price, and any download link opens any book. Fix these first. Marketing a leaky store just sends more free downloads.
2. **Book sales will earn far more than AdSense.** Indian, Gujarati/English traffic pays very little per 1,000 ad views. One ₹199 sale is worth roughly what AdSense pays for several thousand pageviews. Treat AdSense as a bonus, not the plan.
3. **Your biggest asset is the audience you already have** (Instagram/YouTube/seminars), not Google. Send that traffic straight to the book pages.
4. **The AdSense "low value content" rejection is fair as the site stands.** 14 English articles, all on one template, all published within 5 days in July, nothing new since September, "illustrative/synthesized" case studies, and a sales popup on top. Section 4 covers how to fix it.

---

## 1. CRITICAL: stop the leaks (do this week)

| # | Problem | Where | What it costs you | Fix |
|---|---|---|---|---|
| 1 | **Full master PDFs are public on GitHub** (`github.com/shingalajaynesh/manishvaghasiya` returns 200) | `backend/storage/books/*.pdf` | Anyone can download both books free | **Make the repo Private today** (GitHub → Settings → Danger Zone). Later, move the PDFs to private storage (Cloudflare R2/S3) and stop committing them. They are in git history too, so making the repo private is the fastest real fix. Assume copies already exist. |
| 2 | **Buyer chooses the price** | `backend/src/routes/payment.ts:82` uses `amountInRupees` from the request body | Someone can pay ₹1 and get the book | Set the price on the server from `bookId` (199 / 199 / 349). In verify, fetch the Razorpay order and check `amount` and `notes.bookId`. |
| 3 | **Any download token opens any book** | `payment.ts` download route: `targetBookId = requestedBookId \|\| payload.bookId` | Buy one book and get both | Use only `payload.bookId`. For the combo, let the token allow both IDs. |
| 4 | **Anyone can "restore" a purchase with just an email** | `GET /payment/my-purchased-books?email=` returns a download token | Anyone who knows a buyer's email gets the book. Their purchase data is also exposed. The email also goes unescaped into a regex. | Require an emailed OTP/magic link, or the signed-in Clerk user. Escape the regex. |
| 5 | **Hardcoded fallback token secret** in a public repo | `payment.ts`: `'manish_vaghasiya_secure_token_secret_2026'` | If the env var is ever missing, anyone can forge download tokens | Remove the fallback and refuse to start without the secret. Use a separate `DOWNLOAD_TOKEN_SECRET`. |
| 6 | **Combo buyers only get one book by default** | the download route falls back to `jivan-jitvu-che` for `combo-bundle` | Unhappy customers and refund requests | The email should contain 2 download links, one per book. |
| 7 | **Fake review stars in schema** (`ratingValue 4.9, reviewCount 340`) | `BookProductPage.tsx:424` | Google can issue a manual action and remove your rich results | Remove it, or show only real reviews that are visible on the page. |

> A Razorpay **live key ID** appears in git history. The key ID is public by design, so that's fine. The **secret** never appeared in history, which is good.

---

## 2. Book sales funnel: what's working and what to change

**Working already:** prerendered book pages with real text, Book + FAQ schema, a free 15-page sample, UPI via Razorpay, a combo bundle at ₹349, a sticky mobile buy bar, and email delivery.

**Fix:**
- **Author name spelled wrong in Gujarati: "મનીષ વાઘાણિયા" (Vaghaniya).** It appears 14 times (book pages, reader, buy emails, modals, i18n). Confirm the spelling with Manish (probably **મનીષ વઘાસિયા**). This matters for trust and for Gujarati search.
- **Homepage popup opens after 0.9 seconds** (`HomePageBookBuyModal.tsx:49`). On mobile, Google treats this as an *intrusive interstitial*, which hurts rankings, and AdSense reviewers dislike it too. Instead: open it after 50% scroll or 20 seconds, or replace it with an inline book banner. Never show it on blog pages.
- **`og-image.jpg` doesn't exist.** Every WhatsApp/Facebook/Instagram share of your site shows no image. Create a 1200×630 image with a book cover and Manish's photo. Per-book OG images would be even better.
- **Reader content is thin.** The 276-page book has ~6 web pages in `ebookData.ts`. Make sure buyers always see the real PDF.
- **JS bundle is ~2 MB** (antd 928 KB, main 514 KB, pdf 329 KB). That's slow on Indian 4G and lowers conversions. Lazy-load antd/pdf/Clerk only on the pages that need them.
- **`public/manish/` is 1.5 GB of raw photos** being deployed. Ship only `opt/*.webp`.
- **Wrong `sameAs`:** schema lists `manishvaghasiya.in`, which just redirects. Remove it.

**Sell more (highest leverage first):**
1. **Instagram/YouTube → book page directly.** Put `manishvaghasiya.com/books/jivan-jitvu-che?utm_source=instagram` in the bio. Make 2–3 Reels/week, each a 30-second lesson from the book ending with "full book at the link in bio". With the follower counts claimed, even 0.05% converting is real money. (Verify the 1.5M/192K numbers before you advertise them.)
2. **Seminars: a QR code on stage and a printed card** linking to the book page or the combo. Live audiences are the warmest buyers.
3. **Sell a printed paperback** through Amazon/Flipkart (e.g. Notion Press or Pothi for print-on-demand). Many Gujarati parents trust print more than PDF, and Amazon also brings search traffic.
4. **Publish the English and Hindi editions.** The covers already exist in `public/books/images/` and would roughly triple the market.
5. **Google Play Books listing.** It gives the book a Google Knowledge Panel/Books presence and a second store.
6. **Email capture → follow-up.** Free sample PDF in exchange for an email, then 4–5 emails over 10 days (story → lesson → testimonial → offer). Most of today's visitors leave and never come back.
7. **Real testimonials:** collect WhatsApp/Instagram screenshots from readers (with permission) and show them with names and cities.
8. **School/society bulk orders:** "10+ copies for your school or samaj" with a contact form. This also leads to seminar bookings.
9. **WhatsApp share button** after purchase: "Gift this to a parent you know".

---

## 3. SEO: where the traffic can come from

**Technical setup is solid** (prerendered HTML per route, canonical tags, sitemap, robots, Article/Book/FAQ schema, a CMP banner). What's missing is **content strategy**:

- **The brand is Gujarati-first, but every article is in English.** In English, you compete with huge parenting sites and lose. **Gujarati search has very little competition.** Start a Gujarati blog section (`/gu/blog/...`) with `hreflang`. Target topics like:
  - "બાળકોને મોબાઇલની આદત કેવી રીતે છોડાવવી"
  - "પરીક્ષાનો ડર કેવી રીતે દૂર કરવો"
  - "સાસુ વહુના ઝઘડા ઉકેલ"
  - "ગુજરાતી પ્રેરણાદાયી પુસ્તક", "gujarati motivational book pdf"
  - "Manish Vaghasiya book", "મન હાર્યું તો બધું હાર્યું પુસ્તક"
- **Turn YouTube videos into articles.** Every video holds a ready-made Gujarati article in Manish's real voice: transcribe → edit → embed the video → link to the book. This is the fastest route to original, non-AI content.
- **Publish steadily:** 2 articles/week beats 14 in one week. Today's sitemap shows every page with `lastmod 2026-09-13`, which looks abandoned.
- **Link every article to a book chapter.** Example: the anger article ends with "chapter 5 of *Man Haryu…* covers this in depth → sample".
- **Set up Google Search Console + Bing**, submit the sitemap, and check which queries already show impressions.
- **Create a Google Business Profile** ("Motivational speaker, Surat"). It's free local visibility and brings seminar leads.
- **Build backlinks from what Manish already does:** schools, colleges and samaj organisations he has spoken at can link to the site. Local Gujarati news coverage helps too.

---

## 4. AdSense: why it was rejected and how to get approved

**Most likely causes, as Google's reviewer would see the site:**
1. **Content looks mass-produced.** 14 English articles share one rigid template (Perspective → 5-step framework → "Illustrative Guidance Scenario… synthesized from…" → exercise → FAQ). Most went live within 13–18 July, then nothing. That reads as AI-generated, scaled content.
2. **No real first-hand material.** The "case studies" are openly invented ("illustrative", "synthesized"). Google wants real experience: actual seminar stories, photos from that event, quotes, video.
3. **The site's main purpose looks like selling.** A popup at 0.9s, a sticky buy bar, an exit-intent modal and checkout everywhere. The reviewer sees a store, not a publisher.
4. **Too little content, and none of it fresh.**
5. **The ad code isn't loaded.** Only the `google-adsense-account` meta tag is present. That's acceptable for verification, but make sure the site is connected in AdSense and `ads.txt` is live at `https://www.manishvaghasiya.com/ads.txt`.

**Plan to reapply (about 8–12 weeks):**
- Rewrite or replace the 14 posts in Manish's real voice. Drop the "Illustrative Scenario" blocks, or replace them with real, anonymised stories.
- Add **25–40 more useful articles**, ideally Gujarati, built from video transcripts. Vary the structure: not every post needs a 5-step framework.
- **No popups or exit-intent modals on article pages.** Keep the buy offers on book pages and as one inline box at the end of an article.
- Show real dates and an author box with photos from actual events.
- Reapply only after 6–8 weeks of steady publishing and some Search Console traffic.

**Be realistic about the money.** At a typical Indian RPM, AdSense pays very little until the site has hundreds of thousands of monthly pageviews. Ads can also pull readers away from your ₹199 book. Put them on blog posts only, never on book pages.

---

## 5. All the ways this site can earn (ranked by realistic ₹)

| Rank | Income stream | Why |
|---|---|---|
| 1 | **Seminar / speaking bookings** | One booking likely beats months of book and ad revenue. Make `/contact` a strong "Book Manish for your school/company/samaj" page with fee ranges, past clients and video clips. |
| 2 | **Book sales** (PDF + paperback + combo + other languages) | Existing audience, high margin |
| 3 | **Paid live workshops / webinars** (e.g. ₹299 "21-day parenting challenge" on Zoom/WhatsApp) | Uses the book content, recurring |
| 4 | **Online course** (recorded video version of the book) | Higher ticket, ₹999–2,999 |
| 5 | **YouTube monetisation + sponsorships** | Already have the channel |
| 6 | **AdSense on blog** | Small but passive, once approved |
| 7 | **Affiliate** (Amazon links to recommended books and study tools) | Small, easy to add to articles |

---

## 6. Action checklist

**This week (stop losses)**
- [ ] Make the GitHub repo private
- [ ] Server-side pricing + amount check in verify (`payment.ts`)
- [ ] Download token locked to its book ID; combo gets 2 links
- [ ] Remove email-only purchase restore (add OTP or Clerk login)
- [ ] Remove the hardcoded token secret fallback
- [ ] Remove the fake 4.9/340 aggregateRating
- [ ] Confirm and fix the Gujarati spelling of Manish's surname (14 places)
- [ ] Add `og-image.jpg`

**Next 2 weeks (sell more)**
- [ ] Popup → scroll/time trigger, homepage only
- [ ] Bio links with UTM, a Reels plan, a QR card for seminars
- [ ] Email sequence after the free sample
- [ ] Real testimonials section
- [ ] Search Console + Google Business Profile
- [ ] Trim the deployed photos and lazy-load heavy libraries

**Next 2–3 months (SEO + AdSense)**
- [ ] Gujarati blog section, 2 posts/week from video transcripts
- [ ] Rewrite the 14 English posts in a real voice
- [ ] Paperback on Amazon/Flipkart, English and Hindi editions, Play Books
- [ ] Strong seminar booking page
- [ ] Reapply to AdSense after 6–8 weeks of steady content
