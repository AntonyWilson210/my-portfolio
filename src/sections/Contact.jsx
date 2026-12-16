import { useCallback, useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { useContent } from '../context/content'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Toast } from '../components/ui/Toast'
import { cn } from '../lib/utils'

const WEB3FORMS_ACCESS_KEY = 'bef42898-7492-4582-b9ee-f6be9e4c9b3e'
const EMPTY_FORM = { name: '', email: '', subject: '', message: '', website: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(field, value) {
  const trimmed = value.trim()
  if (field === 'name') {
    if (!trimmed) return 'Please enter your name.'
    if (trimmed.length < 2) return 'Name must be at least 2 characters.'
    if (trimmed.length > 80) return 'Name must be 80 characters or fewer.'
  }
  if (field === 'email') {
    if (!trimmed) return 'Please enter your email address.'
    if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address.'
    if (trimmed.length > 160) return 'Email must be 160 characters or fewer.'
  }
  if (field === 'subject' && trimmed.length > 120) {
    return 'Subject must be 120 characters or fewer.'
  }
  if (field === 'message') {
    if (!trimmed) return 'Please write a message.'
    if (trimmed.length < 10) return 'Message must be at least 10 characters.'
    if (trimmed.length > 2000) return 'Message must be 2000 characters or fewer.'
  }
  return ''
}

export function Contact() {
  const { profile } = useContent()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')
  const [toast, setToast] = useState(null)
  const closeToast = useCallback(() => setToast(null), [])

  const contactMethods = [
    {
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phoneHref}`,
      Icon: Phone,
      external: false,
    },
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'antony-wilson-s',
      href: profile.linkedinUrl,
      Icon: FaLinkedinIn,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'AntonyWilson210',
      href: profile.githubUrl,
      Icon: FaGithub,
      external: true,
    },
  ]

  const mailtoHref = useMemo(() => {
    const subject = form.subject.trim() || `Portfolio inquiry from ${form.name.trim() || 'your website'}`
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n')
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }, [form, profile.email])

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (touched[field]) {
      setErrors((current) => ({ ...current, [field]: validateField(field, value) }))
    }
  }

  const handleBlur = (field) => {
    setTouched((current) => ({ ...current, [field]: true }))
    setErrors((current) => ({ ...current, [field]: validateField(field, form[field]) }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setServerError('')

    const fieldsToValidate = ['name', 'email', 'subject', 'message']
    const nextErrors = {}
    fieldsToValidate.forEach((field) => {
      const message = validateField(field, form[field])
      if (message) nextErrors[field] = message
    })

    setTouched({ name: true, email: true, subject: true, message: true })
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const first = fieldsToValidate.find((field) => nextErrors[field])
      window.requestAnimationFrame(() => {
        document.getElementById(`contact-${first}`)?.focus()
      })
      return
    }

    // Silently ignore bot submissions that fill the hidden honeypot field
    if (form.website.trim()) {
      setStatus('success')
      setForm(EMPTY_FORM)
      return
    }

    setStatus('submitting')
    try {
      const senderName = form.name.trim()
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Antony Wilson Portfolio',
          name: senderName,
          email: form.email.trim(),
          subject: form.subject.trim() || `New portfolio message from ${senderName}`,
          message: form.message.trim(),
        }),
      })

      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send message right now.')
      }

      setStatus('success')
      setForm(EMPTY_FORM)
      setErrors({})
      setTouched({})
      setToast({
        tone: 'success',
        title: 'Message sent',
        message: `Thanks, ${senderName.split(/\s+/)[0]}. Your message is with Antony — expect a reply by email.`,
      })
    } catch {
      setStatus('error')
      setServerError('The message service is unavailable right now.')
      setToast({
        tone: 'error',
        title: 'Message not sent',
        message: 'Use the email fallback below so your draft is not lost.',
      })
    }
  }

  const fieldProps = (field) => ({
    id: `contact-${field}`,
    name: field,
    value: form[field],
    onBlur: () => handleBlur(field),
    'aria-invalid': errors[field] ? 'true' : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  })

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let’s build something useful."
            description="Open to full-stack roles and internships in Coimbatore, Chennai or Bengaluru. Drop a message if you're hiring, collaborating on a build, or want to discuss my work."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          <Reveal delay={60} className="min-w-0">
            <div className="flex h-full flex-col gap-4">
              <div className="card p-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {profile.availability}
                </p>
                <p className="mt-4 text-sm leading-6 text-muted">
                  Drop a message using the form, or reach out directly via email—I typically reply within a day.
                </p>
                <p className="mt-4 flex items-start gap-2 text-sm text-muted">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    {profile.location}
                    <br />
                    {profile.openTo}
                  </span>
                </p>
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {contactMethods.map(({ label, value, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="card card-hover flex items-center gap-3 p-4"
                      aria-label={`${label}: ${value}${external ? ' — opens in a new tab' : ''}`}
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                        <Icon className="size-[1.1rem]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted">
                          {label}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-semibold text-ink">
                          {value}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-bold tracking-[-0.02em]">Send a message</h3>
                <span className="chip">Direct Email</span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-ink">
                    Name <span className="text-danger">*</span>
                  </label>
                  <input
                    {...fieldProps('name')}
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    maxLength={80}
                    required
                    onChange={(event) => updateField('name', event.target.value)}
                    className="field"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="input-error">
                      <AlertCircle className="size-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-ink">
                    Email <span className="text-danger">*</span>
                  </label>
                  <input
                    {...fieldProps('email')}
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    maxLength={160}
                    required
                    onChange={(event) => updateField('email', event.target.value)}
                    className="field"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="input-error">
                      <AlertCircle className="size-3.5" aria-hidden="true" />
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 flex items-center justify-between gap-3 text-xs font-semibold text-ink"
                  >
                    <span>Subject</span>
                    <span className="font-normal text-muted">Optional</span>
                  </label>
                  <input
                    {...fieldProps('subject')}
                    type="text"
                    autoComplete="off"
                    placeholder="Role, project or collaboration"
                    maxLength={120}
                    onChange={(event) => updateField('subject', event.target.value)}
                    className="field"
                  />
                  {errors.subject ? (
                    <p id="contact-subject-error" className="input-error">
                      <AlertCircle className="size-3.5" aria-hidden="true" />
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 flex items-center justify-between gap-3 text-xs font-semibold text-ink"
                  >
                    <span>
                      Message <span className="text-danger">*</span>
                    </span>
                    <span className="font-normal tabular-nums text-muted">
                      {form.message.length} / 2000
                    </span>
                  </label>
                  <textarea
                    {...fieldProps('message')}
                    rows={6}
                    placeholder="Tell me about the role, project or idea…"
                    maxLength={2000}
                    required
                    onChange={(event) => updateField('message', event.target.value)}
                    className="field resize-y"
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="input-error">
                      <AlertCircle className="size-3.5" aria-hidden="true" />
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(event) => updateField('website', event.target.value)}
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="btn btn-primary w-full sm:w-auto"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : status === 'success' ? (
                    <>
                      <Check className="size-4" aria-hidden="true" />
                      Message sent
                    </>
                  ) : (
                    <>
                      <Send className="size-4" aria-hidden="true" />
                      Send message
                    </>
                  )}
                </button>
                <p className="text-xs leading-5 text-muted">
                  Prefer email?{' '}
                  <a href={`mailto:${profile.email}`} className="font-semibold text-primary underline-offset-2 hover:underline">
                    {profile.email}
                  </a>
                </p>
              </div>

              {serverError ? (
                <div
                  role="alert"
                  className={cn(
                    'mt-5 rounded-2xl border p-4',
                    'border-danger/30 bg-danger/5',
                  )}
                >
                  <p className="flex items-start gap-2 text-sm font-semibold text-ink">
                    <AlertCircle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden="true" />
                    {serverError}
                  </p>
                  <p className="mt-1 pl-6 text-xs leading-5 text-muted">
                    Could not deliver automatically right now. Your draft is intact — open an email
                    with the details already filled in.
                  </p>
                  <a href={mailtoHref} className="btn btn-secondary mt-3">
                    <Mail className="size-4" aria-hidden="true" />
                    Open email draft
                  </a>
                </div>
              ) : null}

              <p className="mt-5 text-[0.68rem] leading-5 text-muted">
                By sending a message, you agree that your name, email and message are sent so
                Antony can reply. No tracking scripts are used on this site.
              </p>
            </form>
          </Reveal>
        </div>
      </div>

      <Toast toast={toast} onClose={closeToast} />
    </section>
  )
}