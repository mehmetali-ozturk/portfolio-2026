import { AnimatePresence, motion } from 'framer-motion'
import { type FormEvent, useState } from 'react'
import { useInView } from '../hooks/useInView'
import styles from './ContactSection.module.css'

type Status = 'idle' | 'submitting' | 'success' | 'error'
type ToastKind = 'success' | 'error'

const initialForm = { name: '', email: '', message: '', company: '' }

function ContactSection() {
  const { ref, isVisible } = useInView<HTMLElement>()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<Status>('idle')
  const [toast, setToast] = useState<{ kind: ToastKind; text: string } | null>(null)

  function showToast(kind: ToastKind, text: string) {
    setToast({ kind, text })
    setTimeout(() => setToast(null), 4000)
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
      const data = (await response.json()) as { ok: boolean; error?: string }

      if (!data.ok) {
        throw new Error(data.error ?? 'Something went wrong.')
      }

      setStatus('success')
      setForm(initialForm)
      showToast('success', "Message sent — I'll get back to you soon.")
    } catch {
      setStatus('error')
      showToast('error', "Couldn't send your message. Please try again.")
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className={`${styles.section} reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-shell">
        <header className={styles.head}>
          <p>Get In Touch</p>
          <h2>Have a project in mind? Let&apos;s talk about it.</h2>
        </header>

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
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>

            <label className={styles.field}>
              <span>Email</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
            </label>
          </div>

          <label className={styles.field}>
            <span>Message</span>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
            />
          </label>

          <button type="submit" className={styles.submitButton} disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            className={`${styles.toast} ${styles[toast.kind]}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default ContactSection
