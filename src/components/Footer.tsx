import {
  GithubLogo,
  LinkedinLogo,
} from '@phosphor-icons/react'
import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Link, NavLink } from 'react-router-dom'
import { resumeHref, socialLinks, type SocialLink } from '../data/portfolioData'
import styles from './Footer.module.css'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'My Projects' },
  { to: '/about', label: 'About Me' },
]

const socialIcons: Record<SocialLink['icon'], PhosphorIcon> = {
  github: GithubLogo,
  linkedin: LinkedinLogo,
}

function Footer() {
  return (
    <footer className={styles.footer}>
      {/* ── Three-column top ── */}
      <div className={`${styles.top} section-shell`}>
        {/* Left: monogram + bio */}
        <div className={styles.leftCol}>
          <span className={styles.monogram}>MA</span>
          <p className={styles.bio}>
            Frontend Developer &amp; Software Engineering<br />
            student based in Istanbul.<br />
            Building fast, modern web experiences.
          </p>
        </div>

        {/* Center: nav links */}
        <nav className={styles.centerCol} aria-label="Footer navigation">
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} className={styles.navLink}>
              {item.label}
            </NavLink>
          ))}
          <a
            className={styles.navLink}
            href={resumeHref}
            target="_blank"
            rel="noreferrer"
          >
            Resume
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link to="/#contact" className={styles.navLink}>
            Contact
          </Link>
        </nav>

        {/* Right: social links */}
        <div className={styles.rightCol}>
          {socialLinks.map(({ href, label, icon }) => {
            const Icon = socialIcons[icon]

            return (
              <a
                key={label}
                className={styles.socialLink}
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                <Icon size={16} weight="fill" aria-hidden="true" />
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )
          })}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className={`${styles.bottomBar} section-shell`}>
        <p className={styles.copyright}>© 2026 Mehmet Ali Öztürk</p>
        <Link to="/#contact" className={styles.emailLink}>
          Get in Touch
        </Link>
      </div>

      {/* ── Wordmark ── */}
      <div className={styles.wordClip} aria-hidden="true">
        <p className={styles.wordmark}>MEMEDALI</p>
      </div>
    </footer>
  )
}

export default Footer
