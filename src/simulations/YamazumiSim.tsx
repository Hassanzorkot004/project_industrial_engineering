import { useState } from'react'

interface Poste {
  name: string
  va: number
  nvan: number
  nva: number
}

const INITIAL: Poste[] = [
  { name:'Poste 1', va: 18, nvan: 5.5, nva: 4.5 },
  { name:'Poste 2', va: 22, nvan: 4, nva: 9 },
  { name:'Poste 3', va: 19.5, nvan: 9.5, nva: 0 },
  { name:'Poste 4', va: 4, nvan: 13.5, nva: 3.5 },
  { name:'Poste 5', va: 17.5, nvan: 6.5, nva: 0 },
]

const BAR_H = 180 // px total height of chart area

export default function YamazumiSim() {
  const [postes, setPostes] = useState<Poste[]>(INITIAL)
  const [takt, setTakt] = useState(30)

  function update(idx: number, field: keyof Poste, raw: string) {
    const v = Math.max(0, parseFloat(raw) || 0)
    setPostes((prev) => prev.map((p, i) => (i === idx ? { ...p, [field]: v } : p)))
  }

  const totals = postes.map((p) => p.va + p.nvan + p.nva)
  const maxTotal = Math.max(...totals, takt)
  const scale = BAR_H / maxTotal

  const taktPx = takt * scale
  const sumAll = totals.reduce((s, t) => s + t, 0)
  const tRate = Math.round((sumAll / (postes.length * takt)) * 100)

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Yamazumi</p>
      <p className="sim__subtitle">
        Ajustez les temps par poste et le Takt Time — les barres se mettent à jour et les goulots s&apos;affichent en rouge.
      </p>

      <div className="sim-grid sim-grid--2">
        {/* Controls */}
        <div className="sim-card">
          <div className="sim-slider-row" style={{ marginBottom:'1rem'}}>
            <label style={{ fontWeight: 700 }}> Takt Time</label>
            <input type="range" min={10} max={60} value={takt} onChange={(e) => setTakt(Number(e.target.value))} />
            <span className="sim-val" style={{ color:'#dc2626'}}>{takt}&nbsp;s</span>
          </div>

          <table className="sim-table">
            <thead>
              <tr>
                <th>Poste</th>
                <th style={{ color:'#16a34a'}}>VA (s)</th>
                <th style={{ color:'#d97706'}}>NVAN (s)</th>
                <th style={{ color:'#dc2626'}}>NVA (s)</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {postes.map((p, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{p.name}</td>
                  {(['va','nvan','nva'] as const).map((f) => (
                    <td key={f}>
                      <input
                        type="number"
                        min={0}
                        step={0.5}
                        value={p[f]}
                        onChange={(e) => update(i, f, e.target.value)}
                        style={{ width: 60 }}
                      />
                    </td>
                  ))}
                  <td style={{ fontWeight: 700, color: totals[i] > takt ?'#dc2626':'#16a34a'}}>
                    {totals[i].toFixed(1)}&nbsp;s
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Chart */}
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'0.5rem'}}> Diagramme Yamazumi</p>

          <div style={{ position:'relative', height: BAR_H + 40 }}>
            {/* Takt line */}
            <div
              style={{
                position:'absolute',
                left: 0,
                right: 0,
                bottom: 20 + taktPx,
                borderTop:'2px dashed #dc2626',
                zIndex: 2,
              }}
            >
              <span style={{ fontSize:'0.65rem', color:'#dc2626', fontWeight: 700, position:'absolute', right: 0, top: -16 }}>
                Takt {takt}s
              </span>
            </div>

            {/* Bars */}
            <div
              style={{
                position:'absolute',
                bottom: 20,
                left: 0,
                right: 0,
                height: BAR_H,
                display:'flex',
                alignItems:'flex-end',
                gap: 8,
              }}
            >
              {postes.map((p, i) => {
                const total = totals[i]
                const over = total > takt
                const vaPx = p.va * scale
                const nvanPx = p.nvan * scale
                const nvaPx = p.nva * scale
                return (
                  <div key={i} style={{ flex: 1, display:'flex', flexDirection:'column', alignItems:'center'}}>
                    <span style={{ fontSize:'0.7rem', fontWeight: 700, color: over ?'#dc2626':'#16a34a', marginBottom: 2 }}>
                      {total.toFixed(1)}s
                    </span>
                    <div style={{ width:'100%', border: over ?'2px solid #dc2626':'none', borderRadius: 4 }}>
                      {nvaPx > 0 && (
                        <div style={{ background:'#dc2626', height: nvaPx, width:'100%', borderRadius: p.nvan === 0 && p.va === 0 ? 4 :'0'}} title="NVA" />
                      )}
                      {nvanPx > 0 && (
                        <div style={{ background:'#d97706', height: nvanPx, width:'100%'}} title="NVAN" />
                      )}
                      {vaPx > 0 && (
                        <div style={{ background:'#16a34a', height: vaPx, width:'100%', borderRadius:'4px 4px 0 0'}} title="VA" />
                      )}
                    </div>
                    <span style={{ fontSize:'0.65rem', marginTop: 4, color:'#6b7280', textAlign:'center'}}>
                      {p.name.replace('Poste','P')}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Legend */}
          <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap', fontSize:'0.75rem', marginTop:'0.5rem'}}>
            {[['#16a34a','VA'], ['#d97706','NVAN'], ['#dc2626','NVA / Goulot']].map(([c, l]) => (
              <span key={l} style={{ display:'flex', alignItems:'center', gap: 4 }}>
                <span style={{ width: 12, height: 12, background: c, borderRadius: 2, display:'inline-block'}} />
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="sim-grid sim-grid--3" style={{ marginTop:'0.75rem'}}>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${tRate >= 85 ?'sim-kpi__value--green': tRate >= 70 ?'sim-kpi__value--orange':'sim-kpi__value--red'}`}>
            {tRate}&nbsp;%
          </div>
          <div className="sim-kpi__label">Taux d&apos;équilibrage (cible ≥ 85 %)</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${postes.filter((_, i) => totals[i] > takt).length === 0 ?'sim-kpi__value--green':'sim-kpi__value--red'}`}>
            {postes.filter((_, i) => totals[i] > takt).length}
          </div>
          <div className="sim-kpi__label">Poste(s) en surcharge</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className="sim-kpi__value sim-kpi__value--orange">
            {postes.reduce((s, p) => s + p.nva, 0).toFixed(1)}&nbsp;s
          </div>
          <div className="sim-kpi__label">NVA total à éliminer</div>
        </div>
      </div>

      <div className={`sim-feedback ${tRate >= 85 ?'sim-feedback--green':'sim-feedback--orange'}`}>
        {tRate >= 85
          ? ` Ligne équilibrée — taux ${tRate} %. Aucun poste ne dépasse le Takt Time.`
          : ` Taux d'équilibrage ${tRate} % (cible 85 %). Réduisez la NVA des postes en surcharge ou transférez des opérations.`}
      </div>

      <button className="sim-reset-btn" onClick={() => { setPostes(INITIAL); setTakt(30) }}>
        Réinitialiser
      </button>
    </div>
  )
}
