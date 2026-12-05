import { useState } from 'react'
import {
  CalendarOutlined,
  EnvironmentOutlined,
  TeamOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  YoutubeOutlined,
  PictureOutlined,
  BookOutlined,
  SafetyCertificateOutlined,
  FileTextOutlined,
  CompassOutlined,
  ArrowRightOutlined,
  GlobalOutlined,
  FilterOutlined,
} from '@ant-design/icons'
import { Button, Col, Row, Space, Tag, Typography, Table, Radio } from 'antd'
import { useNavigate, Link } from 'react-router-dom'
import { routePaths } from '../../content/routes'
import { speakerMedia, featuredVideos } from '../../content/speakerMedia'
import { PageHero } from '../../shared/components/site/PageHero'
import { PageSection } from '../../shared/components/site/PageSection'
import { SeoHead } from '../../shared/components/site/SeoHead'

const { Paragraph, Title, Text } = Typography

export interface SpeakingEvent {
  key: string
  year: string
  city: string
  venue: string
  hostInstitution: string
  topic: string
  category: 'Students' | 'Parenting' | 'Family' | 'Keynote'
  attendees: string
  highlights: string
  mediaProof?: string
}

export const speakingEventsData: SpeakingEvent[] = [
  {
    key: '1',
    year: '2024–2026',
    city: 'Surat',
    venue: 'Shree Swaminarayan Gurukul Auditorium',
    hostInstitution: 'Shree Swaminarayan Gurukul, Surat',
    topic: 'Youth Motivation & Life Goal Commitment ("શું તમે કર્યો સંકલ્પ..??")',
    category: 'Students',
    attendees: 'Students & Faculty Assembly',
    highlights: 'Live institutional keynote on student focus, academic determination, and personal commitment.',
    mediaProof: 'Live Keynote Recording on YouTube (Surat Gurukul)',
  },
  {
    key: '2',
    year: '2023–2025',
    city: 'Surat',
    venue: 'Lokmanya Vidhyalaya Assembly Hall',
    hostInstitution: 'Lokmanya Vidhyalaya',
    topic: 'Academic Focus, Daily Habits & Overcoming Distractions',
    category: 'Students',
    attendees: 'High School Students & Teachers',
    highlights: 'Interactive student keynote addressing mobile phone distraction, morning study habits, and self-belief.',
    mediaProof: 'Documented Seminar Recording',
  },
  {
    key: '3',
    year: '25 Oct 2026',
    city: 'Indoor Stadium, Surat',
    venue: 'Indoor Stadium, Surat',
    hostInstitution: 'Manish Vaghasiya / Manas Life Coach',
    topic: '3,500+ couples at “Ek Duje Ke Liye”',
    category: 'Family',
    attendees: 'Couples & Families',
    highlights: 'More than 3,500 couples attended a single evening on marriage and family; reported the next day by Surat newspapers.',
    mediaProof: 'Divya Bhaskar (Surat, 27 Oct 2026), Frontline, Mumbai Tarang, Dhabkar',
  },
  {
    key: '4',
    year: 'Jun–Dec 2026',
    city: 'Surat, Ahmedabad, Vadodara, Rajkot, Jamnagar, Jasdan, Bhavnagar',
    venue: 'Surat, Ahmedabad, Vadodara, Rajkot, Jamnagar, Jasdan, Bhavnagar',
    hostInstitution: 'Manish Vaghasiya / Manas Life Coach',
    topic: '“Ek Duje Ke Liye” couples\' programme',
    category: 'Family',
    attendees: 'Couples & Families',
    highlights: '40+ shows for couples on trust, communication and repairing strained marriages.',
    mediaProof: 'Ek Duje Ke Liye programme records',
  },
  {
    key: '5',
    year: 'Before 2024',
    city: 'Gujarat',
    venue: 'Gujarat',
    hostInstitution: 'Manish Vaghasiya / Manas Life Coach',
    topic: 'Named Youth Icon by Vishwa Gujarati Samaj',
    category: 'Keynote',
    attendees: 'Students, Parents & Educators',
    highlights: 'Gave a seminar in the presence of Gujarat\'s Chief Minister.',
    mediaProof: 'Madzine feature, 2024',
  },
  {
    key: '6',
    year: 'Ongoing',
    city: 'Gujarat',
    venue: 'Gujarat',
    hostInstitution: 'Manish Vaghasiya / Manas Life Coach',
    topic: '“Vandan” parent-honouring programmes',
    category: 'Family',
    attendees: 'Couples & Families',
    highlights: '96 programmes held where children honour their parents; at one, a 113-year-old grandmother gave her blessings.',
    mediaProof: 'Madzine feature, 2024',
  },
  {
    key: '7',
    year: '2016',
    city: 'Gujarat',
    venue: 'Gujarat',
    hostInstitution: 'Manish Vaghasiya / Manas Life Coach',
    topic: '“1 Rupiya for Nation” initiative',
    category: 'Keynote',
    attendees: 'Students, Parents & Educators',
    highlights: 'Started a social initiative encouraging people to contribute to society through small, regular acts.',
    mediaProof: 'Madzine feature, 2024',
  },
  {
    key: '8',
    year: '2010',
    city: 'Surat',
    venue: 'Surat',
    hostInstitution: 'Manish Vaghasiya / Manas Life Coach',
    topic: 'Founded Manas Life Coach',
    category: 'Keynote',
    attendees: 'Students, Parents & Educators',
    highlights: 'Set up Manas Life Coach to run student seminars, parenting seminars, and staff and teacher training workshops.',
    mediaProof: 'Manas Life Coach profile',
  },
  {
    key: '9',
    year: '2005',
    city: 'Surat',
    venue: 'Surat',
    hostInstitution: 'Manish Vaghasiya / Manas Life Coach',
    topic: 'First motivational seminar',
    category: 'Students',
    attendees: 'Students, Parents & Educators',
    highlights: 'Began speaking to students as a motivational speaker, while working as a chemistry teacher (M.Sc., B.Ed.).',
    mediaProof: 'Madzine feature, 2024',
  },
]

