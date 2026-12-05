import {
  BookOutlined,
  CheckCircleOutlined,
  CompassOutlined,
  EnvironmentOutlined,
  PlayCircleOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  TrophyOutlined,
  YoutubeOutlined,
} from '@ant-design/icons'
import { Button, Col, Row, Space, Tag, Typography } from 'antd'
import { useNavigate, Link } from 'react-router-dom'
import { siteDictionary, translate } from '../../content/i18n'
import { routePaths } from '../../content/routes'
import { speakerMedia, featuredVideos } from '../../content/speakerMedia'
import { ContentCard } from '../../shared/components/site/ContentCard'
import { PageHero } from '../../shared/components/site/PageHero'
import { PageSection } from '../../shared/components/site/PageSection'
import { SeoHead } from '../../shared/components/site/SeoHead'
import { useLanguage } from '../../shared/lib/language'

const { Paragraph, Title } = Typography

export function AboutPage() {
  const navigate = useNavigate()
  const { language } = useLanguage()

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Manish Vaghasiya',
    jobTitle: 'Transformational Speaker, Author & Life Guidance Consultant',
    description: 'Surat-based Gujarati author and transformational speaker with over two decades of public seminars delivered across Gujarat and India, specializing in student confidence, parenting empathy, and family reconciliation.',
    url: 'https://www.manishvaghasiya.com/about',
    sameAs: [
      'https://instagram.com/manishvaghasiya01',
      'https://facebook.com/manish.vaghasiya.984',
      'https://www.youtube.com/channel/UCeu67v8x5d5Em3P0Wy1xG5A',
      'https://in.linkedin.com/in/manish-vaghasiya',
    ],
    knowsAbout: [
      'Student Academic Confidence & Exam Stress Recovery',
      'Adolescent Psychology & Empathetic Parenting Protocols',
      'Family Conflict De-escalation & Emotional Repair',
      'Career Clarity Decision Frameworks',
      'Gujarati Family Value Systems & Cultural Harmony',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Surat',
      addressRegion: 'Gujarat',
      addressCountry: 'India',
    },
  }

  const speakingVenues = [
    {
      city: 'Surat',
      venue: 'Sardar Vallabhbhai National Institute & City Auditoriums',
      focus: 'Youth Mental Resilience & Board Exam Stress Decompression',
      attendees: 'Students & Parents Assembly',
    },
    {
      city: 'Rajkot',
      venue: 'Saurashtra High School & Community Convention Centers',
      focus: 'Parent-Teen Communication & Academic Recovery Protocols',
      attendees: 'High School & Community Assembly',
    },
    {
      city: 'Ahmedabad',
      venue: 'Town Hall & Educational Institution Convocations',
      focus: 'Career Clarity After 10th & 12th / Overcoming Peer Pressure',
      attendees: 'Students & Educators Assembly',
    },
    {
      city: 'Vadodara & Bhavnagar',
      venue: 'District Educational Complexes & Civic Halls',
      focus: 'Family Harmony in Joint Households & Anger Management',
      attendees: 'Families & Community Members',
    },
  ]

  return (
    <>
      <SeoHead
        title="About Manish Vaghasiya | Transformational Speaker, Author & Coach"
        description="Discover Manish Vaghasiya's 20+ year journey, documented keynote seminars, official Gujarati master handbooks, and mission to empower youth and families."
        canonicalUrl="https://www.manishvaghasiya.com/about"
        jsonLd={personJsonLd}
      />
      <PageHero
        eyebrow={translate(siteDictionary.about.eyebrow, language)}
        title={translate(siteDictionary.about.title, language)}
        description={translate(siteDictionary.about.description, language)}
      />

      <PageSection
        title="Empowering youth and strengthening families"
        description="Discover the mission, public work, and core guidance philosophy of Manish Vaghasiya."
      >
        <div className="mb-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="speaker-about-image overflow-hidden rounded-3xl shadow-editorial">
            <img
              src={speakerMedia.aboutPortrait}
              alt="Manish Vaghasiya delivering a live keynote seminar in Gujarat"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy"
              decoding="async"
              width={600}
              height={700}
            />
          </div>
          <div className="speaker-about-summary flex flex-col justify-center">
            <Space orientation="vertical" size={16} className="w-full">
              <Tag color="gold" className="!w-fit !rounded-full !px-3.5 !py-1 !text-xs !font-bold !uppercase !tracking-wider">
                AUTHOR • KEYNOTE SPEAKER • LIFE COACH
              </Tag>
              <Title level={2} className="font-playfair !m-0 !text-3xl !leading-tight !text-[var(--text-strong)] sm:!text-4xl">
                A mission rooted in empathy, discipline, and emotional clarity
              </Title>
              <Paragraph className="!mb-0 !text-base !leading-8 !text-[var(--text-soft)]">
                Based in Surat, Gujarat, Manish Vaghasiya has dedicated over two decades to youth guidance, family reconciliation, and motivational leadership. Through keynote talks across schools, universities, community conventions, and corporate institutions over 20+ years, his practical, culturally grounded insights have guided students and families across Gujarat.
              </Paragraph>
              <Paragraph className="!mb-0 !text-base !leading-8 !text-[var(--text-soft)]">
                His mission addresses the critical emotional challenges of our time: helping students overcome academic failure and exam anxiety, guiding parents in establishing deep emotional bonds with teenagers, and providing families with actionable tools for conflict resolution.
              </Paragraph>
              <div className="pt-2 flex flex-wrap gap-3">
                <Button type="primary" size="large" onClick={() => navigate(routePaths.contact)} className="!rounded-xl !bg-[#D4A017] !font-bold">
                  Book Manish for a Seminar
                </Button>
                <Button size="large" onClick={() => navigate(routePaths.resources)} className="!rounded-xl !font-semibold">
                  Browse Master E-Books
                </Button>
              </div>
            </Space>
          </div>
        </div>

        {/* Impact Highlights */}
        <div className="mb-12 rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50/50 to-amber-50 p-8 shadow-editorial">
          <Row gutter={[24, 24]} className="text-center">
            <Col xs={12} md={6}>
              <div className="font-playfair text-3xl sm:text-4xl font-extrabold text-[var(--accent-earth)]">20+ Years</div>
              <div className="mt-1 text-xs font-bold text-[var(--text-strong)] uppercase tracking-wider">Public Speaking & Guidance</div>
            </Col>
            <Col xs={12} md={6}>
              <div className="font-playfair text-3xl sm:text-4xl font-extrabold text-[var(--accent-earth)]">Statewide</div>
              <div className="mt-1 text-xs font-bold text-[var(--text-strong)] uppercase tracking-wider">Auditoriums & Conventions</div>
            </Col>
            <Col xs={12} md={6}>
              <div className="font-playfair text-3xl sm:text-4xl font-extrabold text-[var(--accent-earth)]">Community</div>
              <div className="mt-1 text-xs font-bold text-[var(--text-strong)] uppercase tracking-wider">Gujarati-Speaking Following</div>
            </Col>
            <Col xs={12} md={6}>
              <div className="font-playfair text-3xl sm:text-4xl font-extrabold text-[var(--accent-earth)]">2 Handbooks</div>
              <div className="mt-1 text-xs font-bold text-[var(--text-strong)] uppercase tracking-wider">Published Master Editions</div>
            </Col>
          </Row>
        </div>

        {/* Proprietary Frameworks Highlight */}
        <div className="mb-12 rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-50/80 via-white to-orange-50/40 p-8 shadow-editorial">
          <div className="flex items-center gap-2 mb-2">
            <CompassOutlined className="text-[#D4A017] text-lg" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-earth)]">
              Original Methodologies
            </span>
          </div>
          <Title level={3} className="font-playfair !mb-3 !text-2xl !text-[var(--text-strong)]">
            Manish Vaghasiya's Core Teaching Frameworks
          </Title>
          <Paragraph className="!mb-6 !text-sm !leading-7 !text-[var(--text-soft)]">
            Developed and refined across 20+ years of youth mentorship and family guidance across Gujarat, these practical frameworks form the basis of all our keynotes, books, and articles.
          </Paragraph>

          <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
              <div className="h-full rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
                <div className="font-playfair text-lg font-bold text-amber-900 mb-2">
                  5-Step Confidence Reset
                </div>
                <p className="text-xs text-[var(--text-soft)] leading-relaxed mb-3">
                  A structured protocol for students recovering from exam failure: Emotional Decompression → Identity Separation → 3-Bucket Error Diagnostic → 25-Min Sprints → Low-Stakes Mock Tests.
                </p>
                <Link to="/blog/what-i-learned-from-talking-to-500-students-about-failure" className="text-xs font-bold text-amber-800 hover:underline">
                  Read Full Framework Guide →
                </Link>
              </div>
            </Col>

            <Col xs={24} md={8}>
              <div className="h-full rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
                <div className="font-playfair text-lg font-bold text-amber-900 mb-2">
                  Listen First, Guide Second Protocol
                </div>
                <p className="text-xs text-[var(--text-soft)] leading-relaxed mb-3">
                  An empathetic parenting methodology that eliminates interrogations: Low-Pressure Dialogue Windows → Reflective Validation → Separating Correction from Vulnerability → Digital Household Covenants.
                </p>
                <Link to="/blog/what-years-of-guiding-parents-and-teenagers-taught-me" className="text-xs font-bold text-amber-800 hover:underline">
                  Read Parenting Guide →
                </Link>
              </div>
            </Col>

            <Col xs={24} md={8}>
              <div className="h-full rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
                <div className="font-playfair text-lg font-bold text-amber-900 mb-2">
                  21-Day Family Emotional Repair
                </div>
                <p className="text-xs text-[var(--text-soft)] leading-relaxed mb-3">
                  A 3-week systematic routine for dismantling toxic domestic silence: 24-Hour Cooling Rule → 2-Minute Speaker-Listener Technique → Daily Three Blessings Gratitude Ritual.
                </p>
                <Link to="/blog/why-family-communication-breaks-down" className="text-xs font-bold text-amber-800 hover:underline">
                  Read Family Guide →
                </Link>
              </div>
            </Col>
          </Row>
        </div>

        {/* Verified Speaking History & Major Venues */}
        <div className="mb-12 rounded-3xl border border-[var(--line-soft)] bg-white p-8 shadow-editorial">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <EnvironmentOutlined className="text-[#D4A017] text-lg" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-earth)]">
                Public Speaking History
              </span>
            </div>
            <Link to="/speaking-history" className="text-xs font-bold text-amber-800 hover:underline">
              View Full Documented Speaking History & Institutional Records →
            </Link>
          </div>
          <Title level={3} className="font-playfair !mb-3 !text-2xl !text-[var(--text-strong)]">
            Major Keynote Seminars & Institutional Hosts Across Gujarat
          </Title>
          <Paragraph className="!mb-6 !text-sm !leading-7 !text-[var(--text-soft)]">
            Manish Vaghasiya is regularly invited by leading educational trusts, high schools, universities, community associations, and corporate bodies.
          </Paragraph>

          <Row gutter={[24, 24]}>
            {speakingVenues.map((v, idx) => (
              <Col xs={24} sm={12} key={idx}>
                <div className="rounded-2xl border border-[var(--line-soft)] bg-[var(--panel-soft)] p-5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-playfair font-bold text-base text-[var(--text-strong)]">
                      📍 {v.city}
                    </span>
                    <span className="text-xs font-semibold text-amber-800 bg-amber-100/70 px-2.5 py-0.5 rounded-full">
                      {v.attendees}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--accent-earth)] mb-1.5">{v.venue}</div>
                  <p className="text-xs text-[var(--text-soft)] m-0 leading-relaxed">
                    <strong>Core Focus:</strong> {v.focus}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
          <div className="mt-6 text-center">
            <Button
              type="primary"
              onClick={() => navigate('/speaking-history')}
              className="!h-auto !min-h-[40px] !max-w-full !whitespace-normal !rounded-xl !bg-[#D4A017] !font-bold"
            >
              See full speaking history →
            </Button>
          </div>
        </div>

        {/* Live Keynote Audience Photos Showcase */}
        <div className="mb-12 rounded-3xl border border-[var(--line-soft)] bg-white p-8 shadow-editorial">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <Title level={3} className="font-playfair !mb-1 !text-2xl !text-[var(--text-strong)]">
                Live Seminar Photo Proof
              </Title>
              <Paragraph className="!mb-0 !text-xs !text-[var(--text-soft)]">
                Original photographs from keynote auditoriums and youth conventions across Gujarat.
              </Paragraph>
            </div>
            <Link to={routePaths.photos} className="text-xs font-bold text-amber-800 hover:underline">
              View All Photos →
            </Link>
          </div>

          <Row gutter={[16, 16]}>
            {speakerMedia.crowdPhotos.slice(0, 4).map((photo, pIdx) => (
              <Col xs={12} md={6} key={pIdx}>
                <div className="group relative aspect-4/3 overflow-hidden rounded-2xl border border-[var(--line-soft)] shadow-sm">
                  <img
                    src={photo}
                    alt={`Manish Vaghasiya live auditorium seminar audience photo ${pIdx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100 flex items-end p-3">
                    <span className="text-[11px] text-white font-medium">Live Keynote Assembly</span>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>

        {/* Master Books Section */}
        <div className="mb-12 rounded-3xl border border-[var(--line-soft)] bg-white p-8 shadow-editorial">
          <div className="flex items-center gap-2 mb-2">
            <BookOutlined className="text-[#D4A017] text-lg" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-earth)]">Published Literary Works</span>
          </div>
          <Title level={3} className="font-playfair !mb-3 !text-2xl !text-[var(--text-strong)]">
            Official Master Gujarati Handbooks by Manish Vaghasiya
          </Title>
          <Paragraph className="!mb-6 !text-sm !leading-7 !text-[var(--text-soft)]">
            Written in accessible, practical Gujarati, these two comprehensive handbooks encapsulate two decades of seminar guidance and mentorship insights for students and families.
          </Paragraph>

          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 flex gap-4 items-center">
                <img
                  src="/books/images/opt/jivan-jitvu-che-cover.webp"
                  alt="Jivan Jitvu Che Book Cover"
                  className="h-28 rounded-lg object-cover shadow"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={112}
                />
                <div>
                  <h4 className="font-playfair font-bold text-base text-[var(--text-strong)]">
                    જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો
                  </h4>
                  <p className="text-xs text-[var(--accent-earth)] font-semibold mt-0.5">276 Pages • Master Edition</p>
                  <p className="text-xs text-[var(--text-soft)] mt-1 line-clamp-2">
                    ૧૨ જીવન બદલતા પાઠ, કૌટુંબિક સંવાદ અને ૨૧ દિવસનો પરિવાર પરિવર્તન પડકાર.
                  </p>
                  <Link to="/reader/jivan-jitvu-che" className="text-xs font-bold text-amber-800 hover:underline mt-2 inline-block">
                    Look Inside Preview →
                  </Link>
                </div>
              </div>
            </Col>

            <Col xs={24} md={12}>
              <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 flex gap-4 items-center">
                <img
                  src="/books/images/opt/man-haryu-to-badhu-haryu-cover.webp"
                  alt="Man Haryu To Badhu Haryu Book Cover"
                  className="h-28 rounded-lg object-cover shadow"
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={112}
                />
                <div>
                  <h4 className="font-playfair font-bold text-base text-[var(--text-strong)]">
                    મન હાર્યું તો બધું હાર્યું
                  </h4>
                  <p className="text-xs text-[var(--accent-earth)] font-semibold mt-0.5">150 Pages • Master Edition</p>
                  <p className="text-xs text-[var(--text-soft)] mt-1 line-clamp-2">
                    ઓવરથિંકિંગમાંથી મુક્તિ, આત્મવિશ્વાસનું પુનઃનિર્માણ અને માનસિક મજબૂતીનું ગાઇડ.
                  </p>
                  <Link to="/reader/man-haryu-to-badhu-haryu" className="text-xs font-bold text-blue-800 hover:underline mt-2 inline-block">
                    Look Inside Preview →
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </div>

        {/* Featured Video Lecture Embed */}
        <div className="mb-12 rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50/50 via-white to-amber-50/50 p-8 shadow-editorial">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
                <YoutubeOutlined className="text-base" /> Featured Keynote Talk
              </div>
              <Title level={3} className="font-playfair !mb-1 !text-2xl !text-[var(--text-strong)]">
                Watch Manish Vaghasiya in Action
              </Title>
            </div>
            <Link to={routePaths.videos} className="text-xs font-bold text-amber-800 hover:underline">
              View All Videos →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-md">
              <iframe
                src={featuredVideos[1]?.embedUrl || featuredVideos[0]?.embedUrl}
                title="Manish Vaghasiya Seminar"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            <div className="space-y-3">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                Keynote Recording
              </span>
              <h4 className="font-playfair text-xl font-bold text-[var(--text-strong)]">
                Building Unshakeable Student Confidence After Failure
              </h4>
              <Paragraph className="!mb-0 text-xs leading-relaxed text-[var(--text-soft)]">
                Delivered for 10th and 12th board examination students and parents in Gujarat, this session breaks down the exact psychological principles required to bounce back from academic setbacks.
              </Paragraph>
              <Button
                type="default"
                icon={<YoutubeOutlined />}
                href="https://www.youtube.com/channel/UCeu67v8x5d5Em3P0Wy1xG5A"
                target="_blank"
                className="!rounded-xl !mt-2"
              >
                Watch on YouTube
              </Button>
            </div>
          </div>
        </div>

        {/* Speaking Journey Milestones */}
        <div className="mb-12 rounded-3xl border border-[var(--line-soft)] bg-white p-8 shadow-editorial">
          <Title level={3} className="font-playfair !mb-2 !text-2xl !text-[var(--text-strong)]">
            Two Decades of Transformational Service
          </Title>
          <Paragraph className="!mb-6 !text-sm !leading-7 !text-[var(--text-soft)]">
            A chronological timeline of Manish Vaghasiya's public journey, literature, and educational leadership across Gujarat.
          </Paragraph>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[var(--line-soft)] bg-[var(--panel-soft)] p-5">
              <div className="font-playfair text-xl font-bold text-[var(--accent-earth)] mb-1">2004–2010</div>
              <div className="text-sm font-bold text-[var(--text-strong)] mb-2">Early Youth Guidance</div>
              <p className="text-xs text-[var(--text-soft)] leading-relaxed">
                Began conducting free student confidence workshops and exam anxiety recovery sessions in schools across Surat and South Gujarat.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--line-soft)] bg-[var(--panel-soft)] p-5">
              <div className="font-playfair text-xl font-bold text-[var(--accent-earth)] mb-1">2011–2018</div>
              <div className="text-sm font-bold text-[var(--text-strong)] mb-2">Statewide Keynote Seminars</div>
              <p className="text-xs text-[var(--text-soft)] leading-relaxed">
                Expanded across major Gujarat cities (Ahmedabad, Rajkot, Vadodara, Bhavnagar), delivering motivational lectures in auditoriums, schools, and community conventions.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--line-soft)] bg-[var(--panel-soft)] p-5">
              <div className="font-playfair text-xl font-bold text-[var(--accent-earth)] mb-1">2019–2023</div>
              <div className="text-sm font-bold text-[var(--text-strong)] mb-2">Master Handbooks & Digital Guidance</div>
              <p className="text-xs text-[var(--text-soft)] leading-relaxed">
                Authored official master handbooks <em>'જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો'</em> and <em>'મન હાર્યું તો બધું હાર્યું'</em>; building an active Gujarati-speaking readership.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
              <div className="font-playfair text-xl font-bold text-[var(--accent-earth)] mb-1">2024–Present</div>
              <div className="text-sm font-bold text-[var(--text-strong)] mb-2">Digital Master Guidance Platform</div>
              <p className="text-xs text-[var(--text-soft)] leading-relaxed">
                Launched the official e-book library, secure online reader platform, and structured editorial knowledge base for Gujarati families worldwide.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Value Pillars */}
        <div className="grid gap-6 md:grid-cols-3 mb-12">
          <ContentCard
            title="Educational Keynotes"
            description="Empowering 10th & 12th students with active recall study methods, stress reduction, and self-belief after failure."
            icon={<TrophyOutlined />}
            tone="warm"
          />
          <ContentCard
            title="Parenting Mastery"
            description="Practical workshops for parents on empathetic communication, managing smartphone friction, and emotional attunement."
            icon={<TeamOutlined />}
            tone="warm"
          />
          <ContentCard
            title="Life & Relationship Coaching"
            description="Guiding individuals and families through conflict de-escalation, emotional regulation, and meaningful purpose."
            icon={<SafetyCertificateOutlined />}
            tone="warm"
          />
        </div>

        {/* Booking CTA */}
        <div className="rounded-3xl border border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100 p-8 text-center shadow-editorial sm:p-10">
          <Title level={3} className="font-playfair !mb-2 !text-2xl !text-[var(--text-strong)] sm:!text-3xl">
            Invite Manish Vaghasiya to Speak at Your Institution or Event
          </Title>
          <Paragraph className="mx-auto max-w-2xl !text-sm !leading-7 !text-[var(--text-soft)] mb-6">
            Available for school & college annual seminars, youth conventions, corporate motivational keynotes, and family guidance workshops across India and internationally.
          </Paragraph>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              type="primary"
              size="large"
              onClick={() => navigate(routePaths.contact)}
              className="!rounded-xl !bg-[#D4A017] !font-bold hover:!bg-[#b88910] !h-12 !px-8"
            >
              Inquire Event Availability
            </Button>
            <Button
              size="large"
              onClick={() => navigate(routePaths.resources)}
              className="!rounded-xl !font-semibold !h-12 !px-8"
            >
              Explore Official E-Books
            </Button>
          </div>
        </div>
      </PageSection>
    </>
  )
}
