export interface ProjectDetail {
  description: string
  impact?: string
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

export interface SocialLink {
  label: string
  href: string
  icon: 'github' | 'linkedin'
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/mehmetali-ozturk', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mehmet-ali-ozturk-/', icon: 'linkedin' },
]

export const resumeHref = '/resume/cv.pdf'

export const aboutHighlights = [
  'Software Engineering student and Frontend Developer with professional experience in website localization and global content integration.',
  'Proficient in modern web technologies including Next.js, TypeScript, React, and Tailwind CSS.',
  'Experienced in collaborating with cross-functional teams to deliver high-quality, market-specific web experiences.',
  'Building and running my own products end to end: Sporliyo, a multi-tenant SaaS for football schools with native iOS/Android apps, and NullSect, a FiveM script studio with its own storefront.',
]

export const aboutDetail =
  'Currently working as a Freelance Frontend Developer at WPP Production (July 2025 – Present), where I localize and adapt global client websites for international markets. I collaborate with DQA, ISV, and Content teams for localized content integration, and resolve UI/UX bugs, layout shifts, and responsive design issues.'

export const aboutStats = [
  { label: 'Years Experience', value: '2+' },
  { label: 'Projects Delivered', value: '10+' },
  { label: 'Technologies', value: '18+' },
]

export const services: ServiceItem[] = [
  {
    title: 'UI/UX Design',
    description:
      'Designing clean, user-centered interfaces with strong visual hierarchy, interaction details, and responsive polish.',
    icon: 'ui',
  },
  {
    title: 'Frontend Development',
    description:
      'Building fast, maintainable web experiences with React, Next.js, TypeScript, and production-ready component systems.',
    icon: 'fullstack',
  },
  {
    title: 'Localization & QA',
    description:
      'Adapting global websites for local markets while fixing layout shifts, responsive issues, and UI consistency gaps.',
    icon: 'strategy',
  },
]

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'Sporliyo',
    summary:
      'Multi-tenant SaaS for football schools with web panel and iOS/Android apps',
    tags: ['Next.js', 'TypeScript', 'Neon Postgres', 'Capacitor', 'Vercel Blob'],
    href: 'https://sporliyo.com',
    visualLabel: 'Full-Stack Development · 2026',
    visualGradient:
      'linear-gradient(140deg, rgba(14,18,16,0.76), rgba(34, 139, 84,0.56), rgba(190, 230, 120,0.24))',
    detail: {
      description:
        'Mobile-first management platform for football schools, covering admins, branch admins, coaches, and parents. Every school runs on one shared deployment, resolved per request by subdomain, with its own name, logo, and color theme.',
      impact:
        'Replaces spreadsheets and messaging groups with a single product for attendance, dues, and parent communication, shipped as a web panel and native iOS/Android apps.',
      liveUrl: 'https://sporliyo.com',
      features: [
        {
          category: 'Platform',
          items: [
            'Subdomain-based multi-tenancy with per-school branding',
            'Multi-branch schools with branch-scoped admins and coaches',
            'Role-scoped data access enforced inside SQL queries',
            'Custom auth with PBKDF2 hashing and HMAC-signed sessions',
            'iOS & Android apps via Capacitor with push notifications',
          ],
        },
        {
          category: 'Modules',
          items: [
            'Attendance with present, late, absent, excused, and injured states',
            'Training sessions, groups, and coach assignments',
            'Dues, accounting, and discount templates',
            'Parent feed with attendance, dues, and coach notes',
            'Player development reviews and CSV reports',
          ],
        },
      ],
      techStack: [
        { layer: 'Framework', tech: 'Next.js 16 (App Router)' },
        { layer: 'UI', tech: 'React 19 · Tailwind CSS · Lucide Icons' },
        { layer: 'Database', tech: 'Neon Postgres (serverless)' },
        { layer: 'Storage', tech: 'Vercel Blob' },
        { layer: 'Mobile', tech: 'Capacitor 8 · Firebase Cloud Messaging' },
        { layer: 'Validation', tech: 'Zod · Vitest' },
        { layer: 'Email', tech: 'Resend' },
      ],
    },
  },
  {
    name: 'NullSect',
    summary:
      'FiveM script studio: storefront with Tebex checkout and 30+ in-game resources',
    tags: ['Next.js', 'TypeScript', 'Three.js', 'Lua', 'Tebex'],
    href: 'https://nullsect.dev',
    visualLabel: 'Full-Stack Development · 2026',
    visualGradient:
      'linear-gradient(135deg, rgba(14,14,16,0.74), rgba(130,144,164,0.5), rgba(15, 91, 73,0.34))',
    detail: {
      description:
        'NullSect builds and sells FiveM roleplay scripts. The storefront pairs a WebGL black-hole hero with a script catalogue, documentation pages, and a Tebex headless cart. The scripts themselves are Lua resources for Qbox/QBCore servers, from banking and HUD to job and robbery systems.',
      impact:
        'Takes a script from local test server to a published product page with docs and checkout, managed from an admin panel without a redeploy.',
      liveUrl: 'https://nullsect.dev',
      features: [
        {
          category: 'Storefront',
          items: [
            'WebGL black-hole intro and hero with Three.js and GSAP',
            'Script catalogue, product pages, and per-script docs',
            'Tebex headless basket and checkout',
            'Admin panel with draft/publish snapshots and cache-tag invalidation',
            'Vitest unit tests and Playwright e2e on desktop and mobile',
          ],
        },
        {
          category: 'Scripts',
          items: [
            '30+ Lua resources: banking, HUD, chat, target, police, EMS, and more',
            'Career systems: taxi, bus, electrician, locksmith, fishing',
            'Robbery systems with minigames, alarms, and police alerts',
            'Shared core kit with scaffolding and audit tools',
            'In-game NUI interfaces with EN/TR localization',
          ],
        },
      ],
      techStack: [
        { layer: 'Framework', tech: 'Next.js 16 (App Router, Cache Components)' },
        { layer: 'UI', tech: 'React 19 · Three.js · GSAP · Lenis' },
        { layer: 'Data', tech: 'Neon Postgres · Vercel Blob' },
        { layer: 'Commerce', tech: 'Tebex Headless API' },
        { layer: 'Game', tech: 'Lua · FiveM · Qbox/QBCore · NUI' },
        { layer: 'Testing', tech: 'Vitest · Playwright' },
      ],
    },
  },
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
      impact:
        'Gives department admins a central command surface for permissions, personnel, reports, and community-facing workflows that would otherwise be scattered across manual tools.',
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
    name: 'Istanbul Minare',
    summary:
      'Corporate website for a restoration company with premium UI and smooth animations',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Lenis'],
    href: 'https://istanbulminare.com/',
    visualLabel: 'Frontend Development · 2026',
    visualGradient:
      'linear-gradient(130deg, rgba(26, 79, 122, 0.75), rgba(201, 168, 76, 0.65), rgba(250, 250, 247, 0.22))',
    detail: {
      description:
        'A modern, high-performance, and interactive corporate website developed for a company specializing in mosque and minaret restoration across Turkey. By combining traditional architectural aesthetics with smooth animations and modern web technologies, the brand was given a "premium" digital identity.',
      impact:
        'Positions a traditional restoration business with a more premium, trustworthy digital presence and clearer service presentation.',
      liveUrl: 'https://istanbulminare.com/',
      features: [
        {
          category: 'Core',
          items: [
            'Custom corporate UI design (Navy and Gold color palette)',
            'Flawless smooth scrolling integration using React Lenis',
            'Complex parallax and scroll-linked depth effects with Framer Motion',
            'Interactive, swipe-supported Hero Slider and Photo Gallery',
          ],
        },
        {
          category: 'Modules',
          items: [
            'Easily updatable static JSON-based content architecture',
            'Hardware-accelerated dynamic background SVG motifs',
            'Device-agnostic, 100% responsive mobile-first grid architecture',
            'Parallax effect Footer and custom-designed interactive Contact cards',
          ],
        },
      ],
      techStack: [
        { layer: 'Framework', tech: 'Next.js 14 (App Router)' },
        { layer: 'UI', tech: 'React 18 · Tailwind CSS 3.4' },
        { layer: 'Animations', tech: 'Framer Motion · React Lenis' },
        { layer: 'Data & State', tech: 'Static JSON Data Delivery' },
        { layer: 'Optimization', tech: 'Next Image Optimization · CSS Layer Compositing' },
      ],
    },
  },

]

