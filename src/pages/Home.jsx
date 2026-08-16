import led from '../assets/led.png';
import wires from '../assets/wires.png';
import switches from '../assets/switches.png';
import highmast from '../assets/highmast.png';
import octagonal from '../assets/octagonal.png';
import solar from '../assets/solar.png';
import decorative from '../assets/decorative.png';
import street from '../assets/street.png';
import highway from '../assets/highway.jpeg';
import stadium from '../assets/stadium.jpeg';
import industrial from '../assets/industrial.jpeg';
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
    const email = form.get('email') || '';
    const phone = form.get('phone') || '';
    const message = form.get('message') || '';

    const text = `Hello,\n\nI would like to inquire about your services.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;
    const businessNumber = '917903243107';
    const url = `https://wa.me/${businessNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-subtitle">High Mast Lighting &amp; Electrical</p>
          <h1 className="hero-title">
            Electrical Supplier & <span> Installation  Solutions</span>
          </h1>
          <p className="hero-text">Supply • Installation • Project Support</p>
          <p className="hero-area">Service Area: Bihar • Jharkhand</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/contact">
              Contact Us
            </a>
            <a className="btn btn-outline" href="/product">
              View Products
            </a>
          </div>
        </div>
      </section>

      <section className="section section-products " >
        <div className="section-header">
          <h2>Products</h2>
          <p>Our Comprehensive Electrical Product Range</p>
        </div>
        <div className="products-grid">
          <article className="product-card">
            <div className="product-media"><img src={led} alt="LED Lights" /></div>
            <div className="product-body">
              <h3>LED Lights</h3>
              <p>Energy-efficient LED modules for highways, streets and stadiums.</p>
              <a className="btn btn-outline" href="/product">View</a>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={wires} alt="Electrical Wires & Cables" /></div>
            <div className="product-body">
              <h3>Wires &amp; Cables</h3>
              <p>Industrial-grade wiring solutions for safe power distribution.</p>
              <a className="btn btn-outline" href="/product">View</a>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={switches} alt="Switches" /></div>
            <div className="product-body">
              <h3>Switches</h3>
              <p>Durable switches and control gear for residential and commercial use.</p>
              <a className="btn btn-outline" href="/product">View</a>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={highmast} alt="High Mast Lighting Systems" /></div>
            <div className="product-body">
              <h3>High Mast Systems</h3>
              <p>Robust high mast poles and fixtures for large-area illumination.</p>
              <a className="btn btn-outline" href="/product">View</a>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={octagonal} alt="Octagonal Poles" /></div>
            <div className="product-body">
              <h3>Octagonal Poles</h3>
              <p>Corrosion-resistant poles built to engineering standards.</p>
              <a className="btn btn-outline" href="/product">View</a>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={solar} alt="Solar Street Lights" /></div>
            <div className="product-body">
              <h3>Solar Street Lights</h3>
              <p>Self-contained solar luminaires for remote and off-grid areas.</p>
              <a className="btn btn-outline" href="/product">View</a>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={decorative} alt="Decorative Lighting Poles" /></div>
            <div className="product-body">
              <h3>Decorative Poles</h3>
              <p>Stylish lighting poles for parks, promenades and civic spaces.</p>
              <a className="btn btn-outline" href="/product">View</a>
            </div>
          </article>

          <article className="product-card">
            <div className="product-media"><img src={street} alt="Street Lighting Systems" /></div>
            <div className="product-body">
              <h3>Street Lighting</h3>
              <p>Complete street lighting systems with control options.</p>
              <a className="btn btn-outline" href="/product">View</a>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-projects">
        <div className="section-header">
          <h2>Projects</h2>
          <p>Showcasing Our Expertise</p>
        </div>
        <div className="grid grid-3">
          <div className="project">
            <div className="project-media"><img src={highway} alt="Highway Lighting" /></div>
            <h3>Highway Lighting</h3>
          </div>
          <div className="project">
            <div className="project-media"><img src={stadium} alt="Stadium Lighting" /></div>
            <h3>Stadium Lighting</h3>
          </div>
          <div className="project">
            <div className="project-media"><img src={industrial} alt="Industrial Installations" /></div>
            <h3>Industrial Installations</h3>
          </div>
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

      <section className="section section-contact">
        <div className="section-header">
          <h2>Contact</h2>
        </div>
        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleWhatsAppSubmit}>
            <label>
              Your Name
              <input type="text" name="name" placeholder="Your Name" required />
            </label>
            <label>
              Your Email
              <input type="email" name="email" placeholder="Your Email" />
            </label>
            <label>
              Your Phone
              <input type="tel" name="phone" placeholder="Your Phone (required)" required />
            </label>
            <label>
              Your Message
              <textarea name="message" placeholder="Your Message" rows={5} />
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
                    title="Zen Multi Services Location"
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
  )
}
