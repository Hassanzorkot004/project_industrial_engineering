import { BookOpen, Zap } from 'lucide-react'
import type { LearningMode } from '../data/types'

interface Props {
  mode: LearningMode
  onChange: (mode: LearningMode) => void
}

export default function ModeToggle({ mode, onChange }: Props) {
  return (
    <div className="mode-toggle" role="group" aria-label="Niveau d'apprentissage">
      <button type="button" className="mode-toggle__btn" aria-pressed={mode === 'quick'} onClick={() => onChange('quick')}>
        <Zap size={16} aria-hidden="true" /> Mode rapide
      </button>
      <button type="button" className="mode-toggle__btn" aria-pressed={mode === 'deep'} onClick={() => onChange('deep')}>
        <BookOpen size={16} aria-hidden="true" /> Mode approfondi
      </button>
    </div>
  )
}