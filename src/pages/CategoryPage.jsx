import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SectionRow from '../components/SectionRow'
import { CATEGORY_SECTIONS, SAMPLE_ARTISTS } from '../data/artists'
import heroBg from '../assets/hero-background.jpg'

const CategoryPage = () => {
  const { categoryName } = useParams()
  const navigate = useNavigate()

  // Decode URL-encoded category name
  const decoded = decodeURIComponent(categoryName || '')
  const sections = CATEGORY_SECTIONS[decoded] || [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'ALL ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ]

  return (
    <div className="min-h-screen bg-[#0b0d1f]">
      <Header />

      {/* Category Hero */}
      <div
        className="relative pt-28 pb-16 px-6 text-center overflow-hidden"
        style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center top' }}
      >
        <div className="absolute inset-0 bg-[#0b0d1f]/80" />
        <div className="relative z-10">
          <h1 className="text-white text-4xl md:text-5xl font-extrabold mb-3">{decoded}</h1>
          <p className="text-white/50 text-sm max-w-md mx-auto">
            From soulful singer-songwriters to high-energy DJs, find the best for your moment.
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        {sections.map((section, i) => (
          <SectionRow
            key={i}
            title={section.title}
            artists={section.artists}
            onSeeAll={() => navigate(`/search?q=${encodeURIComponent(decoded)}`)}
          />
        ))}
      </div>

      <Footer />
    </div>
  )
}

export default CategoryPage
