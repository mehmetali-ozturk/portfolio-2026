# Contact Form with Resend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the site's three `mailto:` contact links with a real contact form (name/email/message) that sends email through Resend via a Vercel serverless function.

**Architecture:** A new `ContactSection` component (client) POSTs JSON to `api/contact.ts` (Vercel Node serverless function), which calls the Resend SDK to send an email from the verified `contact@mehmetali.tech` domain to the site owner's inbox, with the visitor's address set as reply-to. A honeypot field silently rejects bot submissions. The three existing `mailto:` links become same-page anchor links to `#contact`, which requires a small fix to `App.tsx`'s scroll-restoration so hash links actually scroll to the section instead of the page top.

**Tech Stack:** React 19 + TypeScript + Vite, react-router-dom v7, framer-motion (already in use), `resend` npm package (new), Vercel serverless functions (Node runtime).

## Global Constraints

- No test runner exists in this repo (no vitest/jest in `package.json`) and adding one is out of scope — verification for each task is `npm run build` (type-check) plus manual browser/API checks, not automated unit tests.
- Never write the Resend API key into any file that gets committed. It goes only into `.env.local` (already covered by the `*.local` rule in `.gitignore`) and the Vercel project's environment variables.
- Match existing code style: CSS Modules per component, `styles from './X.module.css'`, design tokens from `src/index.css` (`--pale-gold`, `--glass-border`, `--ease-out-expo`, etc.), JetBrains Mono/Syne fonts, the `section-shell`/`glass-card`/`reveal-up` global classes, `useInView` for scroll-reveal.
- `from` address: `contact@mehmetali.tech` (verified Resend domain, confirmed by project owner). `to` address: `mehmetali.ozturk@hotmail.com`. `reply_to`: the visitor's submitted email.

---

### Task 1: Serverless contact endpoint

**Files:**
- Create: `api/contact.ts`
- Modify: `package.json` (add `resend` dependency, `@vercel/node` dev dependency)

**Interfaces:**
- Produces: `POST /api/contact` endpoint accepting JSON body `{ name: string, email: string, message: string, company: string }` (the `company` field is the honeypot). Returns `200 { ok: true }` on success/honeypot-triggered/no-op, `400 { ok: false, error: string }` on validation failure, `405` on non-POST, `502 { ok: false, error: string }` on Resend failure.

- [ ] **Step 1: Install dependencies**

Run:
```bash
npm install resend
npm install --save-dev @vercel/node
```

- [ ] **Step 2: Write the endpoint**

Create `api/contact.ts`:

```ts
import type { VercelRequest, VercelResponse } from '@vercel/node'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface ContactBody {
  name?: string
  email?: string
  message?: string
  company?: string
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' })
    return
  }

  const { name, email, message, company } = (req.body ?? {}) as ContactBody

  if (company) {
    res.status(200).json({ ok: true })
    return
  }

  if (!name?.trim() || !email?.trim() || !message?.trim() || !EMAIL_RE.test(email)) {
    res.status(400).json({ ok: false, error: 'Please fill in all fields with a valid email.' })
    return
  }

  try {
    await resend.emails.send({
      from: 'Portfolio <contact@mehmetali.tech>',
      to: 'mehmetali.ozturk@hotmail.com',
      replyTo: email,
      subject: `New message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    })
    res.status(200).json({ ok: true })
  } catch (error) {
    console.error('Resend send failed:', error)
    res.status(502).json({ ok: false, error: 'Failed to send message.' })
  }
}
```

- [ ] **Step 3: Verify the Resend SDK field name**

Open `node_modules/resend/dist/**/*.d.ts` (or run `npm ls resend` then check the installed version's types) and confirm the send options use `replyTo` (camelCase). If the installed version instead expects `reply_to`, update the field name in `api/contact.ts` to match — this is a one-line fix, don't skip verifying it since SDKs change this naming across versions.

- [ ] **Step 4: Commit**

```bash
git add api/contact.ts package.json package-lock.json
git commit -m "feat: add Resend-backed contact form serverless endpoint"
```

---

### Task 2: Environment variables

**Files:**
- Create: `.env.local` (not committed — already covered by `*.local` in `.gitignore`)

**Interfaces:**
- Consumes: nothing from other tasks.
- Produces: `RESEND_API_KEY` available to `api/contact.ts` via `process.env.RESEND_API_KEY`, both locally (via `.env.local` + `vercel dev`) and on Vercel (Production + Preview environments).

- [ ] **Step 1: Add the key locally**

Create `.env.local` in the project root with:
```
RESEND_API_KEY=<the key the project owner provided>
```

- [ ] **Step 2: Verify it's ignored by git**

Run: `git check-ignore -v .env.local`
Expected: prints a match against the `*.local` rule in `.gitignore` (confirms it will never be committed).

- [ ] **Step 3: Add the key to the Vercel project**

Use the Vercel MCP tool (or `vercel env add RESEND_API_KEY production` / `preview` via the CLI) to set `RESEND_API_KEY` on the `portfolio-2026` project (project ID `prj_gmX5SW1kUqNXGm55jpZZlDSVJtvW`, team `team_P6EwZ8yFhA4zx07RCz36oUNS`) for both Production and Preview environments. Do not print the key value back into chat or any file once set.

_No commit for this task — `.env.local` must never be staged._

---

### Task 3: ContactSection component

**Files:**
- Create: `src/components/ContactSection.tsx`
- Create: `src/components/ContactSection.module.css`

**Interfaces:**
- Consumes: `useInView` from `src/hooks/useInView.ts` (returns `{ ref, isVisible }`); global CSS classes `section-shell`, `glass-card`, `reveal-up`, `is-visible` from `src/index.css`; POSTs to `/api/contact` (Task 1).
- Produces: default-exported `ContactSection` component, rendering a `<section id="contact">` — later tasks mount it in `HomePage` and link to it via `#contact`.

