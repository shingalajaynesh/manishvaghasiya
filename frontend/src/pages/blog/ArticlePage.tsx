import {
  ArrowRightOutlined,
  BookOutlined,
  BulbOutlined,
  CheckCircleOutlined,
  CompassOutlined,
  DownloadOutlined,
  FieldTimeOutlined,
  FileTextOutlined,
  PlayCircleOutlined,
  ReadOutlined,
  SafetyCertificateOutlined,
  TagOutlined,
  YoutubeOutlined,
} from '@ant-design/icons'
import { Button, Tag, Typography } from 'antd'
import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import { getArticleBySlug, topicHubs } from '../../content/editorial'
import { routePaths } from '../../content/routes'
import { speakerMedia } from '../../content/speakerMedia'
import { AdContainer } from '../../shared/components/site/AdContainer'
import { EmailCaptureForm } from '../../shared/components/site/EmailCaptureForm'
import { PageHero } from '../../shared/components/site/PageHero'
import { PageSection } from '../../shared/components/site/PageSection'
import { SeoHead } from '../../shared/components/site/SeoHead'
import { NotFoundPage } from '../error/NotFoundPage'

const { Paragraph, Text, Title } = Typography

export function ArticlePage() {
  const navigate = useNavigate()
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getArticleBySlug(slug) : undefined

  // If the requested slug is an alias of a canonical article, redirect immediately
  if (article && slug && article.slug !== slug) {
    return <Navigate to={`/blog/${article.slug}`} replace />
  }

  // If no article exists, return real 404 page with noindex
  if (!article) {
    return <NotFoundPage />
  }

  const relatedHub = topicHubs.find((hub) => hub.title === article.topic)
  const canonicalUrl = `https://www.manishvaghasiya.com/blog/${article.slug}`

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    author: {
      '@type': 'Person',
      name: 'Manish Vaghasiya',
      jobTitle: 'Transformational Speaker, Author & Life Coach',
      url: 'https://www.manishvaghasiya.com/about',
      sameAs: [
        'https://instagram.com/manishvaghasiya01',
        'https://facebook.com/manish.vaghasiya.984',
        'https://www.youtube.com/channel/UCeu67v8x5d5Em3P0Wy1xG5A',
        'https://in.linkedin.com/in/manish-vaghasiya',
      ],
    },
    publisher: {
      '@type': 'Organization',
      name: 'Manish Vaghasiya Official Platform',
      url: 'https://www.manishvaghasiya.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.manishvaghasiya.com/books/images/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Gujarati.png',
      },
    },
  }

  return (
    <>
      <SeoHead
        title={`${article.title} | Manish Vaghasiya`}
        description={article.excerpt}
        canonicalUrl={canonicalUrl}
        jsonLd={articleJsonLd}
        noIndex={article.noIndex}
      />
      <PageHero
        eyebrow={article.topic}
        title={article.title}
        description={article.excerpt}
      />

      <PageSection title="Flagship Guidance Guide" description="Original experiential insights, field methodologies, and seminar lessons by Manish Vaghasiya.">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-2xl border border-[var(--line-soft)] bg-white p-7 shadow-editorial lg:p-10">
            {/* Meta Tags & E-E-A-T Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <Tag icon={<BookOutlined />} color="volcano" className="!rounded-full !px-3.5 !py-1 !text-xs font-semibold">
                  {article.readTime}
                </Tag>
                <Tag icon={<TagOutlined />} color="green" className="!rounded-full !px-3.5 !py-1 !text-xs font-semibold">
                  {article.audience}
                </Tag>
              </div>
              <span className="flex items-center gap-1 text-xs text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 font-semibold">
                <SafetyCertificateOutlined />
                <span>Original Field Experience (20+ Years Mentorship)</span>
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-[var(--text-muted)] border-b border-[var(--line-soft)] pb-4">
              <span>Published: <strong>{article.publishedAt}</strong></span>
              <span>Updated: <strong>{article.updatedAt}</strong></span>
              <span>Author: <strong>{article.author}</strong> (Author & Keynote Coach)</span>
            </div>

            {/* Author First-Person Perspective Box */}
            {article.manishPerspective ? (
              <div className="mt-6 rounded-2xl border-l-4 border-[#D4A017] bg-gradient-to-r from-amber-50/80 via-orange-50/40 to-transparent p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#D4A017] shadow-sm">
                    <img
                      src={speakerMedia.aboutPortrait}
                      alt="Manish Vaghasiya"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-earth)]">
                        Author\'s Direct Field Insight
                      </span>
                    </div>
                    <Paragraph className="!mb-0 !text-sm !italic !leading-7 !text-[var(--text-strong)]">
                      "{article.manishPerspective}"
                    </Paragraph>
                    <div className="mt-2 text-xs font-semibold text-[var(--text-muted)]">
                      — Manish Vaghasiya (From 20+ Years of Counseling in Gujarat)
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Key Takeaways */}
            {article.keyTakeaways?.length ? (
              <div className="mt-6 rounded-2xl bg-amber-50/50 border border-amber-200 p-6">
                <Title level={3} className="font-playfair !mb-3 !text-xl !text-amber-900 flex items-center gap-2">
                  <CheckCircleOutlined className="text-amber-700" />
                  <span>Key Principles & Core Takeaways</span>
                </Title>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-soft)]">
                  {article.keyTakeaways.map((takeaway) => (
                    <li key={takeaway} className="flex items-start gap-2">
                      <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-earth)]" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <AdContainer slotId="article-top-ad" />

            {/* Proprietary Methodology & Framework Highlight */}
            {article.originalFramework ? (
              <div className="my-8 rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60 p-6 shadow-md md:p-8">
                <div className="flex items-center gap-2 mb-2">
                  <CompassOutlined className="text-amber-700 text-xl" />
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
                    Official Proprietary Methodology
                  </span>
                </div>
                <Title level={3} className="font-playfair !mb-1 !text-2xl !text-amber-950">
                  {article.originalFramework.name}
                </Title>
                <p className="text-xs font-medium text-[var(--text-soft)] mb-6">
                  {article.originalFramework.tagline}
                </p>

                <div className="space-y-4">
                  {article.originalFramework.steps.map((step) => (
                    <div
                      key={step.stepNumber}
                      className="rounded-2xl border border-amber-200/80 bg-white/90 p-5 shadow-sm transition-all hover:border-amber-400"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D4A017] text-xs font-bold text-white shadow-sm">
                          {step.stepNumber}
                        </span>
                        <h4 className="font-playfair text-base font-bold text-[var(--text-strong)] m-0">
                          {step.title}
                        </h4>
                      </div>
                      <Paragraph className="!mb-2 text-sm leading-relaxed text-[var(--text-soft)] pl-10">
                        {step.description}
                      </Paragraph>
                      {step.actionRule ? (
                        <div className="ml-10 rounded-xl bg-amber-100/60 px-3.5 py-1.5 text-xs font-medium text-amber-900 border border-amber-200">
                          <strong>Action Rule:</strong> {step.actionRule}
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Main Article Sections */}
            {article.sections?.length ? (
              <div className="mt-8 space-y-10">
                {article.sections.map((section) => (
                  <section key={section.heading}>
                    <Title level={2} className="font-playfair !mb-4 !text-[1.65rem] !leading-tight !text-[var(--text-strong)]">
                      {section.heading}
                    </Title>
                    <div className="space-y-4 text-base leading-8 text-[var(--text-soft)]">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <Paragraph key={pIdx} className="!mb-0 whitespace-pre-line text-[15px] leading-7">
                          {paragraph}
                        </Paragraph>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : null}

            {/* Seminar Case Study Box */}
            {article.seminarCaseStudy ? (
              <div className="my-10 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50/70 via-slate-50 to-blue-50/30 p-6 shadow-sm md:p-8">
                <div className="flex items-center gap-2 mb-2">
                  <BulbOutlined className="text-blue-700 text-lg" />
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
                    Real Seminar Case Vignette
                  </span>
                </div>
                <Title level={3} className="font-playfair !mb-2 !text-xl !text-slate-900">
                  {article.seminarCaseStudy.title}
                </Title>
                <div className="text-xs font-semibold text-blue-700 mb-4">
                  📍 {article.seminarCaseStudy.locationOrEvent}
                </div>

                <div className="space-y-3 text-sm leading-relaxed text-slate-700">
                  <p><strong>Context & Situation:</strong> {article.seminarCaseStudy.attendeeContext}</p>
                  <p><strong>The Core Challenge:</strong> {article.seminarCaseStudy.coreDilemma}</p>
                  <div className="rounded-xl bg-blue-100/50 p-4 border border-blue-200">
                    <p className="font-bold text-blue-950 mb-1">Manish\'s Counseling Guidance:</p>
                    <p className="m-0 text-xs leading-relaxed text-blue-900">{article.seminarCaseStudy.manishGuidance}</p>
                  </div>
                  <p className="pt-1 text-emerald-800 font-semibold">
                    ✅ <strong>Measurable Breakthrough:</strong> {article.seminarCaseStudy.transformationResult}
                  </p>
                  <div className="mt-4 pt-3 border-t border-blue-200/80 text-[11px] italic text-slate-500">
                    🔒 <strong>Confidentiality Note:</strong> Real-world composite case study from Manish Vaghasiya's seminar counseling interactions. Attendee names and personal identifying details have been modified to protect family privacy.
                  </div>
                </div>
              </div>
            ) : null}

            {/* Practical Actionable Worksheet */}
            {article.practicalExercise ? (
              <div className="my-10 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/60 via-teal-50/30 to-emerald-50/50 p-6 shadow-sm md:p-8">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <FileTextOutlined className="text-emerald-700 text-lg" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Actionable Worksheet & Exercise
                    </span>
                  </div>
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <FieldTimeOutlined /> {article.practicalExercise.durationOrFrequency}
                  </span>
                </div>

                <Title level={3} className="font-playfair !mb-2 !text-xl !text-emerald-950">
                  {article.practicalExercise.title}
                </Title>
                <Paragraph className="!mb-4 !text-sm !text-emerald-900">
                  {article.practicalExercise.instructions}
                </Paragraph>

                <div className="space-y-2 mb-4">
                  {article.practicalExercise.steps.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950">
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white">
                        {sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-white/80 p-3.5 border border-emerald-200 text-xs text-emerald-900 font-semibold">
                  🎯 <strong>Expected Transformation:</strong> {article.practicalExercise.expectedOutcome}
                </div>
              </div>
            ) : null}

            {/* Embedded Seminar Keynote Video */}
            {article.embeddedVideo ? (
              <div className="my-10 rounded-3xl border border-amber-200 bg-amber-50/30 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <YoutubeOutlined className="text-red-600 text-xl" />
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    Watch Manish Vaghasiya\'s Live Keynote Seminar
                  </span>
                </div>
                <Title level={3} className="font-playfair !mb-3 !text-lg !text-[var(--text-strong)]">
                  {article.embeddedVideo.title}
                </Title>
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-md">
                  <iframe
                    src={article.embeddedVideo.embedUrl}
                    title={article.embeddedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
                {article.embeddedVideo.keyMoment ? (
                  <p className="mt-3 text-xs text-[var(--accent-earth)] font-semibold">
                    💡 {article.embeddedVideo.keyMoment}
                  </p>
                ) : null}
              </div>
            ) : null}

            {/* Supporting Academic Literature References */}
            {article.supportingSources?.length ? (
              <div className="my-8 rounded-2xl border border-[var(--line-soft)] bg-slate-50/80 p-5">
                <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  <ReadOutlined /> Supporting Psychological Research & References
                </div>
                <ul className="space-y-2 text-xs text-[var(--text-soft)]">
                  {article.supportingSources.map((source) => (
                    <li key={source.title} className="flex items-start gap-2">
                      <span className="mt-1 block h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span><strong>{source.title}</strong> — {source.citation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <AdContainer slotId="article-bottom-ad" />

            {/* FAQs */}
            {article.faqs?.length ? (
              <div className="mt-10 border-t border-[var(--line-soft)] pt-8">
                <Title level={3} className="font-playfair !mb-6 !text-2xl !text-[var(--text-strong)]">
                  Frequently Asked Questions
                </Title>
                <div className="space-y-4">
                  {article.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-2xl bg-[var(--panel-soft)] p-5 border border-[var(--line-soft)]">
                      <Text className="!mb-2 !block !text-base !font-semibold !text-[var(--text-strong)]">
                        {faq.question}
                      </Text>
                      <Paragraph className="!mb-0 !text-sm !leading-7 !text-[var(--text-soft)]">
                        {faq.answer}
                      </Paragraph>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Standardized Non-Clinical Educational Guidance Notice */}
            <div className="mt-8 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 text-xs leading-relaxed text-slate-600">
              <div className="flex items-center gap-2 mb-2 font-bold text-slate-800">
                <SafetyCertificateOutlined className="text-slate-600 text-sm" />
                <span>Educational & Mentorship Guidance Notice</span>
              </div>
              <p className="m-0 text-slate-600">
                This article reflects Manish Vaghasiya's educational mentorship and family guidance experience. It is provided for informational and self-development purposes only, and is not a substitute for clinical psychological diagnosis, psychiatric evaluation, or medical therapy. If you or a family member are facing severe psychological distress or mental health crises, please seek guidance from a licensed clinical healthcare practitioner.
              </p>
            </div>

            {/* Author E-E-A-T Bio Box */}
            <div className="mt-10 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50/70 to-orange-50/50 p-6">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#D4A017] shadow-md">
                  <img
                    src={speakerMedia.heroStage}
                    alt="Manish Vaghasiya"
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width={80}
                    height={80}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-playfair text-lg font-bold text-[var(--text-strong)]">
                      About the Author: Manish Vaghasiya
                    </h4>
                  </div>
                  <p className="text-xs text-[var(--accent-earth)] font-semibold mb-1">
                    Transformational Speaker, Author & Life Guidance Consultant • Surat, Gujarat
                  </p>
                  <p className="text-xs text-[var(--text-soft)] leading-relaxed mb-3">
                    Manish Vaghasiya has conducted keynote seminars and workshops empowering students, parents, and families across Gujarat for over two decades. Author of official Gujarati master handbooks <em>'જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો'</em> and <em>'મન હાર્યું તો બધું હાર્યું'</em>.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link to={routePaths.about} className="text-xs font-bold text-amber-800 hover:underline">
                      Read Full Author Biography & Speaking History →
                    </Link>
                    <Link to="/resources" className="text-xs font-bold text-amber-800 hover:underline">
                      Explore Published Books →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-[var(--line-soft)] bg-white p-6 shadow-editorial">
              <Text className="!mb-3 !block !text-xs !font-semibold !uppercase !tracking-[0.2em] !text-[var(--text-muted)]">
                Free Practical PDF
              </Text>
              <Title level={3} className="font-playfair !mb-2 !text-2xl !text-[var(--text-strong)]">
                {article.leadMagnet}
              </Title>
              <Paragraph className="!mb-4 !text-sm !leading-7 !text-[var(--text-soft)]">
                Download Manish Vaghasiya\'s practical PDF worksheet designed to help you implement these frameworks at home.
              </Paragraph>
              <Button
                type="primary"
                icon={<DownloadOutlined />}
                onClick={() => navigate(article.leadMagnet === 'Student Confidence Starter Guide' ? routePaths.studentGuide : routePaths.resources)}
                block
                className="!rounded-xl !bg-[#D4A017] !font-bold"
              >
                Download Free Guide
              </Button>
            </div>

            {/* Official Books Showcase */}
            <div className="rounded-2xl border border-amber-200 bg-gradient-to-b from-amber-50/50 to-white p-6 shadow-editorial">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-earth)] mb-2">
                <BookOutlined /> Official Gujarati Books
              </div>
              <Title level={4} className="font-playfair !mb-2 !text-lg !text-[var(--text-strong)]">
                Master Editions by Manish Vaghasiya
              </Title>
              <Paragraph className="!mb-4 !text-xs !leading-6 !text-[var(--text-soft)]">
                Explore full 250+ page guides on family harmony and overcoming overthinking.
              </Paragraph>
              <div className="space-y-3">
                <Link
                  to="/reader/jivan-jitvu-che"
                  className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white p-2.5 shadow-sm transition hover:border-amber-400"
                >
                  <img
                    src="/books/images/opt/jivan-jitvu-che-cover.webp"
                    alt="Book Cover"
                    className="h-12 w-9 rounded object-cover shadow"
                  />
                  <div>
                    <div className="text-xs font-bold text-[var(--text-strong)]">જીવન જીતવું છે તો પરિવારથી...</div>
                    <div className="text-[11px] text-amber-800 font-semibold">Look Inside Preview →</div>
                  </div>
                </Link>
                <Link
                  to="/reader/man-haryu-to-badhu-haryu"
                  className="flex items-center gap-3 rounded-xl border border-blue-200 bg-white p-2.5 shadow-sm transition hover:border-blue-400"
                >
                  <img
                    src="/books/images/opt/man-haryu-to-badhu-haryu-cover.webp"
                    alt="Book Cover"
                    className="h-12 w-9 rounded object-cover shadow"
                  />
                  <div>
                    <div className="text-xs font-bold text-[var(--text-strong)]">મન હાર્યું તો બધું હાર્યું</div>
                    <div className="text-[11px] text-blue-800 font-semibold">Look Inside Preview →</div>
                  </div>
                </Link>
              </div>
            </div>

            {relatedHub ? (
              <div className="rounded-2xl border border-[var(--line-soft)] bg-white p-6 shadow-editorial">
                <Text className="!mb-3 !block !text-xs !font-semibold !uppercase !tracking-[0.2em] !text-[var(--text-muted)]">
                  Topic Hub
                </Text>
                <Title level={3} className="font-playfair !mb-2 !text-2xl !text-[var(--text-strong)]">
                  {relatedHub.title}
                </Title>
                <Paragraph className="!mb-4 !text-sm !leading-7 !text-[var(--text-soft)]">
                  {relatedHub.description}
                </Paragraph>
                <Button
                  type="link"
                  icon={<ArrowRightOutlined />}
                  onClick={() => navigate(`${routePaths.topics}/${relatedHub.slug}`)}
                  className="!px-0 !text-[var(--accent-earth)]"
                >
                  Explore This Topic Hub
                </Button>
              </div>
            ) : null}

            <div className="rounded-2xl border border-[var(--line-soft)] bg-[var(--panel-soft)] p-6">
              <Text className="!mb-3 !block !text-xs !font-semibold !uppercase !tracking-[0.2em] !text-[var(--text-muted)]">
                Weekly Guidance
              </Text>
              <Title level={4} className="font-playfair !mb-2 !text-xl !text-[var(--text-strong)]">
                Join 50,000+ Readers
              </Title>
              <Paragraph className="!mb-4 !text-sm !leading-7 !text-[var(--text-soft)]">
                Receive Manish Vaghasiya\'s weekly insights on student confidence, parenting, and family harmony directly to your inbox.
              </Paragraph>
              <EmailCaptureForm successLabel="Subscribe Free" />
            </div>
          </aside>
        </div>
      </PageSection>
    </>
  )
}
