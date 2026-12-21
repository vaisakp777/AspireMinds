import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { SITE } from '../data/site.js'
import './Footer.css'

const Facebook = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)
const Instagram = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
  </svg>
)

const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/images/logo-dark.png" alt="Aspire Minds" className="footer-logo" />
            <p>
              Cognitive hypnotic coaching, NLP and emotional wellness programmes that help you
              create calm, confidence and lasting positive change from within.
            </p>
            <div className="social">
              <a href={SITE.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                <Facebook />
              </a>
              <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram />
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <MessageCircle />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Explore</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Smitha</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/events">Events &amp; Workshops</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Get in touch</h4>
            <ul className="footer-contact">
              <li>
                <Mail aria-hidden="true" />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <Phone aria-hidden="true" />
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>{SITE.address.join(', ')}</span>
              </li>
              <li>
                <Clock aria-hidden="true" />
                <span>{SITE.hours.join(', ')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} Aspire Minds. All rights reserved.</p>
          <p>Coaching is not a substitute for medical or psychiatric care.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
