import ArtistCard from './ArtistCard'

/**
 * Reusable section row with orange italic heading + See All button + horizontal scroll of ArtistCards
 * Props: title (string), artists (array), onSeeAll (fn optional)
 */
const SectionRow = ({ title, artists, onSeeAll }) => {
  return (
    <div className="mb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-orange-500 text-xl font-extrabold italic uppercase tracking-wide">
          {title}
        </h2>
        {onSeeAll && (
          <button
            onClick={onSeeAll}
            className="border border-white/30 hover:border-white text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
          >
            See All
          </button>
        )}
      </div>

      {/* Horizontal scrollable cards */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {artists.map((artist, i) => (
          <div key={i} className="flex-shrink-0 w-48">
            <ArtistCard artist={artist} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default SectionRow
