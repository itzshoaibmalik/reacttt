import { useState, useEffect } from 'react'
import DestinationCard from '../components/DestinationCard'
import TripModal from '../components/TripModal'

export default function Journeys({ onBookingOpen }) {
  const [destinations, setDestinations] = useState([])
  const [selectedDestination, setSelectedDestination] = useState(null)
  const [showTripModal, setShowTripModal] = useState(false)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const [categoryFilter, setCategoryFilter] = useState('all')

  useEffect(() => {
    fetch('/data/destinations.json')
      .then(res => res.json())
      .then(data => setDestinations(data))
  }, [])

  const handleViewDetails = (destination) => {
    setSelectedDestination(destination)
    setShowTripModal(true)
  }

  const handleBook = (destination) => {
    setSelectedDestination(destination)
    onBookingOpen(destination)
  }

  const filteredDestinations = destinations.filter(dest => {
    if (categoryFilter === 'all') return true
    return dest.category === categoryFilter
  })

  const categories = ['all', ...new Set(destinations.map(d => d.category))]

  return (
    <main>
      {/* Hero Banner */}
      <section className="journeys-hero">
        <div className="journeys-hero-content">
          <p className="eyebrow">Discover the world</p>
          <h1>Explore Our Curated Journeys</h1>
          <p>From luxury escapes to adventure expeditions, find your perfect journey across {destinations.length} destinations.</p>
        </div>
      </section>

      <section className="section is-visible">
        {/* Filter Bar */}
        <div className="journeys-filter-bar">
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${categoryFilter === cat ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat === 'all' ? 'All Journeys' : cat}
              </button>
            ))}
          </div>
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
            >
              ⊞
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              aria-label="List view"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <span>{filteredDestinations.length} {filteredDestinations.length === 1 ? 'journey' : 'journeys'} found</span>
        </div>

        {/* Destinations Display */}
        <div className={viewMode === 'grid' ? 'destination-grid' : 'destination-list'}>
          {filteredDestinations.map((destination) => (
            viewMode === 'grid' ? (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onBook={handleBook}
                onViewDetails={handleViewDetails}
              />
            ) : (
              <div key={destination.id} className="destination-list-item" onClick={() => handleViewDetails(destination)}>
                <img src={destination.image} alt={destination.name} />
                <div className="list-item-content">
                  <div className="list-item-header">
                    <h3>{destination.name}</h3>
                    <span className="list-badge">{destination.badge}</span>
                  </div>
                  <p className="list-location">{destination.location}</p>
                  <div className="list-tags">
                    {destination.tags.map(tag => (
                      <span key={tag} className="list-tag">{tag}</span>
                    ))}
                  </div>
                  <p className="list-description">{destination.description || 'Discover this amazing destination with unique experiences and unforgettable memories.'}</p>
                </div>
                <div className="list-item-actions">
                  <span className="list-price">₹{destination.price?.toLocaleString()}</span>
                  <span className="list-duration">{destination.duration}</span>
                  <button 
                    className="btn btn-primary"
                    onClick={(e) => { e.stopPropagation(); handleBook(destination); }}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            )
          ))}
        </div>
      </section>

      <TripModal
        isOpen={showTripModal}
        onClose={() => setShowTripModal(false)}
        destination={selectedDestination}
        onBook={handleBook}
      />
    </main>
  )
}
