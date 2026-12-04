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
    github: 'https://github.com/syedafiq02',
    linkedin: 'https://www.linkedin.com/in/syed-muhamad-afiq-syed-masohor-928584410',
    /** WhatsApp click-to-chat link: 'https://wa.me/<countrycode><number>', digits only. */
    whatsapp: 'https://wa.me/601154305966',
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
  heading: 'Engineering Ideas Into Digital Solutions.',
  /** Professional labels shown as bracketed tags in the hero. */
  labels: ['Software Development', 'Web Development', 'Multimedia Computing'],
  supporting:
    "I'm Syed Afiq, a Junior Software Developer passionate about building software, developing digital platforms, and exploring technology through practical projects.",
  /** Small technology indicators — taken from the verified skills list. */
  techIndicators: ['Java', 'PHP', 'Lua', 'MySQL', 'Git', 'Cloudflare'],
}

export const about = {
  intro: [
    'I am a Computer Science (Multimedia Computing) student with hands-on experience in software development, web application development, and technical problem-solving.',
    'I have experience developing application features, improving frontend interfaces, working with existing codebases, and troubleshooting software issues. I am familiar with Java, PHP, Lua, HTML, CSS, MySQL, and Git/GitHub, and have collaborated on software projects using AI-assisted development tools.',
    'I am passionate about building practical, user-focused solutions and continuously expanding my technical skills.',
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
  details?: string[]
}

export const education: Education[] = [
  {
    qualification: 'Bachelor of Computer Science (Multimedia Computing) with Honours',
    institution: 'Universiti Tun Hussein Onn Malaysia',
    period: 'October 2023 – Present',
    current: true,
    details: [
      'Focusing on Game Development, Application Development and 3D Animation.',
      'Final Year Project: “MY HeritageLife City: AI-Powered PC Travel Game”.',
    ],
  },
  {
    qualification: 'Diploma of Information Technology',
    institution: 'Universiti Tun Hussein Onn Malaysia',
    period: 'October 2020 – September 2022',
    details: [
      'General Information Technology with introductory 3D Animation experience.',
      'Final Year Project: a digital version of the maternal health record (Pink Book) to help pregnant mothers in Malaysia track their health information more conveniently.',
    ],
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
      'Reviewed existing codebases, followed GitHub updates, and worked with team development workflows.',
    ],
    relatedProjects: ['kareerfit', 'kris-kopsya'],
  },
  {
    role: 'FiveM Server Developer',
    organisation: 'MYRP Legacy',
    period: 'February 2023 – August 2026',
    type: 'Server Development',
    responsibilities: [
      'Developed and customised FiveM servers for MYRP Legacy, MYRP Official, and MYRP Reborn.',
      'Configured scripts, optimised performance, and managed server resources.',
      'Modified and integrated Lua-based scripts to enhance gameplay features and user experience.',
      'Troubleshot server issues, including performance spikes, bugs, and script conflicts.',
      'Managed server setup, maintenance, and updates to ensure stable operation.',
      'Collaborated with players and communities to gather feedback and improve server functionality.',
    ],
  },
  {
    role: 'IT Support Technician Intern',
    organisation: 'Kemamang IT Hub',
    period: 'October 2022 – February 2023',
    type: 'Internship',
    responsibilities: [
      'Performed repair and maintenance for laptops and desktop PCs, including hardware replacement and system servicing.',
      'Diagnosed and troubleshot hardware and software issues to ensure devices function properly.',
      'Installed and configured operating systems, drivers, and essential software.',
      'Provided basic technical support and solutions for customer issues.',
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
  | 'languages'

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
  { title: 'Languages', icon: 'languages', skills: ['English', 'Malay'] },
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
