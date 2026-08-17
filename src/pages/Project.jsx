import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'
import highway from '../assets/highway.jpeg'
import stadium from '../assets/stadium.jpeg'
import industrial from '../assets/industrial.jpeg'

const PROJECTS = [
  {
    id: 'highway',
    name: 'Highway Lighting',
    description: 'Long spans, high-efficiency luminaires and robust pole systems for highways and expressways.',
    image: highway
  },
  {
    id: 'stadium',
    name: 'Stadium Lighting',
    description: 'High-performance lighting tailored to sports venues and large open-air arenas.',
    image: stadium
  },
  {
    id: 'industrial',
    name: 'Industrial Installations',
    description: 'Safe and code-compliant electrical systems for factories and industrial sites.',
    image: industrial
  }
]

export default function Project() {
  return (
    <main>
      <SEO
        title="Electrical & Highmast Projects Showcase"
        description="Explore completed electrical and lighting infrastructure projects by Zen Multi Services, including Highway Lighting, Stadium High Mast Poles, and Industrial Installations in Bihar & Jharkhand."
        keywords="Highway Lighting Bihar, Stadium High Mast Lighting, Industrial Electrical Installations Muzaffarpur, Zen Multi Services Projects"
        canonicalPath="/project"
      />

      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-subtitle">Projects</p>
          <h1 className="hero-title">Delivering Reliable Installations</h1>
          <p className="hero-text">Selected project types where we've delivered lighting and electrical infrastructure.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">Request Project Quote</Link>
            <a className="btn btn-outline" href="#projects">View Gallery</a>
          </div>
        </div>
      </section>

      <section id="projects" className="section section-projects">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <p className="muted">A glimpse at the types of installations we execute with precision and safety.</p>
        </div>

        <div className="grid grid-3">
          {PROJECTS.map(project => (
            <div key={project.id} className="project" style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="project-media"><img src={project.image} alt={project.name} /></div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
                <div>
                  <h3>{project.name}</h3>
                  <p className="muted">{project.description}</p>
                </div>
                <Link className="btn btn-primary" to={`/project/${project.id}`} style={{ marginTop: 12 }}>View Details</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
