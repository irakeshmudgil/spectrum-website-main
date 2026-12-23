import Header from '../components/Header'
import Hero from '../components/Hero'
import BrowseByCategory from '../components/BrowseByCategory'
import FeaturedArtists from '../components/FeaturedArtists'
import DiscoverBySpecialty from '../components/DiscoverBySpecialty'
import DiscoverConfidence from '../components/DiscoverConfidence'
import PopularNearYou from '../components/PopularNearYou'
import DiscoverBook from '../components/DiscoverBook'
import Footer from '../components/Footer'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#0b0d1f]">
      <Header />
      <main>
        {/* 1. Hero */}
        <Hero />
        {/* 2. Browse by Category */}
        <BrowseByCategory />
        {/* 3. Featured Artists — horizontal scroll cards */}
        <FeaturedArtists />
        {/* 4. Discover by Specialty — circular cards */}
        <DiscoverBySpecialty />
        {/* 5. Discover & Book with Confidence — banner card */}
        <DiscoverConfidence />
        {/* 6. Popular Near You — horizontal scroll cards */}
        <PopularNearYou />
        {/* 7. Mobile App section */}
        <DiscoverBook />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage
