import { useState } from 'react'
import SEO from '../components/SEO.jsx'
import philipsLogo from '../assets/philips-logo.jpeg'
import ushaLogo from '../assets/usha-logo.jpg'
import cromptonLogo from '../assets/crompton-logo.png'
import orientLogo from '../assets/orient-logo.png'
import panasonicLogo from '../assets/panasonic-logo.png'
import keiLogo from '../assets/kei-logo.webp'
import transrailLogo from '../assets/transrail-logo.webp'
import highway from '../assets/highway.jpeg'
import stadium from '../assets/stadium.jpeg'
import industrial from '../assets/industrial.jpeg'
import custom from '../assets/custom-highway.jpeg'
import heroImg from '../assets/hero.png'

const GALLERY = [
  { src: heroImg, alt: 'Zen Installations' },
  { src: highway, alt: 'Highway Lighting' },
  { src: stadium, alt: 'Stadium Lighting' },
  { src: industrial, alt: 'Industrial Installations' },
  { src: custom, alt: 'Custom Project' }
]

export default function About() {
  const [openIndex, setOpenIndex] = useState(-1)

  function openGallery(idx) {
    setOpenIndex(idx)
  }

  function closeGallery() {
    setOpenIndex(-1)
  }

  function prev() {
    setOpenIndex((i) => (i <= 0 ? GALLERY.length - 1 : i - 1))
  }

  function next() {
    setOpenIndex((i) => (i >= GALLERY.length - 1 ? 0 : i + 1))
  }

  return (
    <main>
      <SEO
        title="About Us - Leading Electrical & Highmast Supplier"
        description="Learn about Zen Multi Services, our mission, experienced team, and authorized brand partnerships with Philips, Usha, Crompton, Orient, Panasonic, KEI, and Transrail in Bihar & Jharkhand."
        keywords="About Zen Multi Services, Electrical Contractor Muzaffarpur, Philips Partner Bihar, High Mast Pole Supplier"
        canonicalPath="/about"
      />

      <section className="section">
        <div className="section-header">
          <h2>About Zen Multi Services</h2>
          <p className="muted">We deliver end-to-end supply and installation for electrical and lighting systems across Bihar and Jharkhand.</p>
        </div>

        <div className="grid grid-3" style={{ alignItems: 'start', gap: 24 }}>
          <div className="card" style={{ textAlign: 'left' }}>
            <h3>Our Mission</h3>
            <p className="muted">Provide robust, reliable lighting and electrical infrastructure that stands the test of time. We focus on safety, efficiency and long-term support.</p>
          </div>
          <div className="card" style={{ textAlign: 'left' }}>
            <h3>Our Team</h3>
            <p className="muted">Experienced engineers, field technicians and project managers who handle everything from planning to handover.</p>
          </div>
          <div className="card" style={{ textAlign: 'left' }}>
            <h3>Why Choose Us</h3>
            <p className="muted">Local expertise, trusted brand partnerships, and a track record of on-time project delivery across highways, stadia and industrial sites.</p>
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

      <section className="section">
        <div className="section-header">
          <h2>Project Gallery</h2>
          <p className="muted">Selected installations and completed projects — click to enlarge.</p>
        </div>

        <div className="gallery">
          {GALLERY.map((g, idx) => (
            <button key={g.src} className="gallery-item" onClick={() => openGallery(idx)}>
              <img src={g.src} alt={g.alt} />
              <div className="gallery-caption">{g.alt}</div>
            </button>
          ))}
        </div>

        {openIndex >= 0 && (
          <div className="lightbox" onClick={closeGallery}>
            <button className="lightbox-close" onClick={closeGallery}>✕</button>
            <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); prev(); }}>&lt;</button>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <img src={GALLERY[openIndex].src} alt={GALLERY[openIndex].alt} />
              <div className="lightbox-caption">{GALLERY[openIndex].alt}</div>
            </div>
            <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); next(); }}>&gt;</button>
          </div>
        )}
      </section>
    </main>
  )
}
