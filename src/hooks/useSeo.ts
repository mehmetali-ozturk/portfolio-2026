import { useEffect } from 'react'
import { getPageSeo, headTags } from '../data/seo'

// Mirrors the build-time head tags on client-side navigation.
export function useSeo(pathname: string) {
  useEffect(() => {
    const page = getPageSeo(pathname)
    document.title = page.title

    for (const { tag, attrs } of headTags(page)) {
      const [key, value] = Object.entries(attrs)[0]
      let element = document.head.querySelector(`${tag}[${key}="${value}"]`)

      if (!element) {
        element = document.createElement(tag)
        element.setAttribute(key, value)
        document.head.appendChild(element)
      }

      for (const [name, content] of Object.entries(attrs)) {
        element.setAttribute(name, content)
      }
    }
  }, [pathname])
}
