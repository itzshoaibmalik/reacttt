import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div>
        <strong>BeyondTheHorizon</strong>
        <p>Bureau of Responsible Travel | Lic. 12345/067/068</p>
        <div className="social-share" style={{ marginTop: '1rem' }}>
          <a href="#" aria-label="Facebook" style={{ textDecoration: 'none', color: 'var(--clr-muted)' }}>📘</a>
          <a href="#" aria-label="Instagram" style={{ textDecoration: 'none', color: 'var(--clr-muted)' }}>📷</a>
          <a href="#" aria-label="Twitter" style={{ textDecoration: 'none', color: 'var(--clr-muted)' }}>🐦</a>
          <a href="#" aria-label="YouTube" style={{ textDecoration: 'none', color: 'var(--clr-muted)' }}>📺</a>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="footer-links">
          <Link to="/about">Studio</Link>
          <Link to="/journeys">Journeys</Link>
          <Link to="/blog">Blog</Link>
        </div>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>
      </div>
      <div>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
          All prices in Indian Rupees (₹)
        </p>
        <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
          &copy; {currentYear} BeyondTheHorizon. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
