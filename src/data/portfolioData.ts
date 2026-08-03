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

export const aboutHighlights = [
  'Software Engineering student and Frontend Developer with professional experience in website localization and global content integration.',
  'Proficient in modern web technologies including Next.js, TypeScript, React, and Tailwind CSS.',
  'Experienced in collaborating with cross-functional teams to deliver high-quality, market-specific web experiences.',
]

export const aboutDetail =
  'Currently working as a Freelance Frontend Developer at WPP Production (July 2025 – Present), where I localize and adapt global client websites for international markets. I collaborate with DQA, ISV, and Content teams for localized content integration, and resolve UI/UX bugs, layout shifts, and responsive design issues.'

export const aboutStats = [
  { label: 'Years Experience', value: '2+' },
  { label: 'Projects Delivered', value: '10+' },
  { label: 'Technologies', value: '14+' },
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
      impact:
        'Creates a sharper storefront experience for server owners to evaluate products, community context, and brand credibility in one place.',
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
