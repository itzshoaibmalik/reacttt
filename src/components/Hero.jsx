import { useState, useEffect } from 'react'

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&h=800&fit=crop',
    title: 'Bespoke Maldives Escape',
    subtitle: 'Now booking for winter 2025',
    description: 'Luxury overwater villas with private pools'
  },
  {
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=800&fit=crop',
    title: 'Patagonia Glacier Traverse',
    subtitle: 'Adventure awaits in Argentina',
    description: 'Epic hiking through pristine wilderness'
  },
  {
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&h=800&fit=crop',
    title: 'Swiss Alps Panorama Rail',
    subtitle: 'Luxury rail experience',
    description: 'Scenic mountain views from comfort'
  },
  {
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&h=800&fit=crop',
    title: 'Santorini Signature Stay',
    subtitle: 'Mediterranean paradise',
    description: 'Cliffside villas with stunning sunsets'
  },
  {
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&h=800&fit=crop',
    title: 'Kyoto Culture Immersion',
    subtitle: 'Ancient traditions meet modern luxury',
    description: 'Temple visits and authentic experiences'
  }
]

export default function Hero({ onBookingOpen, onSignupOpen }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      handleNextSlide()
    }, 6000)
    return () => clearInterval(timer)
  }, [currentSlide])

  const handleNextSlide = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
      setIsAnimating(false)
    }, 300)
  }

  const handlePrevSlide = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
      setIsAnimating(false)
    }, 300)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      const element = document.getElementById('destinations')
      element?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero is-visible hero-restructured" id="home">
      {/* Centered heading at top */}
      <div className="hero-header-center">
        <h1>DISCOVER UNCHARTED TERRITORIES</h1>
        <p className="hero-subtitle">
          Venture into extraordinary destinations with AI-powered itineraries and 
          immersive experiences that redefine modern exploration.
        </p>
      </div>

      {/* Two column layout: Slider left, Content right */}
      <div className="hero-main-grid">
        <div className="hero-media-left">
          <div className="hero-slider hero-slider-minimal" aria-label="Featured journeys">
            <div className={`hero-slide ${isAnimating ? 'slide-animating' : ''}`}>
              <img src={heroSlides[currentSlide].image} alt={heroSlides[currentSlide].title} />
              <div className="hero-card__content hero-card__content-minimal">
                <h3>{heroSlides[currentSlide].title}</h3>
                <p className="slide-subtitle">{heroSlides[currentSlide].subtitle}</p>
                <button className="btn btn-outline btn-sm" onClick={onBookingOpen}>
                  Reserve
                </button>
              </div>
            </div>
            <div className="slider-controls-minimal">
              <button 
                className="slider-control-minimal prev" 
                onClick={handlePrevSlide}
                aria-label="Previous slide"
              >
                ←
              </button>
              <div className="slider-dots-minimal">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    aria-current={currentSlide === index}
                    onClick={() => setCurrentSlide(index)}
                    className={currentSlide === index ? 'active' : ''}
                  />
                ))}
              </div>
              <button 
                className="slider-control-minimal next" 
                onClick={handleNextSlide}
                aria-label="Next slide"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="hero-content-right">
          <p className="eyebrow">NEXT-GEN TRAVEL EXPERIENCES</p>

          <form className="search-panel-redesign" onSubmit={handleSearch}>
            <div className="search-header-new">
              <span className="search-icon">🔍</span>
              <span className="search-title">FIND YOUR EXPEDITION</span>
            </div>
            
            <div className="search-input-wrapper">
              <input
                id="searchInput"
                type="search"
                className="search-input-new"
                placeholder="Search destinations, experiences, adventures..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                maxLength="40"
              />
              <button className="search-btn-new" type="submit">
                <span>→</span>
              </button>
            </div>

            <div className="search-divider">
              <span>QUICK FILTERS</span>
            </div>
            
            <div className="search-tags-grid">
              <button type="button" className="tag-btn-new tag-elite" onClick={() => setSearchQuery('luxury')}>
                <span className="tag-icon">💎</span>
                <span className="tag-label">ELITE</span>
              </button>
              <button type="button" className="tag-btn-new tag-extreme" onClick={() => setSearchQuery('adventure')}>
                <span className="tag-icon">⚡</span>
                <span className="tag-label">EXTREME</span>
              </button>
              <button type="button" className="tag-btn-new tag-wellness" onClick={() => setSearchQuery('wellness')}>
                <span className="tag-icon">🧬</span>
                <span className="tag-label">WELLNESS</span>
              </button>
              <button type="button" className="tag-btn-new tag-cultural" onClick={() => setSearchQuery('culture')}>
                <span className="tag-icon">🌐</span>
                <span className="tag-label">CULTURAL</span>
              </button>
            </div>
          </form>

          <div className="hero-actions">
            <button className="btn btn-primary btn-glow" onClick={onBookingOpen}>
              <span>⚡</span> LAUNCH EXPEDITION
            </button>
            <button className="btn btn-secondary btn-signup" onClick={onSignupOpen}>
              <span>🚀</span> ACCESS PORTAL
            </button>
            <a className="btn btn-link" href="#destinations">
              VIEW MISSIONS ›
            </a>
          </div>
        </div>
      </div>

      {/* Badges at bottom */}
      <div className="hero-badges-bottom">
        <div className="badge-card">
          <div className="badge-icon">🎯</div>
          <strong>500+</strong>
          <span>Trips curated</span>
        </div>
        <div className="badge-card">
          <div className="badge-icon">🛡️</div>
          <strong>24/7</strong>
          <span>Concierge line</span>
        </div>
        <div className="badge-card">
          <div className="badge-icon">🌱</div>
          <strong>Carbon</strong>
          <span>Neutral trips</span>
        </div>
      </div>
    </section>
  )
}
