import { useEffect, useRef, useState } from 'react'
import styles from './CustomCursor.module.css'

function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches

    if (isCoarsePointer) {
      setEnabled(false)
      return
    }

    setEnabled(true)

    let frameId = 0

    const loop = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.18
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.18

      setPosition({
        x: currentRef.current.x,
        y: currentRef.current.y,
      })

      frameId = requestAnimationFrame(loop)
    }

    const handleMouseMove = (event: MouseEvent) => {
      targetRef.current = {
        x: event.clientX,
        y: event.clientY,
      }
      setVisible(true)
    }

    const hideCursor = () => {
      setVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseout', hideCursor)
    window.addEventListener('blur', hideCursor)

    frameId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseout', hideCursor)
      window.removeEventListener('blur', hideCursor)
    }
  }, [])

  if (!enabled) {
    return null
  }

  return (
    <span
      className={`${styles.cursor} ${visible ? styles.visible : ''}`}
      style={{ left: position.x, top: position.y }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 28 36"
        width="28"
        height="36"
        role="presentation"
        aria-hidden="true"
      >
        <path
          d="M3 3L3 31L10 24L15.5 34L20 31.5L14.4 21.8L24 21.5L3 3Z"
          className={styles.cursorArrow}
        />
      </svg>
    </span>
  )
}

export default CustomCursor
