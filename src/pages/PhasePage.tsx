import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Breadcrumb from '../components/Breadcrumb'
import PhaseStepper from '../components/PhaseStepper'
import ToolCard from '../components/ToolCard'
import NotFoundPage from './NotFoundPage'
import { PHASES, getPhase } from '../data/phases'
import { getToolsByPhase } from '../data/tools'

export default function PhasePage() {
  const { phaseId } = useParams()
  const phase = getPhase(phaseId)

  if (!phase) return <NotFoundPage />

  const tools = getToolsByPhase(phase.id)
  const prev = PHASES.find((p) => p.order === phase.order - 1)
  const next = PHASES.find((p) => p.order === phase.order + 1)

  return (
    <div data-phase={phase.id}>
      <header className="page-header page-header--phase">
        <div className="container">
          <Breadcrumb
            items={[
              { label: 'Accueil', to: '/' },
              { label: 'DMAIC', to: '/dmaic' },
              { label: phase.name },
            ]}
          />
          <div className="page-header__row">
            <span className="phase-badge">{phase.letter}</span>
            <h1>
              {phase.name} · {phase.label}
            </h1>
          </div>
          <div className="page-header__meta">
            <span className="pill">
              Phase {phase.order} sur {PHASES.length}
            </span>
            <span className="pill pill--neutral">
              {tools.length} outil{tools.length > 1 ? 's' : ''}
            </span>
          </div>
          <PhaseStepper current={phase.id} />
        </div>
      </header>

      <div className="container section">
        {tools.length > 0 ? (
          <div className="grid-cards">
            {tools.map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
        ) : (
          <div className="empty-state">Cette phase sera complétée ultérieurement.</div>
        )}

        <div className="pager">
          {prev ? (
            <Link to={`/dmaic/${prev.id}`} className="btn btn--outline">
              <ArrowLeft size={18} aria-hidden="true" /> {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/dmaic/${next.id}`} className="btn btn--outline">
              {next.name} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
