import { useState } from'react'

type Categorie ='operation'|'transport'|'controle'|'attente'|'stockage'

interface Step {
  id: number
  desc: string
  categorie: Categorie
  temps: number
  distance: number
  va: boolean
}

const CAT_CONFIG: Record<Categorie, { label: string; symbol: string; color: string }> = {
  operation: { label:'Opération', symbol:'◯', color:'#1d4ed8'},
  transport: { label:'Transport', symbol:'→', color:'#3b82f6'},
  controle: { label:'Contrôle', symbol:'◇', color:'#f59e0b'},
  attente: { label:'Attente', symbol:'▷', color:'#dc2626'},
  stockage: { label:'Stockage', symbol:'▽', color:'#9ca3af'},
}

const INITIAL: Step[] = [
  { id: 1, desc:'Conception dalle', categorie:'operation', temps: 0, distance: 0, va: true },
  { id: 2, desc:'Lancement OF', categorie:'operation', temps: 0, distance: 0, va: true },
  { id: 3, desc:'Déplacement chariot vers stock tôles', categorie:'transport', temps: 4, distance: 63, va: false },
  { id: 4, desc:'Importer MP dans zone plasma', categorie:'stockage', temps: 2, distance: 15, va: false },
  { id: 5, desc:'Mettre tôle sur machine plasma', categorie:'operation', temps: 0.7, distance: 0, va: true },
  { id: 6, desc:'Vérifier mesures de la tôle', categorie:'controle', temps: 3, distance: 0, va: false },
  { id: 7, desc:'Programmer machine plasma', categorie:'operation', temps: 32, distance: 0, va: true },
  { id: 8, desc:'Lancer découpe plasma', categorie:'operation', temps: 1.5, distance: 0, va: true },
  { id: 9, desc:'Attente disponibilité manutention', categorie:'attente', temps: 12, distance: 0, va: false },
  { id: 10, desc:'Déplacer pièces vers ligne pliage', categorie:'transport', temps: 3, distance: 82, va: false },
  { id: 11, desc:'Mise en place sur plieuse', categorie:'operation', temps: 0.5, distance: 0, va: true },
  { id: 12, desc:'Pliage des pièces', categorie:'operation', temps: 8, distance: 0, va: true },
  { id: 13, desc:'Stockage pièces semi-finies', categorie:'stockage', temps: 7, distance: 49, va: false },
]

