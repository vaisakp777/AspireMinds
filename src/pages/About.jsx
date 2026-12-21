import { Link } from 'react-router-dom'
import { Brain, HeartPulse, Repeat, KeyRound, Award, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import './About.css'

const AREAS = [
  {
    icon: Brain,
    title: 'Thought Restructuring',
    text: 'Break free from negative self-talk, rumination and overthinking using proven subconscious and cognitive tools.',
  },
  {
    icon: HeartPulse,
    title: 'Emotional Healing',
    text: 'Learn to manage stress, anxiety and emotional overwhelm through anchoring, breathwork and emotional reconditioning.',
  },
  {
    icon: Repeat,
    title: 'Behaviour Change',
    text: 'Overcome procrastination, self-sabotage or addictive behaviours using habit reprogramming and suggestion techniques.',
  },
  {
    icon: KeyRound,
    title: 'Belief Change',
    text: 'Identify and shift deep-rooted limiting beliefs to empower your identity and your actions.',
  },
]

const CREDENTIALS = ['Cognitive Hypnotic Coaching', 'Hypnotherapy', 'Neuro-Linguistic Programming (NLP)']

const About = () => {
  return (
    <div className="about">
      <PageHeader eyebrow="About Aspire Minds" title="Helping you transform from within">
        A science-backed, soul-centred approach to lasting change, one belief, one thought and one habit
        at a time.
      </PageHeader>

      <section className="section">
        <div className="container about-intro">
          <div className="about-photo">
            <img src="/images/photo2.jpg" alt="Smitha Gopan" />
            <div className="about-badge">
              <Award />
              <span>Certified Coach</span>
            </div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">Meet your coach</span>
            <h2>Hi, I&rsquo;m Smitha Gopan</h2>
            <p className="lead">
              I&rsquo;m a Cognitive Hypnotic Coach, passionate about helping people create inner alignment
              and lasting change.
            </p>
            <p>
              I specialise in working with women and teens dealing with anxiety, confidence issues and
              emotional overwhelm. Whether you&rsquo;re feeling stuck, stressed or searching for purpose,
              I help you rewrite your internal story.
            </p>
            <p>
              I blend deep subconscious work with practical coaching strategies so that you can:
            </p>
            <ul className="check-list about-list">
              <li>Break limiting beliefs</li>
              <li>Restructure negative thinking</li>
              <li>Regulate emotions</li>
              <li>Build new behaviour patterns</li>
              <li>Set and achieve meaningful goals</li>
            </ul>
            <div className="credentials">
              <h4>Certifications</h4>
              <div className="credential-tags">
                {CREDENTIALS.map((c) => (
                  <span className="pill pill--brand" key={c}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What I help with</span>
            <h2>Core transformation areas</h2>
            <p>Every programme is tailored to you, drawing on these four pillars.</p>
          </div>
          <div className="areas-grid">
            {AREAS.map(({ icon: Icon, title, text }) => (
              <article className="card area" key={title}>
                <div className="icon-badge icon-badge--green"><Icon /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container quote-wrap">
          <blockquote className="quote">
            &ldquo;The power to shift your reality lies within you.&rdquo;
            <cite>Smitha Gopan</cite>
          </blockquote>
        </div>
      </section>

      <section className="section about-cta">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to create lasting change?</h2>
            <p>Take the first step towards transformation with a complimentary discovery call.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-light">
                Schedule Your Consultation <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
