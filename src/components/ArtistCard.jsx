import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import artistPhoto from '../assets/artist-photo.jpg'

/**
 * Reusable ArtistCard
 * - Dark navy card, location pill top-left
 * - Image with own rounded corners (inset padded)
 * - Orange arrow button overlapping image/info boundary
 * - Clicking anywhere on card → /artist/:id
 */
const ArtistCard = ({ artist, featured = false, highlighted = false, popular = false }) => {
  const navigate = useNavigate()
  const [isFavourite, setIsFavourite] = useState(false)
  const id = artist.id || 1

  if (featured) {
    return (
      <article
        onClick={() => navigate(`/artist/${id}`)}
        className={`featured-artist-card ${highlighted ? 'featured-artist-card--highlighted' : ''} ${popular ? 'popular-artist-card' : ''}`}
      >
        <div className="featured-artist-card__image-wrap">
          <img
            src={artist.image || artistPhoto}
            alt={artist.name}
            className="featured-artist-card__image"
          />
          <div className="featured-artist-card__shade" />

          <div className="featured-artist-card__location">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span>{artist.location}</span>
          </div>

          {!popular && <button
            type="button"
            aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            aria-pressed={isFavourite}
            onClick={(event) => {
              event.stopPropagation()
              setIsFavourite((current) => !current)
            }}
            className={`featured-artist-card__heart ${isFavourite ? 'is-active' : ''}`}
          >
            <svg viewBox="0 0 24 24" fill={isFavourite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>}

          <button
            type="button"
            aria-label={`View ${artist.name}`}
            onClick={(event) => {
              event.stopPropagation()
              navigate(`/artist/${id}`)
            }}
            className="featured-artist-card__arrow"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </button>
        </div>

        <div className="featured-artist-card__content">
          <h3>{artist.name}</h3>
          <p>{artist.specialty}</p>

          {!popular && <div className="featured-artist-card__footer">
            <div className="featured-artist-card__rating" aria-label={`${artist.rating ?? 4.8} rating from ${artist.reviews ?? 320} reviews`}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <strong>{artist.rating ?? 4.8}</strong>
              <span>({artist.reviews ?? 320})</span>
            </div>
            <div className="featured-artist-card__divider" />
            <div className="featured-artist-card__projects" aria-label={`${artist.projects ?? 125} projects`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 2l9 5-9 5-9-5 9-5z" />
                <path d="M3 12l9 5 9-5M3 17l9 5 9-5" />
              </svg>
              <span>{artist.projects ?? 125} Projects</span>
            </div>
          </div>}
        </div>
      </article>
    )
  }

  return (
    <div
      onClick={() => navigate(`/artist/${id}`)}
      className="relative w-full rounded-[20px] bg-[#141a2e] border border-white/[0.08] cursor-pointer group hover:border-white/20 transition-all duration-300 overflow-hidden"
    >
      {/* Image wrapper with inset padding so image has its own rounded look */}
      <div className="relative p-2 pb-0">

        {/* Location pill */}
        <div className="absolute top-5 left-5 z-10 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white/90 text-[11px] px-2.5 py-1 rounded-full">
          <svg className="w-2.5 h-2.5 text-white/70 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5z"/>
          </svg>
          {artist.location}
        </div>

        {/* Artist image with its own rounded corners */}
        <div className="rounded-[14px] overflow-hidden w-full" style={{ height: '230px' }}>
          <img
            src={artist.image || artistPhoto}
            alt={artist.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Orange arrow button — sits at boundary between image and info, overlapping */}
        <div className="absolute bottom-0 right-4 translate-y-1/2 z-20">
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/artist/${id}`) }}
            className="w-10 h-10 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center transition-colors shadow-xl shadow-orange-500/40"
          >
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Bottom info */}
      <div className="px-4 pt-7 pb-5">
        <p className="text-white font-bold text-[15px] leading-tight truncate">{artist.name}</p>
        <p className="text-white/40 text-xs mt-1.5 leading-tight truncate">{artist.specialty}</p>
      </div>
    </div>
  )
}

export default ArtistCard