- [ ] **Step 1: Write the component**

Create `src/components/ContactSection.tsx`:

```tsx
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
          <h2>Have a project in mind? Let's talk about it.</h2>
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
```

- [ ] **Step 2: Write the styles**

Create `src/components/ContactSection.module.css`:

```css
.section {
  padding-block: clamp(4rem, 9vw, 6rem);
  position: relative;
}

.head p {
  margin-bottom: 0.58rem;
  color: var(--pale-gold);
  text-transform: uppercase;
  font-size: 0.79rem;
  letter-spacing: 0.22em;
}

.head h2 {
  max-width: 650px;
  font-size: clamp(2rem, 5vw, 3.35rem);
  line-height: 1.05;
  color: rgba(26, 26, 26, 0.92);
  font-style: italic;
}

.form {
  margin-top: 1.8rem;
  border-radius: 24px;
  padding: clamp(1.5rem, 3vw, 2.5rem);
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  max-width: 720px;
}

.row {
  display: grid;
  gap: 1.2rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.82rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(32, 48, 38, 0.72);
}

.field input,
.field textarea {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.95rem;
  letter-spacing: normal;
  text-transform: none;
  color: var(--charcoal);
  background: rgba(255, 255, 255, 0.55);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  padding: 0.7rem 0.9rem;
  resize: vertical;
  transition:
    border-color 320ms var(--ease-out-expo),
    background-color 320ms var(--ease-out-expo);
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--pale-gold);
  background: rgba(255, 255, 255, 0.82);
}

.honeypot {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
}

.submitButton {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  border: 1px solid rgba(15, 91, 73, 0.76);
  color: var(--pale-gold);
  background: transparent;
  padding: 0.72rem 1.6rem;
  border-radius: 999px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 600;
  cursor: pointer;
  transition:
    color 420ms var(--ease-out-expo),
    background-color 420ms var(--ease-out-expo),
    box-shadow 420ms var(--ease-out-expo),
    opacity 420ms var(--ease-out-expo);
}

.submitButton:hover:not(:disabled) {
  color: #081108;
  background: var(--pale-gold);
  box-shadow: 0 10px 30px rgba(15, 91, 73, 0.28);
}

.submitButton:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.toast {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 60;
  max-width: 320px;
  padding: 0.9rem 1.2rem;
  border-radius: 16px;
  font-size: 0.86rem;
  line-height: 1.5;
  box-shadow: var(--shadow-soft);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.toast.success {
  background: rgba(15, 91, 73, 0.92);
  color: var(--pure-white);
  border: 1px solid rgba(15, 91, 73, 0.6);
}

.toast.error {
  background: rgba(120, 30, 30, 0.92);
  color: var(--pure-white);
  border: 1px solid rgba(120, 30, 30, 0.6);
}

@media (min-width: 640px) {
  .row {
    grid-template-columns: 1fr 1fr;
  }
}
```

- [ ] **Step 3: Type-check**

Run: `npm run build`
Expected: succeeds with no TypeScript errors related to `ContactSection.tsx`.

- [ ] **Step 4: Commit**

```bash
git add src/components/ContactSection.tsx src/components/ContactSection.module.css
git commit -m "feat: add ContactSection component with honeypot and toast feedback"
```

---

### Task 4: Mount ContactSection on the homepage

**Files:**
- Modify: `src/pages/HomePage.tsx`

**Interfaces:**
- Consumes: `ContactSection` default export from Task 3.

- [ ] **Step 1: Add the import and render it before Footer**

In `src/pages/HomePage.tsx`, add the import and insert the component:

```tsx
import AboutSection from '../components/AboutSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import ProjectsSection from '../components/ProjectsSection'
import ServicesSection from '../components/ServicesSection'
import TechStackSection from '../components/TechStackSection'

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <TechStackSection />
      <ContactSection />
      <Footer />
    </>
  )
}

export default HomePage
```

