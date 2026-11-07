import React, { useState, useRef, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { useLenis } from 'lenis/react'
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
      className={`btn ${variant === 'demo' ? 'btn-primary' : 'btn-outline'}`}
    >
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

function ProjectsPage() {
  const [overlay, setOverlay] = useState<OverlayState | null>(null)
  const [closing, setClosing] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)
  const lenis = useLenis()

  const openOverlay = useCallback((project: FeaturedProject, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger
    setClosing(false)
    setOverlay({ project, originRect: trigger.getBoundingClientRect() })
  }, [])

  const closeOverlay = useCallback(() => {
    setClosing(true)
    setTimeout(() => {
      setOverlay(null)
      setClosing(false)
      lastTriggerRef.current?.focus()
    }, 340)
  }, [])

  useEffect(() => {
    if (!overlay) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Lenis drives scrolling itself, so overflow alone does not lock the page behind the dialog
    lenis?.stop()
    window.setTimeout(() => closeButtonRef.current?.focus(), 0)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeOverlay()
        return
      }

      if (event.key !== 'Tab' || !overlayRef.current) return

      const focusableElements = overlayRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (!firstElement || !lastElement) return

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      lenis?.start()
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [closeOverlay, lenis, overlay])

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
        <div className="section-shell">
          <motion.header {...fadeUp(0.05)}>
            <p className="section-eyebrow">My Projects</p>
            <h1 className="page-title">Selected and extended case studies.</h1>
            <p className="section-lede">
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
                  onClick={(event) => openOverlay(project, event.currentTarget)}
                  role="button"
                  tabIndex={0}
                  aria-haspopup="dialog"
                  aria-label={`${project.name}: view case study`}
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter' && event.key !== ' ') return
                    event.preventDefault()
                    openOverlay(project, event.currentTarget)
                  }}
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
                    <span className={styles.viewHint}>
                      View case study <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Expand overlay (portaled so it sits above the navbar's stacking context) ── */}
      {overlay && createPortal(
        <div
          ref={overlayRef}
          className={`${styles.overlay} ${closing ? styles.overlayClosing : styles.overlayOpen}`}
          style={originStyle}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
          data-lenis-prevent
        >
          <button
            ref={closeButtonRef}
            className={styles.closeBtn}
            onClick={closeOverlay}
            aria-label="Close"
          >
            <X size={20} aria-hidden="true" />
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

            <h2 id="project-dialog-title" className={styles.overlayTitle}>{overlay.project.name}</h2>
            <p className={styles.overlayDesc}>
              {overlay.project.detail?.description ?? overlay.project.summary}
            </p>

            {overlay.project.detail?.impact && (
              <div className={styles.impactBox}>
                <p>Outcome</p>
                <span>{overlay.project.detail.impact}</span>
              </div>
            )}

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
        </div>,
        document.body
      )}

      {overlay && createPortal(
        <div
          className={`${styles.backdrop} ${closing ? styles.backdropClosing : styles.backdropOpen}`}
          onClick={closeOverlay}
          aria-hidden="true"
        />,
        document.body
      )}

      <Footer />
    </>
  )
}

export default ProjectsPage
