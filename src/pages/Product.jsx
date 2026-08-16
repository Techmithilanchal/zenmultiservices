import { useEffect, useState } from 'react'
import led from '../assets/led.png'
import wires from '../assets/wires.png'
import switches from '../assets/switches.png'
import highmast from '../assets/highmast.png'
import octagonal from '../assets/octagonal.png'
import solar from '../assets/solar.png'
import decorative from '../assets/decorative.png'
import street from '../assets/street.png'

const CATEGORIES = ['All', 'LED', 'Poles', 'Wires', 'Switches', 'Solar']

export default function Product() {
  const [addedItems, setAddedItems] = useState([])

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('zen_enquiry') || '[]')
      setAddedItems(Array.isArray(saved) ? saved : [])
    } catch (e) {
      setAddedItems([])
    }
  }, [])

  function addToEnquiry(name) {
    try {
      const raw = localStorage.getItem('zen_enquiry') || '[]'
      let list = JSON.parse(raw)
      if (!Array.isArray(list)) list = []
      // avoid duplicates
      if (!list.includes(name)) list.push(name)
      localStorage.setItem('zen_enquiry', JSON.stringify(list))
      setAddedItems(list)
    } catch (e) {
      localStorage.setItem('zen_enquiry', JSON.stringify([name]))
      setAddedItems([name])
    }
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-subtitle">Products</p>
          <h1 className="hero-title">Quality Lighting & Electrical Equipment</h1>
          <p className="hero-text">Explore our curated selection of professional-grade products for highways, streets and industrial projects.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#products">Browse Products</a>
            <a className="btn btn-outline" href="/contact">Request Quote</a>
          </div>
        </div>
      </section>

      <section id="products" className="section section-products">
        <div className="section-header">
          <h2>Our Products</h2>
          <p>Hand-picked, tested and approved components for long-lasting installations.</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <div className="chips" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', maxWidth: 780 }}>
            {CATEGORIES.map((c) => (
              <button key={c} className={`btn ${c === 'All' ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '8px 14px' }}>{c}</button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          <article className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="product-media"><img src={led} alt="LED Lights" /></div>
            <div className="product-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
              <h3>LED Lights</h3>
              <p>High-efficiency LED modules for highways, streets and stadiums with long lifetime and low maintenance.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  className="btn btn-primary"
                  onClick={() => addToEnquiry('LED Lights')}
                >
                  {addedItems.includes('LED Lights') ? 'Added' : 'Enquire'}
                </button>
                <a className="btn btn-outline" href="/product/led">View</a>
              </div>
            </div>
          </article>

          <article className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="product-media"><img src={wires} alt="Electrical Wires & Cables" /></div>
            <div className="product-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
              <h3>Wires &amp; Cables</h3>
              <p>Industrial-grade wiring solutions with superior insulation and safety certifications.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  className="btn btn-primary"
                  onClick={() => addToEnquiry('Wires & Cables')}
                >
                  {addedItems.includes('Wires & Cables') ? 'Added' : 'Enquire'}
                </button>
                <a className="btn btn-outline" href="/product/wires">View</a>
              </div>
            </div>
          </article>

          <article className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="product-media"><img src={switches} alt="Switches" /></div>
            <div className="product-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
              <h3>Switches</h3>
              <p>Durable control gear and modular switches for commercial and residential projects.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  className="btn btn-primary"
                  onClick={() => addToEnquiry('Switches')}
                >
                  {addedItems.includes('Switches') ? 'Added' : 'Enquire'}
                </button>
                <a className="btn btn-outline" href="/product/switches">View</a>
              </div>
            </div>
          </article>

          <article className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="product-media"><img src={highmast} alt="High Mast Lighting Systems" /></div>
            <div className="product-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
              <h3>High Mast Systems</h3>
              <p>Engineered high mast poles and fixtures for large-area illumination projects.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  className="btn btn-primary"
                  onClick={() => addToEnquiry('High Mast Systems')}
                >
                  {addedItems.includes('High Mast Systems') ? 'Added' : 'Enquire'}
                </button>
                <a className="btn btn-outline" href="/product/highmast">View</a>
              </div>
            </div>
          </article>

          <article className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="product-media"><img src={octagonal} alt="Octagonal Poles" /></div>
            <div className="product-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
              <h3>Octagonal Poles</h3>
              <p>Corrosion-resistant poles built to engineering standards for durability.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  className="btn btn-primary"
                  onClick={() => addToEnquiry('Octagonal Poles')}
                >
                  {addedItems.includes('Octagonal Poles') ? 'Added' : 'Enquire'}
                </button>
                <a className="btn btn-outline" href="/product/poles">View</a>
              </div>
            </div>
          </article>

          <article className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="product-media"><img src={solar} alt="Solar Street Lights" /></div>
            <div className="product-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
              <h3>Solar Street Lights</h3>
              <p>Reliable off-grid solar luminaires with integrated battery systems.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  className="btn btn-primary"
                  onClick={() => addToEnquiry('Solar Street Lights')}
                >
                  {addedItems.includes('Solar Street Lights') ? 'Added' : 'Enquire'}
                </button>
                <a className="btn btn-outline" href="/product/solar">View</a>
              </div>
            </div>
          </article>

          <article className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="product-media"><img src={decorative} alt="Decorative Lighting Poles" /></div>
            <div className="product-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
              <h3>Decorative Poles</h3>
              <p>Stylish poles for parks and public spaces to enhance aesthetics.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  className="btn btn-primary"
                  onClick={() => addToEnquiry('Decorative Poles')}
                >
                  {addedItems.includes('Decorative Poles') ? 'Added' : 'Enquire'}
                </button>
                <a className="btn btn-outline" href="/product/decorative">View</a>
              </div>
            </div>
          </article>

          <article className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="product-media"><img src={street} alt="Street Lighting Systems" /></div>
            <div className="product-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
              <h3>Street Lighting</h3>
              <p>Complete street lighting systems with control options for smart operations.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  className="btn btn-primary"
                  onClick={() => addToEnquiry('Street Lighting')}
                >
                  {addedItems.includes('Street Lighting') ? 'Added' : 'Enquire'}
                </button>
                <a className="btn btn-outline" href="/product/street">View</a>
              </div>
            </div>
          </article>
        </div>
        {/* floating enquiry shortcut */}
        <a className="enquiry-button" href="/contact">Enquiry ({addedItems.length})</a>
      </section>
    </main>
  )
}
