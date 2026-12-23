import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ArtistCard from '../components/ArtistCard'
import NoResults from '../components/NoResults'
import { SAMPLE_ARTISTS } from '../data/artists'

const FILTERS = ['Location', 'Artform', 'Exp level']
const SORT_OPTIONS = ['Best Match', 'Rating', 'Price: Low to High', 'Price: High to Low']

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const query = searchParams.get('q') || ''
  const [search, setSearch] = useState(query)
  const [activeFilter, setActiveFilter] = useState(null)
  const [sort, setSort] = useState('Best Match')
  const [page, setPage] = useState(1)

  // Strict filter — only show real matches; empty string shows all
  const results = query.trim()
    ? SAMPLE_ARTISTS.filter(
        (a) =>
          a.name.toLowerCase().includes(query.toLowerCase()) ||
          a.specialty.toLowerCase().includes(query.toLowerCase()) ||
          a.category.toLowerCase().includes(query.toLowerCase())
      )
    : SAMPLE_ARTISTS.slice(0, 16)

  const hasResults = results.length > 0

  const handleSearch = (e) => {
    e.preventDefault()
    setSearchParams(search.trim() ? { q: search.trim() } : {})
    setPage(1)
  }

  const clearSearch = () => {
    setSearch('')
    setSearchParams({})
    setPage(1)
  }

  return (
    <div className="min-h-screen bg-[#0b0d1f]">
      <Header />

      {/* ── Hero search band ── */}
      <div className="pt-28 pb-8 px-6 text-center">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">
          <span className="text-orange-500">Discover &amp; Book Artists</span>{' '}
          <span className="text-white">with Confidence</span>
        </h1>

        {/* Search bar — matches screenshot: white bg input, orange search button */}
        <form
          onSubmit={handleSearch}
          className="flex items-center max-w-xl mx-auto bg-white rounded-full px-4 py-1.5 gap-2 shadow-lg"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Comedian"
            className="flex-1 bg-transparent text-gray-800 text-sm placeholder-gray-400 outline-none py-1"
          />
          {/* Clear button — only when there's text */}
          {search && (
            <button
              type="button"
              onClick={clearSearch}
              className="text-gray-400 hover:text-gray-600 transition-colors shrink-0"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          )}
          {/* Orange search button */}
          <button
            type="submit"
            className="shrink-0 w-9 h-9 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/>
            </svg>
          </button>
        </form>

        {/* Result count */}
        <p className="text-white/40 text-xs mt-4">
          Result Found: {results.length}
        </p>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-7xl mx-auto px-6 pb-16">

        {/* Filters + sort row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(activeFilter === f ? null : f)}
                className={`flex items-center gap-1.5 text-sm px-4 py-2 rounded-full border transition-all ${
                  activeFilter === f
                    ? 'border-orange-500 text-orange-400 bg-orange-500/10'
                    : 'border-white/20 text-white/60 hover:border-white/40 hover:text-white'
                }`}
              >
                {f}
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-white/40 text-sm">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent text-white/70 text-sm outline-none cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o} value={o} className="bg-[#141628]">{o}</option>
              ))}
            </select>
            <svg className="w-3 h-3 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
            </svg>
          </div>
        </div>

        {/* ── Results or empty state ── */}
        {hasResults ? (
          <>
            {/* Artist grid — 4 columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 mb-10">
              {results.slice(0, page * 16).map((artist, i) => (
                <ArtistCard key={i} artist={artist} />
              ))}
            </div>

            {/* Load more */}
            {results.length > page * 16 && (
              <div className="flex justify-center mb-16">
                <button
                  onClick={() => setPage(page + 1)}
                  className="border border-white/20 hover:border-white/50 text-white/70 hover:text-white text-sm px-8 py-3 rounded-full transition-all"
                >
                  Load more
                </button>
              </div>
            )}

            {/* CTA Banner when results exist */}
            <div
              className="rounded-2xl overflow-hidden mt-6"
              style={{ background: 'linear-gradient(135deg, #0f1535 0%, #1a1040 60%, #2a0f2e 100%)' }}
            >
              <div className="px-8 pt-8 pb-2 text-center">
                <p className="text-orange-500 text-xs font-bold uppercase tracking-widest italic mb-1">
                  Tell us about your event, occasion or project.
                </p>
                <p className="text-white/50 text-sm">A few keywords are all we need.</p>
              </div>
              <div className="px-8 pb-8 pt-4">
                <div className="flex items-center bg-[#0d1128] border border-white/10 rounded-xl px-4 py-1 gap-3 max-w-2xl mx-auto">
                  <div className="w-1 h-8 rounded-full bg-orange-500 shrink-0" />
                  <input
                    type="text"
                    placeholder="e.g. Energetic DJ for a rooftop party in Delhi..."
                    className="flex-1 bg-transparent text-white text-sm placeholder-white/30 outline-none py-3"
                  />
                  <button className="shrink-0 flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                    </svg>
                    Find Match with AI
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* ── No results state ── */
          <NoResults query={query} />
        )}
      </div>

      <Footer />
    </div>
  )
}

export default SearchResults
