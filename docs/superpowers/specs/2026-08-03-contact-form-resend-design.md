# Contact Form with Resend — Design

## Problem

The site's three "Contact" touchpoints (Navbar button, Hero email link, Footer email link) are all plain `mailto:` links. The user wants a real contact form, matching the site's existing visual design, that sends email via Resend instead of opening the visitor's mail client.

## Scope

- New `ContactSection` component (name, email, message fields) placed between `TechStackSection` and `Footer` on the homepage.
- A Vercel serverless function (`api/contact.ts`) that sends the message via Resend.
- Retarget the three existing `mailto:` links to scroll to the new section.
- Fix hash-based navigation (`/#contact`) so it actually scrolls to the section — currently `ScrollToTop` in `App.tsx` ignores the hash.

Out of scope: file attachments, rate limiting/CAPTCHA beyond a honeypot, admin dashboard for submissions, multi-language form.

## Architecture

```
ContactSection (client)
  → fetch POST /api/contact { name, email, message, honeypot }
      → api/contact.ts (Vercel serverless function, Node runtime)
          → Resend SDK: send email
              from:     "Portfolio <contact@mehmetali.tech>"  (verified Resend domain)
              to:       "mehmetali.ozturk@hotmail.com"
              reply_to: <visitor's email>
          ← { ok: true } / { ok: false, error }
      ← JSON response
  → toast (success/error), reset form on success
```

## Components

### `src/components/ContactSection.tsx` + `ContactSection.module.css`

- Follows the existing section pattern (see `ServicesSection.tsx`): `id="contact"`, `useInView` hook driving a `reveal-up`/`is-visible` CSS transition, `section-shell` wrapper, header block (eyebrow + `h2`), form wrapped in a `glass-card`.
- Fields: Name (text, required), Email (email, required), Message (textarea, required). Plus a visually-hidden honeypot input (e.g. name `company`) — off-screen via CSS (not `display:none`, so simple bots that skip hidden fields still get caught by ones that fill everything).
- Local state: form values, `status: 'idle' | 'submitting' | 'success' | 'error'`.
- Submit handler: prevents default, guards against double-submit while `submitting`, POSTs JSON to `/api/contact`, reads JSON response, sets status, shows toast, resets fields on success.
- Toast: rendered inline in this component (not a separate shared component — nothing else needs it), animated with `framer-motion` `AnimatePresence`, fixed bottom-right, auto-dismiss after ~4s via `setTimeout`. Styled with the site's `glass-card` look; success uses the green accent (`--amber`/`--pale-gold` token, which is actually green in this theme), error uses a muted red.

### `src/pages/HomePage.tsx`

- Add `<ContactSection />` between `<TechStackSection />` and `<Footer />`.

### Navigation retarget

- `Navbar.tsx`: `<a href="mailto:...">Contact Me</a>` → `<Link to="/#contact">Contact Me</Link>` (react-router `Link`, since Navbar renders on every route).
- `HeroSection.tsx`: email link at the bottom → `Link to="/#contact"`, label changes from the raw email address to `Get in Touch` (showing an email-shaped label that no longer opens a mail client would read as broken).
- `Footer.tsx`: bottom-bar email link → `Link to="/#contact"`, label also becomes `Get in Touch`. The existing center-column "Contact" nav link already points at `/#contact` and needs no change.

### `src/App.tsx` — hash scroll fix

- Current `ScrollToTop` always does `window.scrollTo({top:0, ...})` on every pathname change, and never looks at `location.hash`. This is why `/#contact` links don't currently work.
- Update it to: if `location.hash` is present, scroll to the element with that id (`document.getElementById(hash.slice(1))`) after the route renders (next tick, since the target section must be mounted first); otherwise keep the existing scroll-to-top behavior.

## Backend

### `api/contact.ts` (Vercel Node.js serverless function)

- Default export `(req, res)` handler (Vercel's zero-config convention — no framework routing needed since this is a Vite SPA deployed on Vercel).
- Method guard: only `POST`, else `405`.
- Parse JSON body: `{ name, email, message, honeypot }`.
- If `honeypot` is non-empty: return `200 { ok: true }` immediately without sending anything (don't tip off the bot).
- Validate: `name`, `email`, `message` all non-empty strings; `email` matches a basic email regex. Missing/invalid → `400 { ok: false, error }`.
- Call Resend (`new Resend(process.env.RESEND_API_KEY)`) → `resend.emails.send({ from, to, reply_to: email, subject: ..., text/html: ... })`.
- Success → `200 { ok: true }`. Resend error → `502 { ok: false, error }`.

### Dependencies & env

- Add `resend` to `package.json` dependencies.
- `RESEND_API_KEY` — set as a Vercel **project environment variable** (Production + Preview), never committed to the repo. Also written to a local `.env.local` (already covered by the existing `*.local` gitignore rule) so `vercel dev` can run the function locally.
- `from`/`to` addresses are hardcoded in `api/contact.ts` (not sensitive — they're already public via the `mailto:` links being replaced), so no extra env vars needed for those.

## Error handling

- Client: network failure or non-2xx response → error toast ("Something went wrong, try emailing directly" or similar), form values preserved so the user doesn't retype.
- Server: Resend failures are caught and logged (`console.error`) server-side, returned to client as a generic error (no internal detail leaked).

## Testing

- `npm run build` must pass (type-checks `src/`; `api/` isn't part of the app's `tsc -b` project references, consistent with current tsconfig setup).
- Manual verification: run `vercel dev` locally, submit the form, confirm the email arrives at `mehmetali.ozturk@hotmail.com` with correct reply-to, and confirm the honeypot path returns success without sending.
