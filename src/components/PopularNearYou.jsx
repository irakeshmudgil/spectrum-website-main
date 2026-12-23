import { useNavigate } from 'react-router-dom'
import ArtistCard from './ArtistCard'
import { SAMPLE_ARTISTS } from '../data/artists'

const artists = SAMPLE_ARTISTS.slice(0, 5)

const PopularNearYou = () => {
  const navigate = useNavigate()

  return (
    <section className="popular-near-section section-standard">
      <div className="popular-near-decoration popular-near-decoration--top" />
      <div className="popular-near-decoration popular-near-decoration--bottom" />
      <svg className="popular-near-skyline" viewBox="0 0 520 180" fill="none" aria-hidden="true">
        <path d="M0 150C95 150 150 126 230 145C320 166 375 118 520 142" stroke="currentColor" strokeWidth="2" strokeDasharray="4 7" />
        <path d="M322 151V106h18v45M340 106l19-24 19 24M354 82V64h10v18M360 62V48" stroke="currentColor" strokeWidth="2" />
        <path d="M404 151V96h14v55M418 111l18-18 18 18v40M452 151V86h30v65M482 151V108h38v43" stroke="currentColor" strokeWidth="2" />
      </svg>
      <div className="popular-near-inner section-standard__container">
        <header className="popular-near-header">
          <div>
            <div className="popular-near-eyebrow">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5z" />
              </svg>
              <span>DISCOVER LOCALLY</span>
              <i />
            </div>
            <h2>
              <span>Popular </span><strong>Near You</strong>
            </h2>
            <p>Trending creators and artists in your area.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/search')}
            className="popular-near-see-all"
          >
            <span>See All</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </header>

        <div className="popular-near-grid">
          {artists.map((artist, index) => (
            <ArtistCard
              key={artist.id}
              artist={artist}
              featured
              popular
              highlighted={index === 2}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PopularNearYou
