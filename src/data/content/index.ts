import type { ToolContent } from '../types'

// Define phase
import { sipocContent } from './sipoc'
import { swotContent } from './swot'
import { qqoqccpContent } from './qqoqccp'
import { charteProjetContent } from './charte-projet'

// Measure phase
import { chronometrageContent } from './chronometrage'
import { paretoContent } from './pareto'
import { vsmLayoutContent } from './vsm-layout'
import { oeeContent } from './oee'
import { analyseDeroulementContent } from './analyse-deroulement'
import { yamazumiContent } from './yamazumi'
import { releveOperationsContent } from './releve-operations'

// Analyze phase
import { mudaContent } from './muda'
import { ishikawa5whyContent } from './ishikawa-5why'
import { eightDContent } from './8d'
import { qrqcContent } from './qrqc'
import { amdecContent } from './amdec'

// Improve phase
import { kanbanContent } from './kanban'
import { ilotsContent } from './ilots'
import { smedContent } from './smed'
import { fiveSContent } from './5s'
import { tpmContent } from './tpm'

// Control phase
import { msaRrContent } from './msa-rr'
import { cartesControleContent } from './cartes-controle'
import { bilanFinancierContent } from './bilan-financier'

const CONTENTS: ToolContent[] = [
  // Define
  sipocContent,
  swotContent,
  qqoqccpContent,
  charteProjetContent,
  // Measure
  chronometrageContent,
  paretoContent,
  vsmLayoutContent,
  oeeContent,
  analyseDeroulementContent,
  yamazumiContent,
  releveOperationsContent,
  // Analyze
  mudaContent,
  ishikawa5whyContent,
  eightDContent,
  qrqcContent,
  amdecContent,
  // Improve
  kanbanContent,
  ilotsContent,
  smedContent,
  fiveSContent,
  tpmContent,
  // Control
  msaRrContent,
  cartesControleContent,
  bilanFinancierContent,
]

export const getToolContent = (toolId: string) => CONTENTS.find((c) => c.toolId === toolId)
