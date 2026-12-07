import { useState } from'react'

const FIVE_M = [
  { id:'matiere', label:'Matière', emoji:'', color:'#1d4ed8'},
  { id:'materiel', label:'Matériel / Machine', emoji:'', color:'#3b82f6'},
  { id:'methode', label:'Méthode', emoji:'', color:'#10b981'},
  { id:'maindoeuvre', label: "Main-d'œuvre", emoji:'', color:'#f59e0b'},
  { id:'milieu', label:'Milieu', emoji:'', color:'#334155'},
]

interface Cause { text: string; retained: boolean }
interface WhyRow { why: string; answer: string }

export default function IshikawaFiveWhySim() {
  const [problem, setProblem] = useState('')
  const [causes, setCauses] = useState<Record<string, Cause[]>>(
    Object.fromEntries(FIVE_M.map((m) => [m.id, [{ text:'', retained: false }]]))
  )
  const [whyChain, setWhyChain] = useState<WhyRow[]>([
    { why:'', answer:''},
    { why:'', answer:''},
    { why:'', answer:''},
    { why:'', answer:''},
    { why:'', answer:''},
  ])
  const [activeM, setActiveM] = useState('matiere')

  function addCause(mId: string) {
    setCauses((prev) => ({ ...prev, [mId]: [...prev[mId], { text:'', retained: false }] }))
  }

  function updateCause(mId: string, idx: number, field:'text'|'retained', val: string | boolean) {
    setCauses((prev) => ({
      ...prev,
      [mId]: prev[mId].map((c, i) => i === idx ? { ...c, [field]: val } : c),
    }))
  }

  function updateWhy(idx: number, field:'why'|'answer', val: string) {
    setWhyChain((prev) => prev.map((r, i) => i === idx ? { ...r, [field]: val } : r))
  }

  const retainedCauses = FIVE_M.flatMap((m) =>
    causes[m.id].filter((c) => c.retained && c.text).map((c) => ({ m: m.label, text: c.text, color: m.color }))
  )

  const rootCause = whyChain[4].answer || whyChain[3].answer || whyChain[2].answer ||''

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Ishikawa + 5 Pourquoi</p>
      <p className="sim__subtitle">
        Définissez le problème, explorez les 5M, puis utilisez les 5 Pourquoi pour remonter à la cause racine.
      </p>

      {/* Problem */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <label style={{ fontWeight: 700, display:'block', marginBottom:'0.5rem'}}> Problème à analyser (tête du poisson)</label>
        <input
          type="text"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="Ex : Augmentation des défauts de soudure — 8 % de taux de rebut"
          style={{ width:'100%', padding:'0.5rem 0.75rem', border:'1px solid #1d4ed8', borderRadius: 8, fontSize:'0.95rem'}}
        />
      </div>

      <div className="sim-grid sim-grid--2">
        {/* Ishikawa — 5M */}
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Diagramme Ishikawa — 5M</p>

          {/* M selector */}
          <div style={{ display:'flex', gap: 4, flexWrap:'wrap', marginBottom:'0.75rem'}}>
            {FIVE_M.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveM(m.id)}
                style={{
                  padding:'0.3rem 0.6rem',
                  borderRadius: 8,
                  border: `2px solid ${m.color}`,
                  background: activeM === m.id ? m.color :'transparent',
                  color: activeM === m.id ?'#fff': m.color,
                  cursor:'pointer',
                  fontWeight: 600,
                  fontSize:'0.78rem',
                }}
              >
                 {m.label} ({causes[m.id].filter((c) => c.retained).length})
              </button>
            ))}
          </div>

          {/* Causes for active M */}
          {(() => {
            const m = FIVE_M.find((x) => x.id === activeM)!
            return (
              <div>
                <p style={{ fontSize:'0.8rem', color:'#6b7280', marginBottom:'0.5rem'}}>
                  Cochez  les causes vérifiées sur le terrain
                </p>
                {causes[activeM].map((c, j) => (
                  <div key={j} style={{ display:'flex', gap: 8, alignItems:'center', marginBottom:'0.4rem'}}>
                    <input
                      type="checkbox"
                      checked={c.retained}
                      onChange={(e) => updateCause(activeM, j,'retained', e.target.checked)}
                      style={{ accentColor: m.color, width: 16, height: 16 }}
                    />
                    <input
                      type="text"
                      value={c.text}
                      onChange={(e) => updateCause(activeM, j,'text', e.target.value)}
                      placeholder={`Cause potentielle ${j + 1}`}
                      style={{ flex: 1, padding:'0.3rem 0.5rem', border: `1px solid ${c.retained ? m.color :'#e5e7eb'}`, borderRadius: 6, fontSize:'0.85rem'}}
                    />
                  </div>
                ))}
                <button onClick={() => addCause(activeM)} style={{ marginTop: 4, fontSize:'0.8rem', background:'none', border:'none', cursor:'pointer', color: m.color, fontWeight: 600 }}>
                  + Ajouter une cause
                </button>
              </div>
            )
          })()}

          {retainedCauses.length > 0 && (
            <div style={{ marginTop:'0.75rem', borderTop:'1px solid #e5e7eb', paddingTop:'0.75rem'}}>
              <p style={{ fontSize:'0.8rem', fontWeight: 600, marginBottom:'0.4rem'}}>Causes retenues :</p>
              {retainedCauses.map((c, i) => (
                <div key={i} style={{ fontSize:'0.8rem', padding:'2px 6px', marginBottom: 3 }}>
                  <span style={{ color: c.color, fontWeight: 600 }}>{c.m}</span> — {c.text}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 5 Pourquoi */}
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Méthode des 5 Pourquoi</p>
          <p style={{ fontSize:'0.8rem', color:'#6b7280', marginBottom:'0.75rem'}}>
            Partez d&apos;une cause retenue et creusez jusqu&apos;à la cause racine.
          </p>

          {whyChain.map((row, i) => (
            <div key={i} style={{ marginBottom:'0.75rem'}}>
              <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 4 }}>
                <span style={{ width: 24, height: 24, borderRadius:'50%', background:'#1d4ed8', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', fontWeight: 700, flexShrink: 0 }}>
                  {i + 1}
                </span>
                <input
                  type="text"
                  value={row.why}
                  onChange={(e) => updateWhy(i,'why', e.target.value)}
                  placeholder={i === 0 ?'Pourquoi ce problème ?': `Pourquoi ${i + 1} ?`}
                  style={{ flex: 1, padding:'0.3rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.82rem'}}
                />
              </div>
              <input
                type="text"
                value={row.answer}
                onChange={(e) => updateWhy(i,'answer', e.target.value)}
                placeholder="Réponse / fait vérifié sur le terrain"
                style={{ width:'100%', padding:'0.3rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.82rem', marginLeft: 32 }}
              />
            </div>
          ))}

          {rootCause && (
            <div className="sim-feedback sim-feedback--green" style={{ marginTop:'0.75rem'}}>
              <strong>Cause racine identifiée :</strong> {rootCause}
            </div>
          )}
        </div>
      </div>

      <button className="sim-reset-btn" onClick={() => {
        setProblem('')
        setCauses(Object.fromEntries(FIVE_M.map((m) => [m.id, [{ text:'', retained: false }]])))
        setWhyChain(Array(5).fill({ why:'', answer:''}).map(() => ({ why:'', answer:''})))
      }}>
        Réinitialiser
      </button>
    </div>
  )
}
