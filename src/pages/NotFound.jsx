import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main id="main-content">
      <section className="section is-visible" style={{ textAlign: 'center', padding: '4rem 2rem', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ maxWidth: '600px' }}>
          <h1 style={{ fontSize: '8rem', margin: '0', background: 'linear-gradient(135deg, #00d9ff, #ff6b9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            404
          </h1>
          <h2 style={{ fontSize: '2rem', marginTop: '1rem', marginBottom: '1rem' }}>Page Not Found</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--clr-muted)', marginBottom: '2rem' }}>
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">
              🏠 Go Home
            </Link>
            <Link to="/journeys" className="btn btn-secondary">
              ✈️ Explore Journeys
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

