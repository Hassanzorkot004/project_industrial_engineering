import type { Phase } from './types'

export const PHASES: Phase[] = [
  { id: 'define', order: 1, letter: 'D', name: 'Define', label: 'Définir' },
  { id: 'measure', order: 2, letter: 'M', name: 'Measure', label: 'Mesurer' },
  { id: 'analyze', order: 3, letter: 'A', name: 'Analyze', label: 'Analyser' },
  { id: 'improve', order: 4, letter: 'I', name: 'Improve', label: 'Améliorer' },
  { id: 'control', order: 5, letter: 'C', name: 'Control', label: 'Contrôler' },
]

export const getPhase = (id?: string) => PHASES.find((p) => p.id === id)