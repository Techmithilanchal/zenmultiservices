import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SEO from '../components/SEO.jsx'
import ImageSlider from '../components/ImageSlider.jsx'

// Real Highway Lighting Project Images
import highway1 from '../assets/highway-lighting-1.jpeg'
import highway2 from '../assets/highway-lighting-2.jpeg'
import highway3 from '../assets/highway-lighting-3.jpeg'
import highway4 from '../assets/highway-lighting-4.jpeg'

// Real Stadium Lighting Project Images
import stadium1 from '../assets/stadium-lighting-1.jpeg'
import stadium2 from '../assets/stadium-lighting-2.jpeg'
import stadium3 from '../assets/stadium-lighting-3.jpeg'
import stadium4 from '../assets/stadium-lighting-4.jpeg'
import stadium5 from '../assets/stadium-lighting-5.jpeg'
import stadium6 from '../assets/stadium-lighting-6.jpeg'

// Real Industrial Installation Project Images
import industrial1 from '../assets/industrial-lighting-1.jpeg'
import industrial2 from '../assets/industrial-lighting-2.jpeg'
import industrial3 from '../assets/industrial-lighting-3.jpeg'
import industrial4 from '../assets/industrial-lighting-4.jpeg'
import industrial5 from '../assets/industrial-lighting-5.jpeg'

const PROJECTS = {
  'highway': {
    name: 'Highway Lighting',
    image: highway1,
    subtitle: 'High-mast & octagonal pole systems engineered for expressways & national corridors.',
    description: 'Long spans, high-efficiency luminaires and robust pole systems for highways and expressways.',
    overview: 'Our highway lighting solutions are engineered to meet the highest safety and efficiency standards. We provide comprehensive installations that improve visibility and road safety while minimizing energy consumption.',
    details: [
      'Complete design and engineering for highway corridors',
      'Energy-efficient LED luminaires with adaptive dimming',
      'Robust octagonal and high-mast pole systems',
      'Advanced control systems for smart operations',
      'Installation and commissioning support',
      'Maintenance and lifecycle management services'
    ],
    benefits: [
      'Enhanced road safety and visibility during night travel',
      'Reduced energy consumption by 60-70% via smart LED drivers',
      'Lower maintenance costs due to IP66/IK10 luminaire durability',
      'Environmental compliance and carbon footprint reduction',
      'Weather-resistant, hot-dip galvanized corrosion-proof poles'
    ],
    stats: {
      'Total Coverage': '500+ km',
      'Project Duration': '6-12 months',
      'Lighting Span': '30-50m',
      'System Uptime': '99.5%+',
      'Average ROI': '3-4 years'
    },
    gallery: [highway1, highway2, highway3, highway4]
  },
  'stadium': {
    name: 'Stadium Lighting',
    image: stadium1,
    subtitle: 'Broadcast-compliant high-lux illumination for arenas & sports complexes.',
    description: 'High-performance lighting tailored to sports venues and large open-air arenas.',
    overview: 'Stadium lighting requires precision, reliability, and exceptional performance. Our solutions deliver broadcast-quality illumination for sports events, concerts, and large gatherings with complete control and flexibility.',
    details: [
      'Professional-grade lighting for HDTV broadcast standards',
      'Even illumination across entire playing area with minimal glare',
      'Programmable color and intensity controls for light shows',
      'Real-time monitoring and remote management',
      'Temporary and permanent installation options',
      'Expert consultation on lighting design and lux layout'
    ],
    benefits: [
      'Broadcast-ready lighting quality meeting international specs',
      'Dynamic programming for multi-sport and entertainment events',
      'Reduced glare and optimized player performance',
      'Instantaneous emergency lighting backup systems',
      'Scalable solutions for venues from 5k to 100k+ capacity'
    ],
    stats: {
      'Venues Delivered': '50+ Sites',
      'Spectator Range': '100,000+',
      'Field Lux Level': '1000+ Lux',
      'Control System': 'Automated AI',
      'Support Level': '24/7 Field Tech'
    },
    gallery: [stadium1, stadium2, stadium3, stadium4, stadium5, stadium6]
  },
  'industrial': {
    name: 'Industrial Installations',
    image: industrial1,
    subtitle: 'Heavy-duty electrical infrastructure & turnkey distribution for industrial plants.',
    description: 'Safe and code-compliant electrical systems for factories and industrial sites.',
    overview: 'Industrial installations demand strict adherence to safety codes and operational efficiency. We provide comprehensive electrical and lighting solutions designed for demanding industrial environments.',
    details: [
      'IS-Code compliant heavy electrical distribution & wiring',
      'Heavy-duty switches, control panels, and protection gear',
      'High-bay industrial LED lighting for warehouses & plants',
      'Safety systems and emergency backup generator links',
      'Custom sub-station & transformer configurations',
      'Ongoing maintenance and preventive audit contracts'
    ],
    benefits: [
      'Full compliance with Indian Electrical Rules (IS Standards)',
      'Enhanced worker safety and operational visibility',
      'Reduced downtime via high-durability protection gear',
      'Optimized power factor and lower energy costs',
      'Professional technical support with certified engineers'
    ],
    stats: {
      'Plant Projects': '100+ Facilities',
      'Facility Types': 'Manufacturing',
      'Floor Coverage': '50,000+ sq ft',
      'Code Compliance': '100% Certified',
      'Service Network': 'Pan-India'
    },
    gallery: [industrial1, industrial2, industrial3, industrial4, industrial5]
  }
}

