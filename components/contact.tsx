'use client'

import { AtSign, Clock, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { useCafe } from './cafe-provider'
import { SectionHeading, primaryButtonClass } from './ui-bits'

const HOURS = [
  { days: 'Monday – Friday', time: '8:00 am – 9:00 pm' },
  { days: 'Saturday', time: '9:00 am – 10:00 pm' },
  { days: 'Sunday', time: '9:00 am – 8:00 pm' },
]

type Fields = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(fields: Fields): Errors {
  const errors: Errors = {}
  if (fields.name.trim().length < 2) errors.name = 'Please share your name (at least 2 characters).'
  if (!EMAIL_PATTERN.test(fields.email.trim())) errors.email = 'Please enter a valid email, like hello@example.com.'
  if (fields.message.trim().length < 10) errors.message = 'Your message needs at least 10 characters.'
  else if (fields.message.length > 600) errors.message = 'Please keep your message under 600 characters.'
  return errors
}

const EMPTY: Fields = { name: '', email: '', message: '' }

export function Contact() {
  const { notify } = useCafe()
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    const firstInvalid = (Object.keys(found) as (keyof Fields)[])[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setDone(true)
      setFields(EMPTY)
      notify('Thank you! (Demo only, nothing was sent) ♡')
    }, 900)
  }

  const inputClass = (key: keyof Fields) =>
    cn(
      'w-full rounded-2xl border-2 bg-background px-4 py-3 text-base outline-none transition focus:border-primary',
      errors[key] ? 'border-destructive' : 'border-input',
    )

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-sage/40 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div id="contact-title">
          <SectionHeading eyebrow="come say hi" title="Visit Our Little Café" subtitle="All details below are sample placeholders for this fictional café." />
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-4 rounded-[2rem] border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 font-serif text-xl font-medium">
                <Clock className="size-5 text-primary" aria-hidden="true" /> Opening hours
              </h3>
              <dl className="flex flex-col gap-2 text-sm">
                {HOURS.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 border-b border-dashed border-border pb-2 last:border-0">
                    <dt className="text-muted-foreground">{h.days}</dt>
                    <dd className="font-medium">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex gap-3 rounded-[2rem] border border-border bg-card p-6">
                <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-col gap-1 text-sm">
                  <span className="font-serif text-lg font-medium">Find us</span>
                  <span>12 Sample Lane, Blossom Street</span>
                  <span className="text-muted-foreground">Placeholder address · fictional location</span>
                </div>
              </div>
              <div className="flex gap-3 rounded-[2rem] border border-border bg-card p-6">
                <Mail className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-col gap-1 text-sm">
                  <span className="font-serif text-lg font-medium">Say hello</span>
                  <span>hello@thelittlewhisk.example</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <AtSign className="size-3.5" aria-hidden="true" /> @thelittlewhisk (sample handle)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5 rounded-[2rem] border border-border bg-card p-6 shadow-xl shadow-primary/5 md:p-8">
            <div className="flex flex-col gap-1">
              <h3 className="font-serif text-2xl font-medium">Send us a little note</h3>
              <p className="text-sm text-muted-foreground">This demo form validates your message but does not send it anywhere.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-sm font-medium">Name</label>
                <input id="contact-name" type="text" autoComplete="name" value={fields.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'contact-name-error' : undefined} className={inputClass('name')} />
                {errors.name && <p id="contact-name-error" className="text-sm text-destructive">{errors.name}</p>}
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-sm font-medium">Email</label>
                <input id="contact-email" type="email" autoComplete="email" value={fields.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'contact-email-error' : undefined} className={inputClass('email')} />
                {errors.email && <p id="contact-email-error" className="text-sm text-destructive">{errors.email}</p>}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between">
                <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
                <span className="text-xs tabular-nums text-muted-foreground">{fields.message.length}/600</span>
              </div>
              <textarea id="contact-message" rows={5} value={fields.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'contact-message-error' : undefined} className={cn(inputClass('message'), 'resize-y')} />
              {errors.message && <p id="contact-message-error" className="text-sm text-destructive">{errors.message}</p>}
            </div>
            <button type="submit" disabled={submitting} className={primaryButtonClass('self-start')}>
              {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
            {done && (
              <p role="status" className="rounded-2xl bg-blush px-4 py-3 text-sm">
                Thank you for your sweet note! Since this is a demo café, your message was not actually sent.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
