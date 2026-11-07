import { Compass, Code2, PencilRuler } from 'lucide-react'
import { services } from '../data/portfolioData'
import { useInView } from '../hooks/useInView'
import styles from './ServicesSection.module.css'

const iconMap = {
  ui: PencilRuler,
  fullstack: Code2,
  strategy: Compass,
}

function ServicesSection() {
  const { ref, isVisible } = useInView<HTMLElement>()

  return (
    <section
      id="what-i-do"
      ref={ref}
      className={`${styles.section} reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-shell">
        <header>
          <p className="section-eyebrow">What I Do</p>
          <h2 className="section-title">Design-minded development for polished web experiences.</h2>
        </header>

        <div className={styles.cardGrid}>
          {services.map((service, index) => {
            const Icon = iconMap[service.icon]

            return (
              <article
                key={service.title}
                className={`${styles.card} glass-card`}
                style={{ transitionDelay: `${120 + index * 80}ms` }}
              >
                <span className={styles.iconWrap} aria-hidden="true">
                  <Icon size={24} strokeWidth={1.8} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
