/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PROJECT CONFIGURATION — all project content, media paths and links.
 *
 *  Replacing media:
 *   • Videos      → public/assets/projects/<slug>/demo.mp4 (H.264/AAC MP4, keep each file < 25 MiB
 *                   for Cloudflare static assets), then set `video.src`.
 *                   (Or set `video.embedUrl` to an external player URL, e.g. YouTube/Vimeo embed.)
 *   • Thumbnails  → public/assets/projects/<slug>/thumbnail.webp (used automatically when present).
 *   • Screenshots → public/assets/projects/<slug>/screenshot-01.webp … (used automatically when present).
 *  Any missing file falls back to a clearly labelled placeholder — nothing breaks.
 *
 *  Content rule: only verified information. Empty `techStack` arrays render a
 *  "to be confirmed" note instead of guessed technologies.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/**
 * KAREERfit live website.
 * Shown as the "Visit Live Website" button (opens in a new tab).
 */
export const KAREERFIT_LIVE_URL = 'https://kareerfit.com/'

/** Terpaling Trader live website. */
export const TERPALING_TRADER_LIVE_URL = 'https://terpalingtrader.trade/'

export interface ProjectVideoSource {
  /** Self-hosted MP4/WebM path, e.g. '/assets/projects/kareerfit/demo.mp4'. */
  src?: string
  /** Externally hosted embeddable player URL (YouTube/Vimeo embed links). */
  embedUrl?: string
  /** Poster/thumbnail image shown before playback. */
  poster: string
  /** Short label for accessibility & the placeholder. */
  title: string
}

export interface Screenshot {
  src: string
  alt: string
  caption: string
  /** 'contain' shows the whole image (e.g. portrait shots) instead of cropping to the frame. */
  fit?: 'cover' | 'contain'
}

export interface FeaturedProject {
  slug: string
  index: string
  name: string
  category: string
  organisation?: string
  projectType: string
  /** One-line summary for cards. */
  tagline: string
  description: string
  overview: string[]
  contributionsTitle: string
  contributions: string[]
  highlightsTitle: string
  highlights: { title: string; text: string }[]
  /** Optional ordered workflow (used for KRIS KOPSYA). */
  workflow?: { step: string; text: string }[]
  /** Only include when real information is available. */
  challenges?: string[]
  /** Verified technologies only. Leave empty until confirmed. */
  techStack: string[]
  /**
   * External live link. `null` means the project must NEVER show an external link
   * (e.g. confidential projects). A placeholder string shows a disabled button.
   */
  liveUrl: string | null
  confidential?: boolean
  video: ProjectVideoSource
  screenshots: Screenshot[]
  /** Two gradient stops used for this project's ambient lighting. */
  accent: [string, string]
}

type ShotSpec = string | { caption: string; fit: 'cover' | 'contain' }

