import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import {
  aboutDetail,
  aboutHighlights,
  aboutStats,
} from '../data/portfolioData'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './AboutPage.module.css'

const principles = [
  'Hogarth · Freelance Frontend Developer · July 2025 – Present',
  'Localization of global client websites for international markets',
  'Altınbaş University · Software Engineering · 2023 – Present',
]

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.72, delay, ease },
})

function AboutPage() {
  const ctaRef = useMagneticHover<HTMLAnchorElement>()

  return (
    <>
      <section className={styles.page}>
        <div className="section-shell">
          <motion.header className={styles.head} {...fadeUp(0.05)}>
            <p>About Me</p>
            <h1>Software Engineering student &amp; Frontend Developer based in Istanbul.</h1>
          </motion.header>

          <div className={styles.layout}>
            <motion.div className={styles.copy} {...fadeUp(0.18)}>
              {aboutHighlights.map((line) => (
                <p key={line} className={styles.highlight}>
                  {line}
                </p>
              ))}

              <p className={styles.detail}>{aboutDetail}</p>

              <ul className={styles.principles}>
                {principles.map((principle) => (
                  <li key={principle}>{principle}</li>
                ))}
              </ul>

              <Link ref={ctaRef} to="/projects" className={styles.cta}>
                Explore Projects
              </Link>
            </motion.div>

            <motion.aside
              className={`${styles.statsCard} glass-card`}
              {...fadeUp(0.28)}
            >
              {aboutStats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </motion.aside>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default AboutPage
