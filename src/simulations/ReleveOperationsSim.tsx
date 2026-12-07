import { useState } from'react'

type Cat ='VA'|'NVAN'|'NVA'
type TaskType ='Manuelle'|'Contrôle'|'Machine/Attente'

interface Op {
  id: number
  poste: number
  desc: string
  taskType: TaskType
  cat: Cat
  ts: number
}

const INITIAL: Op[] = [
  { id: 1, poste: 1, desc:'Prendre châssis et positionner sur gabarit', taskType:'Manuelle', cat:'NVAN', ts: 5.5 },
  { id: 2, poste: 1, desc:'Clipser les 4 pattes de fixation', taskType:'Manuelle', cat:'VA', ts: 12.0 },
  { id: 3, poste: 1, desc:'Déplacement chercher joints', taskType:'Manuelle', cat:'NVA', ts: 4.5 },
  { id: 4, poste: 1, desc:'Insérer joint d\'étanchéité', taskType:'Manuelle', cat:'VA', ts: 6.0 },
  { id: 5, poste: 2, desc:'Approcher sous-ensemble moteur', taskType:'Manuelle', cat:'NVAN', ts: 4.0 },
  { id: 6, poste: 2, desc:'Visser 4 vis M5 au tournevis', taskType:'Manuelle', cat:'VA', ts: 14.5 },
  { id: 7, poste: 2, desc:'Attendre descente vérin sertissage', taskType:'Machine/Attente', cat:'NVA', ts: 5.0 },
  { id: 8, poste: 2, desc:'Monter capot de protection', taskType:'Manuelle', cat:'VA', ts: 7.5 },
  { id: 9, poste: 3, desc:'Connecter faisceau principal', taskType:'Manuelle', cat:'VA', ts: 11.0 },
  { id: 10, poste: 3, desc:'Serrer collier de maintien', taskType:'Manuelle', cat:'VA', ts: 8.5 },
  { id: 11, poste: 3, desc:'Vérifier couple de serrage', taskType:'Contrôle', cat:'NVAN', ts: 6.5 },
  { id: 12, poste: 4, desc:'Brancher banc de test', taskType:'Contrôle', cat:'NVAN', ts: 4.5 },
  { id: 13, poste: 4, desc:'Lancer cycle test électrique', taskType:'Contrôle', cat:'NVAN', ts: 9.0 },
  { id: 14, poste: 4, desc:'Chercher stylo et cocher fiche papier', taskType:'Manuelle', cat:'NVA', ts: 3.5 },
  { id: 15, poste: 5, desc:'Former carton et insérer calage', taskType:'Manuelle', cat:'NVAN', ts: 6.5 },
  { id: 16, poste: 5, desc:'Emballer produit fini', taskType:'Manuelle', cat:'VA', ts: 9.5 },
  { id: 17, poste: 5, desc:'Fermer carton et palettiser', taskType:'Manuelle', cat:'VA', ts: 8.0 },
]

const CAT_COLORS: Record<Cat, string> = { VA:'#16a34a', NVAN:'#d97706', NVA:'#dc2626'}
const NUM_POSTES = 5

