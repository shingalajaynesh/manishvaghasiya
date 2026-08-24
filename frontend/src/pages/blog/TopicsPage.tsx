import {
  ArrowRightOutlined,
  BookOutlined,
  ClockCircleOutlined,
  CompassOutlined,
  FolderOpenOutlined,
  HeartOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Button, Card, Col, Row, Tag, Typography } from 'antd'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { articles, topicHubs, getTopicHubBySlug } from '../../content/editorial'
import { routePaths } from '../../content/routes'
import { PageHero } from '../../shared/components/site/PageHero'
import { PageSection } from '../../shared/components/site/PageSection'
import { SeoHead } from '../../shared/components/site/SeoHead'

const { Paragraph, Title, Text } = Typography

const topicIcons: Record<string, JSX.Element> = {
  parenting: <HeartOutlined className="text-2xl text-rose-600" />,
  'family-relationships': <TeamOutlined className="text-2xl text-amber-600" />,
  'students-and-career-guidance': <UserOutlined className="text-2xl text-blue-600" />,
}

export function TopicsPage() {
  const navigate = useNavigate()
  const { slug } = useParams<{ slug?: string }>()

  // If a specific topic slug is provided, render that topic hub
  if (slug) {
    const hub = getTopicHubBySlug(slug)

    if (!hub) {
      return (
        <PageHero
          eyebrow="Topic Hub"
          title="Topic Not Found"
          description="The requested topic category does not exist. Please explore our main topics overview."
        />
      )
    }

    const pillarArticle = articles.find((a) => a.slug === hub.pillarArticleSlug)
    const supportingArticles = articles.filter((a) =>
      hub.supportingArticleSlugs.includes(a.slug)
    )
    const topicArticles = articles.filter(
      (a) => a.topic.toLowerCase().replace(/\s+/g, '-') === hub.slug || a.topic === hub.title
    )

    const canonicalUrl = `https://www.manishvaghasiya.com/topics/${hub.slug}`

    return (
      <>
        <SeoHead
          title={`${hub.title} Guidance & Life Strategies | Manish Vaghasiya`}
          description={hub.description}
          canonicalUrl={canonicalUrl}
        />
        <PageHero
          eyebrow="Topic Hub & Knowledge Base"
          title={hub.title}
          description={hub.description}
        />

        {/* Pillar Guide Section */}
        {pillarArticle && (
          <PageSection
            title="Featured Pillar Guide"
            description="Start with our flagship, in-depth framework for this topic."
          >
            <div className="rounded-2xl border border-[var(--line-soft)] bg-white p-6 shadow-editorial sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Tag color="volcano" className="!rounded-full !px-3 !py-0.5 font-semibold text-xs">
                  Pillar Master Guide
                </Tag>
                <Tag color="blue" className="!rounded-full !px-3 !py-0.5 font-semibold text-xs">
                  {pillarArticle.readTime}
                </Tag>
              </div>
              <Title level={2} className="font-playfair !mt-2 !mb-3 !text-2xl sm:!text-3xl">
                {pillarArticle.title}
              </Title>
              <Paragraph className="!text-base !leading-7 !text-[var(--text-soft)] !max-w-3xl mb-6">
                {pillarArticle.excerpt}
              </Paragraph>

              {pillarArticle.keyTakeaways && (
                <div className="rounded-xl bg-[var(--panel-soft)] p-5 mb-6">
                  <Text strong className="block text-sm text-[var(--text-strong)] mb-2">
                    Key Pillar Takeaways:
                  </Text>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--text-soft)]">
                    {pillarArticle.keyTakeaways.slice(0, 3).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <Button
                type="primary"
                size="large"
                icon={<BookOutlined />}
                onClick={() => navigate(`/blog/${pillarArticle.slug}`)}
                className="!bg-[var(--accent-earth)] font-semibold"
              >
                Read Full Master Guide <ArrowRightOutlined />
              </Button>
            </div>
          </PageSection>
        )}

        {/* Supporting Guides Grid */}
        <PageSection
          title={`All ${hub.title} Articles & Guides`}
          description={`Explore comprehensive guides and actionable frameworks in ${hub.title.toLowerCase()}.`}
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(supportingArticles.length > 0 ? supportingArticles : topicArticles).map((article) => (
              <Card
                key={article.slug}
                className="rounded-2xl border border-[var(--line-soft)] shadow-sm hover:shadow-editorial transition-all duration-300 flex flex-col justify-between"
                bodyStyle={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Tag color="volcano" className="!rounded-full !px-2.5 !py-0.5 text-xs font-semibold">
                      {article.audience}
                    </Tag>
                    <span className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <ClockCircleOutlined /> {article.readTime}
                    </span>
                  </div>
                  <Title level={4} className="font-playfair !mt-1 !mb-2 line-clamp-2">
                    {article.title}
                  </Title>
                  <Paragraph className="!text-xs !leading-5 !text-[var(--text-soft)] line-clamp-3 mb-4">
                    {article.excerpt}
                  </Paragraph>
                </div>
                <div className="pt-4 border-t border-[var(--line-soft)] mt-auto">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-earth)] hover:underline"
                  >
                    Read Guide <ArrowRightOutlined className="text-[10px]" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button
              size="large"
              icon={<CompassOutlined />}
              onClick={() => navigate(routePaths.blog)}
              className="font-semibold"
            >
              Browse All 20+ Articles in Main Blog
            </Button>
          </div>
        </PageSection>
      </>
    )
  }

  // If no slug is provided, render the main Topics Overview index
  return (
    <>
      <SeoHead
        title="Explore Topic Categories | Manish Vaghasiya"
        description="Browse topic hubs on parenting teenagers, student exam confidence, career guidance, and family relationship harmony by Manish Vaghasiya."
        canonicalUrl="https://www.manishvaghasiya.com/topics"
      />
      <PageHero
        eyebrow="Knowledge Categories"
        title="Explore Topics & Life Guidance Hubs"
        description="Structured, thematic knowledge hubs bringing together our most impactful seminars, articles, and practical exercises."
      />

      <PageSection
        title="Core Thematic Hubs"
        description="Choose a category below to access specialized guides, pillar frameworks, and practical family tools."
      >
        <div className="grid gap-8 md:grid-cols-3">
          {topicHubs.map((hub) => {
            const count = articles.filter(
              (a) => a.topic.toLowerCase().replace(/\s+/g, '-') === hub.slug || a.topic === hub.title
            ).length

            return (
              <div
                key={hub.slug}
                className="rounded-2xl border border-[var(--line-soft)] bg-white p-7 shadow-editorial flex flex-col justify-between hover:border-[var(--accent-earth)] transition-all"
              >
                <div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--panel-soft)]">
                    {topicIcons[hub.slug] || <FolderOpenOutlined className="text-2xl text-[var(--accent-earth)]" />}
                  </div>
                  <Title level={3} className="font-playfair !mb-2 !text-xl">
                    {hub.title}
                  </Title>
                  <Paragraph className="!text-sm !leading-6 !text-[var(--text-soft)] mb-4">
                    {hub.description}
                  </Paragraph>
                  <Tag color="default" className="!rounded-full !px-3 !py-0.5 text-xs font-semibold mb-6">
                    {count} In-Depth Guides Available
                  </Tag>
                </div>

                <Button
                  type="primary"
                  block
                  icon={<ArrowRightOutlined />}
                  onClick={() => navigate(`/topics/${hub.slug}`)}
                  className="!bg-[var(--accent-earth)] font-semibold mt-4"
                >
                  Explore {hub.title} Hub
                </Button>
              </div>
            )
          })}
        </div>
      </PageSection>
    </>
  )
}
