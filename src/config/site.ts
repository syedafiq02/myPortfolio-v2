/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — single source of truth for personal details & links.
 *
 *  To update a link, change it here only. Any value left as an empty string ('')
 *  is treated as "not configured yet" and the UI shows a clearly labelled,
 *  disabled placeholder instead of a broken link.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  wordmark: 'AFIQ.DEV',
  fullName: 'Syed Muhamad Afiq Bin Syed Masohor',
  shortName: 'Syed Afiq',
  initials: 'SA',
  title: 'Junior Software Developer | Web Developer | Multimedia Computing',
  titleParts: ['Junior Software Developer', 'Web Developer', 'Multimedia Computing'],
  location: 'Malaysia',

  /** Profile photo. Drop a file at public/assets/profile/profile.webp and set the path. '' = monogram placeholder. */
  profileImage: '/assets/profile/profile.webp',

  contact: {
    email: 'syedafiq308@gmail.com',
    /** TODO: replace with the real GitHub profile URL, e.g. 'https://github.com/your-username'. */
    github: '',
    /** TODO: replace with the real LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/your-handle'. */
    linkedin: '',
  },

  /**
   * CV download. Place the PDF at public/assets/cv/Syed-Afiq-CV.pdf.
   * If the file is missing the UI shows a "CV not uploaded yet" notice instead of a broken download.
   */
  cv: {
    url: '/assets/cv/Syed-Afiq-CV.pdf',
    fileName: 'Syed-Afiq-CV.pdf',
  },
} as const

export const hero = {
  /** Small status chip in the hero. Edit or set to the wording you prefer. */
  status: 'Open to opportunities',
  eyebrow: 'Junior Software Developer',
  heading: 'Building Digital Experiences & Software Solutions.',
  supporting:
    "I'm Syed Afiq, a Junior Software Developer passionate about building practical applications, interactive experiences, and digital products.",
  /** Small technology indicators — taken from the verified skills list. */
  techIndicators: ['Java', 'PHP', 'Lua', 'MySQL', 'Git', 'Cloudflare'],
}

export const about = {
  intro: [
    'I am a Computer Science (Multimedia Computing) student with hands-on experience in software development, web application development, and technical problem-solving.',
    'I enjoy building practical digital solutions, developing application features, improving frontend interfaces, working with existing codebases, and exploring new technologies.',
    'I am passionate about software development, interactive applications, and creating meaningful digital experiences.',
  ],
  developmentInterests: [
    'Building practical digital solutions',
    'Developing application features',
    'Improving frontend interfaces',
    'Working with existing codebases',
  ],
  technicalInterests: [
    'Software development',
    'Interactive applications',
    'Meaningful digital experiences',
    'Exploring new technologies',
  ],
}

export interface Education {
  qualification: string
  institution: string
  period: string
  current?: boolean
}

export const education: Education[] = [
  {
    qualification: 'Bachelor of Computer Science (Multimedia Computing) with Honours',
    institution: 'Universiti Tun Hussein Onn Malaysia',
    period: 'October 2023 – Present',
    current: true,
  },
  {
    qualification: 'Diploma of Information Technology',
    institution: 'Universiti Tun Hussein Onn Malaysia',
    period: 'October 2020 – September 2022',
  },
]

export interface Experience {
  role: string
  organisation: string
  period: string
  type: string
  responsibilities: string[]
  /** Slugs of featured projects linked to this role. */
  relatedProjects?: string[]
}

export const experience: Experience[] = [
  {
    role: 'Software Developer Intern',
    organisation: 'Nova Knowledge',
    period: 'August 2026 – January 2027',
    type: 'Internship',
    responsibilities: [
      'Contributed to frontend development and UI improvements for the KAREERfit platform.',
      'Contributed to development and UI improvements, discussions, and requirement-alignment sessions for KRIS KOPSYA.',
      'Reviewed existing codebases and followed GitHub updates.',
      'Worked with team development workflows.',
    ],
    relatedProjects: ['kareerfit', 'kris-kopsya'],
  },
  {
    role: 'FiveM Server Developer',
    organisation: 'MYRP Legacy',
    period: 'February 2023 – August 2026',
    type: 'Server Development',
    responsibilities: [
      'Developed and customised FiveM servers.',
      'Configured scripts and managed server resources.',
      'Modified and integrated Lua-based scripts.',
      'Troubleshot server performance issues, bugs, and script conflicts.',
      'Managed server setup, maintenance, and updates.',
    ],
  },
  {
    role: 'IT Support Technician Intern',
    organisation: 'Kemamang IT Hub',
    period: 'October 2022 – February 2023',
    type: 'Internship',
    responsibilities: [
      'Performed laptop and desktop PC maintenance.',
      'Diagnosed hardware and software issues.',
      'Installed operating systems, drivers, and essential software.',
      'Provided technical support.',
    ],
  },
]

export type SkillIcon =
  | 'code'
  | 'globe'
  | 'database'
  | 'git'
  | 'cloud'
  | 'chart'
  | 'palette'
  | 'sparkles'

export interface SkillGroup {
  title: string
  icon: SkillIcon
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  { title: 'Programming Languages', icon: 'code', skills: ['Java', 'PHP', 'Lua'] },
  { title: 'Web Technologies', icon: 'globe', skills: ['HTML', 'CSS', 'Basic UI/UX Design'] },
  { title: 'Database', icon: 'database', skills: ['MySQL'] },
  { title: 'Version Control', icon: 'git', skills: ['Git', 'GitHub'] },
  { title: 'Systems & Cloud', icon: 'cloud', skills: ['Windows Server', 'Cloudflare'] },
  { title: 'Trading Development', icon: 'chart', skills: ['MQL5', 'Pine Script'] },
  {
    title: 'Design & Multimedia',
    icon: 'palette',
    skills: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Unity', 'CapCut'],
  },
  { title: 'Development Workflow', icon: 'sparkles', skills: ['AI-assisted coding tools'] },
]

export const contactSection = {
  heading: "Let's Build Something Together.",
  supporting: 'Have a project, opportunity, or collaboration in mind? Feel free to get in touch.',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navItems)[number]['id']

/** True when a configured URL is a real, absolute http(s) link (not empty / not a placeholder). */
export function isConfiguredUrl(url: string | null | undefined): url is string {
  return !!url && /^https?:\/\//i.test(url) && !url.includes('REPLACE_WITH')
}
