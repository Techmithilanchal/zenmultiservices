import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'
import FeaturedProjects from '../components/FeaturedProjects.jsx'
import philipsLogo from '../assets/philips-logo.jpeg'
import ushaLogo from '../assets/usha-logo.jpg'
import cromptonLogo from '../assets/crompton-logo.png'
import orientLogo from '../assets/orient-logo.png'
import panasonicLogo from '../assets/panasonic-logo.png'
import keiLogo from '../assets/kei-logo.webp'
import transrailLogo from '../assets/transrail-logo.webp'

export default function About() {
  return (
    <main>
      <SEO
        title="About Us - Leading Electrical & Highmast Supplier"
        description="Learn about Zen Multi Services, our mission, experienced team, and authorized brand partnerships with Philips, Usha, Crompton, Orient, Panasonic, KEI, and Transrail across Pan India."
        keywords="About Zen Multi Services, Electrical Contractor Pan India, Philips Partner, High Mast Pole Supplier"
        canonicalPath="/about"
      />

      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-subtitle">ABOUT ZEN MULTI SERVICES</p>
          <h1 className="hero-title">
            Pioneering Electrical &amp; <span>Lighting Infrastructure</span>
          </h1>
          <p className="hero-text">End-to-end supply and installation for electrical and lighting systems across Pan India.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">
              Contact Our Team
            </Link>
            <a className="btn btn-outline" href="#about-info">
              Learn More
            </a>
          </div>
        </div>
      </section>

      <section id="about-info" className="section">
        <div className="section-header">
          <h2>Who We Are</h2>
          <p className="muted">Delivering excellence in power distribution, high mast pole installations, and solar lighting solutions.</p>
        </div>

        <div className="grid grid-3" style={{ alignItems: 'stretch', gap: 28 }}>
          <article className="feature-card">
            <div className="feature-icon-wrapper">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <circle cx="12" cy="12" r="2"></circle>
              </svg>
            </div>
            <h3>Our Mission</h3>
            <p>Provide robust, reliable lighting and electrical infrastructure that stands the test of time with safety, efficiency and long-term support.</p>
            <div className="feature-tags">
              <span className="feature-tag">✓ Safety First</span>
              <span className="feature-tag">✓ Maximum Efficiency</span>
              <span className="feature-tag">✓ Lifetime Support</span>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-icon-wrapper">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3>Our Team</h3>
            <p>Experienced engineers, field technicians and project managers who handle everything seamlessly from planning to final handover.</p>
            <div className="feature-tags">
              <span className="feature-tag">✓ Certified Engineers</span>
              <span className="feature-tag">✓ Field Specialists</span>
              <span className="feature-tag">✓ Turnkey Delivery</span>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-icon-wrapper">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
            </div>
            <h3>Why Choose Us</h3>
            <p>Local expertise, authorized brand partnerships, and a proven track record of on-time project execution across highways, stadia and industrial sites.</p>
            <div className="feature-tags">
              <span className="feature-tag">✓ Genuine Brands</span>
              <span className="feature-tag">✓ On-Time Handover</span>
              <span className="feature-tag">✓ Pan-India Service</span>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-brands">
        <div className="section-header">
          <h2>Authorized Brands We Partner With</h2>
        </div>
        <div className="brands">
          <div className="brand">
            <img src={philipsLogo} alt="PHILIPS" />
          </div>
          <div className="brand">
            <img src={ushaLogo} alt="USHA" />
          </div>
          <div className="brand">
            <img src={cromptonLogo} alt="Crompton" />
          </div>
          <div className="brand">
            <img src={orientLogo} alt="orient" />
          </div>
          <div className="brand">
            <img src={panasonicLogo} alt="Panasonic" />
          </div>
          <div className="brand">
            <img src={keiLogo} alt="KEI" />
          </div>
          <div className="brand">
            <img src={transrailLogo} alt="Transrail" />
          </div>
        </div>
      </section>

      <FeaturedProjects />
    </main>
  )
}
