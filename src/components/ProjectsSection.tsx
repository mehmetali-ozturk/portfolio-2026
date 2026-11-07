import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { featuredProjects } from '../data/portfolioData'
import { useInView } from '../hooks/useInView'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './ProjectsSection.module.css'

function ProjectsSection() {
  const { ref, isVisible } = useInView<HTMLElement>()
  const moreRef = useMagneticHover<HTMLAnchorElement>()
  const [activeProjectName, setActiveProjectName] = useState<string | null>(null)
  const [pointerPosition, setPointerPosition] = useState({ x: 0, y: 0 })

  const activeProject =
    featuredProjects.find((project) => project.name === activeProjectName) ?? null

  return (
    <section
      id="projects"
      ref={ref}
      className={`${styles.section} reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-shell">
        <header>
          <p className="section-eyebrow">My Projects</p>
          <h2 className="section-title">Selected works in a compact, production-ready format.</h2>
        </header>

        <div className={styles.projectList}>
          {featuredProjects.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className={`${styles.projectRow} ${activeProjectName === project.name ? styles.activeRow : ''}`}
              onMouseEnter={() => setActiveProjectName(project.name)}
              onMouseLeave={() => setActiveProjectName(null)}
              onMouseMove={(event) =>
                setPointerPosition({
                  x: event.clientX,
                  y: event.clientY,
                })
              }
            >
              <div className={styles.projectLeft}>
                <h3>{project.name}</h3>
                <span>{project.visualLabel}</span>
              </div>

              <div className={styles.projectRight}>
                <span className={styles.tagLine}>{project.tags.join(' · ')}</span>
                <ArrowUpRight className={styles.rowArrow} size={22} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </div>
            </a>
          ))}
        </div>

        {activeProject
          ? createPortal(
            <div
              className={styles.hoverBubble}
              style={{
                transform: `translate(${Math.min(pointerPosition.x + 14, window.innerWidth - 340)}px, ${pointerPosition.y + 14}px)`,
              }}
            >
              {activeProject.summary}
            </div>,
            document.body
          )
          : null}

        <div className={styles.moreWrap}>
          <Link ref={moreRef} to="/projects" className="btn btn-outline">
            See All Projects
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