const shots = (slug: string, name: string, specs: ShotSpec[]): Screenshot[] =>
  specs.map((spec, i) => {
    const { caption, fit } = typeof spec === 'string' ? { caption: spec, fit: undefined } : spec
    return {
      src: `/assets/projects/${slug}/screenshot-${String(i + 1).padStart(2, '0')}.webp`,
      alt: `${name} — ${caption}`,
      caption,
      fit,
    }
  })

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'kareerfit',
    index: '01',
    name: 'KAREERfit',
    category: 'Career Development Platform',
    organisation: 'Nova Knowledge',
    projectType: 'Internship Project',
    tagline: 'Frontend development & UI refinement for a career development platform.',
    description:
      "KAREERfit is a career development platform. I contributed to frontend development and user interface improvements, helping refine the platform's screens and overall user experience.",
    overview: [
      'KAREERfit is a career development platform developed at Nova Knowledge.',
      "During my Software Developer internship I worked on the platform's frontend, contributing to user interface improvements and helping refine its screens and overall user experience.",
    ],
    contributionsTitle: 'My Contributions',
    contributions: [
      'Contributed to frontend development for the KAREERfit platform.',
      'Delivered user interface improvements across platform screens.',
      'Helped refine the overall user experience.',
      'Reviewed the existing codebase and followed GitHub updates within the team workflow.',
    ],
    highlightsTitle: 'Focus Areas',
    highlights: [
      { title: 'Frontend Development', text: 'Building and improving the interface layer of the platform.' },
      { title: 'UI Improvements', text: 'Refining screens for clarity and consistency.' },
      { title: 'User Experience', text: 'Helping make the overall experience smoother for users.' },
    ],
    techStack: [],
    liveUrl: KAREERFIT_LIVE_URL,
    video: {
      src: '/assets/projects/kareerfit/demo.mp4',
      poster: '/assets/projects/kareerfit/thumbnail.webp',
      title: 'KAREERfit walkthrough',
    },
    screenshots: shots('kareerfit', 'KAREERfit', [
      'Home — ask KAREERfit about your career',
      'Career Quest — question cards',
      'Career Quest — personalised results',
    ]),
    accent: ['#6366F1', '#A78BFA'],
  },
  {
    slug: 'kris-kopsya',
    index: '02',
    name: 'KRIS KOPSYA',
    category: 'Software Project',
    organisation: 'Nova Knowledge',
    projectType: 'Internship Project',
    tagline: 'Requirement alignment, codebase reviews and development collaboration.',
    description:
      "Participated in project alignment, requirement discussions, codebase reviews, and development collaboration to support the project's development direction and improvements.",
    overview: [
      'KRIS KOPSYA is a software project at Nova Knowledge.',
      "I participated in project alignment, requirement discussions, codebase reviews, and development collaboration to support the project's development direction and improvements.",
      'This showcase is intentionally limited to a video demonstration and a description of my involvement. No links, URLs or source code are shared, out of respect for the project’s confidentiality.',
    ],
    contributionsTitle: 'My Involvement',
    contributions: [
      'Contributed to development and UI improvements.',
      'Took part in discussions and requirement-alignment sessions.',
      'Reviewed the existing codebase and followed GitHub updates.',
      'Worked within the team’s development workflow.',
    ],
    highlightsTitle: 'Involvement Areas',
    highlights: [
      { title: 'Project Alignment', text: 'Aligning on the project’s development direction.' },
      { title: 'Requirements', text: 'Participating in requirement discussions with the team.' },
      { title: 'Collaboration', text: 'Supporting development and improvements together with the team.' },
    ],
    workflow: [
      { step: 'Align', text: 'Project alignment and requirement-alignment sessions.' },
      { step: 'Discuss', text: 'Requirement discussions to clarify direction.' },
      { step: 'Review', text: 'Codebase reviews and following GitHub updates.' },
      { step: 'Improve', text: 'Development collaboration and UI improvements.' },
    ],
    techStack: [],
    liveUrl: null, // VIDEO ONLY — never show an external link for this project.
    confidential: true,
    video: {
      src: '/assets/projects/kris-kopsya/demo.mp4',
      poster: '/assets/projects/kris-kopsya/thumbnail.webp',
      title: 'KRIS KOPSYA demonstration',
    },
    screenshots: shots('kris-kopsya', 'KRIS KOPSYA', [
      'Customer queue — taking a number on the phone',
      'Teller counter screen',
      'Branch Manager dashboard',
      { caption: 'Branch standee display', fit: 'contain' },
    ]),
    accent: ['#38BDF8', '#6366F1'],
  },
  {
    slug: 'terpaling-trader',
    index: '03',
    name: 'Terpaling Trader',
    category: 'Trading Platform',
    projectType: 'Personal Weekend Side Project',
    tagline: 'A trading-focused digital platform, built as a personal weekend side project.',
    description:
      'Terpaling Trader is a trading-focused digital platform that I develop as a personal side project, focusing on practical trading tools, user workflows, platform improvements, and product development.',
    overview: [
      'Terpaling Trader is a trading-focused digital platform that I develop as a personal weekend side project — independent of any employment or internship.',
      'Development focuses on practical trading tools, user workflows, platform improvements, and product development.',
    ],
    contributionsTitle: 'My Contributions',
    contributions: [
      'Develop the platform as a personal weekend side project.',
      'Build practical trading tools.',
      'Design and improve user workflows.',
      'Drive ongoing platform improvements and product development.',
    ],
    highlightsTitle: 'Platform Focus',
    highlights: [
      { title: 'Practical Trading Tools', text: 'Tools built around real trading needs.' },
      { title: 'User Workflows', text: 'Flows designed to keep the experience straightforward.' },
      { title: 'Platform Improvements', text: 'Continuous iteration on the live platform.' },
      { title: 'Product Development', text: 'Owning the product direction end-to-end.' },
    ],
    techStack: [],
    liveUrl: TERPALING_TRADER_LIVE_URL,
    video: {
      src: '/assets/projects/terpaling-trader/demo.mp4',
      poster: '/assets/projects/terpaling-trader/thumbnail.webp',
      title: 'Terpaling Trader walkthrough',
    },
    screenshots: shots('terpaling-trader', 'Terpaling Trader', [
      'Landing page',
      'Marketplace — explore services',
      'Today — live gold chart and economic calendar',
    ]),
    accent: ['#A78BFA', '#34D399'],
  },
]

export interface OtherProject {
  slug: string
  name: string
  category: string
  description: string
  thumbnail: string
  accent: [string, string]
}

export const otherProjects: OtherProject[] = [
  {
    slug: 'syed-tech-solutions',
    name: 'Syed Tech Solutions Booking and Management System',
    category: 'Web Application',
    description:
      'Developed a web-based booking and management system for PC and laptop repair services, enabling users to schedule appointments and track repair progress in real time.',
    thumbnail: '/assets/projects/syed-tech-solutions/thumbnail.webp',
    accent: ['#6366F1', '#38BDF8'],
  },
  {
    slug: 'hoppy-health-adventure',
    name: 'Hoppy Health Adventure',
    category: 'Interactive Educational Game',
    description:
      'Developed an educational game that encourages healthy eating habits through a bunny character collecting healthy food and avoiding unhealthy food.',
    thumbnail: '/assets/projects/hoppy-health-adventure/thumbnail.webp',
    accent: ['#A78BFA', '#34D399'],
  },
  {
    slug: 'my-heritagelife-city',
    name: 'MY HeritageLife City',
    category: 'AI-Powered PC Travel Game – Final Year Project',
    description:
      'Developing a PC-based travel game that introduces Malaysian heritage and destinations through an interactive experience.',
    thumbnail: '/assets/projects/my-heritagelife-city/thumbnail.webp',
    accent: ['#818CF8', '#F59E0B'],
  },
]

export const getFeaturedProject = (slug: string | undefined) =>
  featuredProjects.find((p) => p.slug === slug)
