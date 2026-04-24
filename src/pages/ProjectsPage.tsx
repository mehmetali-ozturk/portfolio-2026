import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { allProjects } from '../data/portfolioData'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './ProjectsPage.module.css'

interface MagneticExternalLinkProps {
  href: string
}

function MagneticExternalLink({ href }: MagneticExternalLinkProps) {
  const projectLinkRef = useMagneticHover<HTMLAnchorElement>()

  return (
    <a href={href} target="_blank" rel="noreferrer" ref={projectLinkRef}>
      View Project
      <ArrowUpRight size={16} />
    </a>
  )
}

function ProjectsPage() {
  const backRef = useMagneticHover<HTMLAnchorElement>()

  return (
    <>
      <section className={styles.page}>
        <div className="section-shell">
          <header className={styles.head}>
            <p>My Projects</p>
            <h1>Selected and extended case studies.</h1>
            <p className={styles.subtext}>
              Each project balances poetic visual tone with measurable product
              outcomes.
            </p>
          </header>

          <div className={styles.grid}>
            {allProjects.map((project) => (
              <article key={project.name} className={`${styles.card} glass-card`}>
                <div
                  className={styles.visual}
                  style={{ backgroundImage: project.visualGradient }}
                >
                  <span>{project.visualLabel}</span>
                </div>

                <div className={styles.content}>
                  <h2>{project.name}</h2>
                  <p>{project.summary}</p>

                  <ul>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <MagneticExternalLink href={project.href} />
                </div>
              </article>
            ))}
          </div>

          <div className={styles.backWrap}>
            <Link ref={backRef} to="/" className={styles.backLink}>
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default ProjectsPage
