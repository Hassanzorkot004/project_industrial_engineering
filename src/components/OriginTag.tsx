import { FileSpreadsheet, Pencil } from 'lucide-react'
import type { Origin } from '../data/types'

export default function OriginTag({ origin }: { origin: Origin }) {
  if (origin === 'excel') {
    return (
      <span className="origin origin--excel">
        <FileSpreadsheet size={13} aria-hidden="true" /> Issu de l'Excel
      </span>
    )
  }
  return (
    <span className="origin origin--draft">
      <Pencil size={13} aria-hidden="true" /> Rédigé · à valider
    </span>
  )
}