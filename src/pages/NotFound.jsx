import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const SUGGESTIONS = ['Comedian', 'Musician', 'Voice Editor', 'Makeup Artist', 'Tattoo Artist']

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#0b0d1f] flex flex-col">
      <Header />

      {/* Main 404 content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 relative overflow-hidden">

        {/* Radial glow behind the 404 */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255,107,53,0.12) 0%, rgba(233,30,140,0.08) 50%, transparent 70%)',
          }}
        />

        {/* 404 number */}
        <h1
          className="font-black text-center leading-none mb-4 select-none"
          style={{
            fontSize: 'clamp(96px, 18vw, 180px)',
            background: 'linear-gradient(135deg, #ff6b35 0%, #e91e8c 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 0 40px rgba(255,107,53,0.3))',
          }}
        >
          404
        </h1>

        {/* Subtitle */}
        <h2 className="text-white text-xl md:text-2xl font-bold mb-3 text-center">
          This one's off the stage
        </h2>
        <p className="text-white/40 text-sm text-center mb-8 max-w-xs">
          Looks like the page you're looking for isn't performing here.
        </p>

        {/* CTA button */}
        <button
          onClick={() => navigate('/')}
          className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold px-8 py-3 rounded-full transition-all shadow-lg shadow-orange-500/20 mb-12"
        >
          Go to Homepage
        </button>

        {/* Divider with "OR DISCOVER" */}
        <div className="flex items-center gap-4 w-full max-w-xs mb-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-white/30 text-xs uppercase tracking-widest">Or Discover</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Suggestion chips */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => navigate(`/search?q=${encodeURIComponent(s)}`)}
              className="border border-white/20 hover:border-orange-500/50 text-white/60 hover:text-white text-sm px-5 py-2 rounded-full transition-all"
            >
              {s}
            </button>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default NotFound
