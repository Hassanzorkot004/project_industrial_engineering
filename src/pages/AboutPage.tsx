// src/pages/AboutPage.tsx
import { BookOpen, FileSpreadsheet, FlaskConical, Pencil } from 'lucide-react'
import Breadcrumb from '../components/Breadcrumb'

const HOW_TO = [
  {
    icon: BookOpen,
    title: 'Deux niveaux de lecture',
    text: "Le mode rapide donne l'essentiel pour réviser ; le mode approfondi détaille les explications et les étapes.",
  },
  {
    icon: FlaskConical,
    title: 'Cinq onglets par outil',
    text: "Comprendre, Appliquer, Exemple, S'exercer (quiz) et Simuler (atelier interactif).",
  },
  {
    icon: FileSpreadsheet,
    title: 'Un classeur de référence',
    text: 'Chaque outil indique les feuilles de Lean sheet.xlsx dont il est tiré.',
  },
  {
    icon: Pencil,
    title: "Origine des contenus",
    text: "Une étiquette distingue les contenus issus de l'Excel de ceux rédigés pour la plateforme, à valider.",
  },
]

export default function AboutPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'À propos' }]} />
          <h1>À propos</h1>
          <p className="page-header__lead">
            Plateforme d'apprentissage de la méthodologie DMAIC destinée aux étudiants en génie
            industriel.
          </p>
        </div>
      </header>

      <div className="container section">
        <section className="block prose">
          <h2>Comment utiliser la plateforme</h2>
          <ul className="how-list">
            {HOW_TO.map((item) => (
              <li key={item.title}>
                <span className="how-list__icon">
                  <item.icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
