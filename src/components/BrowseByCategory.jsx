const categories = [
  {
    label: 'Music',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/>
      </svg>
    ),
  },
  {
    label: 'Photography',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M9 3L7.17 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.17L15 3H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
      </svg>
    ),
  },
  {
    label: 'Visual & Fine Arts',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.13 0 2-.9 2-2 0-.52-.2-1-.52-1.36-.31-.35-.5-.82-.5-1.32 0-1.1.9-2 2-2h2.36c3.1 0 5.66-2.56 5.66-5.66C22.99 6.04 17.99 2 12 2zm-5.5 11A1.5 1.5 0 0 1 5 11.5 1.5 1.5 0 0 1 6.5 10 1.5 1.5 0 0 1 8 11.5 1.5 1.5 0 0 1 6.5 13zm3-4A1.5 1.5 0 0 1 8 7.5 1.5 1.5 0 0 1 9.5 6 1.5 1.5 0 0 1 11 7.5 1.5 1.5 0 0 1 9.5 9zm5 0A1.5 1.5 0 0 1 13 7.5 1.5 1.5 0 0 1 14.5 6 1.5 1.5 0 0 1 16 7.5 1.5 1.5 0 0 1 14.5 9zm3 4A1.5 1.5 0 0 1 16 11.5 1.5 1.5 0 0 1 17.5 10 1.5 1.5 0 0 1 19 11.5 1.5 1.5 0 0 1 17.5 13z"/>
      </svg>
    ),
  },
  {
    label: 'Tattoo Art',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M15.5 2.1L13.4 4.2l2.4 2.4 2.1-2.1-2.4-2.4zM11 6L3 14v4h4L15 10 11 6zm-7 9.9l5.1-5.1 1.1 1.1L5 17H4v-1.1z"/>
        <path d="M20 18h-2v2h-2v-2h-2v-2h2v-2h2v2h2v2z"/>
      </svg>
    ),
  },
  {
    label: 'Film & Theatre',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4h-4z"/>
      </svg>
    ),
  },
  {
    label: 'Graphics & Animation',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
        <rect x="2" y="4" width="4" height="4" rx="1"/>
        <rect x="2" y="9" width="4" height="4" rx="1"/>
        <rect x="2" y="14" width="4" height="4" rx="1"/>
      </svg>
    ),
  },
  {
    label: 'Performance Art',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M12 14c-1.66 0-3-1.34-3-3V5c0-1.66 1.34-3 3-3s3 1.34 3 3v6c0 1.66-1.34 3-3 3zm-1 2.93c-3.94-.49-7-3.85-7-7.93h2c0 3.31 2.69 6 6 6s6-2.69 6-6h2c0 4.08-3.06 7.44-7 7.93V22h-2v-5.07z"/>
      </svg>
    ),
  },
  {
    label: 'Writing & Poetry',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
      </svg>
    ),
  },
  {
    label: 'Fashion Design',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M12 2L8 6H5l-3 6 3 2v8h14v-8l3-2-3-6h-3L12 2zm0 2.5L14.5 7h-5L12 4.5zM7 9h10l2 4-2 1v7H7v-7l-2-1 2-4z"/>
      </svg>
    ),
  },
]

import { useNavigate } from 'react-router-dom'

const BrowseByCategory = () => {
  const navigate = useNavigate()

  return (
    <section className="browse-category-section section-standard">
      <div className="browse-category-inner section-standard__container">
        <header className="browse-category-header">
          <div>
            <div className="browse-category-eyebrow">
              <span>EXPLORE CATEGORIES</span>
              <i />
            </div>
            <h2>
              <span>Browse by </span><strong>Category</strong>
            </h2>
          </div>
          <button
            type="button"
            className="browse-category-see-all"
            onClick={() => navigate('/search')}
          >
            <span>See All</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </header>

        <div className="browse-category-grid">
          {categories.map((cat, index) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => navigate(`/category/${encodeURIComponent(cat.label)}`)}
              className={`browse-category-card ${index === 2 ? 'is-active' : ''}`}
              aria-label={`Browse ${cat.label}`}
            >
              <span className="browse-category-card__icon">
                {cat.icon}
              </span>
              <span className="browse-category-card__label">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BrowseByCategory