- [ ] **Step 2: Verify in the browser**

Run: `npm run dev`, open the homepage, scroll to the bottom.
Expected: a "Get In Touch" section renders above the footer with the name/email/message form, styled consistently with the rest of the page.

- [ ] **Step 3: Commit**

```bash
git add src/pages/HomePage.tsx
git commit -m "feat: mount ContactSection on the homepage"
```

---

### Task 5: Retarget mailto links and fix hash-scroll navigation

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/HeroSection.tsx`
- Modify: `src/components/Footer.tsx`

**Interfaces:**
- Consumes: `#contact` section id produced by Task 3/4.

- [ ] **Step 1: Fix hash-aware scroll restoration in `App.tsx`**

In `src/App.tsx`, replace the `ScrollToTop` component:

```tsx
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, [pathname, hash])

  return null
}
```

- [ ] **Step 2: Retarget the Navbar contact button**

In `src/components/Navbar.tsx`, add `Link` to the existing `react-router-dom` import and swap the anchor:

```tsx
import { Link, NavLink } from 'react-router-dom'
```

Replace:
```tsx
        <a
          ref={contactRef}
          className={styles.contactButton}
          href="mailto:mehmetali.ozturk@hotmail.com"
        >
          Contact Me
        </a>
```
with:
```tsx
        <Link
          ref={contactRef}
          className={styles.contactButton}
          to="/#contact"
        >
          Contact Me
        </Link>
```

- [ ] **Step 3: Retarget the Hero email link**

In `src/components/HeroSection.tsx`, add the import:

```tsx
import { Link } from 'react-router-dom'
```

Replace:
```tsx
          <a
            ref={emailRef}
            className={styles.emailLink}
            href="mailto:mehmetali.ozturk@hotmail.com"
          >
            mehmetali.ozturk@hotmail.com
          </a>
```
with:
```tsx
          <Link
            ref={emailRef}
            className={styles.emailLink}
            to="/#contact"
          >
            Get in Touch
          </Link>
```

- [ ] **Step 4: Retarget the Footer email link**

In `src/components/Footer.tsx`, add `Link` to the existing `react-router-dom` import:

```tsx
import { Link, NavLink } from 'react-router-dom'
```

Replace:
```tsx
        <a href="mailto:mehmetali.ozturk@hotmail.com" className={styles.emailLink}>
          mehmetali.ozturk@hotmail.com
        </a>
```
with:
```tsx
        <Link to="/#contact" className={styles.emailLink}>
          Get in Touch
        </Link>
```

- [ ] **Step 5: Type-check**

Run: `npm run build`
Expected: succeeds with no TypeScript errors (in particular, `useMagneticHover<HTMLAnchorElement>()` refs must still type-check against `Link`'s forwarded ref).

- [ ] **Step 6: Verify in the browser**

Run: `npm run dev`. From the homepage, click "Contact Me" in the navbar and the "Get in Touch" links in the hero and footer — each should smoothly scroll to the contact section. Navigate to `/projects`, then click "Contact Me" in the navbar — it should route to the homepage and land scrolled to the contact section (not the page top).

- [ ] **Step 7: Commit**

```bash
git add src/App.tsx src/components/Navbar.tsx src/components/HeroSection.tsx src/components/Footer.tsx
git commit -m "feat: point contact links at the new contact section"
```

---

### Task 6: End-to-end verification against Resend

**Files:** none (verification only)

**Interfaces:**
- Consumes: everything from Tasks 1–5.

- [ ] **Step 1: Run the function locally**

Run: `npx vercel dev` (first run will prompt to link the local directory to the existing `portfolio-2026` Vercel project — accept the existing project, don't create a new one).

- [ ] **Step 2: Submit the form for real**

Open the local `vercel dev` URL, fill in the contact form with a real email address you can check, and submit.
Expected: success toast appears, form clears, and an email arrives at `mehmetali.ozturk@hotmail.com` from `contact@mehmetali.tech` with the reply-to set to the address you entered.

- [ ] **Step 3: Verify the honeypot path**

Using the browser devtools, set the hidden `company` input's value to something non-empty, then submit.
Expected: the UI still shows a success toast (so a bot can't tell it was rejected), but no email arrives — confirming the server silently drops honeypot-triggered submissions.

- [ ] **Step 4: Verify validation errors**

Submit with an obviously invalid email (bypass the browser's native `type="email"` validation via devtools if needed, or temporarily remove the `required`/`type` attributes to test the server path directly with `curl`):
```bash
curl -X POST http://localhost:3000/api/contact -H "Content-Type: application/json" -d "{\"name\":\"Test\",\"email\":\"not-an-email\",\"message\":\"hi\"}"
```
Expected: `400` response with `{ "ok": false, "error": "..." }`, no email sent.

No commit for this task — it's verification of already-committed work.
