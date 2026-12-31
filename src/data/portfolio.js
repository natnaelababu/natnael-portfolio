import {
  BookOpen,
  BrainCircuit,
  Code2,
  Database,
  Languages,
  Mail,
  MonitorCog,
  PanelsTopLeft,
  Phone,
  ServerCog,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/icons/BrandIcons.jsx'

/* -------------------------------------------------------------------------- */
/*  Profile                                                                   */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: 'Natnael Ababu Chernet',
  shortName: 'Natnael Ababu',
  location: 'Debre Berhan, Ethiopia',
  email: 'natnael81171@gmail.com',
  phone: '+251 935 364 560',
  phoneHref: 'tel:+251935364560',
  linkedin: 'https://www.linkedin.com/in/natnael-ababu',
  linkedinLabel: 'linkedin.com/in/natnael-ababu',
  github: 'https://github.com/natnaelababu',
  githubLabel: 'github.com/natnaelababu',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'CV', href: '#cv' },
  { label: 'Contact', href: '#contact' },
]

export const roles = [
  'Full Stack Web Developer',
  'AI Trainer & Evaluator',
  'Amharic/English Transcription Contributor',
  'IT Support',
]

export const heroIntro =
  "I'm a Computer Science graduate and freelance web developer based in Debre Berhan, Ethiopia. I build full-stack web applications with React and Node.js, evaluate AI and search content against rubrics, transcribe and review Amharic and English content, and keep a hands-on IT support home lab."

export const toolkit = [
  'React.js',
  'Next.js',
  'Node.js',
  'Express.js',
  'MySQL',
  'Tailwind CSS',
  'REST APIs',
  'Git & GitHub',
]

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

export const aboutParagraphs = [
  "I'm Natnael Ababu Chernet, a Computer Science graduate and freelance web developer based in Debre Berhan, Ethiopia. I earned my BSc in Computer Science from Debre Berhan University in 2022 and completed the Evangadi Full Stack Web Development (MERN) program in 2023.",
  "As a freelance web developer (2024–2026), I build with React.js, Next.js, Node.js, Express.js, MySQL, REST APIs, and Git/GitHub. In parallel, I work as a freelance AI evaluator and Amharic/English transcription contributor (April 2024–present), evaluating AI and search content against rubrics and reviewing transcriptions for accuracy.",
  'My IT support home lab keeps the systems side practical: Windows Server, Active Directory, Group Policy, DNS/DHCP/IP troubleshooting, PowerShell automation, and VirtualBox. In 2022, I also completed the Dereja Academy Accelerator Program, specialising in IT.',
]

export const timeline = [
  {
    period: '2024 – 2026',
    title: 'Freelance Web Developer',
    detail: 'React.js, Next.js, Node.js, Express.js, MySQL, REST APIs, Git/GitHub.',
  },
  {
    period: 'April 2024 – Present',
    title: 'Freelance AI Evaluator & Amharic/English Transcription Contributor',
    detail:
      'Evaluating AI and search content against rubrics; transcription and review for accuracy.',
  },
  {
    period: '2023',
    title: 'Evangadi Full Stack Web Development (MERN) Program',
    detail: 'Certificate',
  },
  {
    period: '2022',
    title: 'Dereja Academy Accelerator Program',
    detail: 'Specialising in IT',
  },
  {
    period: '2022',
    title: 'BSc in Computer Science',
    detail: 'Debre Berhan University',
  },
]

/* -------------------------------------------------------------------------- */
/*  Skills                                                                    */
/* -------------------------------------------------------------------------- */

export const skillGroups = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend',
    icon: PanelsTopLeft,
    summary: 'Component-driven interfaces for the modern web.',
    skills: ['React.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend & Database',
    icon: Database,
    summary: 'APIs, data storage, and payment integration.',
    skills: [
      'Node.js',
      'Express.js',
      'MySQL',
      'REST APIs',
      'Firebase',
      'Stripe',
      'Git & GitHub',
    ],
  },
  {
    id: 'it-systems',
    number: '03',
    title: 'IT Support & Systems',
    icon: ServerCog,
    summary: 'Hands-on Windows domain and network practice in a home lab.',
    skills: [
      'Windows Server',
      'Active Directory',
      'Group Policy',
      'DNS / DHCP / IP Troubleshooting',
      'PowerShell Automation',
      'VirtualBox',
    ],
  },
  {
    id: 'ai-language',
    number: '04',
    title: 'AI & Language',
    icon: Languages,
    summary: 'Rubric-based evaluation and careful transcription review.',
    skills: [
      'AI & Search Content Evaluation',
      'Rubric-Based Review',
      'Amharic Transcription',
      'English Transcription',
      'Transcription Review & Accuracy Checks',
    ],
  },
]

/* -------------------------------------------------------------------------- */
/*  Projects                                                                  */
/*  Replace every "#" with the real repository or live URL before launch.     */
/*  For the home lab, set demo to a URL if you publish a demo, or leave null. */
/* -------------------------------------------------------------------------- */

