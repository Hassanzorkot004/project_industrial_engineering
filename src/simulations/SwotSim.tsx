import { useState } from'react'

type QuadrantKey ='strengths'|'weaknesses'|'opportunities'|'threats'

interface SwotItem {
  id: number
  text: string
  priority: 1 | 2 | 3
}

interface SwotData {
  strengths: SwotItem[]
  weaknesses: SwotItem[]
  opportunities: SwotItem[]
  threats: SwotItem[]
}

const QUAD_CONFIG: Record<QuadrantKey, { label: string; short: string; color: string; bg: string; internal: boolean; positive: boolean }> = {
  strengths:     { label: 'Forces', short: 'S', color: '#16a34a', bg: '#dcfce7', internal: true, positive: true },
  weaknesses:    { label: 'Faiblesses', short: 'W', color: '#dc2626', bg: '#fee2e2', internal: true, positive: false },
  opportunities: { label: 'Opportunités', short: 'O', color: '#2563eb', bg: '#dbeafe', internal: false, positive: true },
  threats:       { label: 'Menaces', short: 'T', color: '#d97706', bg: '#fef3c7', internal: false, positive: false },
}

const STRATEGIES: { key: string; label: string; from: QuadrantKey; to: QuadrantKey; color: string; desc: string }[] = [
  { key:'SO', label:'SO — Attaque',  from:'strengths',  to:'opportunities', color:'#16a34a', desc:'Utiliser les Forces pour saisir les Opportunités'},
  { key:'WO', label:'WO — Pivot',    from:'weaknesses', to:'opportunities', color:'#2563eb', desc:'Réduire les Faiblesses grâce aux Opportunités'},
  { key:'ST', label:'ST — Défense',  from:'strengths',  to:'threats',       color:'#d97706', desc:'Utiliser les Forces pour contrer les Menaces'},
  { key:'WT', label:'WT — Survie',   from:'weaknesses', to:'threats',       color:'#dc2626', desc:'Réduire les Faiblesses exposées aux Menaces'},
]

const INITIAL: SwotData = {
  strengths: [
    { id: 1, text: "Personnel de maintenance expérimenté", priority: 2 },
    { id: 2, text: "Historique de pannes disponible", priority: 2 },
    { id: 3, text: "Soutien de la direction", priority: 1 },
  ],
  weaknesses: [
    { id: 4, text: "Maintenance principalement corrective", priority: 3 },
    { id: 5, text: "Pas de gammes préventives formalisées", priority: 2 },
    { id: 6, text: "Suivi des coûts encore manuel", priority: 1 },
  ],
  opportunities: [
    { id: 7, text: "Formations maintenance préventive disponibles", priority: 2 },
    { id: 8, text: "Fournisseurs locaux de pièces de rechange", priority: 1 },
    { id: 9, text: "Outils GMAO accessibles", priority: 2 },
  ],
  threats: [
    { id: 10, text: "Hausse des prix pièces de rechange", priority: 2 },
    { id: 11, text: "Résistance des opérateurs aux changements", priority: 2 },
    { id: 12, text: "Pannes majeures risquant des retards livraison", priority: 3 },
  ],
}

let nextId = 20

