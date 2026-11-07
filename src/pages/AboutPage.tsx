import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import {
  aboutDetail,
  aboutHighlights,
  aboutStats,
} from '../data/portfolioData'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './AboutPage.module.css'

const currentFocus = [
  'Localizing and adapting global client websites for international markets.',
  'Resolving UI/UX bugs, layout shifts, and responsive issues across production pages.',
  'Collaborating with DQA, ISV, and Content teams to ship market-specific web experiences.',
  'Building Sporliyo and NullSect: a multi-tenant SaaS with mobile apps, and a FiveM script storefront.',
]

const timelineItems = [
  {
    period: 'Jul 2025 - Present',
    title: 'Freelance Frontend Developer',
    meta: 'WPP Production',
    description:
      'Working on global website localization, content integration, responsive QA, and production UI fixes across market-specific pages.',
  },
  {
    period: '2025 - Present',
    title: 'Independent Product Development',
    meta: 'Sporliyo · NullSect',
    description:
      'Designing, building, and shipping my own products: a multi-tenant football school SaaS with iOS/Android apps, and a FiveM script studio with a Tebex-powered storefront.',
  },
  {
    period: '2023 - Present',
    title: 'Software Engineering',
    meta: 'Altinbas University',
    description:
      'Studying software engineering while building frontend and full-stack projects with React, Next.js, TypeScript, and Supabase.',
  },
]

const workingValues = [
  'Clear visual hierarchy before decoration',
  'Responsive details that survive real content',
  'Readable systems, maintainable components',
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
          <motion.header {...fadeUp(0.05)}>
            <p className="section-eyebrow">About Me</p>
            <h1 className="page-title">Frontend developer shaping polished, production-ready web experiences.</h1>
            <p className="section-lede">
              I combine design sensitivity with engineering discipline: building interfaces
              that feel sharp, adapt well, and hold up when real users, content, and markets
              start putting pressure on them.
            </p>
          </motion.header>

          <div className={styles.layout}>
            <motion.div className={styles.copy} {...fadeUp(0.18)}>
              <section className={styles.currentCard}>
                <span>Currently</span>
                <h2>Freelance Frontend Developer at WPP Production</h2>
                <p>{aboutDetail}</p>

                <ul className={styles.focusList}>
                  {currentFocus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className={styles.storyBlock}>
                <p className={styles.kicker}>Profile</p>
                {aboutHighlights.map((line) => (
                  <p key={line} className={styles.highlight}>
                    {line}
                  </p>
                ))}
              </section>

              <section className={styles.timelineBlock}>
                <p className={styles.kicker}>Experience &amp; Education</p>
                <div className={styles.timeline}>
                  {timelineItems.map((item) => (
                    <article key={`${item.period}-${item.title}`} className={styles.timelineItem}>
                      <span>{item.period}</span>
                      <div>
                        <h3>{item.title}</h3>
                        <p className={styles.timelineMeta}>{item.meta}</p>
                        <p>{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className={styles.valuesBlock}>
                <p className={styles.kicker}>How I Work</p>
                <ul className={styles.valuesList}>
                  {workingValues.map((value) => (
                    <li key={value}>{value}</li>
                  ))}
                </ul>
              </section>

              <Link ref={ctaRef} to="/projects" className={`btn btn-primary ${styles.cta}`}>
                Explore Projects
                <ArrowRight size={16} aria-hidden="true" />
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
