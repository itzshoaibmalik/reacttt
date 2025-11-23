import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { CurrencyProvider } from './context/CurrencyContext'
import Header from './components/Header'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'
import { SignupModal, LoginModal } from './components/AuthModals'
import { lazy, Suspense } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import Journeys from './pages/Journeys'
import Gallery from './pages/Gallery'
import Guides from './pages/Guides'
import Faq from './pages/Faq'
import NotFound from './pages/NotFound'
import ScrollToTop from './components/ScrollToTop'

// Lazy load heavy components for better performance
const Bookings = lazy(() => import('./pages/Bookings'))
const Profile = lazy(() => import('./pages/Profile'))

export default function App() {
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [selectedDestination, setSelectedDestination] = useState(null)
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch('/data/destinations.json')
        if (!res.ok) {
          throw new Error(`Failed to load destinations: ${res.status}`)
        }
        const data = await res.json()
        setDestinations(data)
      } catch (err) {
        console.error('Error loading destinations:', err)
        setError(err.message)
        // Fallback to empty array to prevent crashes
        setDestinations([])
      } finally {
        setLoading(false)
      }
    }
    loadDestinations()
  }, [])

  const handleBookingOpen = (destination = null) => {
    setSelectedDestination(destination)
    setShowBookingModal(true)
  }

  const handleSwitchToLogin = () => {
    setShowSignupModal(false)
    setShowLoginModal(true)
  }

  const handleSwitchToSignup = () => {
    setShowLoginModal(false)
    setShowSignupModal(true)
  }

  return (
    <CurrencyProvider>
      <div className="page">
        <Header 
          onBookingOpen={handleBookingOpen}
          onSignupOpen={() => setShowSignupModal(true)}
          onLoginOpen={() => setShowLoginModal(true)}
        />
        
        <Routes>
          <Route path="/" element={
            <Home 
              onBookingOpen={handleBookingOpen}
              onSignupOpen={() => setShowSignupModal(true)}
            />
          } />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/journeys" element={<Journeys onBookingOpen={handleBookingOpen} />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/bookings" element={
            <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>}>
              <Bookings />
            </Suspense>
          } />
          <Route path="/profile" element={
            <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>}>
              <Profile />
            </Suspense>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <ScrollToTop />

        <Footer />

        <BookingModal
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          destinations={destinations}
          selectedDestination={selectedDestination}
          loading={loading}
          error={error}
        />

        <SignupModal
          isOpen={showSignupModal}
          onClose={() => setShowSignupModal(false)}
          onSwitchToLogin={handleSwitchToLogin}
        />

        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onSwitchToSignup={handleSwitchToSignup}
        />
      </div>
    </CurrencyProvider>
  )
}
