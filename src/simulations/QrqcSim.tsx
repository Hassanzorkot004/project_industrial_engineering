import { useState } from'react'

const FIVE_M = [
  { id:'maindoeuvre', label: "Main-d'œuvre", emoji:''},
  { id:'milieu', label:'Milieu', emoji:''},
  { id:'methode', label:'Méthode', emoji:''},
  { id:'matiere', label:'Matière', emoji:''},
  { id:'machine', label:'Machine', emoji:''},
]

export default function QrqcSim() {
  const [qqoqccp, setQqoqccp] = useState({ qui:'', quoi:'', ou:'', quand:'', comment:'', combien:'', pourquoi:''})
  const [causes, setCauses] = useState<Record<string, string>>(Object.fromEntries(FIVE_M.map((m) => [m.id,''])))
  const [whys, setWhys] = useState(['','','','',''])
  const [actions, setActions] = useState([{ action:'', responsable:'', type:'Corrective'}])
  const [similarRisk, setSimilarRisk] = useState<boolean | null>(null)

  function addAction() {
    setActions((prev) => [...prev, { action:'', responsable:'', type:'Corrective'}])
  }

  function updateAction(idx: number, field: string, val: string) {
    setActions((prev) => prev.map((a, i) => i !== idx ? a : { ...a, [field]: val }))
  }

  const filled = Object.values(qqoqccp).filter((v) => v.trim()).length
  const causesCount = Object.values(causes).filter((v) => v.trim()).length
  const whyCount = whys.filter((v) => v.trim()).length

  return (
    <div className="sim">
      <p className="sim__title">Simulateur QRQC</p>
      <p className="sim__subtitle">
        Remplissez la fiche QRQC étape par étape : description, analyse 5M, 5 Pourquoi et plan d&apos;action.
      </p>

      <div className="sim-grid sim-grid--3" style={{ marginBottom:'1rem'}}>
        <div className="sim-card sim-kpi" style={{ }}>
          <div className={`sim-kpi__value ${filled >= 5 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>{filled}/7</div>
          <div className="sim-kpi__label">QQOQCCP rempli</div>
        </div>
        <div className="sim-card sim-kpi" style={{ }}>
          <div className={`sim-kpi__value ${causesCount >= 3 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>{causesCount}/5</div>
          <div className="sim-kpi__label">Familles 5M renseignées</div>
        </div>
        <div className="sim-card sim-kpi" style={{ }}>
          <div className={`sim-kpi__value ${whyCount >= 3 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>{whyCount}/5</div>
          <div className="sim-kpi__label">Niveaux 5 Pourquoi</div>
        </div>
      </div>

      {/* QQOQCCP */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 700, marginBottom:'0.75rem'}}> Description du problème — QQOQCCP</p>
        <table className="sim-table">
          <thead><tr><th>Question</th><th>Réponse</th></tr></thead>
          <tbody>
            {[
              ['Qui ?','qui','Qui a détecté le problème ?'],
              ['Quoi ?','quoi','Quel est le défaut / problème constaté ?'],
              ['Où ?','ou','Où le problème a-t-il été détecté ?'],
              ['Quand ?','quand','Depuis quand ? Fréquence ?'],
              ['Comment ?','comment','Comment a-t-il été détecté ?'],
              ['Combien ?','combien','Quantité, taux, coût ?'],
              ['Pourquoi ?','pourquoi','Impact sur le client ou la production ?'],
            ].map(([label, key, placeholder]) => (
              <tr key={key}>
                <td style={{ fontWeight: 700, whiteSpace:'nowrap'}}>{label}</td>
                <td>
                  <input
                    type="text"
                    value={qqoqccp[key as keyof typeof qqoqccp]}
                    onChange={(e) => setQqoqccp((p) => ({ ...p, [key]: e.target.value }))}
                    placeholder={placeholder}
                    style={{ width:'100%'}}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 5M */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 700, marginBottom:'0.75rem'}}> Analyse 5M</p>
        {FIVE_M.map((m) => (
          <div key={m.id} style={{ marginBottom:'0.5rem'}}>
            <label style={{ fontSize:'0.82rem', fontWeight: 600, display:'block', marginBottom: 2 }}>
               {m.label}
            </label>
            <input
              type="text"
              value={causes[m.id]}
              onChange={(e) => setCauses((p) => ({ ...p, [m.id]: e.target.value }))}
              placeholder={`Causes potentielles liées à ${m.label.toLowerCase()}...`}
              style={{ width:'100%', padding:'0.35rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.85rem'}}
            />
          </div>
        ))}
      </div>

      {/* 5 Pourquoi */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 700, marginBottom:'0.75rem'}}> 5 Pourquoi</p>
        {whys.map((w, i) => (
          <div key={i} style={{ display:'flex', gap: 8, alignItems:'center', marginBottom:'0.4rem'}}>
            <span style={{ width: 24, height: 24, borderRadius:'50%', background: w ?'#1d4ed8':'#e5e7eb', color: w ?'#fff':'#9ca3af', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', fontWeight: 700, flexShrink: 0 }}>
              {i + 1}
            </span>
            <input
              type="text"
              value={w}
              onChange={(e) => setWhys((p) => p.map((v, j) => j === i ? e.target.value : v))}
              placeholder={i === 0 ?'Pourquoi ce problème se produit-il ?': `Pourquoi ${i + 1} ?`}
              style={{ flex: 1, padding:'0.35rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.85rem'}}
            />
          </div>
        ))}
        {whys[4] && (
          <div className="sim-feedback sim-feedback--green" style={{ marginTop:'0.5rem'}}>
            <strong>Cause racine :</strong> {whys[4]}
          </div>
        )}
      </div>

      {/* Similar risk */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 700, marginBottom:'0.5rem'}}> Risque sur produits / processus similaires ?</p>
        <div style={{ display:'flex', gap:'0.75rem'}}>
          {[true, false].map((v) => (
            <button
              key={String(v)}
              onClick={() => setSimilarRisk(v)}
              style={{ padding:'0.4rem 1rem', borderRadius: 8, border: `2px solid ${v ?'#dc2626':'#16a34a'}`, background: similarRisk === v ? (v ?'#dc2626':'#16a34a') :'transparent', color: similarRisk === v ?'#fff': v ?'#dc2626':'#16a34a', fontWeight: 700, cursor:'pointer'}}
            >
              {v ?'Oui':'Non'}
            </button>
          ))}
        </div>
        {similarRisk === true && (
          <div className="sim-feedback sim-feedback--red" style={{ marginTop:'0.5rem'}}>
            Lancez une analyse transversale sur les produits et processus similaires.
          </div>
        )}
      </div>

      {/* Plan d'action */}
      <div className="sim-card">
        <p style={{ fontWeight: 700, marginBottom:'0.75rem'}}> Plan d&apos;action corrective / préventive</p>
        <table className="sim-table">
          <thead>
            <tr><th>Action</th><th>Responsable</th><th>Type</th><th></th></tr>
          </thead>
          <tbody>
            {actions.map((a, i) => (
              <tr key={i}>
                <td><input type="text" value={a.action} onChange={(e) => updateAction(i,'action', e.target.value)} placeholder="Description de l'action" /></td>
                <td><input type="text" value={a.responsable} onChange={(e) => updateAction(i,'responsable', e.target.value)} placeholder="Nom" /></td>
                <td>
                  <select value={a.type} onChange={(e) => updateAction(i,'type', e.target.value)}>
                    <option>Corrective</option>
                    <option>Préventive</option>
                  </select>
                </td>
                <td><button onClick={() => setActions((p) => p.filter((_, j) => j !== i))} style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626'}}></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={addAction} className="sim-add-btn">
          + Ajouter une action
        </button>
      </div>

      <button className="sim-reset-btn" onClick={() => {
        setQqoqccp({ qui:'', quoi:'', ou:'', quand:'', comment:'', combien:'', pourquoi:''})
        setCauses(Object.fromEntries(FIVE_M.map((m) => [m.id,''])))
        setWhys(['','','','',''])
        setActions([{ action:'', responsable:'', type:'Corrective'}])
        setSimilarRisk(null)
      }}>
        Réinitialiser
      </button>
    </div>
  )
}