export default function AnalyseDeroulementSim() {
  const [steps, setSteps] = useState<Step[]>(INITIAL)

  function update(id: number, field: keyof Step, val: string | boolean | number) {
    setSteps(prev => prev.map(s => s.id !== id ? s : { ...s, [field]: val }))
  }

  function addStep() {
    const newId = Math.max(...steps.map(s => s.id)) + 1
    setSteps(prev => [...prev, { id: newId, desc:'Nouvelle étape', categorie:'operation', temps: 0, distance: 0, va: false }])
  }

  function removeStep(id: number) {
    setSteps(prev => prev.filter(s => s.id !== id))
  }

  const totalSteps = steps.length
  const totalTemps = steps.reduce((s, st) => s + st.temps, 0)
  const tempsVA = steps.filter(s => s.va).reduce((s, st) => s + st.temps, 0)
  const stepsVA = steps.filter(s => s.va).length
  const totalDist = steps.reduce((s, st) => s + st.distance, 0)

  const efficacite = totalSteps > 0 ? Math.round((stepsVA / totalSteps) * 100) : 0
  const efficience = totalTemps > 0 ? Math.round((tempsVA / totalTemps) * 100) : 0

  const countBycat = Object.keys(CAT_CONFIG).reduce((acc, k) => {
    acc[k] = steps.filter(s => s.categorie === k).length
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Analyse de déroulement</p>
      <p className="sim__subtitle">
        Classez chaque étape de votre processus — l&apos;efficacité et l&apos;efficience se calculent en temps réel.
      </p>

      {/* KPIs */}
      <div className="sim-grid sim-grid--3" style={{ marginBottom:'1rem'}}>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${efficacite >= 50 ?'sim-kpi__value--green': efficacite >= 30 ?'sim-kpi__value--orange':'sim-kpi__value--red'}`}>{efficacite} %</div>
          <div className="sim-kpi__label">Efficacité (% étapes VA)</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${efficience >= 50 ?'sim-kpi__value--green': efficience >= 30 ?'sim-kpi__value--orange':'sim-kpi__value--red'}`}>{efficience} %</div>
          <div className="sim-kpi__label">Efficience (tps VA / tps total)</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className="sim-kpi__value sim-kpi__value--orange">{totalDist} m</div>
          <div className="sim-kpi__label">Distance totale parcourue</div>
        </div>
      </div>

      {/* Category distribution */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 600, marginBottom:'0.5rem'}}>Répartition par catégorie</p>
        <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap'}}>
          {Object.entries(CAT_CONFIG).map(([k, cfg]) => (
            <div key={k} style={{ display:'flex', alignItems:'center', gap: 6 }}>
              <span style={{ width: 24, height: 24, borderRadius: 4, background: cfg.color, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.8rem', fontWeight: 700 }}>
                {countBycat[k]}
              </span>
              <span style={{ fontSize:'0.82rem', color: cfg.color, fontWeight: 600 }}>{cfg.symbol} {cfg.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Steps table */}
      <div className="sim-card" style={{ overflowX:'auto', marginBottom:'1rem'}}>
        <table className="sim-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Description</th>
              <th>Catégorie</th>
              <th>Tps (min)</th>
              <th>Dist. (m)</th>
              <th>VA ?</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {steps.map((s, i) => {
              const cfg = CAT_CONFIG[s.categorie]
              return (
                <tr key={s.id} style={{ background: s.va ?'#f0fdf4':'transparent'}}>
                  <td style={{ fontWeight: 700, color:'#6b7280'}}>{i + 1}</td>
                  <td>
                    <input type="text" value={s.desc} onChange={e => update(s.id,'desc', e.target.value)} style={{ minWidth: 160 }} />
                  </td>
                  <td>
                    <select
                      value={s.categorie}
                      onChange={e => {
                        const c = e.target.value as Categorie
                        update(s.id,'categorie', c)
                        if (c !=='operation') update(s.id,'va', false)
                      }}
                      style={{ padding:'0.3rem', border: `2px solid ${cfg.color}`, borderRadius: 6, fontSize:'0.82rem', background: `${cfg.color}15`, color: cfg.color, fontWeight: 600 }}
                    >
                      {Object.entries(CAT_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.symbol} {v.label}</option>)}
                    </select>
                  </td>
                  <td><input type="number" min={0} step={0.1} value={s.temps} onChange={e => update(s.id,'temps', parseFloat(e.target.value) || 0)} style={{ width: 70 }} /></td>
                  <td><input type="number" min={0} value={s.distance} onChange={e => update(s.id,'distance', parseFloat(e.target.value) || 0)} style={{ width: 70 }} /></td>
                  <td>
                    <input
                      type="checkbox"
                      checked={s.va}
                      disabled={s.categorie !=='operation'}
                      onChange={e => update(s.id,'va', e.target.checked)}
                      style={{ accentColor:'#16a34a', width: 18, height: 18 }}
                      title={s.categorie !=='operation'?'Seules les opérations peuvent être VA':''}
                    />
                  </td>
                  <td><button onClick={() => removeStep(s.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626'}}></button></td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr style={{ fontWeight: 700, background:'#f9fafb'}}>
              <td colSpan={3}>TOTAL</td>
              <td>{totalTemps.toFixed(1)}</td>
              <td>{totalDist}</td>
              <td style={{ color:'#16a34a'}}>{stepsVA} VA</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
        <button onClick={addStep} className="sim-add-btn">
          + Ajouter une étape
        </button>
      </div>

      <div className={`sim-feedback ${efficience >= 40 ?'sim-feedback--green':'sim-feedback--orange'}`}>
        {efficience < 20
          ? ` Efficience très faible (${efficience} %). Plus de 80 % du temps est du gaspillage. Priorité : réduire transports et attentes.`
          : efficience < 40
          ? ` ${efficience} % d'efficience. Éliminez les stockages intermédiaires et réduisez les distances de transport (${totalDist} m total).`
          : ` ${efficience} % d'efficience — bon niveau. Cherchez à éliminer les étapes de contrôle redondantes.`}
      </div>

      <button className="sim-reset-btn" onClick={() => setSteps(INITIAL)}>
        Réinitialiser</button>
    </div>
  )
}
