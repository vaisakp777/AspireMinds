import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  Clock,
  Video,
  Users,
  Flower2,
  Sparkles,
  Smile,
  CalendarPlus,
  CheckCircle2,
  Send,
  ClipboardList,
  CreditCard,
  Link2,
} from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { EVENTS, getUpcomingEvents, formatINR } from '../data/events.js'
import { SITE } from '../data/site.js'
import { sendForm } from '../lib/sendForm.js'
import './Events.css'

const FEELING_ICONS = { Calm: Flower2, Confident: Sparkles, Happy: Smile }

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, new Date(target).getTime() - now)
  return {
    done: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function googleCalendarUrl(event) {
  const start = new Date(event.start)
  const end = new Date(start.getTime() + 60 * 60 * 1000)
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} (Aspire Minds)`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: `${event.summary}\n\nThe Google Meet link will be shared after registration.`,
    location: event.platform,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function Countdown({ target }) {
  const t = useCountdown(target)
  if (t.done) return null
  const units = [
    ['Days', t.days],
    ['Hours', t.hours],
    ['Mins', t.minutes],
    ['Secs', t.seconds],
  ]
  return (
    <div className="countdown" aria-label="Time until the workshop starts">
      {units.map(([label, value]) => (
        <div key={label} className="countdown-unit">
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  ageGroup: '',
  location: '',
  hopes: '',
  heardFrom: '',
  consent: false,
  _honey: '',
}

function RegistrationForm({ event }) {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  const update = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (form._honey) return // bot
    setStatus('sending')
    setError('')
    try {
      await sendForm(
        {
          Event: event.title,
          'Event date': `${event.dateLabel}, ${event.time}`,
          'Full name': form.name,
          Email: form.email,
          'Phone / WhatsApp': form.phone,
          'Age group': form.ageGroup || 'Not given',
          'City / Location': form.location || 'Not given',
          'Hopes to gain': form.hopes || 'Not given',
          'Heard about us via': form.heardFrom || 'Not given',
          'Fee acknowledged': `${formatINR(event.fee)}: yes`,
        },
        {
          subject: `New registration: ${event.title} (${form.name})`,
          replyTo: form.email,
        },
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
        <div className="icon-badge icon-badge--green">
          <CheckCircle2 />
        </div>
        <h3>You&rsquo;re registered!</h3>
        <p>
          Thank you for registering for the {event.title}. Smitha will contact you shortly by email or
          WhatsApp with payment details and your Google Meet link.
        </p>
        <div className="success-actions">
          <a className="btn btn-green" href={googleCalendarUrl(event)} target="_blank" rel="noreferrer">
            <CalendarPlus /> Add to Google Calendar
          </a>
          <button className="btn btn-outline" onClick={() => setStatus('idle')}>
            Register someone else
          </button>
        </div>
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

      <div className="field">
        <label htmlFor="reg-name">
          Full name <span className="req">*</span>
        </label>
        <input id="reg-name" className="input" name="name" value={form.name} onChange={update} required autoComplete="name" placeholder="Your full name" />
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="reg-email">
            Email <span className="req">*</span>
          </label>
          <input id="reg-email" className="input" type="email" name="email" value={form.email} onChange={update} required autoComplete="email" placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="reg-phone">
            Phone / WhatsApp <span className="req">*</span>
          </label>
          <input
            id="reg-phone"
            className="input"
            type="tel"
            name="phone"
            value={form.phone}
            onChange={update}
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            pattern="[0-9+\s\(\)\-]{7,20}"
            title="Please enter a valid phone number"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="reg-age">Age group</label>
          <select id="reg-age" className="input" name="ageGroup" value={form.ageGroup} onChange={update}>
            <option value="">Select</option>
            <option>18 to 25</option>
            <option>26 to 35</option>
            <option>36 to 45</option>
            <option>46 to 55</option>
            <option>56 and above</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="reg-location">City / Location</label>
          <input id="reg-location" className="input" name="location" value={form.location} onChange={update} autoComplete="address-level2" placeholder="e.g. Palakkad" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="reg-hopes">What would you most like to gain from this workshop?</label>
        <textarea id="reg-hopes" className="input" name="hopes" rows="3" value={form.hopes} onChange={update} placeholder="Optional, and kept private" />
      </div>

      <div className="field">
        <label htmlFor="reg-heard">How did you hear about us?</label>
        <select id="reg-heard" className="input" name="heardFrom" value={form.heardFrom} onChange={update}>
          <option value="">Select</option>
          <option>Instagram</option>
          <option>Facebook</option>
          <option>WhatsApp</option>
          <option>Friend or family</option>
          <option>Other</option>
        </select>
      </div>

      <label className="checkbox">
        <input type="checkbox" name="consent" checked={form.consent} onChange={update} required />
        <span>
          I understand the workshop fee is <strong>{formatINR(event.fee)}</strong> and that payment details
          and the Google Meet link will be shared with me after registering.
        </span>
      </label>

      {status === 'error' && (
        <div className="form-alert" role="alert">
          {error} You can also register by emailing{' '}
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Registration: ' + event.title)}`}>{SITE.email}</a>.
        </div>
      )}

      <button type="submit" className="btn btn-green btn-block" disabled={sending}>
        {sending ? <span className="spinner" /> : <Send />}
        {sending ? 'Sending your registration...' : `Register for ${formatINR(event.fee)}`}
      </button>
      <p className="form-note">Your details are only used to contact you about this workshop.</p>
    </form>
  )
}

