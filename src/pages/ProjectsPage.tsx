import React, { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { X, ArrowUpRight } from 'lucide-react'
import Footer from '../components/Footer'
import { allProjects, type FeaturedProject } from '../data/portfolioData'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './ProjectsPage.module.css'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.72, delay, ease },
})

interface OverlayState {
  project: FeaturedProject
  originRect: DOMRect
}

interface MagneticBtnProps {
  href: string
  children: React.ReactNode
  variant?: 'github' | 'demo'
}

function MagneticExternalBtn({ href, children, variant = 'github' }: MagneticBtnProps) {
  const ref = useMagneticHover<HTMLAnchorElement>()
  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${styles.detailBtn} ${variant === 'demo' ? styles.detailBtnDemo : ''}`}
    >
      {children}
      <ArrowUpRight size={15} />
    </a>
  )
}

function ProjectsPage() {
  const [overlay, setOverlay] = useState<OverlayState | null>(null)
  const [closing, setClosing] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)

  const openOverlay = useCallback((project: FeaturedProject, e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setClosing(false)
    setOverlay({ project, originRect: rect })
  }, [])

  const closeOverlay = useCallback(() => {
    setClosing(true)
    setTimeout(() => {
      setOverlay(null)
      setClosing(false)
    }, 420)
  }, [])

  // Compute CSS custom properties for origin animation
  const originStyle = overlay
    ? ({
      '--origin-left': `${overlay.originRect.left}px`,
      '--origin-top': `${overlay.originRect.top}px`,
      '--origin-width': `${overlay.originRect.width}px`,
      '--origin-height': `${overlay.originRect.height}px`,
    } as React.CSSProperties)
    : {}

  return (
    <>
      <section className={styles.page}>
        <div className={styles.inner}>
          <motion.header className={styles.head} {...fadeUp(0.05)}>
            <p>My Projects</p>
            <h1>Selected and extended case studies.</h1>
            <p className={styles.subtext}>
              Each project balances poetic visual tone with measurable product outcomes.
            </p>
          </motion.header>

          <div className={styles.list}>
            {allProjects.map((project, index) => {
              const isOdd = index % 2 === 0
              const year = project.visualLabel.split('·')[1]?.trim() ?? '2024'
              return (
                <motion.article
                  key={project.name}
                  className={`${styles.row} ${isOdd ? styles.rowOdd : styles.rowEven}`}
                  onClick={(e) => openOverlay(project, e)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openOverlay(project, e as unknown as React.MouseEvent<HTMLElement>)}
                  {...fadeUp(0.12 + index * 0.08)}
                >
                  {/* Info block: name + description + year */}
                  <div className={`${styles.infoBlock} ${isOdd ? styles.alignLeft : styles.alignRight}`}>
                    <span className={styles.year}>{year}</span>
                    <h2>{project.name}</h2>
                    <p>{project.summary}</p>
                  </div>

                  {/* Meta block: tags + view hint */}
                  <div className={`${styles.metaBlock} ${isOdd ? styles.alignRight : styles.alignLeft}`}>
                    <ul className={styles.tags}>
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <span className={styles.viewHint}>View case study →</span>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Expand overlay ── */}
      {overlay && (
        <div
          ref={overlayRef}
          className={`${styles.overlay} ${closing ? styles.overlayClosing : styles.overlayOpen}`}
          style={originStyle}
          role="dialog"
          aria-modal="true"
          aria-label={overlay.project.name}
        >
          <button className={styles.closeBtn} onClick={closeOverlay} aria-label="Close">
            <X size={20} />
          </button>
          {/* Top accent band */}
          <div
            className={styles.overlayAccent}
            style={{ backgroundImage: overlay.project.visualGradient }}
          />

          {/* Centered body */}
          <div className={styles.overlayBody}>
            <div className={styles.overlayMeta}>
              <span className={styles.overlayYear}>
                {overlay.project.visualLabel}
              </span>
            </div>

            <h2 className={styles.overlayTitle}>{overlay.project.name}</h2>
            <p className={styles.overlayDesc}>
              {overlay.project.detail?.description ?? overlay.project.summary}
            </p>

            {/* Feature groups */}
            {overlay.project.detail?.features.map((group) => (
              <div key={group.category} className={styles.featureGroup}>
                <p className={styles.featureGroupLabel}>{group.category}</p>
                <ul className={styles.featureList}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Tech stack */}
            {overlay.project.detail?.techStack && (
              <div className={styles.techTable}>
                {overlay.project.detail.techStack.map((row) => (
                  <div key={row.layer} className={styles.techRow}>
                    <span className={styles.techLayer}>{row.layer}</span>
                    <span className={styles.techValue}>{row.tech}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Tags */}
            <ul className={styles.overlayTags}>
              {overlay.project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <div className={styles.overlayActions}>
              {overlay.project.detail?.githubUrl && (
                <MagneticExternalBtn href={overlay.project.detail.githubUrl} variant="github">
                  GitHub
                </MagneticExternalBtn>
              )}
              <MagneticExternalBtn
                href={overlay.project.detail?.liveUrl ?? overlay.project.href}
                variant="demo"
              >
                Live Demo
              </MagneticExternalBtn>
            </div>
          </div>
        </div>
      )}

      {overlay && (
        <div
          className={`${styles.backdrop} ${closing ? styles.backdropClosing : styles.backdropOpen}`}
          onClick={closeOverlay}
        />
      )}

      <Footer />
    </>
  )
}

export default ProjectsPage
