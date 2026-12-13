
import { Link } from 'react-router-dom'
import '../styles/pages/TestPage.css'
import '../styles/pages/Projects.css'

function Projects() {
  const projects = [
    {
      name: 'Security Writeups',
      description: 'Pages for Security Writeups',
      path: '/projects/security-writeups',
    },
    {
      name: 'Programming Projects',
      description: 'Pages for Programming Projects',
      path: '/projects/in-progress',
    },
    {
      name: 'Web Dev Projects',
      description: 'Pages for Web Dev Projects',
      path: '/projects/in-progress',
    },
  ]

  return (
    <section className="page projects-page">
      <p className="eyebrow">Portfolio</p>
      <h2 className="section-heading">Projects</h2>

      <p>
        A collection of my personal projects and security writeups.
      </p>

      <div className="test-blocks">
        {projects.map((project, i) => (
          <Link
            key={project.name}
            to={project.path}
            className="test-block project-block"
          >
            <span className="test-num">
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="project-content">
              <div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>

              <span className="project-arrow" aria-hidden="true">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Projects
