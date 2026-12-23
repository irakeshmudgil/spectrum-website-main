const footerLinks = {
  Discover: ['Ambient Folk', 'Cinematic Pop', 'Lofi Vocalists', 'Spoken Word'],
  '': ['Ambient Folk', 'Cinematic Pop', 'Lofi Vocalists', 'Spoken Word'],
  ' ': ['Ambient Folk', 'Cinematic Pop', 'Lofi Vocalists', 'Spoken Word'],
  'Quick Links': ['About', 'Help', 'Contact Us', 'Blogs'],
}

const Footer = () => {
  return (
    <footer className="spectrum-footer">
      <svg className="spectrum-footer__top-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="footerTopCurve" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff6b35" stopOpacity="0" />
            <stop offset="24%" stopColor="#ff6b35" stopOpacity="0.9" />
            <stop offset="58%" stopColor="#ff4b75" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#e91e8c" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 50 C220 90 410 0 650 34 C850 62 1040 92 1440 24" fill="none" stroke="url(#footerTopCurve)" strokeWidth="3" />
      </svg>

      <svg className="spectrum-footer__side-wave" viewBox="0 0 300 520" fill="none" aria-hidden="true">
        <path d="M8 0 C78 80 18 172 118 236 C220 302 96 410 294 520" stroke="currentColor" strokeWidth="3" />
      </svg>

      <div className="relative z-10 section-standard__container footer-standard spectrum-footer__inner">

        {/* Main footer grid */}
        <div className="spectrum-footer__main">

          {/* LEFT — Big tagline */}
          <div className="spectrum-footer__brand">
            <h2 className="spectrum-footer__tagline"
              style={{
                background: 'linear-gradient(135deg, #ff6b35 0%, #e91e8c 60%, #c2185b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              DISCOVER<br />CONNECT<br />EXPERIENCE
            </h2>
          </div>

          {/* RIGHT — Link columns */}
          <div className="spectrum-footer__links">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                {title.trim() && (
                  <h4 className="spectrum-footer__link-heading">
                    {title}
                  </h4>
                )}
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-white/50 hover:text-white/90 text-sm transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="spectrum-footer__bottom">
          <p className="spectrum-footer__copyright">
            © 2026 Spectrum · <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a> · <a href="#" className="hover:text-white/60 transition-colors">Terms</a> · <a href="#" className="hover:text-white/60 transition-colors">Cookie Policy</a>
          </p>

          {/* Social icons */}
          <div className="spectrum-footer__socials">
            {/* Instagram */}
            <a href="#" className="spectrum-footer__social">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
            </a>
            {/* Facebook */}
            <a href="#" className="spectrum-footer__social">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            {/* YouTube */}
            <a href="#" className="spectrum-footer__social">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Giant faded "Spectrum" watermark */}
      <div
        className="spectrum-footer__watermark"
      >
        <span className="spectrum-footer__watermark-text">
          Spectrum
        </span>
      </div>
    </footer>
  )
}

export default Footer
