import { useNavigate } from 'react-router-dom'
import artistPhoto from '../assets/artist-photo.jpg'

const DiscoverConfidence = () => {
  const navigate = useNavigate()

  return (
    <section className="section-standard section-standard--banner">
      <div className="section-standard__container">
        <div
          className="rounded-3xl overflow-hidden flex flex-col md:flex-row"
          style={{ background: '#0d1128', minHeight: '320px' }}
        >
          {/* LEFT — text */}
          <div className="flex-1 p-10 md:p-12 flex flex-col justify-center relative">
            <div
              className="absolute -left-16 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, #1a0f38 0%, transparent 70%)' }}
            />
            <div className="relative z-10">
              <h2 className="text-white text-2xl md:text-3xl font-extrabold leading-snug mb-4">
                DISCOVER &amp; BOOK WITH{' '}
                <span className="text-orange-500">CONFIDENCE</span>
              </h2>
              <p className="text-white/45 text-sm leading-relaxed mb-8 max-w-xs">
                Everything you need to explore, evaluate and choose the right artist
                for every occasion.
              </p>
              <button
                onClick={() => navigate('/search')}
                className="self-start bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors"
              >
                Book Now
              </button>
            </div>
          </div>

          {/* RIGHT — artist photo */}
          <div className="flex-1 relative overflow-hidden min-h-[300px]">
            <img
              src={artistPhoto}
              alt="Artist"
              className="w-full h-full object-cover object-top"
              style={{ minHeight: '300px' }}
            />
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0d1128] to-transparent" />
            <div className="absolute bottom-6 right-6 flex items-center gap-2 bg-black/60 backdrop-blur-sm border border-white/15 text-white text-xs font-semibold px-3 py-2 rounded-full">
              <span className="w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="white" className="w-2.5 h-2.5">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              </span>
              Verified Artists
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DiscoverConfidence
