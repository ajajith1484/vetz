import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { Appear, Button, ZoomPhoto } from '../components/Ui.jsx'
import { site } from '../data/site.js'
import { usePageMeta } from '../lib/motion.js'

const Field = ({ label, children }) => (
  <label className="field">
    <span className="t-text muted">{label}</span>
    {children}
  </label>
)

const Select = ({ label, name, options }) => (
  <Field label={label}>
    <span className="select">
      <select name={name}>{options.map((o) => <option key={o}>{o}</option>)}</select>
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3.5 6 4.5 4.5L12.5 6" /></svg>
    </span>
  </Field>
)

export default function Appointment() {
  usePageMeta('Vetz | Veterinary Care in Austin, Texas')
  const [status, setStatus] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!site.formEndpoint) return setStatus('off')
    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!res.ok) throw new Error(res.status)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const note = {
    off: 'This form is not connected yet, so nothing was sent. Please call the clinic to book.',
    sent: 'Thank you. Your request has been sent.',
    error: 'Your request could not be sent. Please try again or call the clinic.',
  }[status]

  return (
    <main className="booking">
      <Appear className="booking-grid">
        <div className="booking-copy">
          <div className="heading">
            <p className="t-eyebrow muted">Book a visit</p>
            <h1 className="t-h2">Good care starts with a simple appointment.</h1>
            <p className="t-body muted booking-lead">Whether it’s a routine checkup, a new concern, or your pet’s first visit with us, we’re here to help.</p>
          </div>
          <div className="booking-photo"><ZoomPhoto src="/images/hero.png" alt="A veterinarian caring for a happy golden retriever" eager /></div>
          <div className="booking-meta t-text muted">
            <p><Icon name="clock" size={18} /><span className="balance">{site.bookingHours}</span></p>
            <p><Icon name="pin" size={18} /><span>{site.bookingAddress}</span></p>
          </div>
        </div>
        <form className="form" onSubmit={onSubmit}>
          <div className="form-row">
            <Field label="Owner name"><input name="Owner Name" placeholder="Sarah Mitchell" autoComplete="name" required /></Field>
            <Field label="Pet name"><input name="Pet Name" placeholder="Biscuit" required /></Field>
          </div>
          <div className="form-row">
            <Field label="Email"><input type="email" name="Email" placeholder="sarah@example.com" autoComplete="email" required /></Field>
            <Field label="Phone"><input type="tel" name="Phone" placeholder="(512) 555-0148" autoComplete="tel" required /></Field>
          </div>
          <div className="form-row">
            <Select label="Pet type" name="Pet Type" options={['Dog', 'Cat', 'Other companion animal']} />
            <Select label="Preferred time" name="Preferred Appointment Time" options={['Weekday morning', 'Weekday afternoon', 'Saturday morning', "I'm flexible"]} />
          </div>
          <Field label="Reason for visit"><textarea name="Reason for Visit" placeholder="A routine checkup, a first visit, or something you've noticed" required /></Field>
          <Button type="submit" arrow={false} className="form-submit" disabled={status === 'sending'}>Request Appointment</Button>
          <p className="t-text muted" role="status">{note || 'We’ll confirm your appointment by phone or email, usually within one working day.'}</p>
        </form>
      </Appear>
    </main>
  )
}
