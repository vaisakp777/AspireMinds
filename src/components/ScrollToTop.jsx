import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Jumps to the top of the page on every route change,
// or to an anchor when the URL has one (e.g. /events#register).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}
