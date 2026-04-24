import { useEffect, useRef, useState } from 'react'

export function useParallaxOffset<T extends HTMLElement>(speed = 0.1) {
  const ref = useRef<T | null>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOffset(0)
      return
    }

    let frameId = 0

    const updateOffset = () => {
      if (!ref.current) {
        return
      }

      const rect = ref.current.getBoundingClientRect()
      const viewportCenter = window.innerHeight * 0.5
      const sectionCenter = rect.top + rect.height * 0.5
      const delta = (viewportCenter - sectionCenter) * speed
      const clampedDelta = Math.max(-34, Math.min(34, delta))

      setOffset(clampedDelta)
    }

    const scheduleUpdate = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(updateOffset)
    }

    scheduleUpdate()

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [speed])

  return { ref, offset }
}