export function SpeakingHistoryPage() {
  const navigate = useNavigate()
  const [filterCategory, setFilterCategory] = useState<string>('All')

  const filteredEvents = filterCategory === 'All'
    ? speakingEventsData
    : speakingEventsData.filter((e) => e.category === filterCategory)

  const speakingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: 'Manish Vaghasiya',
      jobTitle: 'Transformational Speaker, Author & Life Guidance Consultant',
      url: 'https://www.manishvaghasiya.com/about',
      knowsAbout: [
        'Two decades of keynote seminars across Gujarat',
        'Student exam confidence and failure recovery',
        'Parent-teen empathetic communication',
        'Family relationship reconciliation',
      ],
    },
  }

  const columns = [
    {
      title: 'Period / Year',
      dataIndex: 'year',
      key: 'year',
      render: (text: string) => (
        <span className="font-semibold text-amber-900 whitespace-nowrap">{text}</span>
      ),
    },
    {
      title: 'City & Venue',
      dataIndex: 'city',
      key: 'city',
      render: (_: string, record: SpeakingEvent) => (
        <div>
          <div className="font-bold text-[var(--text-strong)] flex items-center gap-1">
            <EnvironmentOutlined className="text-amber-700" />
            <span>{record.city}</span>
          </div>
          <div className="text-xs text-[var(--text-soft)]">{record.venue}</div>
          <div className="text-[11px] text-[var(--text-muted)] italic">{record.hostInstitution}</div>
        </div>
      ),
    },
    {
      title: 'Keynote Guidance Focus',
      dataIndex: 'topic',
      key: 'topic',
      render: (_: string, record: SpeakingEvent) => (
        <div>
          <div className="font-semibold text-sm text-[var(--text-strong)]">{record.topic}</div>
          <div className="text-xs text-[var(--text-soft)] mt-1">{record.highlights}</div>
          <div className="mt-1">
            <Tag color={record.category === 'Students' ? 'blue' : record.category === 'Parenting' ? 'green' : record.category === 'Family' ? 'gold' : 'purple'} className="!text-[11px] !rounded-full">
              {record.category}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: 'Audience Reach',
      dataIndex: 'attendees',
      key: 'attendees',
      render: (text: string) => (
        <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 whitespace-nowrap">
          {text}
        </span>
      ),
    },
    {
      title: 'Reference Proof',
      dataIndex: 'mediaProof',
      key: 'mediaProof',
      render: (text: string) => (
        <span className="text-xs text-[var(--accent-earth)] font-medium">{text}</span>
      ),
    },
  ]

  return (
    <>
      <SeoHead
        title="Speaking History & Seminar Archive | Manish Vaghasiya"
        description="Explore the chronological record of keynote seminars, youth workshops, and family conventions delivered by Manish Vaghasiya across Gujarat and India over two decades."
        canonicalUrl="https://www.manishvaghasiya.com/speaking-history"
        jsonLd={speakingJsonLd}
      />

      <PageHero
        eyebrow="Credentials & Event Archive"
        title="Speaking History & Keynotes"
        description="A record of live seminars, educational masterclasses, and family conventions delivered by Manish Vaghasiya across Gujarat over two decades."
      />

      <PageSection
        title="Two Decades of Public Speaking (Since 2005)"
        description="Event timeline, venues and host institutions."
      >
        {/* Core Credentials & Institutional Impact */}
        <div className="mb-12 rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50/40 to-amber-50 p-8 shadow-editorial">
          <Row gutter={[24, 24]} className="text-center">
            <Col xs={12} md={6}>
              <div className="font-playfair text-3xl sm:text-4xl font-extrabold text-[var(--accent-earth)]">20+ Years</div>
              <div className="mt-1 text-xs font-bold text-[var(--text-strong)] uppercase tracking-wider">Public Speaking & Guidance</div>
            </Col>
            <Col xs={12} md={6}>
              <div className="font-playfair text-3xl sm:text-4xl font-extrabold text-[var(--accent-earth)]">3,500+</div>
              <div className="mt-1 text-xs font-bold text-[var(--text-strong)] uppercase tracking-wider">Seminars Delivered</div>
            </Col>
            <Col xs={12} md={6}>
              <div className="font-playfair text-3xl sm:text-4xl font-extrabold text-[var(--accent-earth)]">600+</div>
              <div className="mt-1 text-xs font-bold text-[var(--text-strong)] uppercase tracking-wider">Schools, plus 50+ Colleges</div>
            </Col>
            <Col xs={12} md={6}>
              <div className="font-playfair text-3xl sm:text-4xl font-extrabold text-[var(--accent-earth)]">2 Books</div>
              <div className="mt-1 text-xs font-bold text-[var(--text-strong)] uppercase tracking-wider">Written in Gujarati</div>
            </Col>
          </Row>

          <div className="mt-6 pt-6 border-t border-amber-200/80 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[var(--text-soft)]">
            <span className="flex items-center gap-1.5">
              <CheckCircleOutlined className="text-emerald-700" />
              <span>Surat, Gujarat Headquarters</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircleOutlined className="text-emerald-700" />
              <span>Speaking since 2005</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircleOutlined className="text-emerald-700" />
              <span>Founder, Manas Life Coach (2010)</span>
            </span>
          </div>
          <p className="!mb-0 mt-4 text-center text-xs text-[var(--text-soft)]">
            Seminar and institution counts are from Manas Life Coach records (25+ companies and 15+ banks also hosted training).
          </p>
        </div>

        {/* Press coverage */}
        <div className="mb-12 rounded-3xl border border-[var(--line-soft)] bg-[#fffaf3] p-6 sm:p-8 shadow-editorial">
          <Title level={3} className="font-playfair !mb-1 !text-2xl !text-[var(--text-strong)]">
            In the News
          </Title>
          <Paragraph className="!mb-5 !text-sm !text-[var(--text-soft)]">
            Newspaper and magazine coverage of Manish Vaghasiya's work.
          </Paragraph>
          <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
            <li className="rounded-2xl border border-[var(--line-soft)] bg-white p-4">
              <div className="font-semibold text-[var(--text-strong)]">Divya Bhaskar</div>
              <div className="text-xs text-[var(--text-soft)]">Surat edition, 27 October 2026</div>
              <p className="!mb-0 mt-2 text-sm text-[var(--text-soft)]">3,500+ couples gathered on one stage at the “Ek Duje Ke Liye” programme; Manish Vaghasiya spoke on love, trust and mutual respect in marriage.</p>
            </li>
            <li className="rounded-2xl border border-[var(--line-soft)] bg-white p-4">
              <div className="font-semibold text-[var(--text-strong)]">The United Frontline</div>
              <div className="text-xs text-[var(--text-soft)]">Surat</div>
              <p className="!mb-0 mt-2 text-sm text-[var(--text-soft)]">Report on the “Ek Duje Ke Liye” seminar attended by 3,500 couples.</p>
            </li>
            <li className="rounded-2xl border border-[var(--line-soft)] bg-white p-4">
              <div className="font-semibold text-[var(--text-strong)]">Mumbai Tarang</div>
              <div className="text-xs text-[var(--text-soft)]">Hindi & Gujarati daily, Surat</div>
              <p className="!mb-0 mt-2 text-sm text-[var(--text-soft)]">Coverage of 3,500+ couples at Manish Vaghasiya's “Ek Duje Ke Liye” programme.</p>
            </li>
            <li className="rounded-2xl border border-[var(--line-soft)] bg-white p-4">
              <div className="font-semibold text-[var(--text-strong)]">Dhabkar</div>
              <div className="text-xs text-[var(--text-soft)]">Surat</div>
              <p className="!mb-0 mt-2 text-sm text-[var(--text-soft)]">Coverage of the “Ek Duje Ke Liye” programme at Indoor Stadium, Surat.</p>
            </li>
            <li className="rounded-2xl border border-[var(--line-soft)] bg-white p-4">
              <div className="font-semibold text-[var(--text-strong)]">Madzine</div>
              <div className="text-xs text-[var(--text-soft)]">Edition 2024, Issue 01</div>
              <p className="!mb-0 mt-2 text-sm text-[var(--text-soft)]">Cover feature “An Inspiring Story of Manish Vaghasiya”: early life in Valardi (Babra, Amreli), teaching career, Manas Life Coach and social work.</p>
            </li>
          </ul>
        </div>

        {/* Filter Controls & Keynote Table */}
        <div className="mb-12 rounded-3xl border border-[var(--line-soft)] bg-white p-6 sm:p-8 shadow-editorial">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <Title level={3} className="font-playfair !mb-1 !text-2xl !text-[var(--text-strong)] flex items-center gap-2">
                <CalendarOutlined className="text-[#D4A017]" />
                <span>Milestones & Major Programmes</span>
              </Title>
              <Paragraph className="!mb-0 !text-xs !text-[var(--text-soft)]">
                Key moments in Manish Vaghasiya's work, with the source for each.
              </Paragraph>
            </div>

            <div className="flex items-center gap-2">
              <FilterOutlined className="text-amber-800" />
              <Radio.Group
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                size="small"
                buttonStyle="solid"
              >
                <Radio.Button value="All">All</Radio.Button>
                <Radio.Button value="Students">Students</Radio.Button>
                <Radio.Button value="Parenting">Parenting</Radio.Button>
                <Radio.Button value="Family">Family</Radio.Button>
                <Radio.Button value="Keynote">Keynote</Radio.Button>
              </Radio.Group>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table
              dataSource={filteredEvents}
              columns={columns}
              pagination={false}
              className="custom-speaking-table"
              rowClassName="align-top"
            />
          </div>
        </div>

        {/* Photographic Evidence & Live Media */}
        <div className="mb-12 rounded-3xl border border-[var(--line-soft)] bg-white p-8 shadow-editorial">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <Title level={3} className="font-playfair !mb-1 !text-2xl !text-[var(--text-strong)] flex items-center gap-2">
                <PictureOutlined className="text-[#D4A017]" />
                <span>Auditorium Photo Gallery Proof</span>
              </Title>
              <Paragraph className="!mb-0 !text-xs !text-[var(--text-soft)]">
                Original photographs capturing large student audiences, parent workshops, and keynote stages across Gujarat.
              </Paragraph>
            </div>
            <Link to={routePaths.photos} className="text-xs font-bold text-amber-800 hover:underline">
              Open Full Photo Gallery ({speakerMedia.crowdPhotos.length}+ Images) →
            </Link>
          </div>

          <Row gutter={[16, 16]}>
            {speakerMedia.crowdPhotos.slice(0, 4).map((photo, pIdx) => (
              <Col xs={12} md={6} key={pIdx}>
                <div className="group relative aspect-4/3 overflow-hidden rounded-2xl border border-[var(--line-soft)] shadow-sm">
                  <img
                    src={photo}
                    alt={`Manish Vaghasiya seminar audience photo ${pIdx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100 flex items-end p-3">
                    <span className="text-[11px] text-white font-medium">Surat / Rajkot Keynote Assembly</span>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>

        {/* Video Keynotes & Online Lectures */}
        <div className="mb-12 rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50/60 via-white to-amber-50/60 p-8 shadow-editorial">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
                <YoutubeOutlined className="text-base" />
                <span>YouTube Lectures & Keynotes</span>
              </div>
              <Title level={3} className="font-playfair !mb-1 !text-2xl !text-[var(--text-strong)]">
                Watch Full Keynote Speeches
              </Title>
            </div>
            <Link to={routePaths.videos} className="text-xs font-bold text-amber-800 hover:underline">
              View Video Library →
            </Link>
          </div>

          <Row gutter={[24, 24]}>
            {featuredVideos.slice(0, 2).map((vid, vIdx) => (
              <Col xs={24} md={12} key={vIdx}>
                <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-sm">
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black mb-3">
                    <iframe
                      src={vid.embedUrl}
                      title={vid.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                  <h4 className="font-playfair font-bold text-base text-[var(--text-strong)] mb-1">
                    {vid.title}
                  </h4>
                  <p className="text-xs text-[var(--text-soft)] mb-2 line-clamp-2">
                    {vid.description}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-amber-800 font-semibold">{vid.duration} • {vid.category}</span>
                    <a
                      href={vid.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-red-600 hover:underline"
                    >
                      Watch on YouTube ↗
                    </a>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>

        {/* Published Literary Credentials */}
        <div className="mb-12 rounded-3xl border border-[var(--line-soft)] bg-white p-8 shadow-editorial">
          <div className="flex items-center gap-2 mb-2">
            <BookOutlined className="text-[#D4A017] text-lg" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-earth)]">
              Published Master Handbooks
            </span>
          </div>
          <Title level={3} className="font-playfair !mb-3 !text-2xl !text-[var(--text-strong)]">
            Official Gujarati Guidance Books by Manish Vaghasiya
          </Title>
          <Paragraph className="!mb-6 !text-sm !leading-7 !text-[var(--text-soft)]">
            These published master editions synthesize over 20 years of field guidance and seminars across Gujarat into structured, reader-friendly guidance handbooks with interactive chapter scorecards and reflection exercises.
          </Paragraph>

          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 flex gap-4 items-start">
                <img
                  src="/books/images/opt/jivan-jitvu-che-cover.webp"
                  alt="Jivan Jitvu Che Book Cover"
                  className="h-32 rounded-lg object-cover shadow shrink-0"
                  loading="lazy"
                  decoding="async"
                  width={90}
                  height={128}
                />
                <div>
                  <h4 className="font-playfair font-bold text-lg text-[var(--text-strong)] mb-1">
                    જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો
                  </h4>
                  <p className="text-xs font-semibold text-amber-800 mb-2">276 Pages • Master Edition for Family Harmony</p>
                  <p className="text-xs text-[var(--text-soft)] leading-relaxed mb-3">
                    A comprehensive guide on resolving joint family friction, breaking cold silence at home, and implementing the 21-Day Family Emotional Repair protocol.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Link to="/reader/jivan-jitvu-che" className="text-xs font-bold text-amber-900 bg-amber-200/80 px-3 py-1 rounded-lg hover:bg-amber-300">
                      Look Inside Preview →
                    </Link>
                    <Link to="/resources" className="text-xs font-bold text-[var(--text-soft)] hover:underline py-1">
                      Buy Digital Edition (₹199)
                    </Link>
                  </div>
                </div>
              </div>
            </Col>

            <Col xs={24} md={12}>
              <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 flex gap-4 items-start">
                <img
                  src="/books/images/opt/man-haryu-to-badhu-haryu-cover.webp"
                  alt="Man Haryu To Badhu Haryu Book Cover"
                  className="h-32 rounded-lg object-cover shadow shrink-0"
                  loading="lazy"
                  decoding="async"
                  width={90}
                  height={128}
                />
                <div>
                  <h4 className="font-playfair font-bold text-lg text-[var(--text-strong)] mb-1">
                    મન હાર્યું તો બધું હાર્યું
                  </h4>
                  <p className="text-xs font-semibold text-blue-800 mb-2">150 Pages • Master Guide on Mental Resilience</p>
                  <p className="text-xs text-[var(--text-soft)] leading-relaxed mb-3">
                    Practical tools for overcoming chronic overthinking, recovering self-belief after severe academic/business setbacks, and mastering mental discipline.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Link to="/reader/man-haryu-to-badhu-haryu" className="text-xs font-bold text-blue-900 bg-blue-200/80 px-3 py-1 rounded-lg hover:bg-blue-300">
                      Look Inside Preview →
                    </Link>
                    <Link to="/resources" className="text-xs font-bold text-[var(--text-soft)] hover:underline py-1">
                      Buy Digital Edition (₹199)
                    </Link>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>

        {/* Booking Invitation CTA */}
        <div className="rounded-3xl border border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100 p-8 text-center shadow-editorial sm:p-10">
          <Title level={3} className="font-playfair !mb-2 !text-2xl !text-[var(--text-strong)] sm:!text-3xl">
            Invite Manish Vaghasiya to Speak at Your Institution
          </Title>
          <Paragraph className="mx-auto max-w-2xl !text-sm !leading-7 !text-[var(--text-soft)] mb-6">
            For school & college annual seminars, youth conventions, corporate keynotes, and community guidance assemblies. Our team coordinates date availability and program logistics promptly.
          </Paragraph>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              type="primary"
              size="large"
              onClick={() => navigate(routePaths.contact)}
              className="!rounded-xl !bg-[#D4A017] !font-bold hover:!bg-[#b88910] !h-12 !px-8"
            >
              Submit Seminar Booking Inquiry
            </Button>
            <Button
              size="large"
              onClick={() => navigate(routePaths.about)}
              className="!rounded-xl !font-semibold !h-12 !px-8"
            >
              Read Full Biography
            </Button>
          </div>
        </div>
      </PageSection>
    </>
  )
}
