import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import PhaseStepper from '../components/PhaseStepper'
import ToolCard from '../components/ToolCard'
import { PHASES } from '../data/phases'
import { TOOLS, getToolsByPhase } from '../data/tools'

export default function DMAICPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'Méthode DMAIC' }]} />
          <h1>La méthode DMAIC</h1>
          <p className="page-header__lead">
            Les cinq phases de la démarche et les {TOOLS.length} outils associés, de la définition du
            problème jusqu'au maintien des gains.
          </p>
          <PhaseStepper />
        </div>
      </header>

      <div className="container section">
        {PHASES.map((phase) => {
          const tools = getToolsByPhase(phase.id)
          return (
            <section key={phase.id} className="phase-section" data-phase={phase.id}>
              <div className="phase-section__head">
                <span className="phase-badge">{phase.letter}</span>
                <h2>
                  <Link to={`/dmaic/${phase.id}`}>
                    {phase.name} · {phase.label}
                  </Link>
                </h2>
                <span className="phase-section__count">
                  {tools.length} outil{tools.length > 1 ? 's' : ''}
                </span>
              </div>
              {tools.length > 0 ? (
                <div className="grid-cards">
                  {tools.map((t) => (
                    <ToolCard key={t.id} tool={t} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">Cette phase sera complétée ultérieurement.</div>
              )}
            </section>
          )
        })}
      </div>
    </>
  )
}
