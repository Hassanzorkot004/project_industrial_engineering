import { useState } from'react'

const MUDA_TYPES = [
  { id:'surproduction', label:'Surproduction', emoji:'', desc:'Produire plus que ce que le client demande'},
  { id:'surstock', label:'Surstock', emoji:'', desc:'Stocker plus de matière ou de pièces que nécessaire'},
  { id:'surprocessing', label:'Surprocessing', emoji:'', desc:'Faire plus d\'opérations que ce que le client exige'},
  { id:'transport', label:'Transport', emoji:'', desc:'Déplacement inutile de matières ou de produits'},
  { id:'deplacement', label:'Déplacement', emoji:'', desc:'Mouvement inutile des opérateurs'},
  { id:'attente', label:'Attente', emoji:'', desc:'Temps d\'attente entre les opérations'},
  { id:'defauts', label:'Défauts / Rebuts', emoji:'', desc:'Non-conformités, retouches, rebuts'},
  { id:'competences', label:'Compétences inutilisées', emoji:'', desc:'Talent ou expertise non exploité'},
]

interface Observation {
  id: number
  etape: string
  desc: string
  types: string[]
  importance: number
  urgence: number
}

const INITIAL_OBS: Observation[] = [
  { id: 1, etape:'Ligne débitage', desc:'Manutention MP trop longue', types: ['transport'], importance: 3, urgence: 3 },
  { id: 2, etape:'Poste plasma', desc:'Manque d\'ordonnancement des pièces', types: ['surprocessing'], importance: 2, urgence: 2 },
  { id: 3, etape:'Ligne débitage', desc:'Temps perdu à chercher les plans', types: ['deplacement'], importance: 2, urgence: 2 },
  { id: 4, etape:'Ligne débitage', desc:'Attente outil de manutention', types: ['attente'], importance: 3, urgence: 3 },
  { id: 5, etape:'Poste plasma', desc:'Stock pièces finies d\'anciens OF', types: ['surstock'], importance: 2, urgence: 1 },
  { id: 6, etape:'Ligne débitage', desc:'Déformation tôles stockées par terre', types: ['defauts'], importance: 2, urgence: 2 },
]

