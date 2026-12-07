import { useState } from'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from'recharts'

const AUDIT_THEMES = [
  { id:'equipements', label:'1. Gestion des équipements', max: 45 },
  { id:'maintenance123', label:'2. Maintenance 1-2-3', max: 24 },
  { id:'stocks', label:'3. Stocks pièces de rechange', max: 42 },
  { id:'travaux', label:'4. Gestion des travaux', max: 36 },
  { id:'fiabilite', label:'5. Fiabilité / Disponibilité', max: 39 },
  { id:'couts', label:'6. Analyse des coûts', max: 30 },
  { id:'planification', label:'7. Planification', max: 36 },
  { id:'bdd', label:'8. Base de données', max: 27 },
]

const TOTAL_MAX = AUDIT_THEMES.reduce((s, t) => s + t.max, 0)

export default function TpmSim() {
  const [scores, setScores] = useState<Record<string, number>>(Object.fromEntries(AUDIT_THEMES.map(t => [t.id, 0])))
  const [n0, setN0] = useState(14)
  const [dt, setDt] = useState(150)
  const [failures, setFailures] = useState([0, 1, 2, 4, 5, 2])
  const [targetR, setTargetR] = useState(90)

  const totalScore = Object.values(scores).reduce((s, v) => s + v, 0)
  const globalPct = Math.round((totalScore / TOTAL_MAX) * 100)
  const maturity = globalPct >= 70 ?'Avancé': globalPct >= 40 ?'En développement': globalPct >= 20 ?'Basique':'Critique'
  const matColor = globalPct >= 70 ?'#16a34a': globalPct >= 40 ?'#d97706':'#dc2626'

  // Reliability R(t)
  const fiabChart: { t: number; lambda: number; Rt: number }[] = []
  let inService = n0
  failures.forEach((f, i) => {
    const lambda = inService > 0 ? +(f / (inService * dt) * 1e4).toFixed(2) : 0
    const Rt = +(inService / n0 * 100).toFixed(1)
    fiabChart.push({ t: i * dt, lambda, Rt })
    inService = Math.max(0, inService - f)
  })

  // Find period for target R
  const targetPeriod = (() => {
    for (let i = 0; i < fiabChart.length - 1; i++) {
      if (fiabChart[i].Rt >= targetR && fiabChart[i + 1].Rt < targetR) {
        const slope = (fiabChart[i + 1].Rt - fiabChart[i].Rt) / dt
        if (slope !== 0) {
          const extra = (targetR - fiabChart[i].Rt) / slope
          return Math.round(i * dt + extra)
        }
        return i * dt
      }
    }
    return fiabChart.length > 0 && fiabChart[fiabChart.length - 1].Rt >= targetR ? (fiabChart.length - 1) * dt : null
  })()

  return (
    <div className="sim">
      <p className="sim__title">Simulateur TPM</p>
      <p className="sim__subtitle">
        Évaluez la maturité maintenance avec l&apos;audit ADEPA-CETIM et calculez la courbe de fiabilité R(t) de vos équipements.
      </p>

      <div className="sim-grid sim-grid--2">
        {/* Audit */}
        <div className="sim-card">
          <p style={{ fontWeight: 700, marginBottom:'0.75rem'}}> Audit ADEPA-CETIM</p>
          {AUDIT_THEMES.map(t => {
            const pct = Math.round((scores[t.id] / t.max) * 100)
            return (
              <div key={t.id} style={{ marginBottom:'0.6rem'}}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem', marginBottom: 2 }}>
                  <span style={{ fontWeight: 500 }}>{t.label}</span>
                  <span style={{ fontWeight: 700 }}>{scores[t.id]}/{t.max} ({pct} %)</span>
                </div>
                <input
                  type="range" min={0} max={t.max} value={scores[t.id]}
                  onChange={e => setScores(prev => ({ ...prev, [t.id]: Number(e.target.value) }))}
                  style={{ width:'100%', accentColor: pct >= 60 ?'#16a34a': pct >= 30 ?'#d97706':'#dc2626'}}
                />
              </div>
            )
          })}

          <div style={{ marginTop:'0.75rem', padding:'0.75rem', borderRadius: 8, background: `${matColor}15`, border: `2px solid ${matColor}`, textAlign:'center'}}>
            <div style={{ fontSize:'1.8rem', fontWeight: 800, color: matColor }}>{globalPct} %</div>
            <div style={{ fontSize:'0.85rem', fontWeight: 600, color: matColor }}>{maturity}</div>
            <div style={{ fontSize:'0.75rem', color:'#6b7280'}}>{totalScore} / {TOTAL_MAX} points</div>
          </div>
        </div>

        {/* Reliability */}
        <div className="sim-card">
          <p style={{ fontWeight: 700, marginBottom:'0.75rem'}}> Courbe de fiabilité R(t)</p>

          <div className="sim-grid sim-grid--2" style={{ marginBottom:'0.75rem'}}>
            <div>
              <label style={{ fontSize:'0.78rem', fontWeight: 600 }}>N₀ équipements</label>
              <input type="number" min={1} max={50} value={n0} onChange={e => setN0(Number(e.target.value))} style={{ width:'100%', marginTop: 2, padding:'0.3rem', border:'1px solid #e5e7eb', borderRadius: 6 }} />
            </div>
            <div>
              <label style={{ fontSize:'0.78rem', fontWeight: 600 }}>Δt (heures)</label>
              <input type="number" min={50} max={500} step={50} value={dt} onChange={e => setDt(Number(e.target.value))} style={{ width:'100%', marginTop: 2, padding:'0.3rem', border:'1px solid #e5e7eb', borderRadius: 6 }} />
            </div>
          </div>

          <p style={{ fontSize:'0.78rem', fontWeight: 600, marginBottom:'0.4rem'}}>Défaillances par intervalle Δt :</p>
          <div style={{ display:'flex', gap: 6, flexWrap:'wrap', marginBottom:'0.75rem'}}>
            {failures.map((f, i) => (
              <div key={i} style={{ textAlign:'center'}}>
                <div style={{ fontSize:'0.68rem', color:'#6b7280'}}>{i * dt}h</div>
                <input
                  type="number" min={0} max={n0} value={f}
                  onChange={e => setFailures(prev => prev.map((v, j) => j === i ? Number(e.target.value) : v))}
                  style={{ width: 44, padding:'0.2rem', border:'1px solid #e5e7eb', borderRadius: 6, textAlign:'center', fontSize:'0.85rem'}}
                />
              </div>
            ))}
          </div>

          <div className="sim-slider-row" style={{ marginBottom:'0.5rem'}}>
            <label style={{ fontSize:'0.78rem'}}>Cible R(t) ≥</label>
            <input type="range" min={50} max={99} value={targetR} onChange={e => setTargetR(Number(e.target.value))} />
            <span className="sim-val">{targetR} %</span>
          </div>

          {targetPeriod !== null ? (
            <div className="sim-feedback sim-feedback--green" style={{ marginBottom:'0.5rem'}}>
              Remplacement préventif tous les <strong>{targetPeriod} h</strong> pour maintenir R(t) ≥ {targetR} %
            </div>
          ) : (
            <div className="sim-feedback sim-feedback--orange" style={{ marginBottom:'0.5rem'}}>
              R(t) ne descend pas sous {targetR} % sur la plage observée.
            </div>
          )}

          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={fiabChart} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="t" label={{ value:'h', position:'insideRight', offset: 0, fontSize: 10 }} tick={{ fontSize: 10 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} unit="%" />
              <Tooltip formatter={(v) => [`${Number(v)} %`,'R(t)']} />
              <ReferenceLine y={targetR} stroke="#d97706" strokeDasharray="4 4" label={{ value: `${targetR}%`, position:'right', fontSize: 10, fill:'#d97706'}} />
              <Line type="monotone" dataKey="Rt" stroke="#1d4ed8" strokeWidth={2} dot={{ r: 4 }} name="R(t)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Radar-like score bars */}
      <div className="sim-card" style={{ marginTop:'1rem'}}>
        <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Synthèse par thème</p>
        <div className="sim-grid sim-grid--2">
          {AUDIT_THEMES.map(t => {
            const pct = Math.round((scores[t.id] / t.max) * 100)
            const c = pct >= 60 ?'#16a34a': pct >= 30 ?'#d97706':'#dc2626'
            return (
              <div key={t.id} style={{ marginBottom:'0.4rem'}}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.78rem', marginBottom: 2 }}>
                  <span>{t.label.split('.')[1]}</span>
                  <span style={{ color: c, fontWeight: 700 }}>{pct} %</span>
                </div>
                <div className="sim-progress-bar">
                  <div className="sim-progress-bar__fill" style={{ width: `${pct}%`, background: c }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <button className="sim-reset-btn" onClick={() => {
        setScores(Object.fromEntries(AUDIT_THEMES.map(t => [t.id, 0])))
        setN0(14); setDt(150)
        setFailures([0, 1, 2, 4, 5, 2])
        setTargetR(90)
      }}>
        Réinitialiser</button>
    </div>
  )
}
