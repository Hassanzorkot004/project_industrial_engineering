import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Phase } from '../data/types'

interface Props {
  phase: Phase
  toolCount: number
  /** Noms des outils de la phase : les premiers sont affichés en aperçu. */
  toolNames?: string[]
  index?: number
}

const PREVIEW = 3

export default function PhaseCard({ phase, toolCount, toolNames = [], index = 0 }: Props) {
  const shown = toolNames.slice(0, PREVIEW)
  const rest = toolNames.length - shown.length

  return (
    <motion.div
      style={{ height: '100%' }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
    >
      <Link to={`/dmaic/${phase.id}`} className="phase-card" data-phase={phase.id}>
        <div className="phase-card__head">
          <span className="phase-card__letter">{phase.letter}</span>
          <div>
            <span className="phase-card__kicker">Phase {phase.order}</span>
            <h3 className="phase-card__name">{phase.name}</h3>
          </div>
        </div>
        <p className="phase-card__label">{phase.label}</p>

        {shown.length > 0 && (
          <ul className="phase-card__tools">
            {shown.map((name) => (
              <li key={name}>{name}</li>
            ))}
            {rest > 0 && <li className="is-more">+ {rest} autre{rest > 1 ? 's' : ''}</li>}
          </ul>
        )}

        <div className="phase-card__foot">
          <span>{toolCount > 0 ? `${toolCount} outil${toolCount > 1 ? 's' : ''}` : 'Contenu à venir'}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </div>
      </Link>
    </motion.div>
  )
}
