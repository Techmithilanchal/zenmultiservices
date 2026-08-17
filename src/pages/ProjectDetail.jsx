import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SEO from '../components/SEO.jsx'
import ImageSlider from '../components/ImageSlider.jsx'
import highway from '../assets/highway.jpeg'
import stadium from '../assets/stadium.jpeg'
import industrial from '../assets/industrial.jpeg'

const PROJECTS = {
  'highway': {
    name: 'Highway Lighting',
    image: highway,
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
      'Enhanced road safety and visibility',
      'Reduced energy consumption by 60-70%',
      'Lower maintenance costs due to LED durability',
      'Environmental compliance and carbon footprint reduction',
      'Weather-resistant and corrosion-proof systems'
    ],
    stats: {
      'Total Coverage': '500+ km of highways',
      'Project Duration': '6-12 months per phase',
      'Lighting Coverage': '30-50m width per pole',
      'System Uptime': '99.5%+',
      'Average ROI': '3-4 years'
    },
    gallery: [highway, highway, highway]
  },
  'stadium': {
    name: 'Stadium Lighting',
    image: stadium,
    description: 'High-performance lighting tailored to sports venues and large open-air arenas.',
    overview: 'Stadium lighting requires precision, reliability, and exceptional performance. Our solutions deliver broadcast-quality illumination for sports events, concerts, and large gatherings with complete control and flexibility.',
    details: [
      'Professional-grade lighting for broadcast standards',
      'Even illumination across entire playing area',
      'Programmable color and intensity controls',
      'Real-time monitoring and remote management',
      'Temporary and permanent installation options',
      'Expert consultation on lighting design and layout'
    ],
    benefits: [
      'Broadcast-ready lighting quality',
      'Dynamic programming for different events',
      'Reduced glare and optimized player performance',
      'Emergency lighting backup systems',
      'Scalable solutions for various venue sizes'
    ],
    stats: {
      'Projects Completed': '50+ venues',
      'Spectator Capacity': '5,000 - 100,000+',
      'Lighting Coverage': 'Full field at 1000+ lux',
      'Control Options': 'Manual, Automated, AI-driven',
      'Event Support': '24/7 technical support'
    },
    gallery: [stadium, stadium, stadium]
  },
  'industrial': {
    name: 'Industrial Installations',
    image: industrial,
    description: 'Safe and code-compliant electrical systems for factories and industrial sites.',
    overview: 'Industrial installations demand strict adherence to safety codes and operational efficiency. We provide comprehensive electrical and lighting solutions designed for demanding industrial environments.',
    details: [
      'Code-compliant wiring and distribution systems',
      'Heavy-duty switches and control gear',
      'Industrial-grade lighting for warehouses and factories',
      'Safety systems and emergency backup power',
      'Custom electrical configurations',
      'Ongoing maintenance and support contracts'
    ],
    benefits: [
      'Full compliance with Indian electrical codes (IS standards)',
      'Enhanced worker safety and visibility',
      'Reduced operational downtime',
      'Optimized energy efficiency',
      'Professional technical support and training'
    ],
    stats: {
      'Installations': '100+ industrial facilities',
      'Facility Types': 'Manufacturing, Warehousing, Mining',
      'Average Project Size': '5000-50000 sq.ft.',
      'Compliance Level': '100% code-compliant',
      'Support Coverage': 'Pan-India service network'
    },
    gallery: [industrial, industrial, industrial]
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
            <h1 className="hero-title">Project Not Found</h1>
            <p className="hero-text">The project you're looking for doesn't exist.</p>
            <Link className="btn btn-primary" to="/project">Back to Projects</Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main>
      <SEO
        title={`${project.name} Case Study`}
        description={`${project.overview} Portfolio project by Zen Multi Services.`}
        keywords={`${project.name}, Electrical Installation Case Study, Zen Multi Services Projects`}
        canonicalPath={`/project/${projectId}`}
      />

      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-subtitle">Project Details</p>
          <h1 className="hero-title">{project.name}</h1>
          <p className="hero-text">{project.description}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">Get In Touch</Link>
            <Link className="btn btn-outline" to="/project">Back to Projects</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid grid-2" style={{ gap: '40px', alignItems: 'start' }}>
          <div>
            <ImageSlider images={project.gallery} />
          </div>
          <div>
            <h2 style={{ marginBottom: '20px' }}>{project.name}</h2>
            <p style={{ marginBottom: '30px', fontSize: '16px', lineHeight: '1.6' }}>{project.overview}</p>
            
            <h3 style={{ marginBottom: '16px', marginTop: '30px' }}>Key Features</h3>
            <ul style={{ marginBottom: '30px', paddingLeft: '20px' }}>
              {project.details.map((detail, idx) => (
                <li key={idx} style={{ marginBottom: '10px', lineHeight: '1.6' }}>{detail}</li>
              ))}
            </ul>

            <Link className="btn btn-primary" to="/contact">Request Quote</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--color-bg-secondary, #f8f8f8)' }}>
        <div className="section-header">
          <h2>Key Benefits</h2>
        </div>
        <div className="grid grid-3">
          {project.benefits.map((benefit, idx) => (
            <div key={idx} style={{ padding: '24px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <p style={{ lineHeight: '1.6' }}>{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Project Statistics</h2>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {Object.entries(project.stats).map(([key, value]) => (
                <tr key={key} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 'bold', width: '30%' }}>{key}</td>
                  <td style={{ padding: '12px 16px' }}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--color-bg-secondary, #f8f8f8)' }}>
        <div className="section-header">
          <h2>Ready to Start Your Project?</h2>
          <p>Contact our expert team to discuss your specific requirements and get a detailed proposal.</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Link className="btn btn-primary" to="/contact" style={{ marginRight: '12px', marginBottom: '12px' }}>Request Project Quote</Link>
          <Link className="btn btn-outline" to="/project">View More Projects</Link>
        </div>
      </section>
    </main>
  )
}
