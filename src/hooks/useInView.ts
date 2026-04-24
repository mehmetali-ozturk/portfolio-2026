import { useEffect, useRef, useState } from 'react'

interface InViewOptions {
  threshold?: number | number[]
  root?: Element | null
  rootMargin?: string
}

export function useInView<T extends HTMLElement>(options: InViewOptions = {}) {
  const { threshold = 0.2, root = null, rootMargin = '0px 0px -8% 0px' } = options
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current

    if (!element || isVisible) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold,
        root,
        rootMargin,
      },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [isVisible, root, rootMargin, threshold])

  return { ref, isVisible }
}
