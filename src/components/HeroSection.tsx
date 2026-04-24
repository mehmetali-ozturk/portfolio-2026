import {
  DribbbleLogo,
  GithubLogo,
  LinkedinLogo,
  TwitterLogo,
} from '@phosphor-icons/react'
import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './HeroSection.module.css'

const introWords = ['Hello,', "I'm"]

const floatingBadges = [
  '// full-stack dev',
  '// ui engineer',
  '// react + node',
]

const roleLines = ['WHAT I DO', 'FULL-STACK DEV', 'UI ENGINEER']

const badgeClassNames = [styles.badgeOne, styles.badgeTwo, styles.badgeThree]

const socialLinks = [
  { href: 'https://www.linkedin.com', label: 'LinkedIn', icon: LinkedinLogo },
  { href: 'https://github.com', label: 'GitHub', icon: GithubLogo },
  { href: 'https://dribbble.com', label: 'Dribbble', icon: DribbbleLogo },
  { href: 'https://twitter.com', label: 'Twitter', icon: TwitterLogo },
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

  return (
    <section className={styles.heroSection} id="home">
      <div className={styles.wrapper}>
        <div className={styles.heroBody}>
          <div className={styles.copyBlock}>
            <p className={styles.kicker}>Portfolio // Mehmet Ali</p>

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

            <motion.h1
              className={styles.name}
              initial={{ y: -64, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.88, delay: 0.24, ease: easing }}
            >
              MEHMET ALİ
            </motion.h1>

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
              Building bold interfaces with clear systems and lightweight motion.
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

        <div className={styles.bottomBar}>
          <p className={styles.quote}>Simplicity is the soul of efficiency.</p>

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

          <a
            ref={emailRef}
            className={styles.emailLink}
            href="mailto:mehmetali@portfolio.dev"
          >
            mehmetali@portfolio.dev
          </a>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
