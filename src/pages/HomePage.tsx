import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardCheck, Factory, FlaskConical, Lightbulb, ListChecks } from 'lucide-react'
import PhaseCard from '../components/PhaseCard'
import { PHASES } from '../data/phases'
import { TOOLS, getToolsByPhase } from '../data/tools'

const LEARNING_PATH = [
  { icon: Lightbulb, title: 'Comprendre', text: "L'essentiel de l'outil, en mode rapide ou approfondi." },
  { icon: ListChecks, title: 'Appliquer', text: 'Les étapes pour le mettre en œuvre sur un cas réel.' },
  { icon: Factory, title: 'Exemple', text: 'Des cas concrets, avec la source de chaque donnée.' },
  { icon: ClipboardCheck, title: "S'exercer", text: 'Un quiz pour vérifier ses acquis.' },
  { icon: FlaskConical, title: 'Simuler', text: 'Un atelier interactif pour manipuler les paramètres.' },
]

export default function HomePage() {
  const sheetCount = TOOLS.reduce((sum, t) => sum + t.excelSheets.length, 0)

  const stats = [
    { value: PHASES.length, label: 'phases de la méthode DMAIC' },
    { value: TOOLS.length, label: 'outils Lean documentés' },
    { value: sheetCount, label: 'feuilles Excel de référence' },
    { value: 2, label: "modes d'apprentissage : rapide et approfondi" },
  ]

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__inner">
            <span className="eyebrow">Plateforme d'apprentissage · Génie industriel</span>
            <h1>Maîtriser la méthodologie DMAIC, outil après outil</h1>
            <p className="hero__lead">
              Un parcours guidé à travers les cinq phases du DMAIC pour comprendre, manipuler et
              appliquer les outils du Lean Management.
            </p>
            <div className="hero__actions">
              <Link to="/dmaic/define" className="btn btn--primary">
                Commencer par Define <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/dmaic" className="btn btn--ghost">
                Voir toute la méthode
              </Link>
            </div>
          </div>

          <aside className="flow" aria-label="Le cycle DMAIC">
            <p className="flow__title">
              <span>Le cycle DMAIC</span>
              <span>{TOOLS.length} outils</span>
            </p>
            <ol className="flow__list">
              {PHASES.map((p) => (
                <li key={p.id} className="flow__item" data-phase={p.id}>
                  <Link to={`/dmaic/${p.id}`} className="flow__link">
                    <span className="flow__dot">{p.letter}</span>
                    <span>
                      <span className="flow__name">{p.name}</span>
                      <span className="flow__label">{p.label}</span>
                    </span>
                    <span className="flow__count">{getToolsByPhase(p.id).length} outils</span>
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="stats" aria-label="Chiffres clés">
        <div className="container">
          <div className="stats__grid">
            {stats.map((s) => (
              <div key={s.label} className="stats__item">
                <span className="stats__value">{s.value}</span>
                <span className="stats__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Parcours</span>
            <h2 style={{ marginBottom: 0 }}>Cinq temps pour chaque outil</h2>
            <p>Chaque outil suit la même progression, de la compréhension à la manipulation.</p>
          </div>
        </div>
        <div className="feature-grid">
          {LEARNING_PATH.map((f, i) => (
            <div key={f.title} className="feature">
              <div className="feature__icon">
                <f.icon size={19} aria-hidden="true" />
              </div>
              <span className="feature__num">0{i + 1}</span>
              <h3 className="feature__title">{f.title}</h3>
              <p className="feature__text">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <span className="eyebrow">La méthode</span>
            <h2 style={{ marginBottom: 0 }}>Les cinq phases</h2>
          </div>
          <Link to="/dmaic" className="link-arrow">
            Voir tous les outils <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid-cards">
          {PHASES.map((phase, i) => {
            const tools = getToolsByPhase(phase.id)
            return (
              <PhaseCard
                key={phase.id}
                phase={phase}
                toolCount={tools.length}
                toolNames={tools.map((t) => t.name)}
                index={i}
              />
            )
          })}
        </div>
      </section>
    </>
  )
}
