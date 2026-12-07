import { useState } from'react'

interface Op {
  name: string
  type:'Manuel'|'Machine'
  times: number[]
  allure: number
  k: number
}

const INITIAL: Op[] = [
  { name:'Prendre brut et positionner', type:'Manuel', times: [4.2, 4.0, 4.1, 4.3, 4.1, 4.0, 4.2, 4.1, 4.0, 4.1], allure: 105, k: 37 },
  { name:'Lancer cycle machine', type:'Machine', times: [15, 15, 15, 15, 15, 15, 15, 15, 15, 15], allure: 100, k: 0 },
  { name:'Débrider et évacuer', type:'Manuel', times: [5.4, 5.6, 5.3, 5.5, 5.4, 5.2, 5.5, 5.4, 5.3, 5.4], allure: 95, k: 37 },
  { name:'Contrôle dimensionnel', type:'Manuel', times: [3.8, 3.9, 3.7, 3.8, 4.0, 3.8, 3.7, 3.9, 3.8, 3.8], allure: 100, k: 37 },
]

export default function ChronometrageSim() {
  const [ops, setOps] = useState<Op[]>(INITIAL)
  const [globalK, setGlobalK] = useState(37)

  function updateTime(opIdx: number, tIdx: number, val: string) {
    const v = Math.max(0, parseFloat(val) || 0)
    setOps((prev) => prev.map((op, i) => i === opIdx ? { ...op, times: op.times.map((t, j) => j === tIdx ? v : t) } : op))
  }

  function updateAllure(opIdx: number, val: string) {
    setOps((prev) => prev.map((op, i) => i === opIdx ? { ...op, allure: Math.max(50, Math.min(150, parseInt(val) || 100)) } : op))
  }

  function toggleType(opIdx: number) {
    setOps((prev) => prev.map((op, i) => i === opIdx ? { ...op, type: op.type ==='Manuel'?'Machine':'Manuel', k: op.type ==='Manuel'? 0 : globalK } : op))
  }

  const results = ops.map((op) => {
    const avg = op.times.reduce((s, t) => s + t, 0) / op.times.length
    const tn = avg * (op.allure / 100)
    const kEff = op.type ==='Machine'? 0 : op.k
    const ts = tn * (1 + kEff / 100)
    return { avg: +avg.toFixed(2), tn: +tn.toFixed(2), ts: +ts.toFixed(2) }
  })

  const totalTs = results.reduce((s, r) => s + r.ts, 0)
  const cadence = totalTs > 0 ? Math.round(3600 / totalTs) : 0

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Chronométrage</p>
      <p className="sim__subtitle">
        Modifiez les temps relevés, l&apos;allure et le coefficient K — Tn et Ts se calculent automatiquement.
      </p>

      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <div className="sim-slider-row">
          <label style={{ fontWeight: 700 }}>Coefficient K global (manuels)</label>
          <input type="range" min={0} max={60} value={globalK} onChange={(e) => { const v = Number(e.target.value); setGlobalK(v); setOps(prev => prev.map(op => op.type ==='Manuel'? { ...op, k: v } : op)) }} />
          <span className="sim-val">{globalK}&nbsp;%</span>
        </div>
      </div>

      {ops.map((op, opIdx) => {
        const r = results[opIdx]
        return (
          <div key={opIdx} className="sim-card" style={{ marginBottom:'1rem'}}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.75rem', flexWrap:'wrap', gap:'0.5rem'}}>
              <span style={{ fontWeight: 700 }}>{op.name}</span>
              <button
                onClick={() => toggleType(opIdx)}
                className="sim-chip"
                style={{ cursor:'pointer'}}
                data-type={op.type}
              >
                {op.type ==='Manuel'?'Manuel':'Machine'}
              </button>
            </div>

            <div style={{ overflowX:'auto', marginBottom:'0.75rem'}}>
              <table className="sim-table">
                <thead>
                  <tr>
                    {op.times.map((_, j) => <th key={j}>C{j + 1}</th>)}
                    <th>Moy.</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {op.times.map((t, j) => (
                      <td key={j}>
                        <input
                          type="number"
                          min={0}
                          step={0.1}
                          value={t}
                          onChange={(e) => updateTime(opIdx, j, e.target.value)}
                          style={{ width: 52 }}
                        />
                      </td>
                    ))}
                    <td style={{ fontWeight: 700 }}>{r.avg}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap', alignItems:'center'}}>
              <div className="sim-slider-row" style={{ flex: 1, minWidth: 200 }}>
                <label>Allure JA</label>
                <input type="range" min={50} max={150} value={op.allure} onChange={(e) => updateAllure(opIdx, e.target.value)} />
                <span className="sim-val">{op.allure}&nbsp;%</span>
              </div>
              <div style={{ display:'flex', gap:'1rem', fontSize:'0.9rem'}}>
                <span>Tn&nbsp;=&nbsp;<strong>{r.tn}&nbsp;s</strong></span>
                <span>K&nbsp;=&nbsp;<strong>{op.type ==='Machine'? 0 : op.k}&nbsp;%</strong></span>
                <span style={{ color:'#1d4ed8', fontWeight: 700 }}>Ts&nbsp;=&nbsp;{r.ts}&nbsp;s</span>
              </div>
            </div>
          </div>
        )
      })}

      <div className="sim-grid sim-grid--2" style={{ marginTop:'0.5rem'}}>
        <div className="sim-card sim-kpi">
          <div className="sim-kpi__value sim-kpi__value--green">{totalTs.toFixed(2)}&nbsp;s</div>
          <div className="sim-kpi__label">Temps standard total (Ts cycle)</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className="sim-kpi__value sim-kpi__value--orange">{cadence}</div>
          <div className="sim-kpi__label">Cadence horaire standard (pcs/h)</div>
        </div>
      </div>

      <div className="sim-feedback sim-feedback--blue" style={{ marginTop:'0.75rem'}}>
        <strong>Formules rappel :</strong> Tn = Moy × Allure/100 &nbsp;|&nbsp; Ts (manuel) = Tn × (1 + K/100) &nbsp;|&nbsp; Ts (machine) = Tn &nbsp;|&nbsp; Cadence = 3600 / Ts
      </div>

      <button className="sim-reset-btn" onClick={() => { setOps(INITIAL); setGlobalK(37) }}>
        Réinitialiser</button>
    </div>
  )
}
