import { routePaths } from '../../../content/routes'

export const homeHero = {
  eyebrow: 'Gujarati-first life guidance platform',
  title: 'Practical guidance for students, parents, and families from Manish Vaghasiya.',
  description:
    "Built from Manish Vaghasiya's public authority, this platform brings together helpful articles, seminar insights, free resources, and booking pathways in one trusted place.",
  primaryCta: {
    label: 'Explore Topics',
    to: routePaths.topics,
  },
  secondaryCta: {
    label: 'Get Free Resources',
    to: routePaths.studentGuide,
  },
}

export const socialProof = [
  { value: '1.5M+', label: 'Instagram followers' },
  { value: '192K+', label: 'YouTube subscribers' },
  { value: '4500+', label: 'Programs conducted' },
  { value: 'Surat', label: 'Primary public base' },
]

export const audiencePaths = [
  {
    title: 'For Students',
    description:
      'Confidence, exam pressure, habits, career direction, and emotional steadiness for teenagers and young adults.',
    cta: 'Explore student guidance',
    to: '/topics/students-and-career-guidance',
  },
  {
    title: 'For Parents',
    description:
      'Supportive articles and workshops around communication, discipline, emotional support, and understanding teenagers better.',
    cta: 'Open parenting hub',
    to: '/topics/parenting',
  },
  {
    title: 'For Families',
    description:
      'Relationship guidance around respect, communication, trust repair, marriage conversations, and home culture.',
    cta: 'View family hub',
    to: '/topics/family-relationships',
  },
  {
    title: 'For Organizers',
    description:
      'Seminar formats, program outcomes, credibility signals, and clear contact options for institutions and event teams.',
    cta: 'Book Manish',
    to: routePaths.book,
  },
] as const

export const featuredLessons = [
  'How parents can better understand teenagers',
  'Why family communication breaks down',
  'How students can build confidence after failure',
]

export const homeResources = [
  {
    title: 'Student Confidence Starter Guide',
    description: 'A practical free guide for students facing self-doubt, exam pressure, or study stagnation.',
    to: routePaths.studentGuide,
  },
  {
    title: '21 Family Communication Tips',
    description: 'A practical framework designed to resolve misunderstandings and build everyday warmth at home.',
    to: routePaths.resources,
  },
  {
    title: 'Parenting Mistakes Gujarati Families Should Avoid',
    description: 'An empathetic, actionable guide helping parents understand modern youth and communicate without shouting.',
    to: routePaths.resources,
  },
] as const

export const programHighlights = [
  {
    title: 'Student Seminars',
    description:
      'Programs focused on confidence, discipline, exam mindset, direction, and personal responsibility.',
  },
  {
    title: 'Parenting Workshops',
    description:
      'Sessions that help parents communicate better, reduce conflict, and support children with more emotional awareness.',
  },
  {
    title: 'Family Guidance Programs',
    description:
      'Practical sessions on trust, relationships, communication, values, and healthier family culture.',
  },
] as const

export const testimonials = [
  {
    quote:
      'Manish Bhai’s seminar in Surat completely changed how I talk to my teenage son. The shouting stopped, and genuine friendship began.',
    source: 'Bhavna Patel — Parent, Surat',
  },
  {
    quote:
      'After failing my entrance test, I was depressed and hopeless. Reading Manish Sir’s study frameworks gave me the courage to bounce back stronger.',
    source: 'Keval Shah — Engineering Student, Ahmedabad',
  },
  {
    quote:
      'His keynote session for our school was extraordinary. Over 1,500 students and parents left the auditorium deeply inspired and united.',
    source: 'Dr. N. K. Mehta — School Principal & Educational Director',
  },
] as const

