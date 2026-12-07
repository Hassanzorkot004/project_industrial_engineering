import { Link } from 'react-router-dom'
import { ArrowUpRight, FileSpreadsheet } from 'lucide-react'
import type { Tool } from '../data/types'
import { getPhase } from '../data/phases'

export default function ToolCard({ tool }: { tool: Tool }) {
  const phase = getPhase(tool.phaseId)

  return (
    <Link to={`/outils/${tool.id}`} className="card" data-phase={tool.phaseId}>
      <ArrowUpRight className="card__arrow" size={18} aria-hidden="true" />
      <div className="card__top">
        <span className="phase-badge">{phase?.letter}</span>
        <h3 className="card__title">{tool.name}</h3>
      </div>
      <p className="card__meta card__meta--icon">
        <FileSpreadsheet size={15} aria-hidden="true" />
        {tool.excelSheets.length} feuille{tool.excelSheets.length > 1 ? 's' : ''} de référence
      </p>
    </Link>
  )
}
