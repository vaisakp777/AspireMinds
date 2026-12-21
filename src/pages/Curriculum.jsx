import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import './Curriculum.css'

const SERVICES = [
  {
    img: '/images/peaceful.jpg',
    tag: 'Teens',
    title: 'Teen Focus & Exam Confidence',
    text: 'Helping teens overcome stress, anxiety and concentration issues while boosting focus, confidence and motivation in academics.',
  },
  {
    img: '/images/positive.jpg',
    tag: 'Habits',
    title: 'Habit Change',
    text: 'Break unwanted habits like procrastination, overeating or nail-biting, and install empowering new patterns of behaviour.',
  },
  {
    img: '/images/transformation.jpg',
    tag: 'Confidence',
    title: 'Confidence & Self-Worth',
    text: 'Overcome self-doubt, fear of judgement and inner criticism. Step into a confident, authentic version of yourself.',
  },
  {
    img: '/images/mind.jpg',
    tag: 'Healing',
    title: 'Emotional Healing',
    text: 'Heal unresolved emotions, past hurts and inner conflicts that block your progress and your peace of mind.',
  },
  {
    img: '/images/assess.jpg',
    tag: 'Mindset',
    title: 'Limiting Belief Release',
    text: 'Identify and shift limiting thoughts and deep-rooted beliefs that keep you stuck, and align your mind with your goals and values.',
  },
  {
    img: '/images/path.jpg',
    tag: 'Goals',
    title: 'Life & Career Clarity',
    text: 'Clarify your life and career goals, remove mental blocks and stay motivated with clear subconscious alignment.',
  },
  {
    img: '/images/change.jpg',
    tag: 'Women',
    title: 'Women in Transition',
    text: 'Special support for women going through life transitions such as career change, motherhood, empty nest or midlife re-evaluation.',
  },
  {
    img: '/images/brain.jpg',
    tag: 'Calm',
    title: 'Stress & Anxiety Relief',
    text: 'Release chronic stress, anxiety and emotional overload using deep relaxation, anchoring and subconscious reprogramming.',
  },
]

const INCLUDED = [
  'Free initial discovery call',
  'One-to-one sessions tailored to you',
  'A plan tailored to your goals',
  'Practical techniques such as anchoring and breathwork to use at home',
]

const Curriculum = () => {
  return (
    <div className="services">
      <PageHeader eyebrow="Services" title="Coaching that meets you where you are">
        Personalised programmes that combine cognitive hypnotic coaching, hypnotherapy and NLP to create
        calm, confidence and real change.
      </PageHeader>

      <section className="section">
        <div className="container">
          <div className="service-grid">
            {SERVICES.map((s) => (
              <article className="service-card" key={s.title}>
                <div className="service-media">
                  <img src={s.img} alt="" loading="lazy" />
                  <span className="service-tag">{s.tag}</span>
                </div>
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container included">
          <div className="included-media">
            <img src="/images/coaching.jpg" alt="A coaching session in progress" />
          </div>
          <div>
            <span className="eyebrow eyebrow--green">Working together</span>
            <h2>What every programme includes</h2>
            <p>
              Each journey is different, so sessions are shaped around what you want to change. You will
              always leave with practical tools you can keep using.
            </p>
            <ul className="included-list">
              {INCLUDED.map((i) => (
                <li key={i}>
                  <span><Check /></span>
                  {i}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-primary">
              Book a Free Discovery Call <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section services-cta">
        <div className="container">
          <div className="cta-band">
            <h2>Prefer to start in a group?</h2>
            <p>Join one of our small, guided online workshops and experience the approach first-hand.</p>
            <div className="cta-actions">
              <Link to="/events" className="btn btn-light">
                View Upcoming Events <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Curriculum