export const allProjects: FeaturedProject[] = [
  ...featuredProjects,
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
      impact:
        'Turns movie discovery into a fast, low-friction flow while preserving watchlists across anonymous and signed-in sessions.',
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
  {
    name: 'Web Portfolio',
    summary:
      'Personal portfolio with cinematic, dynamic UI',
    tags: ['React', 'TypeScript', 'Vite', 'CSS Modules'],
    href: 'https://mehmetali.tech',
    visualLabel: 'Frontend Development · 2026',
    visualGradient:
      'linear-gradient(135deg, rgba(17,17,19,0.72), rgba(15, 91, 73,0.58), rgba(212,212,216,0.4))',
    detail: {
      description:
        'Personal portfolio built with React, Vite, and TypeScript. Highly stylized, dynamic, and cinematic user interface designed to leave a lasting impression.',
      impact:
        'Packages project work, technical range, and visual taste into a focused portfolio experience for clients and hiring teams.',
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
        { layer: 'Framework', tech: 'React · Vite · TypeScript' },
        { layer: 'Styling', tech: 'CSS Modules' },
        { layer: 'Deployment', tech: 'Vercel' },
      ],
    },
  },
]

export const techStack: TechItem[] = [
  { name: 'React', iconClass: 'devicon-react-original' },
  { name: 'Next.js', iconClass: 'devicon-nextjs-plain' },
  { name: 'TypeScript', iconClass: 'devicon-typescript-plain' },
  { name: 'JavaScript', iconClass: 'devicon-javascript-plain' },
  { name: 'Tailwind CSS', iconClass: 'devicon-tailwindcss-original' },
  { name: 'HTML', iconClass: 'devicon-html5-plain' },
  { name: 'CSS', iconClass: 'devicon-css3-plain' },
  { name: 'Node.js', iconClass: 'devicon-nodejs-plain' },
  { name: 'Supabase', iconClass: 'devicon-supabase-plain' },
  { name: 'Amazon S3', iconClass: 'devicon-amazonwebservices-plain' },
  { name: 'PostgreSQL', iconClass: 'devicon-postgresql-plain' },
  { name: 'Vercel', iconClass: 'devicon-vercel-original' },
  { name: 'Capacitor', iconClass: 'devicon-capacitor-plain' },
  { name: 'Lua', iconClass: 'devicon-lua-plain' },
  { name: 'Git', iconClass: 'devicon-git-plain' },
  { name: 'GitHub', iconClass: 'devicon-github-plain' },
  { name: 'Java', iconClass: 'devicon-java-plain' },
  { name: 'C', iconClass: 'devicon-c-plain' },
]
