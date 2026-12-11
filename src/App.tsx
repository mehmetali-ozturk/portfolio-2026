import { MotionConfig } from 'framer-motion'
import { ReactLenis, useLenis } from 'lenis/react'
import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import 'lenis/dist/lenis.css'
import styles from './App.module.css'
import IntroOverlay from './components/IntroOverlay'
import Navbar from './components/Navbar'
import { useSeo } from './hooks/useSeo'
import AboutPage from './pages/AboutPage'
import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'

const INTRO_SESSION_KEY = 'memedali-intro-seen'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        if (lenis) {
          lenis.scrollTo(target)
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
        return
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
      return
    }

    window.scrollTo({ top: 0, left: 0 })
  }, [lenis, pathname, hash])

  return null
}

function App() {
  useSeo(useLocation().pathname)

  const [isIntroComplete, setIsIntroComplete] = useState(() => {
    if (typeof window === 'undefined') return false

    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true'
  })

  const completeIntro = () => {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true')
    setIsIntroComplete(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.92,
          touchMultiplier: 1.15,
        }}
      />
      <div className={styles.appShell}>
        <ScrollToTop />
        <Navbar />
        <main className={styles.mainArea}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        {!isIntroComplete && <IntroOverlay onComplete={completeIntro} />}
      </div>
    </MotionConfig>
  )
}

export default App
