import { useParams, Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'
import led from '../assets/led.png'
import wires from '../assets/wires.png'
import switches from '../assets/switches.png'
import highmast from '../assets/highmast.png'
import octagonal from '../assets/octagonal.png'
import solar from '../assets/solar.png'
import decorative from '../assets/decorative.png'
import street from '../assets/street.png'

const PRODUCTS = {
  'led': {
    name: 'LED Lights',
    image: led,
    description: 'High-efficiency LED modules for highways, streets and stadiums with long lifetime and low maintenance.',
    details: [
      'Energy-efficient technology reducing power consumption by up to 70%',
      'Long lifespan of 50,000+ hours minimizing maintenance costs',
      'Available in various color temperatures (3000K, 4000K, 5700K)',
      'IP65 and IP67 rated for outdoor durability',
      'Superior light distribution with 0-100% dimming capability'
    ],
    specs: {
      'Power Range': '50W - 400W',
      'Color Temperature': '3000K - 5700K',
      'CRI': '> 70 Ra',
      'Lumens': '5000 - 50000 lm',
      'Warranty': '5 years'
    }
  },
  'wires': {
    name: 'Wires & Cables',
    image: wires,
    description: 'Industrial-grade wiring solutions with superior insulation and safety certifications.',
    details: [
      'Heavy-duty PVC and XLPE insulation for extreme conditions',
      'VFD compatible cables for motor applications',
      'Low smoke halogen-free options available',
      'Temperature rated from -20°C to +90°C',
      'Certified to IEC 60227 and IS 694 standards'
    ],
    specs: {
      'Conductor Size': '1 sq.mm - 400 sq.mm',
      'Insulation': 'PVC, XLPE',
      'Voltage Rating': 'Up to 1100V',
      'Temperature Rating': '-20°C to +90°C',
      'Certifications': 'IEC 60227, IS 694'
    }
  },
  'switches': {
    name: 'Switches',
    image: switches,
    description: 'Durable control gear and modular switches for commercial and residential projects.',
    details: [
      'Heavy-duty modular switches with 6A/10A/16A ratings',
      'Universal mounting on standard boxes',
      'Corrosion-resistant brass and plastic housing',
      'Emergency switches for safety applications',
      'Wide color and design variations available'
    ],
    specs: {
      'Ratings': '6A/10A/16A @ 250V',
      'Type': 'Modular and conventional',
      'Material': 'Brass, Plastic',
      'Temperature Range': '-10°C to +50°C',
      'Standards': 'IS 1293, IEC 60669'
    }
  },
  'highmast': {
    name: 'High Mast Systems',
    image: highmast,
    description: 'Engineered high mast poles and fixtures for large-area illumination projects.',
    details: [
      'Heights ranging from 20m to 50m for large area coverage',
      'Advanced lowering mechanism for easy maintenance',
      'Multiple fixture mounting configurations',
      'Wind load calculations for all regions',
      'Hot-dip galvanized for maximum corrosion resistance'
    ],
    specs: {
      'Height Range': '20m - 50m',
      'Material': 'MS/SS with galvanized coating',
      'Fixture Capacity': '4 - 12 fixtures',
      'Wind Speed Rating': 'Up to 200 km/h',
      'Design Life': '30+ years'
    }
  },
  'poles': {
    name: 'Octagonal Poles',
    image: octagonal,
    description: 'Corrosion-resistant poles built to engineering standards for durability.',
    details: [
      'Hot-dip galvanized steel construction',
      'Octagonal shape for superior strength',
      'Available in 8m to 12m heights',
      'Earth pit design for quick installation',
      'Compliant with IRC:6-2014 standards'
    ],
    specs: {
      'Height Range': '8m - 12m',
      'Material': 'MS with galvanized coating',
      'Galvanization': 'Hot-dip (80-150 microns)',
      'Load Capacity': '150 kg - 300 kg at 1.5m',
      'Standards': 'IRC:6-2014, IS 875'
    }
  },
  'solar': {
    name: 'Solar Street Lights',
    image: solar,
    description: 'Reliable off-grid solar luminaires with integrated battery systems.',
    details: [
      'Integrated solar panel (20W - 100W) with optimal tilt angle',
      'LiFePO4 battery for extended lifespan (5000+ cycles)',
      'Motion sensor and dimming options',
      'All-in-one design for easy installation',
      'Works reliably in all weather conditions'
    ],
    specs: {
      'Solar Panel': '20W - 100W',
      'Battery Capacity': '25Ah - 100Ah',
      'LED Power': '30W - 50W',
      'Backup Days': '5-7 days',
      'Warranty': '3-5 years'
    }
  },
  'decorative': {
    name: 'Decorative Poles',
    image: decorative,
    description: 'Stylish poles for parks and public spaces to enhance aesthetics.',
    details: [
      'Elegant tapered design for modern aesthetics',
      'Available in powder-coated finishes (black, bronze, silver)',
      'Suitable for parks, gardens, and public spaces',
      'Lightweight aluminum or steel construction',
      'Easy customization with logos and branding'
    ],
    specs: {
      'Height Range': '3m - 8m',
      'Material': 'Aluminum or coated MS',
      'Finish Options': 'Powder coating in multiple colors',
      'Load Capacity': '50 kg - 150 kg',
      'Design Life': '15-20 years'
    }
  },
  'street': {
    name: 'Street Lighting',
    image: street,
    description: 'Complete street lighting systems with control options for smart operations.',
    details: [
      'NEMA certified photocell controls',
      'Smart dimming and scheduling options',
      'Integrated IoT monitoring for remote management',
      'Multiple fixture configurations',
      'Energy-efficient LED luminaires with DALI compatibility'
    ],
    specs: {
      'Control System': 'NEMA photocell, Smart controls',
      'Dimming': '0-100% programmable',
      'Monitoring': 'IoT enabled with cloud dashboard',
      'Fixture Types': 'LED, HPSV, MH compatible',
      'Communication': 'WiFi, Zigbee, LoRaWAN'
    }
  }
}

export default function ProductDetail() {
  const { productId } = useParams()
  const product = PRODUCTS[productId]

  if (!product) {
    return (
      <main>
        <SEO title="Product Not Found" description="The requested electrical product could not be found." />
        <section className="hero">
          <div className="hero-overlay" />
          <div className="hero-content">
            <h1 className="hero-title">Product Not Found</h1>
            <p className="hero-text">The product you're looking for doesn't exist.</p>
            <Link className="btn btn-primary" to="/product">Back to Products</Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main>
      <SEO
        title={`${product.name} - Specification & Supplier`}
        description={`${product.description} Supplied and installed by Zen Multi Services across Bihar & Jharkhand.`}
        keywords={`${product.name}, Zen Multi Services, Electrical Equipment Supplier, ${product.name} Specifications`}
        canonicalPath={`/product/${productId}`}
      />

      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-subtitle">Product Details</p>
          <h1 className="hero-title">{product.name}</h1>
          <p className="hero-text">{product.description}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">Request Quote</Link>
            <Link className="btn btn-outline" to="/product">Back to Products</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid grid-2" style={{ gap: '40px', alignItems: 'start' }}>
          <div>
            <img src={product.image} alt={product.name} style={{ width: '100%', maxWidth: '400px', borderRadius: '8px' }} />
          </div>
          <div>
            <h2 style={{ marginBottom: '20px' }}>{product.name}</h2>
            <p style={{ marginBottom: '30px', fontSize: '16px', lineHeight: '1.6' }}>{product.description}</p>
            
            <h3 style={{ marginBottom: '16px', marginTop: '30px' }}>Key Features</h3>
            <ul style={{ marginBottom: '30px', paddingLeft: '20px' }}>
              {product.details.map((detail, idx) => (
                <li key={idx} style={{ marginBottom: '10px', lineHeight: '1.6' }}>{detail}</li>
              ))}
            </ul>

            <Link className="btn btn-primary" to="/contact">Enquire Now</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--color-bg-secondary, #f8f8f8)' }}>
        <div className="section-header">
          <h2>Technical Specifications</h2>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {Object.entries(product.specs).map(([key, value]) => (
                <tr key={key} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 'bold', width: '30%' }}>{key}</td>
                  <td style={{ padding: '12px 16px' }}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Ready to Get Started?</h2>
          <p>Contact our team to discuss your specific requirements and get a customized quote.</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Link className="btn btn-primary" to="/contact" style={{ marginRight: '12px', marginBottom: '12px' }}>Request Quote</Link>
          <Link className="btn btn-outline" to="/product">View More Products</Link>
        </div>
      </section>
    </main>
  )
}
