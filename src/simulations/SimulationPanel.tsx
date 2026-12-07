import '../styles/simulations.css'

// Define
import SipocSim from './SipocSim'
import SwotSim from './SwotSim'
import QqoqccpSim from './QqoqccpSim'
import CharteProjetSim from './CharteProjetSim'

// Measure
import ChronometrageSim from './ChronometrageSim'
import ParetoSim from './ParetoSim'
import VsmSim from './VsmSim'
import OeeSim from './OeeSim'
import AnalyseDeroulementSim from './AnalyseDeroulementSim'
import YamazumiSim from './YamazumiSim'
import ReleveOperationsSim from './ReleveOperationsSim'

// Analyze
import MudaSim from './MudaSim'
import IshikawaFiveWhySim from './IshikawaFiveWhySim'
import EightDSim from './EightDSim'
import QrqcSim from './QrqcSim'
import AmdecSim from './AmdecSim'

// Improve
import KanbanSim from './KanbanSim'
import IlotsSim from './IlotsSim'
import SmedSim from './SmedSim'
import FiveSAuditSim from './FiveSAuditSim'
import TpmSim from './TpmSim'

// Control
import MsaRrSim from './MsaRrSim'
import CartesControleSim from './CartesControleSim'
import BilanFinancierSim from './BilanFinancierSim'

const SIM_MAP: Record<string, React.ComponentType> = {
  // ── Define ──────────────────────────────────────────
  sipoc: SipocSim,
  swot: SwotSim,
  qqoqccp: QqoqccpSim,
  'charte-projet': CharteProjetSim,

  // ── Measure ─────────────────────────────────────────
  chronometrage: ChronometrageSim,
  pareto: ParetoSim,
  'vsm-layout': VsmSim,
  oee: OeeSim,
  'analyse-deroulement': AnalyseDeroulementSim,
  yamazumi: YamazumiSim,
  'releve-operations': ReleveOperationsSim,

  // ── Analyze ─────────────────────────────────────────
  muda: MudaSim,
  'ishikawa-5why': IshikawaFiveWhySim,
  '8d': EightDSim,
  qrqc: QrqcSim,
  amdec: AmdecSim,

  // ── Improve ─────────────────────────────────────────
  kanban: KanbanSim,
  ilots: IlotsSim,
  smed: SmedSim,
  '5s': FiveSAuditSim,
  tpm: TpmSim,

  // ── Control ─────────────────────────────────────────
  'msa-rr': MsaRrSim,
  'cartes-controle': CartesControleSim,
  'bilan-financier': BilanFinancierSim,
}

interface Props {
  toolId: string
}

export default function SimulationPanel({ toolId }: Props) {
  const Sim = SIM_MAP[toolId]

  if (!Sim) {
    return (
      <div className="sim">
        <div className="sim-card sim-empty">
          <p style={{ fontWeight: 700 }}>Simulation en cours de développement</p>
          <p>
            La simulation interactive pour cet outil sera disponible prochainement.
            En attendant, utilisez les onglets <strong>Exemple</strong> et <strong>S&apos;exercer</strong>.
          </p>
        </div>
      </div>
    )
  }

  return <Sim />
}
