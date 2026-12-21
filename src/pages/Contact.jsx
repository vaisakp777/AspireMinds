import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { SITE } from '../data/site.js'
import { sendForm } from '../lib/sendForm.js'
import './Contact.css'

const EMPTY = { name: '', email: '', phone: '', topic: '', message: '', _honey: '' }

function ContactForm() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (form._honey) return
    setStatus('sending')
    setError('')
    try {
      await sendForm(
        {
          'Full name': form.name,
          Email: form.email,
          Phone: form.phone || 'Not given',
          'Interested in': form.topic || 'Not given',
          Message: form.message,
        },
        { subject: `Website enquiry from ${form.name}`, replyTo: form.email },
      )
      setStatus('sent')
      setForm(EMPTY)
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <div className="icon-badge icon-badge--green"><CheckCircle2 /></div>
        <h3>Thank you, your message is on its way</h3>
        <p>Smitha will get back to you soon.</p>
        <button className="btn btn-outline" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    )
  }

  const sending = status === 'sending'
  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this empty
          <input name="_honey" value={form._honey} onChange={update} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="c-name">Full name <span className="req">*</span></label>
          <input id="c-name" className="input" name="name" value={form.name} onChange={update} required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="c-email">Email <span className="req">*</span></label>
          <input id="c-email" className="input" type="email" name="email" value={form.email} onChange={update} required autoComplete="email" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="c-phone">Phone / WhatsApp</label>
          <input id="c-phone" className="input" type="tel" name="phone" value={form.phone} onChange={update} autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="c-topic">I&rsquo;m interested in</label>
          <select id="c-topic" className="input" name="topic" value={form.topic} onChange={update}>
            <option value="">Select</option>
            <option>Free discovery call</option>
            <option>One-to-one coaching</option>
            <option>Coaching for my teen</option>
            <option>Workshops and events</option>
            <option>Something else</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-message">How can I help? <span className="req">*</span></label>
        <textarea id="c-message" className="input" name="message" rows="5" value={form.message} onChange={update} required />
      </div>
      {status === 'error' && (
        <div className="form-alert" role="alert">
          {error} You can also email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </div>
      )}
      <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
        {sending ? <span className="spinner" /> : <Send />}
        {sending ? 'Sending...' : 'Send Message'}
      </button>
      <p className="form-note">Everything you share is kept confidential.</p>
    </form>
  )
}

const Contact = () => {
  const details = [
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Phone, label: 'Phone', value: SITE.phone, href: SITE.phoneHref },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with Smitha', href: SITE.whatsapp, external: true },
    { icon: MapPin, label: 'Location', value: SITE.address.join(', ') },
    { icon: Clock, label: 'Availability', value: SITE.hours.join(', ') },
  ]

  return (
    <div className="contact">
      <PageHeader eyebrow="Contact" title="Let’s connect">
        Ready to start your transformation journey? Reach out to book your free discovery call or ask any
        question. I&rsquo;m here to support you every step of the way.
      </PageHeader>

      <section className="section">
        <div className="container contact-grid">
          <aside className="contact-aside">
            <h2>Get in touch</h2>
            <p>Every journey begins with a single step. Let&rsquo;s take that step together.</p>
            <ul className="contact-list">
              {details.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <span className="contact-icon"><Icon /></span>
                  <div>
                    <small>{label}</small>
                    {href ? (
                      <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{value}</a>
                    ) : (
                      <p>{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <div className="contact-card">
            <h3>Send a message</h3>
            <p className="contact-card-sub">Fill in the form and your message goes straight to Smitha&rsquo;s inbox.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
