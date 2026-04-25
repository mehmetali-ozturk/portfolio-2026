import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { useMagneticHover } from '../hooks/useMagneticHover'
import styles from './Navbar.module.css'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'My Projects' },
  { to: '/about', label: 'About Me' },
]

function Navbar() {
  const contactRef = useMagneticHover<HTMLAnchorElement>()

  return (
    <motion.header
      className={styles.navbar}
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.inner}>
        <NavLink to="/" className={styles.monogram} aria-label="Homepage">
          MA
        </NavLink>

        <nav className={styles.navLinks} aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <a
          ref={contactRef}
          className={styles.contactButton}
          href="mailto:mehmetali.ozturk@hotmail.com"
        >
          Contact Me
        </a>
      </div>
    </motion.header>
  )
}

export default Navbar
