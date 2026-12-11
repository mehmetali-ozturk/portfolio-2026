// Single source of truth for page metadata. Used at build time (vite.config.ts writes it
// into the HTML of every route) and at runtime (useSeo keeps it in sync on navigation).
// Keep this module free of DOM and asset imports so the Vite config can load it.

export const SITE_URL = 'https://mehmetali.tech'
export const SITE_NAME = 'Mehmet Ali Ozturk Portfolio'

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  type: 'image/png',
  width: '1200',
  height: '630',
  alt: 'Mehmet Ali Ozturk, Frontend Developer: React, TypeScript, Next.js and motion. mehmetali.tech',
}

export interface PageSeo {
  path: string
  title: string
  description: string
}

export const pageSeo: PageSeo[] = [
  {
    path: '/',
    title: 'Mehmet Ali Ozturk | Frontend Developer in Istanbul',
    description:
      'Frontend developer and software engineering student in Istanbul, building bold interfaces with React, TypeScript, Next.js and clear, lightweight motion.',
  },
  {
    path: '/projects',
    title: 'Projects: Sporliyo, NullSect & More | Mehmet Ali Ozturk',
    description:
      'Selected work by Mehmet Ali Ozturk: Sporliyo, a SaaS for football schools, the NullSect FiveM script studio, WestlaPD, Istanbul Minare, Movier and more.',
  },
  {
    path: '/about',
    title: 'About Mehmet Ali Ozturk | Frontend & Software Engineering',
    description:
      'Freelance frontend developer at WPP Production localizing global websites, software engineering student at Altinbas University and builder of Sporliyo.',
  },
]

export function getPageSeo(pathname: string): PageSeo {
  const path = pathname.replace(/\/+$/, '') || '/'
  return pageSeo.find((page) => page.path === path) ?? pageSeo[0]
}

export interface HeadTag {
  tag: 'meta' | 'link'
  attrs: Record<string, string>
}

export function headTags({ path, title, description }: PageSeo): HeadTag[] {
  const url = `${SITE_URL}${path}`
  const meta = (key: 'name' | 'property', name: string, content: string): HeadTag => ({
    tag: 'meta',
    attrs: { [key]: name, content },
  })

  return [
    meta('name', 'description', description),
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    meta('property', 'og:type', 'website'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:locale', 'en_US'),
    meta('property', 'og:image', OG_IMAGE.url),
    meta('property', 'og:image:type', OG_IMAGE.type),
    meta('property', 'og:image:width', OG_IMAGE.width),
    meta('property', 'og:image:height', OG_IMAGE.height),
    meta('property', 'og:image:alt', OG_IMAGE.alt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', OG_IMAGE.url),
    meta('name', 'twitter:image:alt', OG_IMAGE.alt),
  ]
}
