import { useState } from'react'

interface Boucle {
  ref: string
  desig: string
  d: number
  td: number
  ta: number
  alpha: number
  c: number
  stock: number
}

const INITIAL: Boucle[] = [
  { ref:'REF-1042', desig:'Axe de transmission', d: 120, td: 1.5, ta: 0.5, alpha: 15, c: 40, stock: 5 },
  { ref:'REF-2085', desig:'Carter aluminium', d: 80, td: 3.0, ta: 0.5, alpha: 20, c: 50, stock: 3 },
  { ref:'REF-3019', desig:'Joint torique Ø45', d: 300, td: 0.5, ta: 0.25, alpha: 10, c: 100, stock: 2 },
]

function calcN(b: Boucle) {
  return Math.ceil((b.d * (b.td + b.ta) * (1 + b.alpha / 100)) / b.c)
}

function zoneColor(stock: number, n: number) {
  const pct = stock / n
  if (pct > 0.5) return { bg:'#dcfce7', text:'#15803d', label:'Vert — OK'}
  if (pct > 0.25) return { bg:'#fef3c7', text:'#92400e', label:'Jaune — Lancer OF'}
  return { bg:'#fee2e2', text:'#991b1b', label:'Rouge — URGENT'}
}

export default function KanbanSim() {
  const [boucles, setBoucles] = useState<Boucle[]>(INITIAL)

  function update(idx: number, field: keyof Boucle, val: string) {
    const v = Math.max(0, parseFloat(val) || 0)
    setBoucles((prev) => prev.map((b, i) => i === idx ? { ...b, [field]: v } : b))
  }

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Kanban</p>
      <p className="sim__subtitle">
        Ajustez les paramètres de chaque boucle — le nombre de cartes N se recalcule en direct et le statut supermarché s&apos;affiche.
      </p>

      <div className="sim-feedback sim-feedback--blue" style={{ marginBottom:'1rem'}}>
        <strong>Formule :</strong> N =  D × (Td + Ta) × (1 + α/100) / C
        &nbsp;—&nbsp; D = demande/j, Td = délai fabrication, Ta = délai transfert, α = sécurité %, C = taille lot
      </div>

      {boucles.map((b, i) => {
        const n = calcN(b)
        const zone = zoneColor(b.stock, n)
        const circulation = Math.max(0, n - b.stock)
        return (
          <div key={i} className="sim-card" style={{ marginBottom:'1rem' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'0.5rem', marginBottom:'0.75rem'}}>
              <div>
                <span style={{ fontWeight: 700 }}>{b.desig}</span>
                <span style={{ fontSize:'0.78rem', color:'#6b7280', marginLeft: 8 }}>{b.ref}</span>
              </div>
              <span style={{ padding:'3px 10px', borderRadius: 999, background: zone.bg, color: zone.text, fontWeight: 700, fontSize:'0.8rem'}}>
                {zone.label}
              </span>
            </div>

            <div className="sim-grid sim-grid--3" style={{ gap:'0.5rem'}}>
              {[
                { label:'D (pcs/j)', field:'d'as keyof Boucle, min: 1, step: 5, max: 1000 },
                { label:'Td (jours)', field:'td'as keyof Boucle, min: 0.25, step: 0.25, max: 20 },
                { label:'Ta (jours)', field:'ta'as keyof Boucle, min: 0, step: 0.25, max: 10 },
                { label:'α sécurité %', field:'alpha'as keyof Boucle, min: 0, step: 5, max: 50 },
                { label:'C (pcs/bac)', field:'c'as keyof Boucle, min: 1, step: 5, max: 500 },
                { label:'Stock (bacs)', field:'stock'as keyof Boucle, min: 0, step: 1, max: n + 5 },
              ].map(({ label, field, min, step, max }) => (
                <div key={field}>
                  <label style={{ fontSize:'0.78rem', fontWeight: 600, display:'block', marginBottom: 2 }}>{label}</label>
                  <input
                    type="number"
                    min={min}
                    step={step}
                    max={max}
                    value={b[field] as number}
                    onChange={(e) => update(i, field, e.target.value)}
                    style={{ width:'100%', padding:'0.3rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.9rem'}}
                  />
                </div>
              ))}
            </div>

            <div style={{ display:'flex', gap:'1.5rem', marginTop:'0.75rem', flexWrap:'wrap'}}>
              <div style={{ textAlign:'center'}}>
                <div style={{ fontSize:'1.6rem', fontWeight: 800, color:'#1d4ed8'}}>{n}</div>
                <div style={{ fontSize:'0.75rem', color:'#6b7280'}}>Cartes N</div>
              </div>
              <div style={{ textAlign:'center'}}>
                <div style={{ fontSize:'1.6rem', fontWeight: 800, color:'#16a34a'}}>{b.stock}</div>
                <div style={{ fontSize:'0.75rem', color:'#6b7280'}}>Bacs en stock</div>
              </div>
              <div style={{ textAlign:'center'}}>
                <div style={{ fontSize:'1.6rem', fontWeight: 800, color:'#d97706'}}>{circulation}</div>
                <div style={{ fontSize:'0.75rem', color:'#6b7280'}}>Cartes en circulation</div>
              </div>
              <div style={{ textAlign:'center'}}>
                <div style={{ fontSize:'1.6rem', fontWeight: 800 }}>{b.stock * b.c}</div>
                <div style={{ fontSize:'0.75rem', color:'#6b7280'}}>Pièces en stock</div>
              </div>
            </div>

            <div style={{ marginTop:'0.5rem'}}>
              <div style={{ fontSize:'0.75rem', marginBottom: 2 }}>Stock / N</div>
              <div className="sim-progress-bar">
                <div
                  className="sim-progress-bar__fill"
                  style={{ width: `${Math.min(100, (b.stock / Math.max(n, 1)) * 100)}%`, background: zone.text }}
                />
              </div>
            </div>
          </div>
        )
      })}

      <div className="sim-feedback sim-feedback--blue">
        <strong>Conseil :</strong> Réduire N = réduire les stocks. Pour baisser N, travaillez sur les délais Td (améliorer la fiabilité du processus) et Ta (optimiser la logistique), ou réduisez α (améliorer la stabilité de la demande).
      </div>

      <button className="sim-reset-btn" onClick={() => setBoucles(INITIAL)}>
        Réinitialiser</button>
    </div>
  )
}
