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
  'Clarity before complexity',
  'Meaningful motion over noisy interactions',
  'Scalable systems with human warmth',
]

function AboutPage() {
  const ctaRef = useMagneticHover<HTMLAnchorElement>()

  return (
    <>
      <section className={styles.page}>
        <div className="section-shell">
          <header className={styles.head}>
            <p>About Me</p>
            <h1>Designing serene products from strategy to code.</h1>
          </header>

          <div className={styles.layout}>
            <div className={styles.copy}>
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
            </div>

            <aside className={`${styles.statsCard} glass-card`}>
              {aboutStats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default AboutPage
