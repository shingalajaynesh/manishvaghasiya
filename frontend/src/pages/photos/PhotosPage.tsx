import { Button, Card, Col, Image, Row, Space, Tabs, Tag, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import { routePaths } from '../../content/routes'
import { speakerMedia } from '../../content/speakerMedia'
import { PageHero } from '../../shared/components/site/PageHero'
import { PageSection } from '../../shared/components/site/PageSection'
import { SeoHead } from '../../shared/components/site/SeoHead'

const { Paragraph, Title } = Typography

const galleryGroups = [
  {
    key: 'all',
    label: 'All photos',
    images: speakerMedia.allPhotos,
    description: 'A full visual collection across stage sessions, audience scale, and public event moments.',
  },
  {
    key: 'main',
    label: 'Main portraits',
    images: speakerMedia.mainPortraits,
    description: 'Portrait-led photographs that work best for branding, media, and profile storytelling.',
  },
  {
    key: 'crowd',
    label: 'Crowd and stage',
    images: speakerMedia.crowdPhotos,
    description: 'Wide live-event imagery that shows reach, stage presence, and seminar energy.',
  },
  {
    key: 'moments',
    label: 'Moments',
    images: speakerMedia.momentsPhotos,
    description: 'Human event moments that add warmth, emotion, and audience connection.',
  },
]

export function PhotosPage() {
  const navigate = useNavigate()
  return (
    <>
      <SeoHead
        title="Event Photography Gallery | Manish Vaghasiya"
        description="Browse authentic event photography, stage moments, crowd scale, and main portraits of Manish Vaghasiya from seminars and public speaking sessions."
        canonicalUrl="https://www.manishvaghasiya.com/photos"
      />
      <PageHero
        eyebrow="Photo gallery"
        title="A dedicated visual gallery for Manish Vaghasiya."
        description="A cleaner place to explore portraits, stage photography, crowd scale, and real event moments without overloading the homepage."
      />

      <PageSection
        title="Visual library"
        description="This page holds the strongest approved photographs in one professional browsing experience."
        tone="warm"
      >
        <div className="photo-gallery-shell">
          <div className="photo-gallery-highlight">
            <div className="photo-gallery-highlight__image">
              <img src={speakerMedia.heroStage} alt="Manish Vaghasiya addressing a large audience" className="h-full w-full object-cover" />
            </div>

            <Card variant="borderless" className="photo-gallery-highlight__card">
              <Space orientation="vertical" size={14} className="w-full">
                <Tag variant="filled" color="volcano" className="!w-fit !rounded-full !px-3 !py-1 !text-xs !font-semibold !uppercase !tracking-[0.15em]">
                  Live Keynote Gallery
                </Tag>
                <Title level={3} className="font-playfair !m-0 !text-2xl !leading-tight !text-[var(--text-strong)]">
                  Capturing Two Decades of Inspiring Live Programs
                </Title>
                <Paragraph className="!mb-0 !text-base !leading-8 !text-[var(--text-soft)]">
                  Explore authentic photographs from auditoriums, school assemblies, youth conventions, and family workshops conducted across Gujarat and India.
                </Paragraph>
                <Button type="primary" onClick={() => navigate(routePaths.contact)}>
                  Book for an Event
                </Button>

              </Space>
            </Card>
          </div>

          <Tabs
            defaultActiveKey="all"
            className="responsive-photo-tabs"
            items={galleryGroups.map((group) => ({
              key: group.key,
              label: group.label,
              children: (
                <Space orientation="vertical" size={20} className="w-full">
                  <Paragraph className="!mb-0 !max-w-3xl !text-base !leading-8 !text-[var(--text-soft)]">
                    {group.description}
                  </Paragraph>
                  <Row gutter={[18, 18]}>
                    {group.images.map((image, index) => (
                      <Col xs={24} sm={12} xl={8} key={`${group.key}-${index}`}>
                        <div className="photo-card">
                          <Image
                            src={image}
                            alt={`${group.label} image ${index + 1}`}
                            preview={{ mask: 'View' }}
                            className="photo-card__image"
                          />
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Space>
              ),
            }))}
          />
        </div>
      </PageSection>
    </>
  )
}
