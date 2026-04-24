import {
  DribbbleLogo,
  GithubLogo,
  LinkedinLogo,
  TwitterLogo,
} from '@phosphor-icons/react'
import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { NavLink } from 'react-router-dom'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './Footer.module.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
]

const socials = [
  { href: 'https://www.linkedin.com', label: 'LinkedIn', icon: LinkedinLogo },
  { href: 'https://github.com', label: 'GitHub', icon: GithubLogo },
  { href: 'https://dribbble.com', label: 'Dribbble', icon: DribbbleLogo },
  { href: 'https://twitter.com', label: 'Twitter', icon: TwitterLogo },
]

interface FooterSocialLinkProps {
  href: string
  label: string
  icon: PhosphorIcon
}

function FooterSocialLink({ href, label, icon: Icon }: FooterSocialLinkProps) {
  const magneticRef = useMagneticHover<HTMLAnchorElement>()

  return (
    <a
      ref={magneticRef}
      className={styles.social}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      <Icon size={16} weight="fill" />
    </a>
  )
}

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.top} section-shell`}>
        <div>
          <span className={styles.monogram}>MA</span>
          <p className={styles.tagline}>Angelic interfaces, engineered with clarity.</p>
        </div>

        <nav className={styles.nav} aria-label="Footer navigation">
          {links.map((item) => (
            <NavLink key={item.to} to={item.to} className={styles.link}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.socials}>
          {socials.map((social) => (
            <FooterSocialLink
              key={social.label}
              href={social.href}
              label={social.label}
              icon={social.icon}
            />
          ))}
        </div>
      </div>

      <p className={styles.bottom}>© 2025 Mehmet Ali · Made with ☁️</p>

      <div className={styles.wordClip} aria-hidden="true">
        <p className={styles.wordmark}>MEMEDALI</p>
      </div>
    </footer>
  )
}

export default Footer
