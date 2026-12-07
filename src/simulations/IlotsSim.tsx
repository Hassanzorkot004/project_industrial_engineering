import { useState } from'react'

const MACHINES_INIT = ['Scie','Tour CNC','Fraiseuse','Perceuse','Presse','Plieuse','Soudure','Peinture']
const PARTS_INIT = ['P01','P02','P03','P04','P05','P06','P07','P08']

const INITIAL_MATRIX: number[][] = [
  [0, 1, 0, 0, 1, 0, 0, 1], // Scie
  [1, 0, 0, 1, 0, 0, 1, 0], // Tour CNC
  [0, 0, 1, 0, 0, 1, 0, 0], // Fraiseuse
  [0, 1, 0, 0, 1, 0, 0, 1], // Perceuse
  [1, 0, 0, 1, 0, 0, 1, 0], // Presse
  [0, 0, 1, 0, 0, 1, 0, 0], // Plieuse
  [0, 1, 0, 0, 0, 0, 0, 1], // Soudure
  [1, 0, 0, 0, 0, 0, 1, 0], // Peinture
]

const ILOT_COLORS = ['#1d4ed8','#10b981','#f59e0b','#3b82f6','#ef4444']

function decimalOf(row: number[]) {
  return row.reduce((s, v, i) => s + v * Math.pow(2, row.length - 1 - i), 0)
}

function detectIlots(machines: string[], parts: string[], matrix: number[][]): { machineIdx: number; partIdx: number }[][] {
  if (machines.length === 0 || parts.length === 0) return []

  // Sort rows by decimal
  const rowDecs = matrix.map(decimalOf)
  const sortedRowIdx = rowDecs.map((_, i) => i).sort((a, b) => rowDecs[b] - rowDecs[a])

  const sortedMatrix = sortedRowIdx.map(i => matrix[i])

  // Sort cols by decimal (reading column as binary)
  const colDecs = parts.map((_, j) => sortedMatrix.reduce((s, row, i) => s + row[j] * Math.pow(2, sortedMatrix.length - 1 - i), 0))
  const sortedColIdx = colDecs.map((_, i) => i).sort((a, b) => colDecs[b] - colDecs[a])

  // Detect diagonal blocks (simple greedy)
  const used = new Set<number>()
  const ilots: { machineIdx: number; partIdx: number }[][] = []

  sortedRowIdx.forEach((_, ri) => {
    const activeCols = sortedColIdx.filter(ci => sortedMatrix[ri][ci] === 1 && !used.has(ci))
    if (activeCols.length === 0) return
    // Try to find an existing ilot that shares cols
    const match = ilots.findIndex(il => il.some(cell => activeCols.includes(sortedColIdx.indexOf(cell.partIdx))))
    if (match >= 0) {
      activeCols.forEach(ci => { ilots[match].push({ machineIdx: sortedRowIdx[ri], partIdx: ci }); used.add(ci) })
    } else {
      const newIlot = activeCols.map(ci => ({ machineIdx: sortedRowIdx[ri], partIdx: ci }))
      activeCols.forEach(ci => used.add(ci))
      ilots.push(newIlot)
    }
  })

  return ilots
}

