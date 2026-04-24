import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useInView } from '../hooks/useInView'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './AboutSection.module.css'

const aboutSummary =
  'Mehmet Ali, tasarim ve full-stack gelistirmeyi tek akista birlestirerek performansli, erisilebilir ve uretime hazir web urunleri olusturur; sade arayuzlerle net kullanici deneyimi sunar.'

function AboutSection() {
  const { ref, isVisible } = useInView<HTMLElement>()
  const learnRef = useMagneticHover<HTMLAnchorElement>()

  return (
    <section
      id="about"
      ref={ref}
      className={`${styles.aboutSection} reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className={`${styles.layout} section-shell`}>
        <span className={styles.watermark}>ABOUT ME</span>

        <div className={styles.copyColumn}>
          <p className={styles.summary}>{aboutSummary}</p>

          <Link ref={learnRef} to="/about" className={styles.learnButton}>
            About Me
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
