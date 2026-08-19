import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'
import FeaturedProjects from '../components/FeaturedProjects.jsx'

export default function Project() {
  return (
    <main>
      <SEO
        title="Electrical & Highmast Projects Showcase"
        description="Explore completed electrical and lighting infrastructure projects by Zen Multi Services, including Highway Lighting, Stadium High Mast Poles, and Industrial Installations across Pan India."
        keywords="Highway Lighting, Stadium High Mast Lighting, Industrial Electrical Installations, Pan India Projects, Zen Multi Services"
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

      <FeaturedProjects />
    </main>
  )
}

