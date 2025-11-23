import React, { useState, useEffect } from 'react'
import Hero from '../components/Hero'
import DestinationCard from '../components/DestinationCard'
import TripModal from '../components/TripModal'

export default function Home({ onBookingOpen, onSignupOpen }) {
  const [destinations, setDestinations] = useState([])
  const [filteredDestinations, setFilteredDestinations] = useState([])
  const [selectedDestination, setSelectedDestination] = useState(null)
  const [showTripModal, setShowTripModal] = useState(false)
  const [filters, setFilters] = useState({
    tag: 'all',
    price: 500000,
    sort: 'default'
  })

  useEffect(() => {
    fetch('/data/destinations.json')
      .then(res => res.json())
      .then(data => {
        setDestinations(data)
        setFilteredDestinations(data)
      })
  }, [])

  useEffect(() => {
    let filtered = [...destinations]

    if (filters.tag !== 'all') {
      filtered = filtered.filter(d => d.tags.includes(filters.tag))
    }

    filtered = filtered.filter(d => d.price <= filters.price)

    if (filters.sort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (filters.sort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (filters.sort === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    }

    setFilteredDestinations(filtered)
  }, [filters, destinations])

  const handleViewDetails = (destination) => {
    setSelectedDestination(destination)
    setShowTripModal(true)
  }

  const handleBook = (destination) => {
    setSelectedDestination(destination)
    onBookingOpen(destination)
  }

  return (
    <>
      <Hero onBookingOpen={onBookingOpen} onSignupOpen={onSignupOpen} />

      <main id="main-content">
        {/* Stats moved to top */}
        <section className="section stats is-visible">
          <div className="stat">
            <span>98%</span>
            <p>Repeat guest rate</p>
          </div>
          <div className="stat">
            <span>42</span>
            <p>Countries covered</p>
          </div>
          <div className="stat">
            <span>1.5M+</span>
            <p>CO₂ offsets (kg)</p>
          </div>
          <div className="stat">
            <span>120+</span>
            <p>Local hosts onboard</p>
          </div>
        </section>

        {/* Destinations moved up */}
        <section id="destinations" className="section section--alt is-visible">
          <div className="section-heading">
            <p className="eyebrow">Trending now</p>
            <h2>Curated destinations across climates</h2>
          </div>

          {/* Filter Pills */}
          <div className="filter-pills">
            <button 
              className={`pill-btn ${filters.tag === 'all' ? 'active' : ''}`}
              onClick={() => setFilters({...filters, tag: 'all'})}
            >
              All
            </button>
            <button 
              className={`pill-btn ${filters.tag === 'wellness' ? 'active' : ''}`}
              onClick={() => setFilters({...filters, tag: 'wellness'})}
            >
              🧘 Wellness
            </button>
            <button 
              className={`pill-btn ${filters.tag === 'adventure' ? 'active' : ''}`}
              onClick={() => setFilters({...filters, tag: 'adventure'})}
            >
              ⛰️ Adventure
            </button>
            <button 
              className={`pill-btn ${filters.tag === 'culture' ? 'active' : ''}`}
              onClick={() => setFilters({...filters, tag: 'culture'})}
            >
              🏛️ Culture
            </button>
            <button 
              className={`pill-btn ${filters.tag === 'luxury' ? 'active' : ''}`}
              onClick={() => setFilters({...filters, tag: 'luxury'})}
            >
              💎 Luxury
            </button>
          </div>

          {/* Featured Destination */}
          {filteredDestinations.length > 0 && (
            <div className="featured-destination" onClick={() => handleViewDetails(filteredDestinations[0])}>
              <img src={filteredDestinations[0].image} alt={filteredDestinations[0].name} />
              <div className="featured-content">
                <span className="featured-badge">FEATURED</span>
                <h3>{filteredDestinations[0].name}</h3>
                <p className="featured-location">{filteredDestinations[0].location}</p>
                <div className="featured-tags">
                  {filteredDestinations[0].tags.map((tag) => (
                    <span key={tag} className="featured-tag">{tag}</span>
                  ))}
                </div>
                <div className="featured-footer">
                  <span className="featured-price">₹{filteredDestinations[0].price?.toLocaleString()}</span>
                  <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); handleBook(filteredDestinations[0]); }}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Masonry Grid */}
          <div className="destination-masonry">
            {filteredDestinations.slice(1).map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onBook={handleBook}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>


        </section>

        {/* Features section moved down */}
        <section id="about" className="section section--padded is-visible">
          <div className="section-heading">
            <p className="eyebrow">Why travel with us</p>
            <h2>Human travel experts backed by smart tech</h2>
            <p>
              Every journey is co-created by local insiders, climate-positive partners, and
              verified guides so you can travel responsibly.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature">
              <div className="feature-icon" aria-hidden="true">🧭</div>
              <h3>Insider itineraries</h3>
              <p>
                Craft intimate access moments, private tastings, and after-hours museum
                visits curated by storytellers.
              </p>
            </article>
            <article className="feature">
              <div className="feature-icon" aria-hidden="true">🛡️</div>
              <h3>Safety &amp; support</h3>
              <p>
                Real-time travel advisories, carbon footprint reports, and secure escrow
                payments keep you informed.
              </p>
            </article>
            <article className="feature">
              <div className="feature-icon" aria-hidden="true">🌱</div>
              <h3>Purpose-led travel</h3>
              <p>
                Each booking funds local conservation and grassroots communities in the
                destination you explore.
              </p>
            </article>
          </div>
        </section>

        {/* Contact form moved up */}
        <section id="contact" className="section section--alt is-visible">
          <div className="section-heading">
            <p className="eyebrow">Concierge desk</p>
            <h2>Share your travel wishlist</h2>
            <p>We reply within 24 hours with a personal itinerary preview.</p>
          </div>
          <div className="contact-layout">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <label htmlFor="contactName">Full name</label>
                <input id="contactName" type="text" required maxLength="60" />
              </div>
              <div className="form-row">
                <label htmlFor="contactEmail">Email</label>
                <input id="contactEmail" type="email" required />
              </div>
              <div className="form-row">
                <label htmlFor="contactPhone">Phone</label>
                <input id="contactPhone" type="tel" required />
              </div>
              <div className="form-row">
                <label htmlFor="contactMessage">Trip goals</label>
                <textarea
                  id="contactMessage"
                  rows="4"
                  placeholder="Tell us about your guests, dates, vibe..."
                  required
                ></textarea>
              </div>
              <button className="btn btn-primary" type="submit">Send brief</button>
            </form>
            <div className="contact-card">
              <h3>Need instant help?</h3>
              <ul>
                <li><strong>Phone:</strong> +91 98300 12345</li>
                <li><strong>Email:</strong> concierge@beyondthehorizon.com</li>
                <li><strong>HQ:</strong> DLF Cyber Hub, Gurugram</li>
              </ul>
              <p>Our global incident desk monitors flights, weather, and logistics 24/7.</p>
            </div>
          </div>
        </section>

        {/* Testimonials moved down */}
        <section id="testimonials" className="section section--padded is-visible">
          <div className="section-heading">
            <p className="eyebrow">Traveler stories</p>
            <h2>Real guests. Real moments.</h2>
          </div>
          <div className="testimonial-slider">
            <div className="testimonial">
              <p>
                "The Maldives escape was beyond our wildest dreams. Every detail was perfect, 
                from the overwater villa to the private sunset cruise. BeyondTheHorizon made our 
                honeymoon truly unforgettable."
              </p>
              <footer>
                <strong>Priya & Rahul</strong>
                <span>Maldives Escape, 2024</span>
              </footer>
            </div>
          </div>
        </section>

        {/* Newsletter at the bottom */}
        <section className="section section--alt is-visible">
          <div className="newsletter-widget">
            <h3 style={{ color: 'var(--clr-heading)', marginBottom: '0.5rem' }}>Never miss a journey</h3>
            <p>Get weekly travel inspiration, exclusive deals, and destination guides delivered to your inbox.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
            <p style={{ fontSize: '0.85rem', color: 'var(--clr-text)', marginTop: '1rem' }}>
              Unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </section>
      </main>

      <TripModal
        isOpen={showTripModal}
        onClose={() => setShowTripModal(false)}
        destination={selectedDestination}
        onBook={handleBook}
      />
    </>
  )
}
