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
