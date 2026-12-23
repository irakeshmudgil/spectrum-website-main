import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ArtistCard from '../components/ArtistCard'
import { SAMPLE_ARTISTS } from '../data/artists'
import artistPhoto from '../assets/artist-photo.jpg'

/* ── mock data ── */
const ARTIST = {
  name: 'Maya Kapoor',
  tags: ['Music', 'Singer'],
  location: 'New Delhi, India',
  rating: 4.9,
  reviews: 128,
  quote:
    '"Growing soulful to perfomances, intimate acoustic sessions and unforgettable musical stories."',
  story: {
    title: 'The Story Behind Their Style',
    body: `Music has always been my way of connecting with people. I create soulful performances that bring energy, emotion and a sense of togetherness to every special event.

From intimate acoustic sessions to energetic live shows, I love creating moments that people remember long after the music stops.`,
  },
  // grid photos — using same artist photo for all in demo
  gridPhotos: Array(6).fill(artistPhoto),
}

/* ── Photo grid (bento layout) ── */
const PhotoGrid = ({ photos }) => (
  <div className="grid grid-cols-3 gap-2" style={{ gridAutoRows: '180px' }}>
    {/* Large left card — spans 2 rows */}
    <div className="row-span-2 rounded-2xl overflow-hidden">
      <img src={photos[0]} alt="" className="w-full h-full object-cover" />
    </div>
    {/* Top-right two small */}
    <div className="rounded-2xl overflow-hidden">
      <img src={photos[1]} alt="" className="w-full h-full object-cover" />
    </div>
    <div className="rounded-2xl overflow-hidden">
      <img src={photos[2]} alt="" className="w-full h-full object-cover" />
    </div>
    {/* Bottom-right two small */}
    <div className="rounded-2xl overflow-hidden">
      <img src={photos[3]} alt="" className="w-full h-full object-cover" />
    </div>
    <div className="rounded-2xl overflow-hidden">
      <img src={photos[4]} alt="" className="w-full h-full object-cover" />
    </div>
  </div>
)

const ArtistProfile = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  // In a real app you'd fetch by id; for now use mock
  const artist = ARTIST
  const similar = SAMPLE_ARTISTS.slice(0, 5)

  return (
    <div className="min-h-screen bg-[#0b0d1f]">
      <Header />

      {/* ── HERO ── */}
      <section className="pt-24 pb-0 px-6 relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute right-0 top-0 w-[500px] h-[500px] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 80% 30%, rgba(180,60,220,0.18) 0%, transparent 65%)',
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-start gap-10 pb-10">

            {/* LEFT — artist info */}
            <div className="flex-1 pt-4">
              {/* Name */}
              <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-3">
                {artist.name}
              </h1>

              {/* Tags */}
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                {artist.tags.map((t) => (
                  <span
                    key={t}
                    className="text-white/70 text-xs font-medium px-3 py-1 rounded-full border border-white/20 bg-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Location + rating */}
              <div className="flex items-center gap-4 text-sm text-white/50 mb-6">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-orange-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5z"/>
                  </svg>
                  {artist.location}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-orange-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                  {artist.rating} · {artist.reviews} reviews
                </span>
              </div>

              {/* Quote */}
              <p className="text-white/50 text-sm italic leading-relaxed mb-8 max-w-sm border-l-2 border-orange-500/50 pl-4">
                {artist.quote}
              </p>

              {/* Book button */}
              <button
                onClick={() => navigate('/search')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-colors shadow-lg shadow-orange-500/25"
              >
                Book Now
              </button>
            </div>

            {/* RIGHT — hero portrait */}
            <div className="flex-shrink-0 w-full md:w-80">
              <div className="rounded-3xl overflow-hidden aspect-[3/4]">
                <img
                  src={artistPhoto}
                  alt={artist.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STEP INTO THEIR WORLD — photo grid ── */}
      <section className="py-14 px-6 bg-[#0b0d1f]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-white text-2xl font-extrabold mb-8">
            Step Into {artist.name.split(' ')[0]}'s World
          </h2>
          <PhotoGrid photos={artist.gridPhotos} />
        </div>
      </section>

      {/* ── THE STORY BEHIND THEIR STYLE ── */}
      <section className="py-14 px-6 bg-[#0b0d1f]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-orange-500 text-xl font-extrabold italic uppercase tracking-wide mb-6">
            {artist.story.title}
          </h2>
          {artist.story.body.split('\n\n').map((para, i) => (
            <p key={i} className="text-white/50 text-sm leading-relaxed mb-4">
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* ── YOU MIGHT ALSO LIKE ── */}
      <section className="py-14 px-6 bg-[#0b0d1f]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-orange-500 text-2xl font-extrabold italic uppercase tracking-wide mb-8">
            You Might Also Like
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide">
            {similar.map((a, i) => (
              <div key={i} className="flex-shrink-0 w-52">
                <ArtistCard artist={a} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ArtistProfile
