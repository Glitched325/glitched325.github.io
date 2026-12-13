
import { Link } from 'react-router-dom'
import '../styles/pages/TestPage.css'
import '../styles/pages/Projects.css'

const repoUrl =
  'https://github.com/Glitched325/Personal-Security-Writeups/blob/master/'

const writeups = [
  {
    name: 'HTB — Active',
    file: 'HTB-Active-Writeup.md',
  },
  {
    name: 'HTB — Cap',
    file: 'HTB-Cap-Writeup.md',
  },
  {
    name: 'HTB — Cicada',
    file: 'HTB-Cicada-Writeup.md',
  },
  {
    name: 'HTB — Forest',
    file: 'HTB-Forest-Writeup.md',
  },
  {
    name: 'HTB — Sauna',
    file: 'HTB-Sauna-Writeup.md',
  },
  {
    name: 'HTB — Support',
    file: 'HTB-Support-Writeup.md',
  },
]

function SecurityWriteups() {
  return (
    <section className="page projects-page">
      <p className="eyebrow">Projects</p>
      <h2 className="section-heading">Security Writeups</h2>

      <p>
        A collection of my personal security writeups and
        Hack The Box machines.
      </p>

      <div className="test-blocks">
        {writeups.map((writeup, i) => (
          <a
            key={writeup.file}
            href={`${repoUrl}${writeup.file}`}
            target="_blank"
            rel="noopener noreferrer"
            className="test-block project-block"
          >
            <span className="test-num">
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="project-content">
              <div>
                <h3>{writeup.name}</h3>
                <p>View writeup on GitHub</p>
              </div>

              <span className="project-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </a>
        ))}
      </div>

      <Link to="/projects" className="cta-btn project-back">
        ← Back to Projects
      </Link>
    </section>
  )
}

export default SecurityWriteups
