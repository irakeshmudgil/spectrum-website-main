import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import heroBg from '../assets/hero-background.jpg'

const Hero = () => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    else navigate('/search')
  }

  const handleTag = (tag) => navigate(`/search?q=${encodeURIComponent(tag)}`)

  return (
    <section
      className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0d0d1a]/65" />

      <div className="hero-section__content relative z-10 text-center px-6 max-w-2xl mx-auto">
        {/* Eyebrow */}
        <p className="hero-section__eyebrow text-white/60 text-sm tracking-widest uppercase mb-3">
          Find the incredible artists for your events
        </p>

        {/* Heading */}
        <h1 className="hero-section__heading text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
          Are you looking for{' '}
          <span className="text-orange-400">Singer</span>
        </h1>

        <p className="hero-section__subtitle text-white/50 text-sm mb-8">
          Find the incredible artists for your events, brighten up your ideas
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 max-w-lg mx-auto mb-10">
          <svg className="w-5 h-5 text-white/50 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search artists, genres..."
            className="bg-transparent flex-1 text-white placeholder-white/40 text-sm outline-none"
          />
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2 rounded-full ml-2 transition-colors"
          >
            Search
          </button>
        </form>

        {/* Popular tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-white/50">
          <span>Popular:</span>
          {['Singer', 'Rapper', 'Guitarist', 'DJ', 'Violinist', 'Drummer'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => handleTag(tag)}
              className="hover:text-orange-400 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
