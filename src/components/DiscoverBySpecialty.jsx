import { useNavigate } from 'react-router-dom'
import artistPhoto from '../assets/artist-photo.jpg'

const specialties = [
  { label: 'Commercial\nPhotography', slug: 'Photography' },
  { label: 'Singer',                  slug: 'Music' },
  { label: 'Dance',                   slug: 'Performance Art' },
  { label: 'Makeup Artist',           slug: 'Fashion Design' },
  { label: 'Comedy',                  slug: 'Performance Art' },
]

const DiscoverBySpecialty = () => {
  const navigate = useNavigate()

  return (
    <section className="discover-specialties-section section-standard">
      <div className="discover-specialties-inner section-standard__container">
        <header className="discover-specialties-header">
          <div>
            <div className="discover-specialties-eyebrow">
              <span>EXPLORE SPECIALTIES</span>
              <i />
            </div>
            <h2>
              <span>Discover by </span><strong>Specialty</strong>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/search')}
            className="discover-specialties-see-all"
          >
            <span>See All</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </header>

        <div className="discover-specialties-grid">
          {specialties.map((spec) => (
            <button
              key={spec.label}
              type="button"
              onClick={() => navigate(`/category/${encodeURIComponent(spec.slug)}`)}
              className="discover-specialty-card"
              aria-label={`Browse ${spec.label.replace('\n', ' ')}`}
            >
              <div className="discover-specialty-card__portrait">
                <img
                  src={artistPhoto}
                  alt=""
                  className="discover-specialty-card__image"
                />
              </div>
              <span className="discover-specialty-card__label">
                {spec.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DiscoverBySpecialty
