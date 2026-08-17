import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <div>
          <h4>Zen Multi Services</h4>
          <p>© 2026 Zen Multi Services. All Rights Reserved.</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted, #6b7280)', marginTop: '4px' }}>
            Muzaffarpur, Bihar | Serving Bihar & Jharkhand
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/product">Products</Link>
            </li>
            <li>
              <Link to="/project">Projects</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">Sitemap</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
