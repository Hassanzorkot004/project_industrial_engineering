export type PhaseId = 'define' | 'measure' | 'analyze' | 'improve' | 'control'

export interface Phase {
  id: PhaseId
  order: number
  letter: string
  name: string // nom anglais de la phase DMAIC
  label: string // équivalent français
}

export interface Tool {
  id: string // identifiant utilisé dans l'URL : /outils/:id
  name: string
  phaseId: PhaseId
  /** Feuilles de Lean sheet.xlsx qui servent de référence à cet outil */
  excelSheets: string[]
}

/* ---------- Contenu pédagogique ---------- */

/** Origine d'un contenu : repris de l'Excel, ou rédigé pour la plateforme (à valider) */
export type Origin = 'excel' | 'rédigé'

export type LearningMode = 'quick' | 'deep'

export interface ToolStep {
  title: string
  description: string
}

export interface ExampleTable {
  caption?: string
  headers: string[]
  rows: string[][]
}

export interface ToolExample {
  title: string
  origin: Origin
  text?: string 
  tables?: ExampleTable[]
  sourceSheet?: string // feuille Excel d'où vient l'exemple
  note?: string // remarque pédagogique (rédigée)
}

export interface QuizQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface ToolContent {
  toolId: string
  textOrigin: Origin // origine des textes explicatifs et du quiz
  simple: string // explication simple
  keyPoints: string[] // à retenir
  deep: string[] // explication approfondie (paragraphes)
  objectives: string[]
  whenToUse: string[]
  steps: ToolStep[]
  examples: ToolExample[]
  quiz: QuizQuestion[]
}