export default function ProjectDetail() {
  const { projectId } = useParams()
  const [project, setProject] = useState(null)

  useEffect(() => {
    const projectData = PROJECTS[projectId]
    if (projectData) {
      setProject(projectData)
    }
  }, [projectId])

  if (!project) {
    return (
      <main>
        <SEO title="Project Not Found" description="The requested project details could not be found." />
        <section className="hero">
          <div className="hero-overlay" />
          <div className="hero-content">
            <h1 className="hero-title">Project Case Study Not Found</h1>
            <p className="hero-text">The case study you are looking for is unavailable or has been relocated.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/project">Back to Projects</Link>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="project-detail-page">
      <SEO
        title={`${project.name} - Infrastructure Case Study`}
        description={`${project.overview} Portfolio case study by Zen Multi Services.`}
        keywords={`${project.name}, Electrical Installation Case Study, High Mast Supplier Pan India, Zen Multi Services`}
        canonicalPath={`/project/${projectId}`}
      />

      {/* Hero Header */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-subtitle">⚡ INFRASTRUCTURE CASE STUDY</p>
          <h1 className="hero-title">{project.name}</h1>
          <p className="hero-text">{project.subtitle}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">
              Request Turnkey Proposal
            </Link>
            <Link className="btn btn-outline" to="/project">
              ← Back to Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Main Showcase Section */}
      <section className="section">
        <div className="project-detail-layout">
          <div className="project-media-box">
            <ImageSlider images={project.gallery} />
          </div>

          <div className="project-overview-card">
            <div className="project-detail-badge">
              <span>●</span> Turnkey Solution
            </div>
            <h2>Project Overview</h2>
            <p>{project.overview}</p>

            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1a2c', marginBottom: 16 }}>
              Scope of Engineering &amp; Supply
            </h3>

            <ul className="project-features-list">
              {project.details.map((detail, idx) => (
                <li key={idx} className="project-feature-item">
                  <div className="feature-check-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <div className="project-meta-pills">
              <span className="meta-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                IS Code Certified
              </span>
              <span className="meta-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5">
                  <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"></path>
                </svg>
                Pan-India Delivery
              </span>
              <span className="meta-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                24/7 Field Tech
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Advantages / Benefits */}
      <section className="section" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid rgba(15,23,42,0.05)', borderBottom: '1px solid rgba(15,23,42,0.05)' }}>
        <div className="section-header">
          <h2>Core Advantages &amp; Impact</h2>
          <p className="muted">Key operational, safety, and economic benefits delivered by our infrastructure systems.</p>
        </div>

        <div className="project-benefits-grid">
          {project.benefits.map((benefit, idx) => (
            <div key={idx} className="benefit-card">
              <div className="benefit-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
              </div>
              <p>{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* KPI / Metrics Section */}
      <section className="section">
        <div className="section-header">
          <h2>Project Specifications &amp; Key Metrics</h2>
          <p className="muted">Quantitative benchmarks achieved across past project deployments.</p>
        </div>

        <div className="project-kpi-grid">
          {Object.entries(project.stats).map(([key, value]) => (
            <div key={key} className="kpi-card">
              <div className="kpi-val">{value}</div>
              <div className="kpi-label">{key}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="section">
        <div className="project-cta-banner">
          <h2>Ready to Execute Your Next Project?</h2>
          <p>Contact our senior engineering team today for technical consultation, lux layout calculation, and a comprehensive tender estimate.</p>
          <div className="project-cta-actions">
            <Link className="btn btn-primary" to="/contact">
              Get Project Quote
            </Link>
            <a className="btn btn-outline" href="tel:7903243107" style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.3)' }}>
              📞 Call: 7903243107
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
