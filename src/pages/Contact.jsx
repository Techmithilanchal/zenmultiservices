import { useEffect, useState } from 'react'
import SEO from '../components/SEO.jsx'

export default function Contact() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    try {
      const items = JSON.parse(localStorage.getItem('zen_enquiry') || '[]')
      if (Array.isArray(items) && items.length) {
        const listText = items.map((i, idx) => `${idx + 1}. ${i}`).join('\n')
        setMessage(`I am interested in the following products:\n\n${listText}\n\nPlease provide a quote and availability.`)
      }
    } catch (e) {
      // ignore
    }
  }, [])

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const name = form.get('name') || ''
    const body = message || (form.get('message') || '')

    const text = `Hello,\n\nI would like to inquire about your services.\n\nName: ${name}\n\nMessage:\n${body}`
    const businessNumber = '917903243107'
    const url = `https://wa.me/${businessNumber}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  function clearEnquiry() {
    localStorage.removeItem('zen_enquiry')
    setMessage('')
  }

  return (
    <main className="section section-contact">
      <SEO
        title="Contact Us - Zen Multi Services Muzaffarpur"
        description="Get in touch with Zen Multi Services for High Mast Pole quotes, Octagonal Poles, Solar Street Lighting, and Commercial Electrical Installation in Bihar & Jharkhand. Phone: 7903243107."
        keywords="Contact Zen Multi Services, Electrical Quotation Muzaffarpur, High Mast Pole Quote, Phone 7903243107"
        canonicalPath="/contact"
      />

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
            <textarea name="message" placeholder="Your Message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} required />
          </label>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button className="btn btn-primary" type="submit">
              Message via WhatsApp
            </button>
            <button type="button" className="btn btn-outline" onClick={clearEnquiry}>
              Clear Enquiry
            </button>
          </div>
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
            <span>🕒</span>
            <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
          </div>
          <div className="contact-item">
            <span>🔗</span>
            <span>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer">Facebook</a> · 
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer"> LinkedIn</a>
            </span>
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
    </main>
  )
}
