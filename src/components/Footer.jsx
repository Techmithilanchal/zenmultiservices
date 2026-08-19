import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col footer-col-brand">
            <Link to="/" className="footer-brand">
              <img src="/zen-logo.png" alt="Zen Multi Services Logo" className="footer-logo-img" />
              <span className="footer-brand-title">ZEN MULTI SERVICES</span>
            </Link>
            <p className="footer-desc">
              Leading electrical supplier &amp; project installer specializing in High Mast Lighting, Octagonal Poles, Solar Lighting &amp; Heavy Duty Wires across Pan India.
            </p>
            <div className="footer-contact-snippets">
              <p>📞 <a href="tel:7903243107">7903243107</a></p>
              <p>✉️ <a href="mailto:zenmultiservicesmurz@gmail.com">zenmultiservicesmurz@gmail.com</a></p>
              <p>📍 Muzaffarpur, Bihar, India</p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-nav">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/product">Products</Link></li>
              <li><Link to="/project">Projects</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Specializations Column */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Offerings</h4>
            <ul className="footer-nav">
              <li><Link to="/product/highmast">High Mast Systems</Link></li>
              <li><Link to="/product/poles">Octagonal Poles</Link></li>
              <li><Link to="/product/solar">Solar Street Lights</Link></li>
              <li><Link to="/product/led">LED Lights</Link></li>
              <li><Link to="/product/wires">Wires &amp; Cables</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Zen Multi Services. All Rights Reserved.
          </p>
          <div className="footer-credit">
            <span>Powered by </span>
            <a 
              href="https://techmithilanchal.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="credit-link"
            >
              Tech Mithilanchal
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
