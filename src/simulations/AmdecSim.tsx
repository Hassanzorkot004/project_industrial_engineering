import { useState } from'react'

interface Row {
  element: string
  mode: string
  cause: string
  effet: string
  g: number
  f: number
  d: number
}

const INITIAL: Row[] = [
  { element:'Moteur électrique', mode:'Pas de rotation', cause:'Pas d\'alimentation', effet:'Système de graissage arrêté', g: 2, f: 2, d: 2 },
  { element:'Pompe de graissage', mode:'Baisse de débit', cause:'Détérioration flexibles', effet:'Usure colonnes et vérins', g: 3, f: 1, d: 2 },
  { element:'Manomètre pression', mode:'Ne réagit pas', cause:'Usure', effet:'Problème de suivi préventif', g: 2, f: 2, d: 2 },
  { element:'Flexible hydraulique', mode:'Déchirure', cause:'Fatigue matériau', effet:'Alarme machine', g: 2, f: 2, d: 2 },
]

function iprColor(ipr: number) {
  if (ipr > 18) return'#dc2626'
  if (ipr > 12) return'#d97706'
  return'#16a34a'
}

function iprLabel(ipr: number) {
  if (ipr > 18) return'Action requise'
  if (ipr > 12) return'Limite acceptable'
  return'RAS'
}

export default function AmdecSim() {
  const [rows, setRows] = useState<Row[]>(INITIAL)

  function update(idx: number, field: keyof Row, val: string | number) {
    setRows((prev) => prev.map((r, i) => i === idx ? { ...r, [field]: val } : r))
  }

  function addRow() {
    setRows((prev) => [...prev, { element:'Nouvel élément', mode:'Mode', cause:'Cause', effet:'Effet', g: 1, f: 1, d: 1 }])
  }

  const iprs = rows.map((r) => r.g * r.f * r.d)
  const maxIpr = Math.max(...iprs)
  const critical = iprs.filter((v) => v > 18).length

  return (
    <div className="sim">
      <p className="sim__title">Simulateur AMDEC</p>
      <p className="sim__subtitle">
        Ajustez la Gravité (G), Fréquence (F) et Détectabilité (D) pour chaque mode de défaillance — l&apos;IPR se calcule en direct.
      </p>

      <div className="sim-feedback sim-feedback--blue" style={{ marginBottom:'1rem'}}>
        <strong>Formule :</strong> IPR = G × F × D &nbsp;|&nbsp;
        IPR &lt; 12 →  RAS &nbsp;|&nbsp; 12–18 →  Limite &nbsp;|&nbsp; &gt; 18 →  Action requise
      </div>

      <div style={{ overflowX:'auto'}}>
        <table className="sim-table">
          <thead>
            <tr>
              <th>Élément</th>
              <th>Mode de défaillance</th>
              <th>G (1-10)</th>
              <th>F (1-10)</th>
              <th>D (1-10)</th>
              <th>IPR</th>
              <th>Statut</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const ipr = iprs[i]
              return (
                <tr key={i} style={{ background: ipr > 18 ?'#fff1f2': ipr > 12 ?'#fffbeb':'transparent'}}>
                  <td>
                    <input type="text" value={r.element} onChange={(e) => update(i,'element', e.target.value)} style={{ minWidth: 120 }} />
                  </td>
                  <td>
                    <input type="text" value={r.mode} onChange={(e) => update(i,'mode', e.target.value)} style={{ minWidth: 120 }} />
                  </td>
                  {(['g','f','d'] as const).map((field) => (
                    <td key={field}>
                      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap: 2 }}>
                        <input
                          type="range"
                          min={1}
                          max={10}
                          value={r[field]}
                          onChange={(e) => update(i, field, Number(e.target.value))}
                          style={{ width: 70, accentColor:'#1d4ed8'}}
                        />
                        <span style={{ fontWeight: 700, fontSize:'0.9rem'}}>{r[field]}</span>
                      </div>
                    </td>
                  ))}
                  <td style={{ fontWeight: 800, fontSize:'1.1rem', color: iprColor(ipr) }}>{ipr}</td>
                  <td style={{ fontWeight: 600, color: iprColor(ipr), whiteSpace:'nowrap'}}>{iprLabel(ipr)}</td>
                  <td>
                    <button onClick={() => setRows((prev) => prev.filter((_, j) => j !== i))} style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626'}}></button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <button onClick={addRow} className="sim-add-btn">
        + Ajouter une ligne
      </button>

      <div className="sim-grid sim-grid--3" style={{ marginTop:'1rem'}}>
        <div className="sim-card sim-kpi">
          <div className="sim-kpi__value" style={{ color: iprColor(maxIpr) }}>{maxIpr}</div>
          <div className="sim-kpi__label">IPR maximum</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${critical > 0 ?'sim-kpi__value--red':'sim-kpi__value--green'}`}>{critical}</div>
          <div className="sim-kpi__label">Mode(s) critiques (IPR &gt; 18)</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className="sim-kpi__value sim-kpi__value--orange">
            {Math.round(iprs.reduce((s, v) => s + v, 0) / Math.max(iprs.length, 1))}
          </div>
          <div className="sim-kpi__label">IPR moyen</div>
        </div>
      </div>

      <div className={`sim-feedback ${critical > 0 ?'sim-feedback--red':'sim-feedback--green'}`}>
        {critical > 0
          ? ` ${critical} mode(s) de défaillance nécessitent une action immédiate (IPR > 18). Priorité : réduire la Détectabilité (D) ou la Fréquence (F).`
          :'Tous les IPR sont sous 18. Maintenez la surveillance préventive existante.'}
      </div>

      <button className="sim-reset-btn" onClick={() => setRows(INITIAL)}>
        Réinitialiser</button>
    </div>
  )
}
