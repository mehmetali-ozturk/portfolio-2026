import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { getPageSeo, headTags, pageSeo, type PageSeo } from './src/data/seo.ts'

const SEO_PLACEHOLDER = '<!--seo-->'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function renderHead(page: PageSeo): string {
  const tags = headTags(page).map(({ tag, attrs }) => {
    const rendered = Object.entries(attrs)
      .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
      .join(' ')
    return `<${tag} ${rendered} />`
  })

  return [`<title>${escapeHtml(page.title)}</title>`, ...tags].join('\n  ')
}

// The app is a client-rendered SPA and link-preview crawlers do not run JavaScript,
// so every route gets its own static HTML file with its own head tags.
function seoPages(): Plugin {
  let template = ''

  return {
    name: 'seo-pages',
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        template = html
        const page = getPageSeo(context.originalUrl?.split('?')[0] ?? '/')
        return html.replace(SEO_PLACEHOLDER, () => renderHead(page))
      },
    },
    generateBundle: {
      order: 'post',
      handler() {
        for (const page of pageSeo.filter(({ path }) => path !== '/')) {
          this.emitFile({
            type: 'asset',
            fileName: `${page.path.slice(1)}/index.html`,
            source: template.replace(SEO_PLACEHOLDER, () => renderHead(page)),
          })
        }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPages()],
})