export default function SwotSim() {
  const [data, setData] = useState<SwotData>(INITIAL)
  const [context, setContext] = useState('Mise en place d\'une maintenance préventive dans une unité de conditionnement')
  const [strategyTexts, setStrategyTexts] = useState<Record<string, string>>({ SO:'', WO:'', ST:'', WT:''})
  const [activeQuad, setActiveQuad] = useState<QuadrantKey>('strengths')
  const [newText, setNewText] = useState('')
  const [newPriority, setNewPriority] = useState<1 | 2 | 3>(2)

  function addItem() {
    if (!newText.trim()) return
    setData(prev => ({
      ...prev,
      [activeQuad]: [...prev[activeQuad], { id: ++nextId, text: newText.trim(), priority: newPriority }],
    }))
    setNewText('')
  }

  function removeItem(quad: QuadrantKey, id: number) {
    setData(prev => ({ ...prev, [quad]: prev[quad].filter(i => i.id !== id) }))
  }

  function setPriority(quad: QuadrantKey, id: number, p: 1 | 2 | 3) {
    setData(prev => ({ ...prev, [quad]: prev[quad].map(i => i.id !== id ? i : { ...i, priority: p }) }))
  }

  const counts = {
    strengths: data.strengths.length,
    weaknesses: data.weaknesses.length,
    opportunities: data.opportunities.length,
    threats: data.threats.length,
  }

  const highPriority = (q: QuadrantKey) => data[q].filter(i => i.priority === 3).length

  return (
    <div className="sim">
      <p className="sim__title">Simulateur SWOT — Analyse stratégique</p>
      <p className="sim__subtitle">
        Remplissez les quatre quadrants et construisez vos orientations stratégiques SO / WO / ST / WT.
      </p>

      {/* Context */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <label style={{ fontWeight: 700, display:'block', marginBottom:'0.4rem'}}> Contexte de l&apos;analyse</label>
        <input
          type="text"
          value={context}
          onChange={e => setContext(e.target.value)}
          style={{ width:'100%', padding:'0.4rem 0.5rem', border:'1px solid #1d4ed8', borderRadius: 8, fontSize:'0.9rem'}}
        />
      </div>

      {/* SWOT matrix — 4 quadrants */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.75rem', marginBottom:'1rem'}}>
        {(Object.keys(QUAD_CONFIG) as QuadrantKey[]).map(qk => {
          const cfg = QUAD_CONFIG[qk]
          return (
            <div
              key={qk}
              className="sim-card"
              style={{ background: cfg.bg + '55' }}
            >
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.5rem'}}>
                <span style={{ fontWeight: 800, color: cfg.color, fontSize:'0.95rem'}}>
                   {cfg.label}
                </span>
                <span style={{ fontSize:'0.72rem', background: cfg.color, color:'#fff', padding:'2px 7px', borderRadius: 999, fontWeight: 700 }}>
                  {cfg.internal ?'Interne':'Externe'}
                </span>
              </div>

              <div style={{ display:'flex', flexDirection:'column', gap:'0.3rem', marginBottom:'0.5rem', minHeight: 80 }}>
                {data[qk].length === 0 && (
                  <p style={{ fontSize:'0.78rem', color:'#9ca3af', fontStyle:'italic'}}>Aucun élément — cliquez pour ajouter.</p>
                )}
                {data[qk].map(item => (
                  <div key={item.id} style={{ display:'flex', alignItems:'flex-start', gap: 6, padding:'0.3rem 0.4rem', borderRadius: 6, background:'#fff', border: `1px solid ${item.priority === 3 ? cfg.color :'#e5e7eb'}` }}>
                    <div style={{ display:'flex', gap: 2, flexShrink: 0, marginTop: 1 }}>
                      {[1, 2, 3].map(p => (
                        <button
                          key={p}
                          onClick={() => setPriority(qk, item.id, p as 1 | 2 | 3)}
                          title={`Priorité ${p}`}
                          style={{
                            width: 10, height: 10, borderRadius:'50%', border:'none', cursor:'pointer',
                            background: item.priority >= p ? cfg.color :'#e5e7eb',
                          }}
                        />
                      ))}
                    </div>
                    <span style={{ fontSize:'0.8rem', flex: 1 }}>{item.text}</span>
                    <button onClick={() => removeItem(qk, item.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'#9ca3af', fontSize:'0.8rem', flexShrink: 0 }}></button>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setActiveQuad(qk)}
                style={{ fontSize:'0.78rem', padding:'0.25rem 0.5rem', borderRadius: 6, border: `1px dashed ${cfg.color}`, background:'transparent', cursor:'pointer', color: cfg.color, fontWeight: 600, width:'100%'}}
              >
                + Ajouter
              </button>
            </div>
          )
        })}
      </div>

      {/* Add item panel */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 600, marginBottom:'0.5rem', fontSize:'0.9rem'}}>
           Ajouter dans : <span style={{ color: QUAD_CONFIG[activeQuad].color }}> {QUAD_CONFIG[activeQuad].label}</span>
        </p>
        <div style={{ display:'flex', gap: 8, alignItems:'center', flexWrap:'wrap'}}>
          <div style={{ display:'flex', gap: 4 }}>
            {(Object.keys(QUAD_CONFIG) as QuadrantKey[]).map(qk => (
              <button
                key={qk}
                onClick={() => setActiveQuad(qk)}
                style={{ padding:'0.25rem 0.5rem', borderRadius: 6, border: `2px solid ${QUAD_CONFIG[qk].color}`, background: activeQuad === qk ? QUAD_CONFIG[qk].color :'transparent', color: activeQuad === qk ?'#fff': QUAD_CONFIG[qk].color, fontWeight: 700, cursor:'pointer', fontSize:'0.8rem'}}
              >
                 {QUAD_CONFIG[qk].short}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={newText}
            onChange={e => setNewText(e.target.value)}
            onKeyDown={e => e.key ==='Enter'&& addItem()}
            placeholder="Décrivez cet élément..."
            style={{ flex: 1, minWidth: 200, padding:'0.4rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 8, fontSize:'0.85rem'}}
          />
          <select
            value={newPriority}
            onChange={e => setNewPriority(Number(e.target.value) as 1 | 2 | 3)}
            style={{ padding:'0.4rem', border:'1px solid #e5e7eb', borderRadius: 8, fontSize:'0.85rem'}}
          >
            <option value={1}>Priorité 1</option>
            <option value={2}>Priorité 2</option>
            <option value={3}>Priorité 3 </option>
          </select>
          <button
            onClick={addItem}
            style={{ padding:'0.4rem 0.9rem', borderRadius: 8, background: QUAD_CONFIG[activeQuad].color, color:'#fff', border:'none', cursor:'pointer', fontWeight: 700 }}
          >
            Ajouter
          </button>
        </div>
      </div>

      {/* Strategies */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 700, marginBottom:'0.75rem'}}> Orientations stratégiques (croisements SWOT)</p>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.75rem'}}>
          {STRATEGIES.map(s => (
            <div key={s.key} style={{ padding:'0.75rem', border: `2px solid ${s.color}`, borderRadius: 10, background: `${s.color}08` }}>
              <div style={{ fontWeight: 800, color: s.color, marginBottom:'0.25rem', fontSize:'0.9rem'}}>{s.label}</div>
              <div style={{ fontSize:'0.75rem', color:'#6b7280', marginBottom:'0.4rem'}}>{s.desc}</div>
              <textarea
                value={strategyTexts[s.key]}
                onChange={e => setStrategyTexts(prev => ({ ...prev, [s.key]: e.target.value }))}
                placeholder={`Ex: Exploiter ${QUAD_CONFIG[s.from].label.toLowerCase()} pour ${QUAD_CONFIG[s.to].label.toLowerCase()}...`}
                rows={2}
                style={{ width:'100%', padding:'0.35rem 0.5rem', border: `1px solid ${s.color}50`, borderRadius: 6, fontSize:'0.82rem', resize:'vertical'}}
              />
            </div>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="sim-grid sim-grid--3">
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${counts.strengths + counts.opportunities > counts.weaknesses + counts.threats ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>
            {counts.strengths + counts.opportunities}
          </div>
          <div className="sim-kpi__label">Atouts (Forces + Opportunités)</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${highPriority('weaknesses') + highPriority('threats') === 0 ?'sim-kpi__value--green':'sim-kpi__value--red'}`}>
            {highPriority('weaknesses') + highPriority('threats')}
          </div>
          <div className="sim-kpi__label">Risques prioritaires (priorité 3)</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${Object.values(strategyTexts).filter(v => v.trim()).length >= 2 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>
            {Object.values(strategyTexts).filter(v => v.trim()).length}/4
          </div>
          <div className="sim-kpi__label">Stratégies rédigées</div>
        </div>
      </div>

      <div className={`sim-feedback ${highPriority('weaknesses') + highPriority('threats') > 2 ?'sim-feedback--red':'sim-feedback--blue'}`} style={{ marginTop:'0.75rem'}}>
        <strong>Conseil :</strong> Commencez toujours par la stratégie <strong>SO</strong> (exploiter les forces) puis <strong>WO</strong> (corriger les faiblesses). Les stratégies ST et WT sont défensives.
      </div>

      <button className="sim-reset-btn" onClick={() => { setData(INITIAL); setStrategyTexts({ SO:'', WO:'', ST:'', WT:''}) }}>
        Réinitialiser</button>
    </div>
  )
}
