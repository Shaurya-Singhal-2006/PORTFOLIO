import shauryaLogo from '../../assets/icons/shaurya-logo.svg'
import { useEffect, useState } from 'react'

export default function SiteHeader({ isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = event => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <a className="site-name" href="#home" aria-label="Shaurya Singhal, home" onClick={() => setMenuOpen(false)}><img className="site-logo" src={shauryaLogo} alt="" /><span>Shaurya</span></a>
      <nav className="site-nav" id="site-navigation" aria-label="Main navigation">
        <a className="home-link" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
        <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
      </nav>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen(open => !open)}
      >
        <span /><span /><span />
      </button>
    </header>
  )
}
