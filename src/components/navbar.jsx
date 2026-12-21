import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, CalendarHeart } from 'lucide-react'
import { getUpcomingEvents } from '../data/events.js'
import './Navbar.css'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Events', to: '/events' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const hasUpcoming = getUpcomingEvents().length > 0

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      {hasUpcoming && (
        <div className="announce">
          <div className="container announce-inner">
            <CalendarHeart aria-hidden="true" />
            <span>
              <span className="announce-long">
                <strong>New workshop:</strong> Women&rsquo;s Emotional Wellness, 27 Dec, online.
              </span>
              <span className="announce-short">
                <strong>Wellness workshop</strong>, 27 Dec
              </span>
            </span>
            <Link to="/events#register">Reserve your seat &rarr;</Link>
          </div>
        </div>
      )}
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-container">
          <Link to="/" className="brand" aria-label="Aspire Minds home">
            <img src="/images/logo-light.png" alt="Aspire Minds, For Positive Personal Change" />
          </Link>

          <nav className={`navigation ${open ? 'is-open' : ''}`} aria-label="Main">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                    {item.to === '/events' && hasUpcoming && <span className="nav-dot" aria-label="new" />}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-primary nav-cta">
              Book a Session
            </Link>
          </nav>

          <button
            className="menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  )
}

export default Navbar