function EventDetail({ event }) {
  return (
    <>
      <section className="section event-hero">
        <div className="container event-grid">
          <div className="event-poster-col">
            <figure className="event-poster">
              <img src={event.poster} alt={`${event.title} poster`} />
            </figure>
          </div>

          <div className="event-info">
            <span className="pill">
              <Users /> Only {event.seats} seats
            </span>
            <h2 className="event-title">{event.title}</h2>
            <p className="event-tagline">{event.tagline}</p>
            <p className="lead">{event.summary}</p>

            <div className="event-facts">
              <div><CalendarDays /><span>Date</span><strong>{event.dateLabel}</strong></div>
              <div><Clock /><span>Time</span><strong>{event.time}</strong></div>
              <div><Video /><span>Platform</span><strong>{event.platform}</strong></div>
              <div>
                <Users /><span>Fee</span>
                <strong>
                  {event.originalFee && <s>{formatINR(event.originalFee)}</s>} {formatINR(event.fee)}
                </strong>
              </div>
            </div>

            <Countdown target={event.start} />

            <div className="event-actions">
              <a href="#register" className="btn btn-green">
                Reserve My Seat
              </a>
              <a href={googleCalendarUrl(event)} target="_blank" rel="noreferrer" className="btn btn-outline">
                <CalendarPlus /> Add to Calendar
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container explore-grid">
          <div>
            <span className="eyebrow eyebrow--green">What you&rsquo;ll learn</span>
            <h2>One hour to understand yourself better</h2>
            <ul className="check-list explore-list">
              {event.explore.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="feel-card">
            <p className="feel-intro">Walk away feeling</p>
            <div className="feelings">
              {event.feelings.map((f) => {
                const Icon = FEELING_ICONS[f] || Sparkles
                return (
                  <div className="feeling" key={f}>
                    <span><Icon /></span>
                    {f}
                  </div>
                )
              })}
            </div>
            <ul className="outcomes">
              {event.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <div className="host">
              <img src="/images/photo1.jpg" alt={event.host} />
              <div>
                <span>Your facilitator</span>
                <strong>{event.host}</strong>
                <em>{event.hostTitle}</em>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section register-section" id="register">
        <div className="container register-grid">
          <div className="register-aside">
            <span className="eyebrow eyebrow--green">Registration</span>
            <h2>Reserve your seat</h2>
            <p>
              Places are limited to {event.seats} participants so everyone gets personal attention.
              Fill in the form and your registration is sent straight to Aspire Minds.
            </p>
            <ol className="next-steps">
              <li>
                <span><ClipboardList /></span>
                <div>
                  <strong>Submit the form</strong>
                  Takes less than a minute.
                </div>
              </li>
              <li>
                <span><CreditCard /></span>
                <div>
                  <strong>Confirm with payment</strong>
                  You&rsquo;ll receive payment details for the {formatINR(event.fee)} fee.
                </div>
              </li>
              <li>
                <span><Link2 /></span>
                <div>
                  <strong>Join on Google Meet</strong>
                  Your joining link arrives before the session.
                </div>
              </li>
            </ol>
            <p className="register-help">
              Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or{' '}
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer">message on WhatsApp</a>.
            </p>
          </div>
          <div className="register-card">
            <div className="register-card-head">
              <h3>{event.title}</h3>
              <p>
                {event.dateLabel} &middot; {event.time}
              </p>
            </div>
            <RegistrationForm event={event} />
          </div>
        </div>
      </section>
    </>
  )
}

const Events = () => {
  const upcoming = getUpcomingEvents()
  const past = EVENTS.filter((e) => !upcoming.includes(e))
  const [featured, ...more] = upcoming

  return (
    <div className="events">
      <PageHeader eyebrow="Events & Workshops" title="Workshops for a calmer, more confident you">
        Small-group, guided sessions with Smitha Gopan. Join from anywhere, online.
      </PageHeader>

      {featured ? (
        <EventDetail event={featured} />
      ) : (
        <section className="section">
          <div className="container empty-events">
            <h2>No upcoming events right now</h2>
            <p>
              New workshops are announced regularly. Follow us on{' '}
              <a href={SITE.instagram} target="_blank" rel="noreferrer">Instagram</a> or{' '}
              <Link to="/contact">get in touch</Link> to hear about the next one.
            </p>
          </div>
        </section>
      )}

      {(more.length > 0 || past.length > 0) && (
        <section className="section section--white">
          <div className="container">
            <div className="section-head">
              <h2>{more.length ? 'More events' : 'Past events'}</h2>
            </div>
            <div className="event-list">
              {[...more, ...past].map((e) => (
                <article className="card event-mini" key={e.slug}>
                  <img src={e.poster} alt="" />
                  <div>
                    <span className="pill pill--brand">{upcoming.includes(e) ? 'Upcoming' : 'Completed'}</span>
                    <h3>{e.title}</h3>
                    <p>{e.dateLabel}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default Events
