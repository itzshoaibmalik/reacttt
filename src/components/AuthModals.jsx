import React, { useState, useEffect } from 'react'

export function SignupModal({ isOpen, onClose, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    travelStyle: '',
    terms: false
  })
  const [feedback, setFeedback] = useState('')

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

  const validatePassword = (password) => {
    if (password.length < 6) {
      return 'Password must be at least 6 characters long'
    }
    if (!/(?=.*[a-z])/.test(password)) {
      return 'Password must contain at least one lowercase letter'
    }
    if (!/(?=.*[A-Z])/.test(password)) {
      return 'Password must contain at least one uppercase letter'
    }
    if (!/(?=.*\d)/.test(password)) {
      return 'Password must contain at least one number'
    }
    return null
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate terms acceptance
    if (!formData.terms) {
      setFeedback('⚠️ Please accept the terms and conditions')
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setFeedback('⚠️ Please enter a valid email address')
      return
    }

    // Validate password strength
    const passwordError = validatePassword(formData.password)
    if (passwordError) {
      setFeedback(`⚠️ ${passwordError}`)
      return
    }

    // Validate full name
    if (formData.fullName.trim().length < 2) {
      setFeedback('⚠️ Please enter your full name')
      return
    }
    
    try {
      // Check if user already exists
      const existingEmail = localStorage.getItem('userEmail')
      if (existingEmail === formData.email) {
        setFeedback('⚠️ An account with this email already exists. Please sign in instead.')
        return
      }

      // Store user data in localStorage
      const userData = {
        name: formData.fullName.trim(),
        email: formData.email.toLowerCase().trim(),
        travelStyle: formData.travelStyle,
        joinedDate: new Date().toISOString(),
        bookings: [],
        wishlist: []
      }
      
      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('userEmail', formData.email.toLowerCase().trim())
      
      setFeedback('✓ Account created successfully! Welcome to BeyondTheHorizon!')
      setTimeout(() => {
        window.location.reload()
      }, 1500)
    } catch (err) {
      console.error('Error creating account:', err)
      setFeedback('⚠️ An error occurred. Please try again.')
    }
  }

  if (!isOpen) return null

  return (
    <section className="signup-modal is-visible" role="dialog" aria-modal="true">
      <div className="signup-modal__backdrop" onClick={onClose}></div>
      <article className="signup-modal__dialog">
        <header className="signup-modal__header">
          <div>
            <p className="eyebrow">Member benefits</p>
            <h2>Create your traveler account</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close signup form">
            ×
          </button>
        </header>
        <form className="signup-form" onSubmit={handleSubmit}>
          <button className="btn btn-secondary btn-google" type="button">
            <span>Continue with Google</span>
          </button>
          <div className="divider">
            <span>or</span>
          </div>
          <label>
            Full name
            <input 
              type="text" 
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              required 
            />
          </label>
          <label>
            Email
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required 
            />
          </label>
          <label>
            Password
            <input 
              type="password" 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              minLength="6"
              required 
            />
          </label>
          <label>
            Travel style
            <select 
              value={formData.travelStyle}
              onChange={(e) => setFormData({...formData, travelStyle: e.target.value})}
              required
            >
              <option value="">Select your vibe</option>
              <option value="luxury">Luxury & leisure</option>
              <option value="adventure">Adventure & nature</option>
              <option value="culture">Culture & heritage</option>
              <option value="wellness">Wellness & slow travel</option>
            </select>
          </label>
          <label className="checkbox-field">
            <input 
              type="checkbox" 
              checked={formData.terms}
              onChange={(e) => setFormData({...formData, terms: e.target.checked})}
              required 
            />
            <span>I agree to the terms, privacy policy, and curated concierge emails.</span>
          </label>
          <button className="btn btn-primary" type="submit">Join BeyondTheHorizon</button>
          <p className="auth-switch">
            Already a member?
            <button type="button" onClick={onSwitchToLogin}>Sign in</button>
          </p>
          {feedback && <p className="form-feedback">{feedback}</p>}
        </form>
        <div className="signup-perks">
          <p>Unlock:</p>
          <ul>
            <li>Saved trips & seamless re-booking</li>
            <li>Personalized alerts for launches & flash upgrades</li>
            <li>Concierge chat history synced across devices</li>
          </ul>
        </div>
      </article>
    </section>
  )
}

export function LoginModal({ isOpen, onClose, onSwitchToSignup }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [feedback, setFeedback] = useState('')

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
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setFeedback('⚠️ Please enter a valid email address')
      return
    }

    // Validate password
    if (formData.password.length < 6) {
      setFeedback('⚠️ Password must be at least 6 characters long')
      return
    }
    
    try {
      // Check if user exists in localStorage
      const storedEmail = localStorage.getItem('userEmail')
      const storedUser = localStorage.getItem('user')
      
      if (storedEmail && storedEmail.toLowerCase() === formData.email.toLowerCase()) {
        if (storedUser) {
          try {
            const userData = JSON.parse(storedUser)
            // In a real app, you would verify the password here
            // For now, we just check if the email exists
            setFeedback('✓ Signed in successfully! Welcome back!')
            setTimeout(() => {
              window.location.reload()
            }, 1000)
          } catch (err) {
            console.error('Error parsing user data:', err)
            setFeedback('⚠️ Error reading account data. Please try signing up again.')
          }
        } else {
          setFeedback('⚠️ Account data not found. Please sign up first.')
        }
      } else {
        // User doesn't exist - prompt to sign up
        setFeedback('⚠️ No account found with this email. Please sign up first.')
      }
    } catch (err) {
      console.error('Error during login:', err)
      setFeedback('⚠️ An error occurred. Please try again.')
    }
  }

  if (!isOpen) return null

  return (
    <section className="signup-modal is-visible" role="dialog" aria-modal="true">
      <div className="signup-modal__backdrop" onClick={onClose}></div>
      <article className="signup-modal__dialog">
        <header className="signup-modal__header">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h2>Sign in to your account</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close login form">
            ×
          </button>
        </header>
        <form className="signup-form" onSubmit={handleSubmit}>
          <button className="btn btn-secondary btn-google" type="button">
            <span>Sign in with Google</span>
          </button>
          <div className="divider">
            <span>or</span>
          </div>
          <label>
            Email
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required 
            />
          </label>
          <label>
            Password
            <input 
              type="password" 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              minLength="6"
              required 
            />
          </label>
          <button className="btn btn-primary" type="submit">Sign in</button>
          <p className="auth-switch">
            New here?
            <button type="button" onClick={onSwitchToSignup}>Create account</button>
          </p>
          {feedback && <p className="form-feedback form-success">{feedback}</p>}
        </form>
      </article>
    </section>
  )
}
