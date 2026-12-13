
import { Link } from 'react-router-dom'
import '../styles/pages/Projects.css'

function InProgress() {
  return (
    <section className="page in-progress-page">
      <p className="eyebrow">Coming Soon</p>
      <h2 className="section-heading">Page in Progress.</h2>

      <p>
        This page is currently under development.
        Check back later for updates.
      </p>

      <Link to="/projects" className="cta-btn project-back">
        ← Back to Projects
      </Link>
    </section>
  )
}

export default InProgress
