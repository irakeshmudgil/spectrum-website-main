import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.jpg'

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const isExploreActive = location.pathname === '/search'
  const isHomeActive = location.pathname === '/'

  const navigateFromMenu = (path) => {
    setMenuOpen(false)
    navigate(path)
  }

  return (
    <header className="spectrum-header">
      <div className={`spectrum-header__shell ${menuOpen ? 'is-menu-open' : ''}`}>

        {/* Logo */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="spectrum-header__logo"
          aria-label="Spectrum home"
        >
          <img src={logo} alt="Spectrum" />
        </button>

        {/* Nav Links */}
        <nav className="spectrum-header__nav" aria-label="Main navigation">
          <button type="button" onClick={() => navigate('/')} className={isHomeActive ? 'is-active' : ''} aria-current={isHomeActive ? 'page' : undefined}>Home</button>
          <button type="button" onClick={() => navigate('/search')} className={isExploreActive ? 'is-active' : ''} aria-current={isExploreActive ? 'page' : undefined}>Explore</button>
          <button type="button" onClick={() => navigate('/')}>About</button>
          <button type="button" onClick={() => navigate('/')}>Contact</button>
        </nav>

        <button
          type="button"
          className="spectrum-header__menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* CTA */}
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="spectrum-header__login"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
          </svg>
          <span>Login</span>
        </button>
      </div>

      <nav className={`spectrum-header__mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation">
        <button type="button" onClick={() => navigateFromMenu('/')} className={isHomeActive ? 'is-active' : ''} aria-current={isHomeActive ? 'page' : undefined}>Home</button>
        <button type="button" onClick={() => navigateFromMenu('/search')} className={isExploreActive ? 'is-active' : ''} aria-current={isExploreActive ? 'page' : undefined}>Explore</button>
        <button type="button" onClick={() => navigateFromMenu('/')}>About</button>
        <button type="button" onClick={() => navigateFromMenu('/')}>Contact</button>
      </nav>
    </header>
  )
}

export default Header
