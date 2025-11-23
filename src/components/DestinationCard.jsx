import { useState, useEffect } from 'react'
import { useCurrency } from '../context/CurrencyContext'

export default function DestinationCard({ destination, onBook, onViewDetails }) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [imageError, setImageError] = useState(false)
  const { formatPrice } = useCurrency()

  // Load wishlist state from localStorage
  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      const wishlist = user.wishlist || []
      setIsWishlisted(wishlist.some(item => item.id === destination.id))
    } catch (err) {
      console.error('Error loading wishlist:', err)
    }
  }, [destination.id])

  const handleWishlistToggle = (e) => {
    e.stopPropagation()
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      if (!user.wishlist) {
        user.wishlist = []
      }

      if (isWishlisted) {
        user.wishlist = user.wishlist.filter(item => item.id !== destination.id)
      } else {
        user.wishlist.push({ id: destination.id, ...destination })
      }

      localStorage.setItem('user', JSON.stringify(user))
      setIsWishlisted(!isWishlisted)
    } catch (err) {
      console.error('Error updating wishlist:', err)
    }
  }

  return (
    <article className="destination-card" onClick={() => onViewDetails(destination)}>
      <div className="card-media">
        {imageError ? (
          <div style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.2), rgba(255, 107, 157, 0.2))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem'
          }}>
            🗺️
          </div>
        ) : (
          <img 
            src={destination.image} 
            alt={destination.alt || destination.name} 
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}
        <span className="card-badge">{destination.badge}</span>
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={handleWishlistToggle}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isWishlisted ? '❤' : '♡'}
        </button>
      </div>
      <div className="card-body">
        <div className="card-header">
          <h3>{destination.name}</h3>
          <p>{destination.location}</p>
        </div>
        <ul className="card-meta">
          {destination.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="card-footer">
          <div>
            <span className="price">{formatPrice(destination.price)}</span>
            <small className="duration">{destination.duration}</small>
          </div>
          <button 
            className="btn btn-secondary" 
            onClick={(e) => {
              e.stopPropagation()
              onBook(destination)
            }}
          >
            Book
          </button>
        </div>
      </div>
    </article>
  )
}
