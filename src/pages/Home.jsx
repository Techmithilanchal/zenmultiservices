import { Link } from 'react-router-dom';
import SEO from '../components/SEO.jsx';
import FeaturedProjects from '../components/FeaturedProjects.jsx';
import led from '../assets/led.png';
import wires from '../assets/wires.png';
import switches from '../assets/switches.png';
import highmast from '../assets/highmast.png';
import octagonal from '../assets/octagonal.png';
import solar from '../assets/solar.png';
import decorative from '../assets/decorative.png';
import street from '../assets/street.png';
import philipsLogo from '../assets/philips-logo.jpeg';
import ushaLogo from '../assets/usha-logo.jpg';
import cromptonLogo from '../assets/crompton-logo.png';
import orientLogo from '../assets/orient-logo.png';
import panasonicLogo from '../assets/panasonic-logo.png';
import keiLogo from '../assets/kei-logo.webp';
import transrailLogo from '../assets/transrail-logo.webp';

export default function Home() {
  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get('name') || '';
    const message = form.get('message') || '';

    const text = `Hello,\n\nI would like to inquire about your services.\n\nName: ${name}\n\nMessage:\n${message}`;
    const businessNumber = '917903243107';
    const url = `https://wa.me/${businessNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <main className="home">
      <SEO
        title="High Mast Poles, Octagonal Poles & Solar Lighting Solutions"
        description="Zen Multi Services is a leading electrical supplier and project installer specializing in High Mast Lighting, Octagonal Poles, Solar Street Lights, and Heavy Duty Wires & Cables across Pan India."
        keywords="High Mast Poles, Octagonal Lighting Poles, Solar Street Lights, Industrial Electrical Supplier, Pan India Projects, Zen Multi Services"
        canonicalPath="/"
      />

      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-subtitle">High Mast Lighting &amp; Electrical</p>
          <h1 className="hero-title">
            Electrical Supplier & <span> Installation Solutions</span>
          </h1>
          <p className="hero-text">Supply • Installation • Project Support</p>
          <p className="hero-area">🌐 Service Area: Pan-India Coverage</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">
              Contact Us
            </Link>
            <Link className="btn btn-outline" to="/product">
              View Products
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-products">
        <div className="section-header">
          <h2>Products</h2>
          <p>Our Comprehensive Electrical Product Range</p>
        </div>
        <div className="products-grid">
          <article className="product-card">
            <div className="product-media"><img src={led} alt="LED Lights - Zen Multi Services" /></div>
            <div className="product-body">
              <h3>LED Lights</h3>
              <p>Energy-efficient LED modules for highways, streets and stadiums.</p>
              <Link className="btn-project-action" to="/product/led">
                <span>View Details</span>
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={wires} alt="Electrical Wires & Cables" /></div>
            <div className="product-body">
              <h3>Wires &amp; Cables</h3>
              <p>Industrial-grade wiring solutions for safe power distribution.</p>
              <Link className="btn-project-action" to="/product/wires">
                <span>View Details</span>
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={switches} alt="Electrical Switches & Control Gear" /></div>
            <div className="product-body">
              <h3>Switches</h3>
              <p>Durable switches and control gear for residential and commercial use.</p>
              <Link className="btn-project-action" to="/product/switches">
                <span>View Details</span>
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={highmast} alt="High Mast Lighting Systems" /></div>
            <div className="product-body">
              <h3>High Mast Systems</h3>
              <p>Robust high mast poles and fixtures for large-area illumination.</p>
              <Link className="btn-project-action" to="/product/highmast">
                <span>View Details</span>
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={octagonal} alt="Octagonal Poles" /></div>
            <div className="product-body">
              <h3>Octagonal Poles</h3>
              <p>Corrosion-resistant poles built to engineering standards.</p>
              <Link className="btn-project-action" to="/product/poles">
                <span>View Details</span>
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={solar} alt="Solar Street Lights" /></div>
            <div className="product-body">
              <h3>Solar Street Lights</h3>
              <p>Self-contained solar luminaires for remote and off-grid areas.</p>
              <Link className="btn-project-action" to="/product/solar">
                <span>View Details</span>
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={decorative} alt="Decorative Lighting Poles" /></div>
            <div className="product-body">
              <h3>Decorative Poles</h3>
              <p>Stylish lighting poles for parks, promenades and civic spaces.</p>
              <Link className="btn-project-action" to="/product/decorative">
                <span>View Details</span>
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={street} alt="Street Lighting Systems" /></div>
            <div className="product-body">
              <h3>Street Lighting</h3>
              <p>Complete street lighting systems with control options.</p>
              <Link className="btn-project-action" to="/product/street">
                <span>View Details</span>
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </article>
        </div>
      </section>

      <FeaturedProjects title="Projects" subtitle="Showcasing Our Expertise" />

      <section className="section section-brands">
        <div className="section-header">
          <h2>Authorized Brands We Partner With</h2>
        </div>
        <div className="brands">
          <div className="brand">
            <img src={philipsLogo} alt="PHILIPS Authorized Partner" />
          </div>
          <div className="brand">
            <img src={ushaLogo} alt="USHA Authorized Partner" />
          </div>
          <div className="brand">
            <img src={cromptonLogo} alt="Crompton Partner" />
          </div>
          <div className="brand">
            <img src={orientLogo} alt="Orient Partner" />
          </div>
          <div className="brand">
            <img src={panasonicLogo} alt="Panasonic Partner" />
          </div>
          <div className="brand">
            <img src={keiLogo} alt="KEI Cables Partner" />
          </div>
          <div className="brand">
            <img src={transrailLogo} alt="Transrail Partner" />
          </div>
        </div>
      </section>

      <section className="section section-contact">
        <div className="section-header">
          <h2>Contact Us</h2>
        </div>
        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleWhatsAppSubmit}>
            <label>
              Your Name
              <input type="text" name="name" placeholder="Your Name" required />
            </label>
            <label>
              Your Message
              <textarea name="message" placeholder="Your Message" rows={5} required />
            </label>
            <button className="btn btn-primary" type="submit">
              Message via WhatsApp
            </button>
            <p style={{ marginTop: 8, fontSize: '0.9rem', color: '#475569' }}>
              This will open WhatsApp with your message pre-filled.
            </p>
          </form>
          <div className="contact-info">
            <div className="contact-item">
              <strong>GET IN TOUCH</strong>
            </div>
            <div className="contact-item">
              <span>📞</span>
              <span>7903243107</span>
            </div>
            <div className="contact-item">
              <span>✉️</span>
              <span>zenmultiservicesmurz@gmail.com</span>
            </div>
            <div className="contact-item">
              <span>📍</span>
              <span>Muzaffarpur, Bihar</span>
            </div>
            <div className="contact-location">
              <strong>Our Location</strong>
              <p>Muzaffarpur, Bihar, India</p>
              <div className="contact-map">
                <iframe
                  title="Zen Multi Services Location Map"
                  src="https://www.google.com/maps?q=26.1202509,85.3639968&z=17&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                className="btn btn-outline"
                href="https://www.google.com/maps/place/ZEN+MULTISERVICES/@26.1202509,85.3639968,17z/data=!3m1!4b1!4m6!3m5!1s0x39ed1140a4cfa697:0x2b345281751ec914!8m2!3d26.1202509!4d85.3639968"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: 8, display: 'inline-block' }}
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
