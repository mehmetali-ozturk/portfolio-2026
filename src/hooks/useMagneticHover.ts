import { useEffect, useRef } from 'react'

export function useMagneticHover<T extends HTMLElement>(strength = 0.25) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const element = ref.current

    if (!element || window.matchMedia('(pointer: coarse)').matches) {
      return
    }

    const handleMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const x = event.clientX - rect.left - rect.width / 2
      const y = event.clientY - rect.top - rect.height / 2

      element.style.transition = 'transform 80ms linear'
      element.style.transform = `translate(${(x * strength).toFixed(2)}px, ${(y * strength).toFixed(2)}px)`
    }

    const resetPosition = () => {
      element.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
      element.style.transform = 'translate(0, 0)'
    }

    element.addEventListener('mousemove', handleMove)
    element.addEventListener('mouseleave', resetPosition)

    return () => {
      element.removeEventListener('mousemove', handleMove)
      element.removeEventListener('mouseleave', resetPosition)
    }
  }, [strength])

  return ref
}
