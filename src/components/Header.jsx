import { useNavigate } from 'react-router-dom'
import logo from '../assets/logo.jpg'

const Header = () => {
  const navigate = useNavigate()

  return (
    <header className="spectrum-header">
      <div className="spectrum-header__shell">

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
          <button type="button" onClick={() => navigate('/')} className="is-active">Home</button>
          <button type="button" onClick={() => navigate('/search')}>Explore</button>
          <button type="button" onClick={() => navigate('/')}>About</button>
          <button type="button" onClick={() => navigate('/')}>Contact</button>
        </nav>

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
    </header>
  )
}

export default Header
