import { routePaths } from '../../../content/routes'

export const homeHero = {
  eyebrow: 'Gujarati-first life guidance platform',
  title: 'Practical guidance for students, parents, and families from Manish Vaghasiya.',
  description:
    "Built from Manish Vaghasiya's 20+ years of public speaking, student mentorship, and family guidance, this platform brings together his published Gujarati books, authentic keynote talks, practical articles, and direct seminar booking pathways.",
  primaryCta: {
    label: 'Explore Topics',
    to: routePaths.topics,
  },
  secondaryCta: {
    label: 'Explore Student Guidance',
    to: '/topics/students-and-career-guidance',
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
      'Confidence reset frameworks, handling exam stress, building deep focus habits, and career clarity for teenagers and young adults.',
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
      'Practical perspectives on mutual respect, conflict de-escalation, marital harmony, and joint family peace.',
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
    title: 'Student & Career Guidance Hub',
    description: 'A practical guidance hub for students facing self-doubt, exam pressure, or study stagnation.',
    to: '/topics/students-and-career-guidance',
  },
  {
    title: 'Parenting Guidance Hub',
    description: 'Actionable guidance helping parents understand modern youth and communicate without shouting.',
    to: '/topics/parenting',
  },
  {
    title: 'Family Guidance Hub',
    description: 'Perspectives on resolving misunderstandings and building everyday warmth at home.',
    to: '/topics/family-relationships',
  },
] as const

export const programHighlights = [
  {
    title: 'Student Seminars',
    description:
      'Keynote programs focused on confidence reset, self-discipline, handling exam stress, direction, and personal responsibility.',
  },
  {
    title: 'Parenting Workshops',
    description:
      'Mentorship sessions that teach listening first, guidance second, reducing conflict, and supporting teenagers with emotional safety.',
  },
  {
    title: 'Family Guidance Programs',
    description:
      'Practical guidance sessions on trust, mutual respect, anger de-escalation, and healthier multi-generational family culture.',
  },
] as const
