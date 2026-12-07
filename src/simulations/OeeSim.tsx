import { useState } from'react'

function GaugeRing({ pct, color }: { pct: number; color: string }) {
  const r = 54
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  return (
    <div className="sim-gauge" style={{ width: 140, height: 140 }}>
      <svg width={140} height={140} viewBox="0 0 140 140">
        <circle cx={70} cy={70} r={r} fill="none" stroke="#e5e7eb" strokeWidth={14} />
        <circle
          cx={70}
          cy={70}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={14}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ transition:'stroke-dasharray 0.4s ease'}}
        />
      </svg>
      <div className="sim-gauge__text">
        <div className="sim-gauge__pct" style={{ color }}>{pct}&nbsp;%</div>
        <div className="sim-gauge__name">OEE</div>
      </div>
    </div>
  )
}

function sliderColor(val: number, good: number, warn: number) {
  if (val >= good) return'#16a34a'
  if (val >= warn) return'#d97706'
  return'#dc2626'
}

export default function OeeSim() {
  const [dispo, setDispo] = useState(90)
  const [perf, setPerf] = useState(88)
  const [qual, setQual] = useState(97)

  const oee = Math.round((dispo / 100) * (perf / 100) * (qual / 100) * 100)

  const oeeColor = oee >= 85 ?'#16a34a': oee >= 65 ?'#d97706':'#dc2626'

  const weakest = (() => {
    const gaps = [
      { name:'Disponibilité', gap: 95 - dispo },
      { name:'Performance', gap: 95 - perf },
      { name:'Qualité', gap: 99 - qual },
    ]
    return gaps.sort((a, b) => b.gap - a.gap)[0]
  })()

  const feedbackClass =
    oee >= 85 ?'sim-feedback--green': oee >= 65 ?'sim-feedback--orange':'sim-feedback--red'

  const feedbackMsg =
    oee >= 85
      ? ` OEE ${oee} % — Niveau classe mondiale atteint (≥ 85 %). Continuez à surveiller la ${weakest.name}.`
      : oee >= 65
      ? ` OEE ${oee} % — En dessous de la classe mondiale. Levier prioritaire : ${weakest.name}.`
      : ` OEE ${oee} % — Performance critique. Agissez en urgence sur : ${weakest.name}.`

  return (
    <div className="sim">
      <p className="sim__title">Simulateur OEE</p>
      <p className="sim__subtitle">
        Ajustez les trois composantes — l&apos;OEE se recalcule en direct et identifie le levier d&apos;amélioration.
      </p>

      <div className="sim-grid sim-grid--2">
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'1rem'}}> Paramètres</p>

          {[
            { label:'Disponibilité', val: dispo, set: setDispo, good: 90, warn: 75 },
            { label:'Performance', val: perf, set: setPerf, good: 95, warn: 80 },
            { label:'Qualité', val: qual, set: setQual, good: 99, warn: 90 },
          ].map(({ label, val, set, good, warn }) => (
            <div key={label}>
              <div className="sim-slider-row">
                <label>{label}</label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={val}
                  onChange={(e) => set(Number(e.target.value))}
                  style={{ accentColor: sliderColor(val, good, warn) }}
                />
                <span className="sim-val" style={{ color: sliderColor(val, good, warn) }}>
                  {val}&nbsp;%
                </span>
              </div>
              <div className="sim-progress-bar" style={{ marginBottom:'0.75rem'}}>
                <div
                  className="sim-progress-bar__fill"
                  style={{ width: `${val}%`, background: sliderColor(val, good, warn) }}
                />
              </div>
            </div>
          ))}

          <table className="sim-table" style={{ marginTop:'0.5rem'}}>
            <tbody>
              <tr>
                <td>Disponibilité</td>
                <td><strong>{dispo}&nbsp;%</strong></td>
                <td>Cible&nbsp;≥&nbsp;90&nbsp;%</td>
              </tr>
              <tr>
                <td>Performance</td>
                <td><strong>{perf}&nbsp;%</strong></td>
                <td>Cible&nbsp;≥&nbsp;95&nbsp;%</td>
              </tr>
              <tr>
                <td>Qualité</td>
                <td><strong>{qual}&nbsp;%</strong></td>
                <td>Cible&nbsp;≥&nbsp;99&nbsp;%</td>
              </tr>
              <tr style={{ fontWeight: 700 }}>
                <td>OEE</td>
                <td style={{ color: oeeColor, fontSize:'1.1rem'}}><strong>{oee}&nbsp;%</strong></td>
                <td>Cible&nbsp;≥&nbsp;85&nbsp;%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="sim-card" style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1rem'}}>
          <GaugeRing pct={oee} color={oeeColor} />

          <div style={{ textAlign:'center'}}>
            <p style={{ fontWeight: 700, fontSize:'0.95rem', marginBottom:'0.25rem'}}>
              Levier prioritaire
            </p>
            <p style={{ fontSize:'1.1rem', color:'#dc2626', fontWeight: 800 }}>
              {weakest.name}
            </p>
            <p style={{ fontSize:'0.8rem', color:'#6b7280'}}>
              Écart : {weakest.gap > 0 ? `+${weakest.gap} pts à récupérer` :'objectif atteint'}
            </p>
          </div>

          <div style={{ width:'100%'}}>
            <p style={{ fontWeight: 600, fontSize:'0.85rem', marginBottom:'0.5rem'}}>Décomposition visuelle</p>
            {[
              { label:'Dispo', val: dispo, good: 90, warn: 75 },
              { label:'Perf', val: perf, good: 95, warn: 80 },
              { label:'Qual', val: qual, good: 99, warn: 90 },
            ].map(({ label, val, good, warn }) => (
              <div key={label} style={{ marginBottom:'0.5rem'}}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem'}}>
                  <span>{label}</span>
                  <span>{val}&nbsp;%</span>
                </div>
                <div className="sim-progress-bar">
                  <div
                    className="sim-progress-bar__fill"
                    style={{ width: `${val}%`, background: sliderColor(val, good, warn) }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`sim-feedback ${feedbackClass}`}>{feedbackMsg}</div>

      <button className="sim-reset-btn" onClick={() => { setDispo(90); setPerf(88); setQual(97) }}>
        Réinitialiser
      </button>
    </div>
  )
}
