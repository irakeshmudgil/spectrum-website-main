import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ArtistCard from './ArtistCard'
import { SAMPLE_ARTISTS } from '../data/artists'

const artists = SAMPLE_ARTISTS
const FeaturedArtists = () => {
  const navigate = useNavigate()
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(2)
  const [visibleCards, setVisibleCards] = useState(5)
  const [trackX, setTrackX] = useState(0)
  const [cardWidth, setCardWidth] = useState(0)

  useEffect(() => {
    const updateLayout = () => {
      const viewportWidth = viewportRef.current?.clientWidth ?? 0
      let cards = 5
      let cardWidth = Math.max(0, (viewportWidth - 56) / 5)

      if (window.innerWidth <= 640) {
        cards = 1
        cardWidth = viewportWidth
      } else if (window.innerWidth <= 1100) {
        cards = 3
        cardWidth = 220
      }

      trackRef.current?.style.setProperty('--featured-card-width', `${cardWidth}px`)
      const sidePadding = window.innerWidth <= 640
        ? cardWidth / 2
        : Math.max(0, (viewportWidth - cardWidth) / 2)
      trackRef.current?.style.setProperty('--featured-track-side-padding', `${sidePadding}px`)
      setCardWidth(cardWidth)
      setVisibleCards(cards)
      setActiveIndex((current) => Math.min(current, artists.length - 1))
    }

    updateLayout()
    window.addEventListener('resize', updateLayout)
    return () => window.removeEventListener('resize', updateLayout)
  }, [])

  useEffect(() => {
    const updateTrackPosition = () => {
      const track = trackRef.current
      const viewport = viewportRef.current
      if (!track || !viewport) return

      const cards = Array.from(track.querySelectorAll('.featured-artist-card'))
      const targetIndex = Math.min(activeIndex, cards.length - 1)
      const targetCard = cards[targetIndex]
      if (!targetCard) return

      const requestedOffset =
        targetCard.offsetLeft + (targetCard.offsetWidth / 2) - (viewport.clientWidth / 2)
      const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth)
      setTrackX(Math.max(0, Math.min(requestedOffset, maxOffset)))
    }

    updateTrackPosition()
    const resizeObserver = new ResizeObserver(updateTrackPosition)
    if (viewportRef.current) resizeObserver.observe(viewportRef.current)
    if (trackRef.current) resizeObserver.observe(trackRef.current)

    return () => resizeObserver.disconnect()
  }, [activeIndex, visibleCards, cardWidth])

  const showCard = (index) => {
    setActiveIndex(Math.max(0, Math.min(index, artists.length - 1)))
  }

  return (
    <section className="featured-artists-section section-standard">
      <div className="featured-artists-section__orb featured-artists-section__orb--top" />
      <div className="featured-artists-section__orb featured-artists-section__orb--bottom" />
      <div className="featured-artists-section__curve featured-artists-section__curve--top" />
      <div className="featured-artists-section__curve featured-artists-section__curve--bottom" />

      <div className="featured-artists-section__inner">
        <header className="featured-artists-header">
          <div>
            <div className="featured-artists-header__eyebrow">
              <span>OUR TALENT</span>
              <i />
            </div>
            <h2>
              <span>Featured</span> <strong>Artists</strong>
            </h2>
            <p>Meet our handpicked creators, photographers and digital artists.</p>
          </div>
          <button
            onClick={() => navigate('/search')}
            className="featured-artists-see-all"
          >
            <span>See All Artists</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </header>

        <div ref={viewportRef} className="featured-artists-viewport">
          <div
            ref={trackRef}
            className="featured-artists-track"
            style={{ transform: `translate3d(${-trackX}px, 0, 0)` }}
          >
            {artists.map((artist, i) => (
              <ArtistCard
                key={artist.id ?? i}
                artist={artist}
                featured
                highlighted={i === activeIndex}
              />
            ))}
          </div>
        </div>

        <div className="featured-artists-pagination" aria-label="Featured artists carousel controls">
          <button
            type="button"
            aria-label="Previous featured artists"
            onClick={() => showCard(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="featured-artists-arrow"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
          </button>
          <span className="featured-artists-position" aria-live="polite">
            {activeIndex + 1} / {artists.length}
          </span>
          <button
            type="button"
            aria-label="Next featured artists"
            onClick={() => showCard(activeIndex + 1)}
            disabled={activeIndex >= artists.length - 1}
            className="featured-artists-arrow"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default FeaturedArtists
