import {
  GithubLogo,
  LinkedinLogo,
} from '@phosphor-icons/react'
import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './HeroSection.module.css'

const introWords = ['Hello,', "I'm", "Mehmet Ali"]

const floatingBadges = [
  '// frontend developer',
  '// software engineering student',
  '// istanbul, turkey',
]

const roleLines = ['THINK', 'DESIGN', '& DEVELOP']

const badgeClassNames = [styles.badgeOne, styles.badgeTwo, styles.badgeThree]

const socialLinks = [
  { href: 'https://github.com/mehmetali-ozturk', label: 'GitHub', icon: GithubLogo },
  { href: 'https://www.linkedin.com/in/mehmet-ali-ozturk-/', label: 'LinkedIn', icon: LinkedinLogo },
]

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1]

interface SocialIconProps {
  href: string
  label: string
  icon: PhosphorIcon
}

function SocialIconLink({ href, label, icon: Icon }: SocialIconProps) {
  const magneticRef = useMagneticHover<HTMLAnchorElement>()

  return (
    <a
      ref={magneticRef}
      href={href}
      className={styles.socialIcon}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      <Icon size={17} weight="fill" />
      <span className={styles.srOnly}>{label}</span>
    </a>
  )
}

function HeroSection() {
  const emailRef = useMagneticHover<HTMLAnchorElement>()
  const heroRef = useRef<HTMLElement>(null)
  const blob1Ref = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const blob1Pos = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const hero = heroRef.current
      if (!hero) return
      const rect = hero.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const loop = () => {
      const blob1 = blob1Ref.current
      if (blob1) {
        blob1Pos.current.x += (mouseRef.current.x - blob1Pos.current.x) * 0.04
        blob1Pos.current.y += (mouseRef.current.y - blob1Pos.current.y) * 0.04
        blob1.style.transform = `translate(${blob1Pos.current.x - 200}px, ${blob1Pos.current.y - 200}px)`
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', handleMouseMove)
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section className={styles.heroSection} id="home" ref={heroRef}>
      {/* ── Lava lamp blobs ── */}
      <div className={styles.blobContainer} aria-hidden="true">
        <div ref={blob1Ref} className={`${styles.blob} ${styles.blob1}`} />
        <div className={`${styles.blob} ${styles.blob2}`} />
        <div className={`${styles.blob} ${styles.blob3}`} />
        <div className={`${styles.blob} ${styles.blob4}`} />
      </div>

      <div className={styles.wrapper}>
        <div className={styles.heroBody}>
          <div className={styles.copyBlock}>

            <div className={styles.introRow}>
              {introWords.map((word, index) => (
                <motion.span
                  key={word}
                  initial={{ y: -48, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.15 + index * 0.1,
                    ease: easing,
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </div>


            <motion.div
              className={styles.roleStack}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.82, delay: 0.36, ease: easing }}
            >
              {roleLines.map((roleLine) => (
                <span key={roleLine}>{roleLine}</span>
              ))}
            </motion.div>

            <motion.p
              className={styles.description}
              initial={{ y: 26, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45, ease: easing }}
            >
              bold interfaces with clear systems and lightweight motion.
            </motion.p>
          </div>

          <motion.div
            className={styles.sparkle}
            animate={{ rotate: [0, 16, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          />

          {floatingBadges.map((badge, index) => (
            <motion.span
              key={badge}
              className={`${styles.badge} ${badgeClassNames[index]}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.54 + index * 0.12, ease: easing }}
            >
              {badge}
            </motion.span>
          ))}
        </div>

        {/* ── Bottom social bar ── */}
        <div className={styles.bottomBar}>
          <p className={styles.quote}>"wow"</p>

          <div className={styles.socialGroup}>
            {socialLinks.map((social) => (
              <SocialIconLink
                key={social.label}
                href={social.href}
                label={social.label}
                icon={social.icon}
              />
            ))}
          </div>

          <Link
            ref={emailRef}
            className={styles.emailLink}
            to="/#contact"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
