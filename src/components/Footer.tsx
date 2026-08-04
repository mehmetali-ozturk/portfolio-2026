import {
  GithubLogo,
  LinkedinLogo,
} from '@phosphor-icons/react'
import { Link, NavLink } from 'react-router-dom'
import styles from './Footer.module.css'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'My Projects' },
  { to: '/about', label: 'About Me' },
]

const socialLinks = [
  { href: 'https://github.com/mehmetali-ozturk', label: 'GitHub', icon: GithubLogo },
  { href: 'https://www.linkedin.com/in/mehmet-ali-ozturk-/', label: 'LinkedIn', icon: LinkedinLogo },
]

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
            href="/resume/cv.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <Link to="/#contact" className={styles.navLink}>
            Contact
          </Link>
        </nav>

        {/* Right: social links */}
        <div className={styles.rightCol}>
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              className={styles.socialLink}
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              <Icon size={16} weight="fill" />
              {label}
            </a>
          ))}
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
