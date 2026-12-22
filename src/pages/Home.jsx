import { Link } from 'react-router-dom'
import {
  Brain,
  Sprout,
  Target,
  ArrowRight,
  CalendarDays,
  Clock,
  Video,
  Users,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
} from 'lucide-react'
import { getUpcomingEvents, formatINR } from '../data/events.js'
import './Home.css'

const FEATURES = [
  {
    icon: Brain,
    title: 'Subconscious Reprogramming',
    text: 'Access the deeper layers of your mind to release old patterns and create change that lasts.',
  },
  {
    icon: Sprout,
    title: 'Personal Growth',
    text: 'Unlock your potential and build the mindset you need to keep growing with confidence.',
  },
  {
    icon: Target,
    title: 'Goal Achievement',
    text: 'Transform limiting beliefs and align your actions with what truly matters to you.',
  },
]

const STEPS = [
  { n: '01', title: 'Discovery call', text: 'A free, relaxed conversation to understand where you are and where you want to be.' },
  { n: '02', title: 'Personal plan', text: 'A coaching plan built around your goals, using hypnosis, NLP and cognitive tools.' },
  { n: '03', title: 'Guided sessions', text: 'Focused sessions that work on thoughts, emotions and habits at the subconscious level.' },
  { n: '04', title: 'Lasting change', text: 'Practical techniques you keep using, so calm and confidence become your new normal.' },
]

const Home = () => {
  const [event] = getUpcomingEvents()

  return (
    <div className="home">
      {/* Hero */}
      <section className="home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow fade-up">Cognitive Hypnotic Coaching</span>
            <h1 className="fade-up d1">
              Your journey of <span className="accent">inner transformation</span> starts here
            </h1>
            <p className="lead fade-up d2">
              Stress, anxiety, emotional pain or a lack of direction can leave you feeling stuck. The
              power to shift your reality lies within you, and I&rsquo;m here to help you find it.
            </p>
            <div className="hero-actions fade-up d3">
              <Link to="/contact" className="btn btn-primary">
                Book a Free Discovery Call <ArrowRight />
              </Link>
              <Link to="/about" className="btn btn-outline">
                Meet Smitha
              </Link>
            </div>
            <ul className="hero-trust fade-up d3">
              <li><ShieldCheck /> Certified in Hypnotherapy &amp; NLP</li>
              <li><HeartHandshake /> Women &amp; teens focus</li>
              <li><Video /> Online sessions available</li>
            </ul>
          </div>

          <div className="hero-visual fade-up d2">
            <div className="hero-photo">
              <img src="/images/photo2.jpg" alt="Smitha Gopan, Cognitive Hypnotic Coach" />
            </div>
            <div className="hero-card">
              <Sparkles />
              <div>
                <strong>Smitha Gopan</strong>
                <span>Certified Cognitive Hypnotic Coach</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured event */}
      {event && (
        <section className="section--tight home-event-wrap">
          <div className="container">
            <div className="home-event">
              <img className="home-event-poster" src={event.poster} alt={`${event.title} poster`} />
              <div className="home-event-body">
                <span className="pill">Upcoming workshop &middot; Only {event.seats} seats</span>
                <h2>{event.title}</h2>
                <p>{event.summary}</p>
                <ul className="home-event-meta">
                  <li><CalendarDays /> {event.dateLabel}</li>
                  <li><Clock /> {event.time}</li>
                  <li><Video /> {event.platform}</li>
                  <li><Users /> Small group, {event.seats} participants</li>
                </ul>
                <div className="home-event-cta">
                  <div className="price">
                    {event.originalFee && <s>{formatINR(event.originalFee)}</s>}
                    <strong>{formatINR(event.fee)}</strong>
                  </div>
                  <Link to="/events#register" className="btn btn-green">
                    Register Now <ArrowRight />
                  </Link>
                  <Link to="/events" className="link-more">View details</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Approach */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">My approach</span>
            <h2>Science-backed, soul-centred coaching</h2>
            <p>
              I help you tap into your subconscious mind to bring about deep and lasting change, whether
              you&rsquo;re facing self-doubt, emotional baggage, unhealthy habits, or simply want to grow.
            </p>
          </div>
          <div className="feature-grid">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <article className="card feature" key={title}>
                <div className="icon-badge"><Icon /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Intro split */}
      <section className="section section--white">
        <div className="container split">
          <div className="split-media">
            <img src="/images/meditation.jpg" alt="Woman meditating peacefully" />
          </div>
          <div className="split-copy">
            <span className="eyebrow eyebrow--green">Who I work with</span>
            <h2>Support for women and teens who are ready for change</h2>
            <p>
              I specialise in working with women navigating life transitions and teens dealing with
              exam stress, focus and confidence. Together we work gently on the thoughts, emotions and
              habits that keep you stuck.
            </p>
            <ul className="check-list">
              <li>Anxiety, stress and overthinking</li>
              <li>Low confidence and self-worth</li>
              <li>Emotional overwhelm and past hurt</li>
              <li>Unhelpful habits and procrastination</li>
              <li>Clarity on goals, career and purpose</li>
            </ul>
            <Link to="/services" className="btn btn-outline">
              Explore Services <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>A simple, supportive process</h2>
          </div>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.n} className="step">
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="section home-cta">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to create lasting change?</h2>
            <p>Take the first step with a complimentary discovery call. No pressure, just a conversation.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-light">
                Book Your Free Call
              </Link>
              <Link to="/events" className="btn btn-outline">
                See Upcoming Workshops
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
