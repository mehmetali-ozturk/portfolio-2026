import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { resumeHref, socialLinks } from '../data/portfolioData'
import { useInView } from '../hooks/useInView'
import styles from './ContactSection.module.css'

type Status = 'idle' | 'submitting' | 'success' | 'error'
type ToastKind = 'success' | 'error'

const initialForm = { name: '', email: '', message: '', company: '' }
const GENERIC_ERROR = "Couldn't send your message. Please try again."

const directLinks = [
  ...socialLinks.map(({ label, href }) => ({ label, href })),
  { label: 'Resume', href: resumeHref },
]

function ContactSection() {
  const { ref, isVisible } = useInView<HTMLElement>()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<Status>('idle')
  const [toast, setToast] = useState<{ kind: ToastKind; text: string } | null>(null)
  const toastTimerRef = useRef<number>(0)

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), [])

  function showToast(kind: ToastKind, text: string) {
    window.clearTimeout(toastTimerRef.current)
    setToast({ kind, text })
    toastTimerRef.current = window.setTimeout(() => setToast(null), 5000)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') {
      return
    }

    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = (await response.json().catch(() => null)) as
        | { ok: boolean; error?: string }
        | null

      if (!data?.ok) {
        throw new Error(data?.error ?? GENERIC_ERROR)
      }

      setStatus('success')
      setForm(initialForm)
      showToast('success', "Message sent — I'll get back to you soon.")
    } catch (error) {
      setStatus('error')
      showToast('error', error instanceof Error && error.message ? error.message : GENERIC_ERROR)
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className={`${styles.section} reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className={`${styles.layout} section-shell`}>
        <div className={styles.intro}>
          <header>
            <p className="section-eyebrow">Get In Touch</p>
            <h2 className="section-title">Have a project in mind? Let&apos;s talk about it.</h2>
          </header>
          <p className="section-lede">
            Share a few details about your project or role and I&apos;ll get back to you by email.
          </p>

          <ul className={styles.directLinks}>
            {directLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className={`${styles.form} glass-card`} onSubmit={handleSubmit}>
          <input
            type="text"
            name="company"
            value={form.company}
            onChange={(event) => setForm({ ...form, company: event.target.value })}
            className={styles.honeypot}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className={styles.row}>
            <label className={styles.field}>
              <span>Name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>

            <label className={styles.field}>
              <span>Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
            </label>
          </div>

          <label className={styles.field}>
            <span>Message</span>
            <textarea
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
            />
          </label>

          <button
            type="submit"
            className={`btn btn-primary ${styles.submitButton}`}
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Sending…' : 'Send Message'}
          </button>
        </form>
      </div>

      <div aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.div
              className={`${styles.toast} ${styles[toast.kind]}`}
              role={toast.kind === 'error' ? 'alert' : 'status'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              {toast.text}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default ContactSection
