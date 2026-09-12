import { routePaths } from '../../../content/routes'

export const homeHero = {
  eyebrow: 'Gujarati-first life guidance platform',
  title: 'Practical guidance for students, parents, and families from Manish Vaghasiya.',
  description:
    "Built from Manish Vaghasiya's 20+ years of public counseling authority, this platform brings together original frameworks, seminar case studies, free PDF worksheets, and booking pathways in one trusted place.",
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
  { value: '20+ Years', label: 'Public Speaking & Guidance' },
  { value: 'Statewide', label: 'Conventions Across Gujarat' },
  { value: 'Community', label: 'Large Gujarati-Speaking Following' },
  { value: 'Surat', label: 'Primary public base' },
]

export const audiencePaths = [
  {
    title: 'For Students',
    description:
      'Confidence reset frameworks, exam anxiety elimination, deep focus habits, and career clarity for teenagers and young adults.',
    cta: 'Explore student guidance',
    to: '/topics/students-and-career-guidance',
  },
  {
    title: 'For Parents',
    description:
      'Empathetic frameworks around teenage communication, positive discipline, managing smartphone friction, and emotional attunement.',
    cta: 'Open parenting hub',
    to: '/topics/parenting',
  },
  {
    title: 'For Families',
    description:
      'Relationship repair protocols around mutual respect, conflict de-escalation, marital harmony, and joint family peace.',
    cta: 'View family hub',
    to: '/topics/family-relationships',
  },
  {
    title: 'For Organizers',
    description:
      'Keynote seminar formats, institutional outcomes, speaking history proof, and direct availability inquiry for institutions.',
    cta: 'Book Manish',
    to: routePaths.book,
  },
] as const

export const featuredLessons = [
  'What Years of Student Conversations Taught Me About Failure',
  'What Years of Guiding Parents and Teenagers Taught Me About Family Communication',
  'Why Family Communication Breaks Down in Indian Households',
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
      'Keynote programs focused on confidence reset, self-discipline, exam stress elimination, direction, and personal responsibility.',
  },
  {
    title: 'Parenting Workshops',
    description:
      'Transformational sessions that teach the Listen First, Guide Second protocol, reduce conflict, and support teenagers with emotional safety.',
  },
  {
    title: 'Family Guidance Programs',
    description:
      'Practical counseling sessions on trust, mutual respect, anger de-escalation, and healthier multi-generational family culture.',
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
      'After failing my entrance test, I was depressed and hopeless. Reading Manish Sir’s 5-Step Confidence Reset gave me the courage to bounce back stronger.',
    source: 'Keval Shah — Engineering Student, Ahmedabad',
  },
  {
    quote:
      'His keynote session for our school was extraordinary. Students, faculty, and parents left the auditorium deeply inspired and united.',
    source: 'Dr. N. K. Mehta — School Principal & Educational Director',
  },
] as const
