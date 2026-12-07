import { useState } from'react'
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Cell,
} from'recharts'

interface DefautRow {
  label: string
  value: number
}

const INITIAL: DefautRow[] = [
  { label:'Soudure', value: 42 },
  { label:'Rayure', value: 28 },
  { label:'Déformation', value: 15 },
  { label:'Corrosion', value: 9 },
  { label:'Assemblage', value: 4 },
  { label:'Autre', value: 2 },
]

export default function ParetoSim() {
  const [rows, setRows] = useState<DefautRow[]>(INITIAL)

  const sorted = [...rows].sort((a, b) => b.value - a.value)
  const total = sorted.reduce((s, r) => s + r.value, 0)
  let cum = 0
  const data = sorted.map((r) => {
    cum += r.value
    return {
      name: r.label,
      count: r.value,
      pct: total > 0 ? Math.round((r.value / total) * 100) : 0,
      cumPct: total > 0 ? Math.round((cum / total) * 100) : 0,
    }
  })

  const zoneA = data.filter((d) => d.cumPct <= 80).length || 1

  function updateVal(idx: number, raw: string) {
    const v = Math.max(0, parseInt(raw) || 0)
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, value: v } : r)))
  }

  function updateLabel(idx: number, val: string) {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, label: val } : r)))
  }

  function addRow() {
    setRows((prev) => [...prev, { label: `Défaut ${prev.length + 1}`, value: 5 }])
  }

  function removeRow(idx: number) {
    setRows((prev) => prev.filter((_, i) => i !== idx))
  }

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Pareto</p>
      <p className="sim__subtitle">
        Modifiez les valeurs ci-dessous — le diagramme et la zone 80&nbsp;% se mettent à jour en temps réel.
      </p>

      <div className="sim-grid sim-grid--2">
        {/* Input table */}
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Données de défauts</p>
          <table className="sim-table">
            <thead>
              <tr>
                <th>Défaut</th>
                <th>Occurrences</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>
                    <input
                      type="text"
                      value={r.label}
                      onChange={(e) => updateLabel(i, e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min={0}
                      value={r.value}
                      onChange={(e) => updateVal(i, e.target.value)}
                    />
                  </td>
                  <td>
                    <button
                      onClick={() => removeRow(i)}
                      style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626', fontSize:'1rem'}}
                      title="Supprimer"
                    >

                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            onClick={addRow}
            className="sim-add-btn"
          >
            + Ajouter un défaut
          </button>
        </div>

        {/* Results */}
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Résultats triés</p>
          <table className="sim-table">
            <thead>
              <tr>
                <th>Défaut</th>
                <th>%</th>
                <th>% cumulé</th>
                <th>Zone</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d, i) => (
                <tr key={i}>
                  <td>{d.name}</td>
                  <td>{d.pct}&nbsp;%</td>
                  <td>{d.cumPct}&nbsp;%</td>
                  <td>
                    <span
                      style={{
                        fontWeight: 700,
                        color: i < zoneA ?'#dc2626': i < zoneA + 2 ?'#d97706':'#6b7280',
                      }}
                    >
                      {i < zoneA ?'A': i < zoneA + 2 ?'B':'C'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chart */}
      <div className="sim-card" style={{ marginTop:'1rem'}}>
        <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Diagramme de Pareto</p>
        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
            <Tooltip
              formatter={(val, name) =>
                String(name) === 'Occurrences' ? [Number(val), String(name)] : [`${Number(val)} %`, String(name)]
              }
            />
            <ReferenceLine yAxisId="right" y={80} stroke="#dc2626" strokeDasharray="4 4" label={{ value:'80 %', position:'right', fontSize: 11, fill:'#dc2626'}} />
            <Bar yAxisId="left" dataKey="count" name="Occurrences" radius={[4, 4, 0, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={i < zoneA ?'#1d4ed8': i < zoneA + 2 ?'#d97706':'#9ca3af'} />
              ))}
            </Bar>
            <Line yAxisId="right" type="monotone" dataKey="cumPct" name="% cumulé" stroke="#dc2626" strokeWidth={2} dot={{ r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Feedback */}
      <div className="sim-feedback sim-feedback--blue" style={{ marginTop:'0.75rem'}}>
        <strong>Règle 80/20 :</strong> Les{''}
        <strong>{zoneA} défaut{zoneA > 1 ?'s':''} de la zone A</strong> (en bleu)
        représentent environ 80&nbsp;% de vos problèmes. Concentrez vos actions correctives sur eux en priorité.
      </div>

      <button className="sim-reset-btn" onClick={() => setRows(INITIAL)}>
        Réinitialiser
      </button>
    </div>
  )
}
