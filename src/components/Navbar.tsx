import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Workflow, X } from 'lucide-react'

const LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/dmaic', label: 'Méthode DMAIC' },
  { to: '/exercices', label: 'Exercices' },
  { to: '/progression', label: 'Ma progression' },
  { to: '/a-propos', label: 'À propos' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={close}>
          <span className="navbar__mark">
            <Workflow size={20} aria-hidden="true" />
          </span>
          <span className="navbar__brand-text">
            <strong>DMAIC Guide</strong>
            <small>Lean Management</small>
          </span>
        </Link>

        <button
          className="navbar__toggle"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`navbar__links${open ? ' is-open' : ''}`} aria-label="Navigation principale">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={close}
              className={({ isActive }) => `navbar__link${isActive ? ' is-active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