export default function MudaSim() {
  const [obs, setObs] = useState<Observation[]>(INITIAL_OBS)
  const [newObs, setNewObs] = useState({ etape:'', desc:'', types: [] as string[], importance: 2, urgence: 2 })

  function toggleType(type: string) {
    setNewObs((prev) => ({
      ...prev,
      types: prev.types.includes(type) ? prev.types.filter((t) => t !== type) : [...prev.types, type],
    }))
  }

  function addObs() {
    if (!newObs.desc) return
    setObs((prev) => [...prev, { ...newObs, id: Date.now() }])
    setNewObs({ etape:'', desc:'', types: [], importance: 2, urgence: 2 })
  }

  // Count by muda type
  const counts = MUDA_TYPES.map((m) => ({
    ...m,
    count: obs.filter((o) => o.types.includes(m.id)).length,
    score: obs.filter((o) => o.types.includes(m.id)).reduce((s, o) => s + o.importance + o.urgence, 0),
  })).sort((a, b) => b.score - a.score)

  const maxScore = Math.max(...counts.map((c) => c.score), 1)
  const topMuda = counts.filter((c) => c.count > 0)

  return (
    <div className="sim">
      <p className="sim__title">Simulateur MUDA — Grille de gaspillages</p>
      <p className="sim__subtitle">
        Enregistrez les gaspillages observés sur votre terrain — le Pareto des MUDA se génère automatiquement.
      </p>

      <div className="sim-grid sim-grid--2">
        {/* Observation list */}
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Gaspillages observés</p>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem', maxHeight: 320, overflowY:'auto', marginBottom:'1rem'}}>
            {obs.map((o) => (
              <div key={o.id} style={{ padding:'0.5rem 0.6rem', border:'1px solid #e5e7eb', borderRadius: 8, fontSize:'0.82rem'}}>
                <div style={{ fontWeight: 600 }}>{o.etape}</div>
                <div style={{ color:'#374151'}}>{o.desc}</div>
                <div style={{ display:'flex', gap: 4, marginTop: 4, flexWrap:'wrap'}}>
                  {o.types.map((t) => {
                    const m = MUDA_TYPES.find((x) => x.id === t)
                    return <span key={t} style={{ background:'#e8eef8', color:'#1d4ed8', padding:'1px 6px', borderRadius: 999, fontSize:'0.72rem', fontWeight: 600 }}>{m?.emoji} {m?.label}</span>
                  })}
                  <span style={{ marginLeft:'auto', color:'#6b7280', fontSize:'0.72rem'}}>I:{o.importance} U:{o.urgence}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Add new */}
          <div style={{ borderTop:'1px solid #e5e7eb', paddingTop:'0.75rem'}}>
            <p style={{ fontWeight: 600, fontSize:'0.85rem', marginBottom:'0.5rem'}}>+ Ajouter un gaspillage</p>
            <input
              type="text"
              placeholder="Étape (ex: Poste soudure)"
              value={newObs.etape}
              onChange={(e) => setNewObs((p) => ({ ...p, etape: e.target.value }))}
              style={{ width:'100%', marginBottom:'0.4rem', padding:'0.3rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.85rem'}}
            />
            <input
              type="text"
              placeholder="Description du gaspillage"
              value={newObs.desc}
              onChange={(e) => setNewObs((p) => ({ ...p, desc: e.target.value }))}
              style={{ width:'100%', marginBottom:'0.5rem', padding:'0.3rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.85rem'}}
            />
            <div style={{ display:'flex', gap: 4, flexWrap:'wrap', marginBottom:'0.5rem'}}>
              {MUDA_TYPES.map((m) => (
                <span
                  key={m.id}
                  onClick={() => toggleType(m.id)}
                  className="sim-chip"
                  style={{
                    background: newObs.types.includes(m.id) ?'#1d4ed8':'#f3f4f6',
                    color: newObs.types.includes(m.id) ?'#fff':'#374151',
                    border:'none',
                  }}
                >
                   {m.label}
                </span>
              ))}
            </div>
            <div style={{ display:'flex', gap:'1rem', marginBottom:'0.5rem', fontSize:'0.82rem'}}>
              <label>Importance (1-3):
                <input type="number" min={1} max={3} value={newObs.importance} onChange={(e) => setNewObs((p) => ({ ...p, importance: Number(e.target.value) }))} style={{ width: 48, marginLeft: 4 }} />
              </label>
              <label>Urgence (1-3):
                <input type="number" min={1} max={3} value={newObs.urgence} onChange={(e) => setNewObs((p) => ({ ...p, urgence: Number(e.target.value) }))} style={{ width: 48, marginLeft: 4 }} />
              </label>
            </div>
            <button onClick={addObs} style={{ padding:'0.3rem 0.9rem', borderRadius: 8, background:'#1d4ed8', color:'#fff', border:'none', cursor:'pointer', fontWeight: 600 }}>Ajouter</button>
          </div>
        </div>

        {/* Pareto MUDA */}
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Pareto des MUDA</p>
          {topMuda.length === 0 ? (
            <p style={{ color:'#6b7280', fontSize:'0.85rem'}}>Aucun gaspillage enregistré.</p>
          ) : (
            topMuda.map((m) => (
              <div key={m.id} style={{ marginBottom:'0.75rem'}}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.85rem', marginBottom: 2 }}>
                  <span style={{ fontWeight: 600 }}> {m.label}</span>
                  <span style={{ color:'#6b7280'}}>{m.count} obs. — score {m.score}</span>
                </div>
                <div className="sim-progress-bar">
                  <div
                    className="sim-progress-bar__fill"
                    style={{ width: `${(m.score / maxScore) * 100}%`, background: m.score >= maxScore * 0.7 ?'#dc2626': m.score >= maxScore * 0.4 ?'#d97706':'#16a34a'}}
                  />
                </div>
                <div style={{ fontSize:'0.72rem', color:'#6b7280', marginTop: 1 }}>{m.desc}</div>
              </div>
            ))
          )}

          {topMuda.length > 0 && (
            <div className="sim-feedback sim-feedback--orange" style={{ marginTop:'0.75rem'}}>
              <strong>Priorité d&apos;action :</strong>  <strong>{topMuda[0].label}</strong> — {topMuda[0].count} observation(s), score {topMuda[0].score}.
            </div>
          )}
        </div>
      </div>

      <button className="sim-reset-btn" onClick={() => setObs(INITIAL_OBS)}>
        Réinitialiser</button>
    </div>
  )
}