export const projects = [
  {
    id: 'evangadi-tech-forum',
    number: '01',
    type: 'Q&A Platform',
    title: 'Evangadi Tech Forum',
    description:
      'A question-and-answer platform with role-based login, built with React.js, Node.js, MySQL, and Tailwind CSS.',
    tech: ['React.js', 'Node.js', 'MySQL', 'Tailwind CSS'],
    github: '#', // TODO: replace with the repository URL
    demo: '#', // TODO: replace with the live demo URL
    visual: 'forum',
  },
  {
    id: 'ecommerce-web-application',
    number: '02',
    type: 'E-commerce App',
    title: 'E-commerce Web Application',
    description:
      'An Amazon-inspired e-commerce web application with user authentication and payment integration.',
    tech: ['React.js', 'Node.js', 'Firebase', 'Stripe'],
    github: '#', // TODO: replace with the repository URL
    demo: '#', // TODO: replace with the live demo URL
    visual: 'ecommerce',
  },
  {
    id: 'movie-discovery-app',
    number: '03',
    type: 'Movie Discovery',
    title: 'Movie Discovery App',
    description:
      'A movie discovery app for browsing and searching films through API integration.',
    // Only API integration was specified for this project — add the exact
    // framework or library name here if you want it shown.
    tech: ['API Integration', 'Search & Browsing'],
    github: '#', // TODO: replace with the repository URL
    demo: '#', // TODO: replace with the live demo URL
    visual: 'movie',
  },
  {
    id: 'it-support-home-lab',
    number: '04',
    type: 'IT Home Lab',
    title: 'IT Support Home Lab',
    description:
      'A hands-on IT support home lab built around a Windows Server domain: Active Directory user and group management, Group Policy, network fault diagnosis, and PowerShell bulk user creation from CSV.',
    tech: [
      'Windows Server',
      'Active Directory',
      'Group Policy',
      'DNS / DHCP / IP',
      'PowerShell',
      'VirtualBox',
    ],
    github: '#', // TODO: replace with the repository URL
    demo: null,
    visual: 'homelab',
  },
]

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

export const services = [
  {
    id: 'web-development',
    number: '01',
    title: 'Full Stack Web Development',
    icon: Code2,
    description:
      'Responsive web applications from front end to database, using React.js and Next.js on the client and Node.js, Express.js, and MySQL on the server.',
    highlights: [
      'React.js & Next.js front ends',
      'Node.js, Express.js & MySQL',
      'REST APIs & Stripe payments',
    ],
  },
  {
    id: 'ai-training-evaluation',
    number: '02',
    title: 'AI Training & Data Evaluation',
    icon: BrainCircuit,
    description:
      'Rubric-based evaluation of AI and search content, bringing careful, criteria-led review to AI training and data quality work.',
    highlights: [
      'AI & search content evaluation',
      'Rubric-based review',
      'Freelance AI evaluator since April 2024',
    ],
  },
  {
    id: 'amharic-transcription',
    number: '03',
    title: 'Amharic Transcription & Language Data',
    icon: Languages,
    description:
      'Transcription and review of Amharic and English content, with accuracy as the priority.',
    highlights: [
      'Amharic transcription',
      'English transcription',
      'Accuracy review & quality checks',
    ],
  },
  {
    id: 'it-support',
    number: '04',
    title: 'IT Support',
    icon: MonitorCog,
    description:
      'Hands-on home-lab experience with Windows Server domains, Active Directory, Group Policy, network fault diagnosis, and PowerShell automation.',
    highlights: [
      'Windows Server & Active Directory',
      'Group Policy & PowerShell automation',
      'DNS / DHCP / IP troubleshooting',
    ],
  },
]

/* -------------------------------------------------------------------------- */
/*  CV files                                                                  */
/*  Files live in public/cv/. Keep the filenames in sync with that folder.     */
/* -------------------------------------------------------------------------- */

export const cvs = [
  {
    id: 'ai-trainer',
    title: 'AI Trainer CV',
    file: 'AI-Trainer-CV.pdf',
    blurb: 'For AI evaluation and data quality roles',
    icon: BrainCircuit,
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer CV',
    file: 'Full-Stack-Developer-CV.pdf',
    blurb: 'For React.js, Node.js, and MySQL roles',
    icon: Code2,
  },
  {
    id: 'it-support',
    title: 'IT Support CV',
    file: 'IT-Support-CV.pdf',
    blurb: 'For Windows Server, Active Directory, and networking roles',
    icon: MonitorCog,
  },
  {
    id: 'amharic-transcription',
    title: 'Amharic Transcription CV',
    file: 'Amharic-Transcription-CV.pdf',
    blurb: 'For Amharic/English transcription and review roles',
    icon: Languages,
  },
  {
    id: 'ict-teacher',
    title: 'ICT Teacher CV',
    file: 'ICT-Teacher-CV.pdf',
    blurb: 'For ICT and computer science teaching roles',
    icon: BookOpen,
  },
]

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

export const contactMethods = [
  {
    id: 'email',
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: profile.phone,
    href: profile.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: profile.linkedinLabel,
    href: profile.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: profile.githubLabel,
    href: profile.github,
    icon: GitHubIcon,
    external: true,
  },
]
