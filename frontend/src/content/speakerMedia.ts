const optImage = (file: string) => `/manish/opt/${file}`

const mainPortraits = [
  optImage('main-1.webp'),
  optImage('main-2.webp'),
  optImage('main-3.webp'),
  optImage('about-portrait.webp'),
  optImage('main-4.webp'),
  optImage('main-5.webp'),
  optImage('main-6.webp'),
  optImage('hero-stage.webp'),
]

const crowdPhotos = [
  optImage('crowd-1.webp'),
  optImage('crowd-2.webp'),
  optImage('crowd-3.webp'),
  optImage('crowd-4.webp'),
  optImage('hero-support.webp'),
  optImage('crowd-5.webp'),
  optImage('crowd-6.webp'),
  optImage('crowd-7.webp'),
]

const momentsPhotos = [
  optImage('moments-1.webp'),
  optImage('moments-2.webp'),
  optImage('moments-3.webp'),
  optImage('moments-4.webp'),
  optImage('moments-5.webp'),
  optImage('moments-6.webp'),
  optImage('moments-7.webp'),
  optImage('moments-8.webp'),
]

export interface FeaturedVideo {
  id: string
  title: string
  category: string
  duration: string
  description: string
  youtubeUrl: string
  embedUrl: string
}

export const featuredVideos: FeaturedVideo[] = [
  {
    id: 'talk-1',
    title: 'તમારાં બાળકને આ રીતે સંસ્કાર આપો (Parenting & Cultural Values)',
    category: 'Parenting & Guidance',
    duration: '18:45',
    description: 'Manish Vaghasiya outlines the emotional foundation for instilling character, empathy, and family values in children.',
    youtubeUrl: 'https://www.youtube.com/watch?v=WGY-cvRR71U',
    embedUrl: 'https://www.youtube-nocookie.com/embed/WGY-cvRR71U',
  },
  {
    id: 'talk-2',
    title: 'તમારાં સ્વભાવને RESET કરો… LIFE Auto SET થઇ જશે (Habits & Mindset Reset)',
    category: 'Personal Development',
    duration: '14:20',
    description: 'A practical keynote on rewiring habitual temperaments and daily routines to achieve personal consistency and inner strength.',
    youtubeUrl: 'https://www.youtube.com/watch?v=1qqO-uouvSg',
    embedUrl: 'https://www.youtube-nocookie.com/embed/1qqO-uouvSg',
  },
  {
    id: 'talk-3',
    title: 'જો હસતા શીખી ગયા… તો જીવનમાં ક્યારેય હારશો નહીં (Emotional Resilience)',
    category: 'Emotional Resilience',
    duration: '12:10',
    description: 'Guiding young adults and professionals on facing adversity with calm courage, optimism, and unshakeable self-belief.',
    youtubeUrl: 'https://www.youtube.com/watch?v=iw1cys9NQYo',
    embedUrl: 'https://www.youtube-nocookie.com/embed/iw1cys9NQYo',
  },
  {
    id: 'talk-4',
    title: 'પરિવાર સાથે રાખવો છે ? પરિવાર કેમ ટકતો નથી ? (Family Peace & Living Together)',
    category: 'Family Relationships',
    duration: '22:05',
    description: 'Core principles of mutual patience, active listening, and conflict resolution across Indian joint and nuclear households.',
    youtubeUrl: 'https://www.youtube.com/watch?v=fhCA9kmyo9c',
    embedUrl: 'https://www.youtube-nocookie.com/embed/fhCA9kmyo9c',
  },
  {
    id: 'talk-5',
    title: 'શું તમે કર્યો સંકલ્પ..?? | Motivational Keynote at Surat Gurukul',
    category: 'Youth Motivation',
    duration: 'Live Keynote',
    description: 'Live institutional seminar delivered by Manish Vaghasiya to students at Surat Gurukul on building unwavering commitment to life goals.',
    youtubeUrl: 'https://www.youtube.com/watch?v=dHkkpoKq9r4',
    embedUrl: 'https://www.youtube-nocookie.com/embed/dHkkpoKq9r4',
  },
]

export const speakerMedia = {
  heroStage: optImage('hero-stage.webp'),
  heroSupport: optImage('hero-support.webp'),
  aboutPortrait: optImage('about-portrait.webp'),
  footerPortrait: optImage('footer-portrait.webp'),
  homePreview: [optImage('main-2.webp'), optImage('crowd-3.webp'), optImage('crowd-6.webp'), optImage('moments-2.webp')],
  mainPortraits,
  crowdPhotos,
  momentsPhotos,
  allPhotos: [...mainPortraits, ...crowdPhotos, ...momentsPhotos],
  featuredVideos,
} as const
