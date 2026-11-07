import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useInView } from '../hooks/useInView'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './AboutSection.module.css'

const aboutSummary =
  'Software Engineering student & Frontend Developer. Building fast, modern web experiences and full-stack products with Next.js, TypeScript, and React.'

function AboutSection() {
  const { ref, isVisible } = useInView<HTMLElement>()
  const learnRef = useMagneticHover<HTMLAnchorElement>()

  return (
    <section
      id="about"
      ref={ref}
      className={`${styles.aboutSection} blur-reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className={`${styles.layout} section-shell`}>
        <span className={styles.watermark} aria-hidden="true">ABOUT ME</span>

        <div className={styles.copyColumn}>
          <p className={styles.summary}>{aboutSummary}</p>

          <Link ref={learnRef} to="/about" className={`btn btn-primary ${styles.learnButton}`}>
            More About Me
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
