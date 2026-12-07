import { Link } from 'react-router-dom'
import { Workflow } from 'lucide-react'
import { PHASES } from '../data/phases'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__brand">
            <span className="navbar__mark">
              <Workflow size={20} aria-hidden="true" />
            </span>
            DMAIC Guide
          </div>
          <p className="footer__text">
            Plateforme d'apprentissage pour étudiants en génie industriel : comprendre, appliquer et
            simuler les outils du Lean Management.
          </p>
        </div>

        <nav aria-label="Navigation secondaire">
          <h2 className="footer__title">Plateforme</h2>
          <ul className="footer__list">
            <li><Link to="/dmaic">Méthode DMAIC</Link></li>
            <li><Link to="/exercices">Exercices</Link></li>
            <li><Link to="/progression">Ma progression</Link></li>
            <li><Link to="/a-propos">À propos</Link></li>
          </ul>
        </nav>

        <nav aria-label="Phases DMAIC">
          <h2 className="footer__title">Les phases</h2>
          <ul className="footer__list">
            {PHASES.map((p) => (
              <li key={p.id}>
                <Link to={`/dmaic/${p.id}`}>
                  {p.letter} · {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} DMAIC Guide</span>
        <span>Define · Measure · Analyze · Improve · Control</span>
      </div>
    </footer>
  )
}
