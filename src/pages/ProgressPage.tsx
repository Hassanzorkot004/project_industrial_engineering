// src/pages/ProgressPage.tsx
import { Link } from 'react-router-dom'
import { TrendingUp } from 'lucide-react'
import Breadcrumb from '../components/Breadcrumb'

export default function ProgressPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'Ma progression' }]} />
          <h1>Ma progression</h1>
          <p className="page-header__lead">Suivez les outils étudiés et vos résultats aux quiz.</p>
        </div>
      </header>

      <div className="container section">
        <div className="empty-state">
          <span className="empty-state__icon">
            <TrendingUp size={24} aria-hidden="true" />
          </span>
          <h2>Bientôt disponible</h2>
          <p>Le suivi de progression sera disponible prochainement.</p>
          <Link to="/dmaic" className="btn btn--outline">
            Explorer les outils en attendant
          </Link>
        </div>
      </div>
    </>
  )
}
