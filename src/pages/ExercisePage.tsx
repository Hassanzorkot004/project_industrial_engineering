// src/pages/ExercisePage.tsx
import { Link } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import Breadcrumb from '../components/Breadcrumb'

export default function ExercisePage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'Exercices' }]} />
          <h1>Exercices</h1>
          <p className="page-header__lead">Mises en situation pour s'entraîner sur les outils du DMAIC.</p>
        </div>
      </header>

      <div className="container section">
        <div className="empty-state">
          <span className="empty-state__icon">
            <ClipboardList size={24} aria-hidden="true" />
          </span>
          <h2>Bientôt disponible</h2>
          <p>Les exercices seront disponibles prochainement.</p>
          <Link to="/dmaic" className="btn btn--outline">
            Explorer les outils en attendant
          </Link>
        </div>
      </div>
    </>
  )
}
