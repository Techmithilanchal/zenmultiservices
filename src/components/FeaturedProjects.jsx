import { Link } from 'react-router-dom'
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

export default function FeaturedProjects({
  title = "Featured Projects",
  subtitle = "A glimpse at the types of installations we execute with precision and safety."
}) {
  return (
    <section id="projects" className="section section-projects">
      <div className="section-header">
        <h2>{title}</h2>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>

      <div className="grid grid-3">
        {PROJECTS.map((project) => (
          <article key={project.id} className="project">
            <div className="project-media">
              <img src={project.image} alt={project.name} />
            </div>
            <div className="project-body">
              <div>
                <h3>{project.name}</h3>
                <p className="muted">{project.description}</p>
              </div>
              <Link className="btn-project-action" to={`/project/${project.id}`}>
                <span>View Details</span>
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
