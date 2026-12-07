import type { PhaseId, Tool } from './types'

export const TOOLS: Tool[] = [
  // DEFINE
  { id: 'sipoc', name: 'SIPOC', phaseId: 'define', excelSheets: ['SIPOC'] },
  { id: 'swot', name: 'SWOT', phaseId: 'define', excelSheets: ['SWOT'] },
  { id: 'qqoqccp', name: 'QQOQCCP', phaseId: 'define', excelSheets: ['QQOQCPC'] },
  { id: 'charte-projet', name: 'Charte de projet', phaseId: 'define', excelSheets: ['CHARTE DE PROJET'] },

  // MEASURE
  { id: 'chronometrage', name: "Chronométrage / Grille d'évaluation d'effort", phaseId: 'measure', excelSheets: ['Chronometrage 10 Cycles (s)', 'Grille Coefficients Repos'] },
  { id: 'pareto', name: 'Pareto', phaseId: 'measure', excelSheets: ['PARETO III', 'tableau de construction Pareto '] },
  { id: 'vsm-layout', name: 'VSM / Layout', phaseId: 'measure', excelSheets: ['2. VSM Present', 'Layout atelier'] },
  { id: 'oee', name: 'OEE', phaseId: 'measure', excelSheets: ['OEE'] },
  { id: 'analyse-deroulement', name: 'Analyse de déroulement', phaseId: 'measure', excelSheets: ['analyse déroulement'] },
  { id: 'yamazumi', name: 'Charte de Yamazumi', phaseId: 'measure', excelSheets: ['Charte Yamazumi'] },
  { id: 'releve-operations', name: 'Relevé des opérations', phaseId: 'measure', excelSheets: ['Relevé Opérations'] },

  // ANALYZE
  { id: 'muda', name: 'MUDA', phaseId: 'analyze', excelSheets: ['MUDA'] },
  { id: 'ishikawa-5why', name: 'Ishikawa / 5 Why', phaseId: 'analyze', excelSheets: ['ISHIKAWA5WHY'] },
  { id: '8d', name: '8D', phaseId: 'analyze', excelSheets: ['8D'] },
  { id: 'qrqc', name: 'QRQC', phaseId: 'analyze', excelSheets: ['QRQC'] },
  { id: 'amdec', name: 'AMDEC', phaseId: 'analyze', excelSheets: ['AMDEC'] },

  // IMPROVE
  { id: 'kanban', name: 'KANBAN', phaseId: 'improve', excelSheets: ['1. Dimensionnement Kanban', '2. Cartes Kanban Imprimables', '3. Suivi Supermarché'] },
  { id: 'ilots', name: 'Îlots de production / Résultats îlots', phaseId: 'improve', excelSheets: ['1. Matrice Initiale', '2. Résultat & Îlots', '3. Modèle Vierge (12x15)'] },
  { id: 'smed', name: 'SMED', phaseId: 'improve', excelSheets: ['Chantier SMED'] },
  { id: '5s', name: '5S', phaseId: 'improve', excelSheets: ['5S', 'S1', 'S2', 'S3', 'S4', 'S5'] },
  { id: 'tpm', name: 'TPM', phaseId: 'improve', excelSheets: ['1_Audit_ADEPA_CETIM', '2_Cout_Defaillance', '3_Fiabilite_Application', '1_Referentiel_5_Niveaux', '2_Plan_Affectation_Niveaux'] },

  // CONTROL
  { id: 'msa-rr', name: 'MSA / Gage R&R', phaseId: 'control', excelSheets: ['fiche mesure R&R ', 'Formules R&R', 'analyse R&R'] },
  { id: 'cartes-controle', name: 'Cartes de contrôle (p, np, c, u)', phaseId: 'control', excelSheets: ['carte P', 'carte NP', 'carte C', 'carte U'] },
  { id: 'bilan-financier', name: 'Bilan financier du projet', phaseId: 'control', excelSheets: ['Fiche projet', 'Coûts DMAIC', 'Gains', 'Synthèse'] },
]

export const getToolById = (id?: string) => TOOLS.find((t) => t.id === id)
export const getToolsByPhase = (phaseId: PhaseId) => TOOLS.filter((t) => t.phaseId === phaseId)