export default function ReleveOperationsSim() {
  const [ops, setOps] = useState<Op[]>(INITIAL)
  const [takt, setTakt] = useState(30)

  function update(id: number, field: keyof Op, val: string | number) {
    setOps(prev => prev.map(o => o.id !== id ? o : { ...o, [field]: val }))
  }

  function addOp() {
    const newId = Math.max(...ops.map(o => o.id)) + 1
    setOps(prev => [...prev, { id: newId, poste: 1, desc:'Nouvelle opération', taskType:'Manuelle', cat:'VA', ts: 5 }])
  }

  function removeOp(id: number) {
    setOps(prev => prev.filter(o => o.id !== id))
  }

  // Poste aggregates
  const postes = Array.from({ length: NUM_POSTES }, (_, i) => {
    const p = i + 1
    const pOps = ops.filter(o => o.poste === p)
    const va = pOps.filter(o => o.cat ==='VA').reduce((s, o) => s + o.ts, 0)
    const nvan = pOps.filter(o => o.cat ==='NVAN').reduce((s, o) => s + o.ts, 0)
    const nva = pOps.filter(o => o.cat ==='NVA').reduce((s, o) => s + o.ts, 0)
    return { p, va, nvan, nva, total: va + nvan + nva }
  })

  const maxH = 180
  const maxTotal = Math.max(...postes.map(p => p.total), takt)
  const scale = maxH / maxTotal

  const totalNva = ops.filter(o => o.cat ==='NVA').reduce((s, o) => s + o.ts, 0)
  const tRate = Math.round(postes.reduce((s, p) => s + p.total, 0) / (NUM_POSTES * takt) * 100)

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Relevé des opérations</p>
      <p className="sim__subtitle">
        Classifiez chaque opération en VA / NVAN / NVA — le Yamazumi et le taux d&apos;équilibrage se mettent à jour en direct.
      </p>

      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <div className="sim-slider-row">
          <label style={{ fontWeight: 700 }}> Takt Time</label>
          <input type="range" min={10} max={60} value={takt} onChange={e => setTakt(Number(e.target.value))} />
          <span className="sim-val" style={{ color:'#dc2626'}}>{takt} s</span>
        </div>
      </div>

      <div className="sim-grid sim-grid--2">
        {/* Operations table */}
        <div className="sim-card" style={{ overflowX:'auto', maxHeight: 400, overflowY:'auto'}}>
          <p style={{ fontWeight: 600, marginBottom:'0.5rem'}}> Opérations élémentaires</p>
          <table className="sim-table">
            <thead>
              <tr>
                <th>Poste</th>
                <th>Description</th>
                <th>Catégorie</th>
                <th>Ts (s)</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {ops.map(o => (
                <tr key={o.id} style={{ background: o.cat ==='VA'?'#f0fdf4': o.cat ==='NVA'?'#fff1f2':'#fffbeb'}}>
                  <td>
                    <select value={o.poste} onChange={e => update(o.id,'poste', Number(e.target.value))} style={{ width: 48, padding:'0.2rem', border:'1px solid #e5e7eb', borderRadius: 4, fontSize:'0.82rem'}}>
                      {Array.from({ length: NUM_POSTES }, (_, i) => <option key={i + 1} value={i + 1}>P{i + 1}</option>)}
                    </select>
                  </td>
                  <td><input type="text" value={o.desc} onChange={e => update(o.id,'desc', e.target.value)} style={{ minWidth: 150, fontSize:'0.8rem'}} /></td>
                  <td>
                    <select
                      value={o.cat}
                      onChange={e => update(o.id,'cat', e.target.value as Cat)}
                      style={{ padding:'0.2rem', border: `2px solid ${CAT_COLORS[o.cat]}`, borderRadius: 6, fontSize:'0.78rem', background: `${CAT_COLORS[o.cat]}15`, color: CAT_COLORS[o.cat], fontWeight: 700 }}
                    >
                      <option value="VA">VA</option>
                      <option value="NVAN">NVAN</option>
                      <option value="NVA">NVA</option>
                    </select>
                  </td>
                  <td><input type="number" min={0} step={0.5} value={o.ts} onChange={e => update(o.id,'ts', parseFloat(e.target.value) || 0)} style={{ width: 60 }} /></td>
                  <td><button onClick={() => removeOp(o.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626'}}></button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={addOp} className="sim-add-btn">
            + Ajouter
          </button>
        </div>

        {/* Mini Yamazumi */}
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'0.5rem'}}> Yamazumi — Charge par poste</p>
          <div style={{ position:'relative', height: maxH + 36 }}>
            <div style={{ position:'absolute', left: 0, right: 0, bottom: 20 + takt * scale, borderTop:'2px dashed #dc2626', zIndex: 2 }}>
              <span style={{ fontSize:'0.6rem', color:'#dc2626', fontWeight: 700, position:'absolute', right: 0, top: -14 }}>Takt {takt}s</span>
            </div>
            <div style={{ position:'absolute', bottom: 20, left: 0, right: 0, height: maxH, display:'flex', alignItems:'flex-end', gap: 6 }}>
              {postes.map(p => {
                const over = p.total > takt
                const vaPx = p.va * scale
                const nvanPx = p.nvan * scale
                const nvaPx = p.nva * scale
                return (
                  <div key={p.p} style={{ flex: 1, display:'flex', flexDirection:'column', alignItems:'center'}}>
                    <span style={{ fontSize:'0.68rem', fontWeight: 700, color: over ?'#dc2626':'#16a34a', marginBottom: 2 }}>{p.total.toFixed(1)}s</span>
                    <div style={{ width:'100%', border: over ?'2px solid #dc2626':'none', borderRadius: 4 }}>
                      {nvaPx > 0 && <div style={{ background:'#dc2626', height: nvaPx, width:'100%'}} title="NVA" />}
                      {nvanPx > 0 && <div style={{ background:'#d97706', height: nvanPx, width:'100%'}} title="NVAN" />}
                      {vaPx > 0 && <div style={{ background:'#16a34a', height: vaPx, width:'100%', borderRadius:'4px 4px 0 0'}} title="VA" />}
                    </div>
                    <span style={{ fontSize:'0.65rem', marginTop: 4, color:'#6b7280'}}>P{p.p}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={{ display:'flex', gap:'0.75rem', marginTop:'0.25rem', fontSize:'0.72rem'}}>
            {[['#16a34a','VA'], ['#d97706','NVAN'], ['#dc2626','NVA']].map(([c, l]) => (
              <span key={l} style={{ display:'flex', alignItems:'center', gap: 4 }}>
                <span style={{ width: 10, height: 10, background: c, borderRadius: 2, display:'inline-block'}} />
                {l}
              </span>
            ))}
          </div>

          <div style={{ marginTop:'0.75rem'}}>
            <table className="sim-table" style={{ fontSize:'0.78rem'}}>
              <thead><tr><th>Poste</th><th style={{ color:'#16a34a'}}>VA</th><th style={{ color:'#d97706'}}>NVAN</th><th style={{ color:'#dc2626'}}>NVA</th><th>% VA</th></tr></thead>
              <tbody>
                {postes.map(p => (
                  <tr key={p.p} style={{ background: p.total > takt ?'#fff1f2':'transparent'}}>
                    <td>P{p.p} {p.total > takt ?'':''}</td>
                    <td>{p.va.toFixed(1)}</td>
                    <td>{p.nvan.toFixed(1)}</td>
                    <td>{p.nva.toFixed(1)}</td>
                    <td style={{ fontWeight: 700 }}>{p.total > 0 ? Math.round((p.va / p.total) * 100) : 0}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="sim-grid sim-grid--2" style={{ marginTop:'0.75rem'}}>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${tRate >= 85 ?'sim-kpi__value--green': tRate >= 70 ?'sim-kpi__value--orange':'sim-kpi__value--red'}`}>{tRate} %</div>
          <div className="sim-kpi__label">Taux d&apos;équilibrage (cible ≥ 85 %)</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className="sim-kpi__value sim-kpi__value--red">{totalNva.toFixed(1)} s</div>
          <div className="sim-kpi__label">NVA total à éliminer sur la ligne</div>
        </div>
      </div>

      <div className={`sim-feedback ${tRate >= 85 ?'sim-feedback--green':'sim-feedback--orange'}`} style={{ marginTop:'0.75rem'}}>
        {tRate >= 85
          ? ` Ligne équilibrée — taux ${tRate} %. Aucun poste ne dépasse le Takt Time.`
          : ` Taux d'équilibrage ${tRate} % (cible 85 %). ${totalNva.toFixed(1)} s de NVA à éliminer. Transférez des opérations des postes surchargés vers les postes sous-chargés.`}
      </div>

      <button className="sim-reset-btn" onClick={() => { setOps(INITIAL); setTakt(30) }}>
        Réinitialiser</button>
    </div>
  )
}
