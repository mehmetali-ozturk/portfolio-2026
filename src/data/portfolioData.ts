export interface ProjectDetail {
  description: string
  features: { category: string; items: string[] }[]
  techStack: { layer: string; tech: string }[]
  liveUrl: string
  githubUrl?: string
}

export interface FeaturedProject {
  name: string
  summary: string
  tags: string[]
  href: string
  visualLabel: string
  visualGradient: string
  detail?: ProjectDetail
}

export interface ServiceItem {
  title: string
  description: string
  icon: 'ui' | 'fullstack' | 'strategy'
}

export interface TechItem {
  name: string
  iconClass: string
}

export const aboutHighlights = [
  'Software Engineering student and Frontend Developer with professional experience in website localization and global content integration.',
  'Proficient in modern web technologies including Next.js, TypeScript, React, and Tailwind CSS.',
  'Experienced in collaborating with cross-functional teams to deliver high-quality, market-specific web experiences.',
]

export const aboutDetail =
  'Currently working as a Freelance Frontend Developer at Hogarth (July 2025 – Present), where I localize and adapt global client websites for international markets. I collaborate with DQA, ISV, and Content teams for localized content integration, and resolve UI/UX bugs, layout shifts, and responsive design issues.'

export const aboutStats = [
  { label: 'Years Experience', value: '2+' },
  { label: 'Projects Delivered', value: '10+' },
  { label: 'Technologies', value: '14+' },
]

export const services: ServiceItem[] = [
  {
    title: 'UI/UX Design',
    description:
      'Crafting clean, user-centered interfaces with modern design principles and attention to detail.',
    icon: 'ui',
  },
  {
    title: 'Full-Stack Development',
    description:
      'Building performant web applications with Next.js, TypeScript, React and Node.js.',
    icon: 'fullstack',
  },
  {
    title: 'Digital Strategy',
    description:
      'Localization, market-specific web experiences, and scalable frontend architecture.',
    icon: 'strategy',
  },
]

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'WestlaPD',
    summary:
      'Roleplay game management system with auth, dashboards & admin panel',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Amazon S3'],
    href: 'https://westlapd.com',
    visualLabel: 'Full-Stack Development · 2024',
    visualGradient:
      'linear-gradient(130deg, rgba(16,16,18,0.72), rgba(15, 91, 73,0.55), rgba(245,240,235,0.22))',
    detail: {
      description:
        'Comprehensive police department management system built for FiveM roleplay communities. Supports dual LAPD/LASD themes with role-based access control across 15 modules and 60+ granular permissions.',
      liveUrl: 'https://westlapd.com',
      features: [
        {
          category: 'Core',
          items: [
            'Dual theme support — LAPD & LASD (dark/light mode)',
            'RBAC with 12 roles, 60+ permissions, 15 modules',
            'JWT authentication with edge-compatible jose library',
            'Discord webhook integration & activity logging',
          ],
        },
        {
          category: 'Modules',
          items: [
            'Personnel management with S3 profile photo uploads',
            'Application system with bot/spam protection',
            'Field Training Program (FTO assignments, DOR reports)',
            'Detective case files with Excalidraw whiteboard',
            'Force & disciplinary reports with review workflows',
            'Ride-along, CCW licensing, public transparency panel',
            'HQ feed with likes/comments, announcements',
          ],
        },
      ],
      techStack: [
        { layer: 'Framework', tech: 'Next.js 15 (App Router, Turbopack)' },
        { layer: 'UI', tech: 'React 19 · Tailwind CSS 3.4 · Lucide Icons' },
        { layer: 'Database', tech: 'Supabase (PostgreSQL)' },
        { layer: 'Auth', tech: 'JWT (jose) · Argon2 hashing' },
        { layer: 'Storage', tech: 'Supabase Storage · S3' },
        { layer: 'Rich Text', tech: 'TipTap · TinyMCE · Excalidraw' },
        { layer: 'Charts', tech: 'Recharts · Vercel Analytics' },
      ],
    },
  },
  {
    name: 'Movier',
    summary:
      'Swipe-based movie discovery app with watchlist and recommendations',
    tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'TMDB API'],
    href: 'https://movier-nine.vercel.app',
    visualLabel: 'Full-Stack Development · 2026',
    visualGradient:
      'linear-gradient(150deg, rgba(19,19,20,0.78), rgba(212,212,216,0.46), rgba(15, 91, 73,0.46))',
    detail: {
      description:
        'Solves "decision fatigue" by letting users quickly discover films through an intuitive swipe interface. Supports both anonymous (local storage) and authenticated (Supabase cloud sync) usage.',
      liveUrl: 'https://movier-nine.vercel.app',
      githubUrl: 'https://github.com/mehmetali-ozturk/movier',
      features: [
        {
          category: 'Features',
          items: [
            'Swipe UI — right to watchlist, left to skip',
            'Watchlist panel with batched detail loading',
            'Movie details modal with trailer support',
            'Email/password + Google OAuth via Supabase',
            'Cloud watchlist sync (stores only movie_id)',
            'Avatar uploads for authenticated users',
            'Server-side TMDB proxy with short cache',
          ],
        },
      ],
      techStack: [
        { layer: 'Framework', tech: 'Next.js 16 (App Router)' },
        { layer: 'UI', tech: 'React 19 · TypeScript · Tailwind CSS 4' },
        { layer: 'Animation', tech: 'Framer Motion' },
        { layer: 'Backend', tech: 'Supabase (Auth, Postgres, Storage)' },
        { layer: 'API', tech: 'TMDB API' },
      ],
    },
  },
]

