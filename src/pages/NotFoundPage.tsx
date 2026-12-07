import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="container section">
      <div className="empty-state">
        <h1>Page introuvable</h1>
        <p>Le contenu demandé n'existe pas ou a été déplacé.</p>
        <Link to="/" className="btn btn--primary">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  )
}