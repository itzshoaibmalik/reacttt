import { useState, useEffect } from 'react'

export default function BookingModal({ isOpen, onClose, destinations, selectedDestination, loading, error }) {
  const [formData, setFormData] = useState({
    package: selectedDestination?.id || '',
    travelDate: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    groupSize: '',
    notes: ''
  })
  const [feedback, setFeedback] = useState('')
  const [minDate, setMinDate] = useState('')

  useEffect(() => {
    // Set minimum date to today
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')
    setMinDate(`${year}-${month}-${day}`)
  }, [])

  useEffect(() => {
    if (selectedDestination) {
      setFormData(prev => ({ ...prev, package: selectedDestination.id }))
    }
  }, [selectedDestination])

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('no-scroll')
    } else {
      document.body.classList.remove('no-scroll')
    }
    return () => document.body.classList.remove('no-scroll')
  }, [isOpen])

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    try {
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        setFeedback('⚠️ Please enter a valid email address')
        return
      }

      // Validate phone number (basic validation)
      const phoneRegex = /^[\d\s\-\+\(\)]+$/
      if (formData.phone && !phoneRegex.test(formData.phone)) {
        setFeedback('⚠️ Please enter a valid phone number')
        return
      }

      // Validate travel date is not in the past
      const selectedDate = new Date(formData.travelDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selectedDate < today) {
        setFeedback('⚠️ Travel date cannot be in the past')
        return
      }
    
      // Get the selected destination details
      const destination = destinations.find(d => d.id === formData.package)
      
      if (!destination) {
        setFeedback('⚠️ Please select a valid destination')
        return
      }
      
      // Create booking object
      const booking = {
        id: `BK${Date.now()}`,
        destinationId: formData.package,
        destinationName: destination?.name || 'Unknown',
        destinationImage: destination?.image || '',
        destinationLocation: destination?.location || '',
        price: destination?.price || 0,
        travelDate: formData.travelDate,
        travelDateFormatted: new Date(formData.travelDate).toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        firstName: formData.firstName,
        lastName: formData.lastName,
        fullName: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        groupSize: formData.groupSize,
        notes: formData.notes,
        status: 'confirmed',
        bookedAt: new Date().toISOString(),
        bookedDate: new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })
      }
      
      // Get existing user data with error handling
      let userData
      try {
        userData = JSON.parse(localStorage.getItem('user') || '{}')
      } catch (err) {
        console.error('Error parsing user data:', err)
        userData = {}
      }
      
      // Add booking to user's bookings array
      if (!userData.bookings) {
        userData.bookings = []
      }
      userData.bookings.push(booking)
      
      // Save updated user data
      try {
        localStorage.setItem('user', JSON.stringify(userData))
      } catch (err) {
        console.error('Error saving user data:', err)
        setFeedback('⚠️ Error saving booking. Please try again.')
        return
      }
      
      // Also save to a separate bookings array for easy access
      let allBookings
      try {
        allBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
        allBookings.push(booking)
        localStorage.setItem('bookings', JSON.stringify(allBookings))
      } catch (err) {
        console.error('Error saving bookings:', err)
        // Continue even if this fails, as user data is saved
      }
      
      setFeedback('✓ Booking confirmed! Check your bookings page to view details.')
      
      setTimeout(() => {
        onClose()
        setFeedback('')
        setFormData({
          package: '',
          travelDate: '',
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          country: '',
          groupSize: '',
          notes: ''
        })
      }, 2500)
    } catch (err) {
      console.error('Error submitting booking:', err)
      setFeedback('⚠️ An error occurred. Please try again.')
    }
  }

  if (!isOpen) return null

  return (
    <section className="booking-modal is-visible booking-modal-dark" role="dialog" aria-modal="true">
      <div className="booking-modal__backdrop" onClick={onClose}></div>
      <div className="booking-modal__dialog booking-modal__dialog-redesign">
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>
        
        <div className="booking-modal-header-new">
          <span className="booking-badge">⚡ EXPEDITION BOOKING</span>
          <h2>RESERVE YOUR ADVENTURE</h2>
          <p>Complete the form below to secure your journey</p>
        </div>

        <form className="booking-form booking-form-redesign" onSubmit={handleSubmit}>
          {error && (
            <div className="booking-feedback-error" role="alert">
              ⚠️ {error}. Please refresh the page to try again.
            </div>
          )}
          {loading && (
            <div className="booking-loading" role="status" aria-live="polite">
              Loading destinations...
            </div>
          )}
          {/* Trip Selection Section */}
          <div className="booking-section">
            <h3 className="section-title">📍 DESTINATION DETAILS</h3>
            <div className="form-grid-single">
              <label>
                <span className="label-text">SELECT EXPEDITION</span>
                <select 
                  value={formData.package} 
                  onChange={(e) => setFormData({...formData, package: e.target.value})}
                  required
                  disabled={loading || destinations.length === 0}
                >
                  <option value="">Choose your destination...</option>
                  {destinations.map(dest => (
                    <option key={dest.id} value={dest.id}>{dest.name}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="label-text">TRAVEL DATE</span>
                <input 
                  type="date" 
                  value={formData.travelDate}
                  onChange={(e) => setFormData({...formData, travelDate: e.target.value})}
                  min={minDate}
                  required 
                />
              </label>
            </div>
          </div>

          {/* Personal Info Section */}
          <div className="booking-section">
            <h3 className="section-title">👤 TRAVELER INFORMATION</h3>
            <div className="form-grid-two">
              <label>
                <span className="label-text">FIRST NAME</span>
                <input 
                  type="text" 
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  placeholder="Enter first name"
                  required 
                />
              </label>
              <label>
                <span className="label-text">LAST NAME</span>
                <input 
                  type="text" 
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  placeholder="Enter last name"
                  required 
                />
              </label>
            </div>
          </div>

          {/* Contact Section */}
          <div className="booking-section">
            <h3 className="section-title">📞 CONTACT DETAILS</h3>
            <div className="form-grid-two">
              <label>
                <span className="label-text">EMAIL ADDRESS</span>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your@email.com"
                  required 
                />
              </label>
              <label>
                <span className="label-text">PHONE NUMBER</span>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="+91 XXXXX XXXXX"
                  required 
                />
              </label>
            </div>
          </div>

          {/* Group Details Section */}
          <div className="booking-section">
            <h3 className="section-title">👥 GROUP DETAILS</h3>
            <div className="form-grid-two">
              <label>
                <span className="label-text">COUNTRY</span>
                <input 
                  type="text" 
                  value={formData.country}
                  onChange={(e) => setFormData({...formData, country: e.target.value})}
                  placeholder="Enter country"
                  required 
                />
              </label>
              <label>
                <span className="label-text">GROUP SIZE</span>
                <select 
                  value={formData.groupSize}
                  onChange={(e) => setFormData({...formData, groupSize: e.target.value})}
                  required
                >
                  <option value="">Select size...</option>
                  <option value="1">Solo Traveler</option>
                  <option value="2">Duo (2 people)</option>
                  <option value="3-5">Small Group (3-5)</option>
                  <option value="6+">Large Group (6+)</option>
                </select>
              </label>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="booking-section">
            <h3 className="section-title">📝 ADDITIONAL INFORMATION</h3>
            <label>
              <span className="label-text">SPECIAL REQUESTS</span>
              <textarea 
                rows="4" 
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="Dietary requirements, celebrations, accessibility needs, or any special requests..."
              />
            </label>
          </div>

          {feedback && <div className="booking-feedback-success">{feedback}</div>}
          
          <button className="btn btn-primary btn-booking-submit" type="submit">
            ⚡ CONFIRM BOOKING
          </button>
        </form>
      </div>
    </section>
  )
}