export const allProjects: FeaturedProject[] = [
  ...featuredProjects,
  {
    name: 'NullSect',
    summary:
      'FiveM script development platform for gaming community',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    href: 'https://nullsect.vercel.app',
    visualLabel: 'Frontend Development · 2025',
    visualGradient:
      'linear-gradient(135deg, rgba(14,14,16,0.74), rgba(130,144,164,0.5), rgba(15, 91, 73,0.34))',
    detail: {
      description:
        'Professional platform for FiveM server owners to browse and purchase scripts. Features a glassmorphism UI, multi-page structure, responsive dark theme, and SEO optimization.',
      liveUrl: 'https://nullsect.vercel.app',
      features: [
        {
          category: 'Features',
          items: [
            'Glassmorphism dark UI with responsive layout',
            'Multi-page structure with smooth routing',
            'SEO optimized with semantic HTML',
            'Product showcase & community pages',
          ],
        },
      ],
      techStack: [
        { layer: 'Framework', tech: 'React · TypeScript' },
        { layer: 'Styling', tech: 'Tailwind CSS' },
        { layer: 'Deployment', tech: 'Vercel' },
      ],
    },
  },
  {
    name: 'Web Portfolio',
    summary:
      'Personal portfolio with cinematic, dynamic UI',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    href: 'https://mehmetali.tech',
    visualLabel: 'Frontend Development · 2026',
    visualGradient:
      'linear-gradient(135deg, rgba(17,17,19,0.72), rgba(15, 91, 73,0.58), rgba(212,212,216,0.4))',
    detail: {
      description:
        'Personal portfolio built with Next.js and TypeScript. Highly stylized, dynamic, and cinematic user interface designed to leave a lasting impression.',
      liveUrl: 'https://mehmetali.tech',
      features: [
        {
          category: 'Features',
          items: [
            'Cinematic hero with animated text and blobs',
            'Scroll-triggered reveal animations',
            'Project showcase with expand overlays',
            'Fully responsive across all breakpoints',
          ],
        },
      ],
      techStack: [
        { layer: 'Framework', tech: 'Next.js · TypeScript' },
        { layer: 'Styling', tech: 'Tailwind CSS' },
        { layer: 'Deployment', tech: 'Vercel' },
      ],
    },
  },
]

export const techStack: TechItem[] = [
  { name: 'JavaScript', iconClass: 'devicon-javascript-plain' },
  { name: 'TypeScript', iconClass: 'devicon-typescript-plain' },
  { name: 'HTML', iconClass: 'devicon-html5-plain' },
  { name: 'CSS', iconClass: 'devicon-css3-plain' },
  { name: 'Java', iconClass: 'devicon-java-plain' },
  { name: 'C', iconClass: 'devicon-c-plain' },
  { name: 'React', iconClass: 'devicon-react-original' },
  { name: 'Next.js', iconClass: 'devicon-nextjs-plain' },
  { name: 'Node.js', iconClass: 'devicon-nodejs-plain' },
  { name: 'Tailwind CSS', iconClass: 'devicon-tailwindcss-original' },
  { name: 'Supabase', iconClass: 'devicon-supabase-plain' },
  { name: 'Amazon S3', iconClass: 'devicon-amazonwebservices-plain' },
  { name: 'Git', iconClass: 'devicon-git-plain' },
  { name: 'GitHub', iconClass: 'devicon-github-plain' },
]
