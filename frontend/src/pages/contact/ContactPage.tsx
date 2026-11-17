import { EnvironmentOutlined, MailOutlined } from '@ant-design/icons'
import { Alert, Button, Input, Typography } from 'antd'
import { useState } from 'react'
import { siteDictionary, translate } from '../../content/i18n'
import { ContentCard } from '../../shared/components/site/ContentCard'
import { PageHero } from '../../shared/components/site/PageHero'
import { PageSection } from '../../shared/components/site/PageSection'
import { SeoHead } from '../../shared/components/site/SeoHead'
import { useLanguage } from '../../shared/lib/language'
import { API_URL } from '../../shared/lib/api'

const { Paragraph, Title } = Typography
const { TextArea } = Input

export function ContactPage() {
  const { language } = useLanguage()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    city: '',
    subject: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg(null)

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactData),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit contact message. Please try again.')
      }

      setSubmitted(true)
    } catch (err: any) {
      setErrorMsg(err.message || 'Unable to submit your message at this time. Please email us directly at manishvaghasiya.tech@gmail.com.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SeoHead
        title="Contact Manish Vaghasiya Team | Inquiries & Support"
        description="Get in touch with the Manish Vaghasiya team for event bookings, seminar availability, media inquiries, and program details."
        canonicalUrl="https://www.manishvaghasiya.com/contact"
      />
      <PageHero
        eyebrow={translate(siteDictionary.contact.eyebrow, language)}
        title={translate(siteDictionary.contact.title, language)}
        description={translate(siteDictionary.contact.description, language)}
      />

      <PageSection title="Direct contact details" description="Reach out to our event coordination and audience support team directly.">
        <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto mb-12">
          <ContentCard
            title="Email Support"
            description="manishvaghasiya.tech@gmail.com (Average reply time: within 24 hours)"
            icon={<MailOutlined />}
            tone="warm"
          />
          <ContentCard
            title="Official Office Base"
            description="Surat, Gujarat, India"
            icon={<EnvironmentOutlined />}
            tone="warm"
          />
          <ContentCard
            title="Working Hours"
            description="Monday – Saturday: 9:30 AM to 6:30 PM IST (Closed Sundays)"
            icon={<MailOutlined />}
            tone="warm"
          />
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl border border-[var(--line-soft)] bg-white p-8 shadow-editorial">
          <Title level={3} className="font-playfair !mb-2">Send Us a Message</Title>
          <Paragraph className="!mb-6 !text-sm !text-[var(--text-soft)]">
            Have a question regarding articles, educational resources, or speaking events? Fill out the form below.
          </Paragraph>

          {errorMsg && (
            <div className="mb-6">
              <Alert
                type="error"
                showIcon
                message="Submission Error"
                description={errorMsg}
                closable
                onClose={() => setErrorMsg(null)}
              />
            </div>
          )}

          {submitted ? (
            <div className="rounded-xl bg-green-50 p-6 text-center text-green-700">
              <Title level={4} className="!text-green-800 !mb-1">Message Sent!</Title>
              <p className="text-sm">Thank you for reaching out. Your message has been received, and our team will get back to you promptly.</p>
              <Button
                type="default"
                className="mt-4 !rounded-xl"
                onClick={() => {
                  setSubmitted(false)
                  setContactData({ name: '', email: '', city: '', subject: '', message: '' })
                }}
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">Your Name *</label>
                  <Input
                    required
                    placeholder="Enter your name"
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">Email Address *</label>
                  <Input
                    type="email"
                    required
                    placeholder="yourname@gmail.com"
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">City / Location (Optional)</label>
                  <Input
                    placeholder="e.g. Surat, Gujarat"
                    value={contactData.city}
                    onChange={(e) => setContactData({ ...contactData, city: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">Subject *</label>
                  <Input
                    required
                    placeholder="e.g. Inquiry regarding Student Guidance"
                    value={contactData.subject}
                    onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">Message *</label>
                <TextArea
                  rows={4}
                  required
                  placeholder="Write your message here (minimum 10 characters)..."
                  value={contactData.message}
                  onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                />
              </div>
              <Button type="primary" size="large" htmlType="submit" loading={loading} block className="!mt-4 !rounded-xl !bg-[var(--accent-earth)]">
                Send Message
              </Button>
            </form>
          )}
        </div>
      </PageSection>
    </>
  )
}
