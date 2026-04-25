import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import styles from './IntroOverlay.module.css'

const greetings = [
  'Hello',
  'Merhaba',
  'こんにちは',
  '你好',
  'Bonjour',
  'Hola',
  'مرحبا',
  'Привет',
  '안녕하세요',
  'Ciao',
]

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1]
const wordHoldDurations = [600, 600, 500, 400, 300, 300, 250, 220, 200, 180]
const EXIT_DURATION = 1100

interface IntroOverlayProps {
  onComplete: () => void
}

function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    let currentIndex = 0
    let nextWordId = 0
    let exitDelayId = 0

    const queueNextWord = () => {
      const holdDuration = wordHoldDurations[currentIndex] ?? 100

      nextWordId = window.setTimeout(() => {
        currentIndex += 1

        if (currentIndex < greetings.length) {
          setWordIndex(currentIndex)
          queueNextWord()
          return
        }

        exitDelayId = window.setTimeout(() => {
          setIsExiting(true)
        }, 120)
      }, holdDuration)
    }

    queueNextWord()

    return () => {
      window.clearTimeout(nextWordId)
      window.clearTimeout(exitDelayId)
    }
  }, [])

  useEffect(() => {
    if (!isExiting) {
      return
    }

    const finishId = window.setTimeout(() => {
      onComplete()
    }, EXIT_DURATION)

    return () => {
      window.clearTimeout(finishId)
    }
  }, [isExiting, onComplete])

  const activeWord = useMemo(() => greetings[wordIndex], [wordIndex])
  const currentFadeDuration = useMemo(() => {
    const holdDuration = wordHoldDurations[wordIndex] ?? 100
    return Math.max(0.08, Math.min(0.42, holdDuration / 1000 * 0.48))
  }, [wordIndex])

  return (
    <motion.div
      className={styles.overlay}
      animate={isExiting ? { y: '-110%' } : { y: '0%' }}
      transition={{ duration: 1.1, ease: easing }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={activeWord}
          className={styles.word}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: currentFadeDuration, ease: easing }}
        >
          {activeWord}
        </motion.span>
      </AnimatePresence>
    </motion.div>
  )
}

export default IntroOverlay
