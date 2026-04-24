export interface FeaturedProject {
  name: string
  summary: string
  tags: string[]
  href: string
  visualLabel: string
  visualGradient: string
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
  'Mehmet Ali, estetik ve performansı dengeleyen deneyimler tasarlayan bir full-stack geliştiricidir.',
  'Modern web teknolojilerini editorial bir tasarım anlayışıyla birleştirerek markalara karakter kazandırır.',
  'Her projede sadeliği, erişilebilirliği ve sürdürülebilir mimariyi merkezde tutar.',
]

export const aboutDetail =
  'Kod, tasarım ve strateji eksenini aynı çatı altında birleştirerek butik ama ölçeklenebilir dijital ürünler geliştiriyorum. Hedefim, kullanıcıda sakin, net ve güven veren bir his bırakmak.'

export const aboutStats = [
  { label: 'Years Experience', value: '3+' },
  { label: 'Projects Delivered', value: '20+' },
  { label: 'Design Systems', value: '12+' },
]

export const services: ServiceItem[] = [
  {
    title: 'UI/UX Design',
    description:
      'Marka kimliğiyle uyumlu, rafine ve kullanıcı odaklı arayüz sistemleri tasarlıyorum.',
    icon: 'ui',
  },
  {
    title: 'Full-Stack Development',
    description:
      'React, TypeScript ve Node.js odaklı, performanslı ve ölçeklenebilir web ürünleri geliştiriyorum.',
    icon: 'fullstack',
  },
  {
    title: 'Digital Strategy',
    description:
      'Ürün yol haritasını veri, deneyim ve teknik doğrulukla hizalayan stratejik danışmanlık sunuyorum.',
    icon: 'strategy',
  },
]

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'Aurelia Atelier Commerce',
    summary:
      'Luks moda markasi icin angelic estetikte tasarlanmis, hikaye odakli ve donusum optimizasyonlu e-ticaret deneyimi.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    href: '#',
    visualLabel: 'Luxury Commerce Experience',
    visualGradient:
      'linear-gradient(130deg, rgba(16,16,18,0.72), rgba(15, 91, 73,0.55), rgba(245,240,235,0.22))',
  },
  {
    name: 'Halo Travel Companion',
    summary:
      'Gezginler icin rota planlama, AI destekli oneriler ve offline mod sunan premium web uygulamasi.',
    tags: ['Next.js', 'GraphQL', 'MongoDB', 'Docker'],
    href: '#',
    visualLabel: 'Adaptive Travel Platform',
    visualGradient:
      'linear-gradient(150deg, rgba(19,19,20,0.78), rgba(212,212,216,0.46), rgba(15, 91, 73,0.46))',
  },
]

export const allProjects: FeaturedProject[] = [
  ...featuredProjects,
  {
    name: 'Nimbus Ops Dashboard',
    summary:
      'Gercek zamanli operasyon verilerini sade bir kompozisyonda birlestiren bulut tabanli yonetim paneli.',
    tags: ['React', 'Tailwind', 'Python', 'PostgreSQL'],
    href: '#',
    visualLabel: 'Realtime Analytics Suite',
    visualGradient:
      'linear-gradient(135deg, rgba(14,14,16,0.74), rgba(130,144,164,0.5), rgba(15, 91, 73,0.34))',
  },
  {
    name: 'Celestial Studio Site',
    summary:
      'Ajans vitrini icin editorial tipografi ve etkileyici hareket dili ile kurgulanmis premium deneyim.',
    tags: ['Framer Motion', 'Figma', 'TypeScript', 'Vite'],
    href: '#',
    visualLabel: 'Agency Presence Platform',
    visualGradient:
      'linear-gradient(135deg, rgba(17,17,19,0.72), rgba(15, 91, 73,0.58), rgba(212,212,216,0.4))',
  },
]

export const techStack: TechItem[] = [
  { name: 'React', iconClass: 'devicon-react-original' },
  { name: 'TypeScript', iconClass: 'devicon-typescript-plain' },
  { name: 'Node.js', iconClass: 'devicon-nodejs-plain' },
  { name: 'Python', iconClass: 'devicon-python-plain' },
  { name: 'Figma', iconClass: 'devicon-figma-plain' },
  { name: 'PostgreSQL', iconClass: 'devicon-postgresql-plain' },
  { name: 'MongoDB', iconClass: 'devicon-mongodb-plain' },
  { name: 'Docker', iconClass: 'devicon-docker-plain' },
  { name: 'Git', iconClass: 'devicon-git-plain' },
  { name: 'Tailwind', iconClass: 'devicon-tailwindcss-original' },
  { name: 'Next.js', iconClass: 'devicon-nextjs-plain' },
  { name: 'GraphQL', iconClass: 'devicon-graphql-plain' },
]