export default function IlotsSim() {
  const [machines, setMachines] = useState(MACHINES_INIT)
  const [parts, setParts] = useState(PARTS_INIT)
  const [matrix, setMatrix] = useState<number[][]>(INITIAL_MATRIX)
  const [newMachine, setNewMachine] = useState('')
  const [newPart, setNewPart] = useState('')

  function toggle(mi: number, pi: number) {
    setMatrix(prev => prev.map((row, i) => i !== mi ? row : row.map((v, j) => j !== pi ? v : 1 - v)))
  }

  function addMachine() {
    if (!newMachine.trim()) return
    setMachines(prev => [...prev, newMachine.trim()])
    setMatrix(prev => [...prev, new Array(parts.length).fill(0)])
    setNewMachine('')
  }

  function addPart() {
    if (!newPart.trim()) return
    setParts(prev => [...prev, newPart.trim()])
    setMatrix(prev => prev.map(row => [...row, 0]))
    setNewPart('')
  }

  function removeMachine(mi: number) {
    setMachines(prev => prev.filter((_, i) => i !== mi))
    setMatrix(prev => prev.filter((_, i) => i !== mi))
  }

  function removePart(pi: number) {
    setParts(prev => prev.filter((_, i) => i !== pi))
    setMatrix(prev => prev.map(row => row.filter((_, j) => j !== pi)))
  }

  const ilots = detectIlots(machines, parts, matrix)

  // Build color map: cell (mi, pi) → color
  const colorMap: Record<string, string> = {}
  ilots.forEach((ilot, idx) => {
    ilot.forEach(cell => {
      colorMap[`${cell.machineIdx}-${cell.partIdx}`] = ILOT_COLORS[idx % ILOT_COLORS.length]
    })
  })

  const totalOnes = matrix.flat().reduce((s, v) => s + v, 0)
  const internalOnes = ilots.reduce((s, il) => s + il.length, 0)
  const internalRate = totalOnes > 0 ? Math.round((internalOnes / totalOnes) * 100) : 0

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Îlots de production — Algorithme de King (ROC)</p>
      <p className="sim__subtitle">
        Cochez les cases pour indiquer quelles pièces utilisent quelles machines — les îlots se détectent automatiquement en couleur.
      </p>

      <div className="sim-grid sim-grid--2" style={{ marginBottom:'1rem'}}>
        <div style={{ display:'flex', gap: 8, alignItems:'center'}}>
          <input type="text" value={newMachine} onChange={e => setNewMachine(e.target.value)} placeholder="Nouvelle machine" style={{ flex: 1, padding:'0.3rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.85rem'}} />
          <button onClick={addMachine} style={{ padding:'0.3rem 0.7rem', borderRadius: 8, background:'#1d4ed8', color:'#fff', border:'none', cursor:'pointer', fontWeight: 600 }}>+ Machine</button>
        </div>
        <div style={{ display:'flex', gap: 8, alignItems:'center'}}>
          <input type="text" value={newPart} onChange={e => setNewPart(e.target.value)} placeholder="Nouvelle pièce" style={{ flex: 1, padding:'0.3rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.85rem'}} />
          <button onClick={addPart} style={{ padding:'0.3rem 0.7rem', borderRadius: 8, background:'#10b981', color:'#fff', border:'none', cursor:'pointer', fontWeight: 600 }}>+ Pièce</button>
        </div>
      </div>

      {/* Matrix */}
      <div className="sim-card sim-matrix" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Matrice d&apos;incidence — cliquez pour activer/désactiver</p>
        <table>
          <thead>
            <tr>
              <th>Machine \ Pièce</th>
              {parts.map((p, pi) => (
                <th key={pi} style={{ position:'relative'}}>
                  {p}
                  <button onClick={() => removePart(pi)} style={{ display:'block', background:'none', border:'none', cursor:'pointer', color:'#dc2626', fontSize:'0.6rem', margin:'0 auto'}}></button>
                </th>
              ))}
              <th>Équiv. déc.</th>
            </tr>
          </thead>
          <tbody>
            {machines.map((m, mi) => {
              const dec = decimalOf(matrix[mi] || [])
              return (
                <tr key={mi}>
                  <th style={{ textAlign:'left', whiteSpace:'nowrap'}}>
                    {m}
                    <button onClick={() => removeMachine(mi)} style={{ marginLeft: 4, background:'none', border:'none', cursor:'pointer', color:'#dc2626', fontSize:'0.6rem'}}></button>
                  </th>
                  {parts.map((_, pi) => {
                    const val = matrix[mi]?.[pi] ?? 0
                    const color = colorMap[`${mi}-${pi}`]
                    return (
                      <td
                        key={pi}
                        className={val === 1 ?'cell--on':'cell--off'}
                        onClick={() => toggle(mi, pi)}
                        style={val === 1 && color ? { background: color } : {}}
                        title={`${m} × ${parts[pi]}`}
                      >
                        {val === 1 ?'1':'0'}
                      </td>
                    )
                  })}
                  <td style={{ fontWeight: 700, color:'#1d4ed8', fontSize:'0.8rem'}}>{dec}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Ilots summary */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Îlots détectés</p>
        {ilots.length === 0 ? (
          <p style={{ color:'#6b7280', fontSize:'0.85rem'}}>Aucun îlot détecté — cochez des cases dans la matrice.</p>
        ) : (
          ilots.map((ilot, idx) => {
            const machineNames = [...new Set(ilot.map(c => machines[c.machineIdx]))].filter(Boolean)
            const partNames = [...new Set(ilot.map(c => parts[c.partIdx]))].filter(Boolean)
            const color = ILOT_COLORS[idx % ILOT_COLORS.length]
            return (
              <div key={idx} style={{ display:'flex', gap:'0.75rem', alignItems:'flex-start', marginBottom:'0.6rem', padding:'0.5rem', borderRadius: 8, border: `2px solid ${color}`, background: `${color}10` }}>
                <span style={{ width: 28, height: 28, borderRadius:'50%', background: color, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight: 800, fontSize:'0.85rem', flexShrink: 0 }}>
                  {idx + 1}
                </span>
                <div>
                  <p style={{ fontWeight: 700, fontSize:'0.85rem', margin: 0 }}>Cellule {String.fromCharCode(65 + idx)}</p>
                  <p style={{ fontSize:'0.78rem', color:'#374151', margin:'2px 0'}}>Machines : {machineNames.join(',')}</p>
                  <p style={{ fontSize:'0.78rem', color:'#374151', margin: 0 }}>Pièces : {partNames.join(',')}</p>
                </div>
              </div>
            )
          })
        )}
      </div>

      <div className="sim-grid sim-grid--2">
        <div className="sim-card sim-kpi">
          <div className="sim-kpi__value sim-kpi__value--green">{ilots.length}</div>
          <div className="sim-kpi__label">Îlots / Cellules détectés</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${internalRate >= 80 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>{internalRate} %</div>
          <div className="sim-kpi__label">Taux d&apos;utilisation interne</div>
        </div>
      </div>

      <div className={`sim-feedback ${internalRate >= 80 ?'sim-feedback--green':'sim-feedback--orange'}`} style={{ marginTop:'0.75rem'}}>
        {internalRate >= 90
          ? ` Excellent ! ${internalRate} % des flux restent à l'intérieur des cellules — très peu de flux inter-îlots.`
          : internalRate >= 70
          ? ` ${internalRate} % d'utilisation interne. Des flux inter-cellules existent — affinez la décomposition ou réorganisez les machines.`
          : ` ${internalRate} % seulement — beaucoup de flux entre îlots. Revoyez la décomposition des familles de pièces.`}
      </div>

      <button className="sim-reset-btn" onClick={() => { setMachines(MACHINES_INIT); setParts(PARTS_INIT); setMatrix(INITIAL_MATRIX) }}>
        Réinitialiser</button>
    </div>
  )
}
