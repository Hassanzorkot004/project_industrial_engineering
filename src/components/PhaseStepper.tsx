import { Link } from 'react-router-dom'
import { PHASES } from '../data/phases'
import type { PhaseId } from '../data/types'

/** Frise D-M-A-I-C : permet de se situer dans la méthode et de changer de phase. */
export default function PhaseStepper({ current }: { current?: PhaseId }) {
  return (
    <nav className="stepper" aria-label="Phases DMAIC">
      <ol className="stepper__list">
        {PHASES.map((p) => (
          <li key={p.id} className="stepper__item" data-phase={p.id}>
            <Link
              to={`/dmaic/${p.id}`}
              className={`stepper__link${p.id === current ? ' is-current' : ''}`}
              aria-current={p.id === current ? 'step' : undefined}
            >
              <span className="stepper__dot">{p.letter}</span>
              <span className="stepper__label">{p.name}</span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  )
}
