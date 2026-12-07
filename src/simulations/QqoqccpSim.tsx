import { useState } from'react'

interface QQuestion {
  key: string
  label: string
  fullLabel: string
  color: string
  placeholder: string
  hint: string
}

const QUESTIONS: QQuestion[] = [
  {
    key:'qui',
    label:'QUI ?',
    fullLabel:'Qui est concerné ?',
    color:'#1d4ed8',
    placeholder:'Responsable, service, opérateur, client...',
    hint:'Qui est à l\'origine du problème ? Qui détecte ? Qui est impacté ?',
  },
  {
    key:'quoi',
    label:'QUOI ?',
    fullLabel:'Quoi — quel est le problème ?',
    color:'#3b82f6',
    placeholder:'Nature du problème, défaut, dysfonctionnement...',
    hint:'Objet, défaut, symptôme constaté. Soyez précis et factuel.',
  },
  {
    key:'ou',
    label:'OÙ ?',
    fullLabel:'Où se passe-t-il ?',
    color:'#10b981',
    placeholder:'Atelier, ligne, poste, zone géographique...',
    hint:'Localisation précise — ligne, machine, zone sur pièce.',
  },
  {
    key:'quand',
    label:'QUAND ?',
    fullLabel:'Quand apparaît-il ?',
    color:'#f59e0b',
    placeholder:'Date, heure, fréquence, équipe, période...',
    hint:'Depuis quand ? À quelle fréquence ? Matin/soir ? Lundi seulement ?',
  },
  {
    key:'comment',
    label:'COMMENT ?',
    fullLabel:'Comment se manifeste-t-il ?',
    color:'#334155',
    placeholder:'Mode de détection, circonstances, déclencheur...',
    hint:'Comment le problème a-t-il été découvert ? Dans quelles circonstances ?',
  },
  {
    key:'combien',
    label:'COMBIEN ?',
    fullLabel:'Combien — quelle ampleur ?',
    color:'#ef4444',
    placeholder:'Quantité, taux de défaut, coût, nombre d\'arrêts...',
    hint:'Chiffrez l\'ampleur : nombre de pièces, taux, durée, coût estimé.',
  },
  {
    key:'pourquoi',
    label:'POURQUOI ?',
    fullLabel:'Pourquoi est-ce un problème ?',
    color:'#0891b2',
    placeholder:'Impact sur le client, la production, la sécurité, les coûts...',
    hint:'Quel est l\'impact réel ? Pourquoi résoudre ce problème maintenant ?',
  },
]

const INITIAL_ANSWERS: Record<string, string> = {
  qui:'Direction d\'usine / Service qualité et industrialisation',
  quoi:'Gaspillages dans la chaîne et les flux de production — pertes de matière et de temps',
  ou:'Ligne de débitage',
  quand:'Pendant les opérations de débitage, tout au long de la période d\'étude',
  comment:'Évaluation du processus et suivi des indicateurs de situation actuelle',
  combien:'Mesure des quantités gaspillées, taux de perte et coûts associés',
  pourquoi:'Satisfaction des besoins clients — minimiser les coûts et les gaspillages inutiles',
}

export default function QqoqccpSim() {
  const [answers, setAnswers] = useState<Record<string, string>>(INITIAL_ANSWERS)
  const [title, setTitle] = useState('Gaspillages dans la chaîne et les flux de production')
  const [showHints, setShowHints] = useState<Record<string, boolean>>({})

  function update(key: string, val: string) {
    setAnswers(prev => ({ ...prev, [key]: val }))
  }

  function toggleHint(key: string) {
    setShowHints(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const filled = Object.values(answers).filter(v => v.trim()).length
  const completePct = Math.round((filled / QUESTIONS.length) * 100)

  // Quality check: are numeric questions answered with figures?
  const combienHasNumbers = /\d/.test(answers.combien ||'')

  return (
    <div className="sim">
      <p className="sim__title">Simulateur QQOQCCP</p>
      <p className="sim__subtitle">
        Répondez aux 7 questions pour décrire précisément votre problème — chaque question doit s&apos;appuyer sur des faits observables.
      </p>

      {/* Problem title */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <label style={{ fontWeight: 700, display:'block', marginBottom:'0.4rem'}}> Problématique à analyser</label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="En une phrase : quel est le problème central ?"
          style={{ width:'100%', padding:'0.5rem 0.75rem', border:'1px solid #1d4ed8', borderRadius: 8, fontSize:'0.95rem', fontWeight: 500 }}
        />
      </div>

      {/* Completion bar */}
      <div style={{ marginBottom:'1rem'}}>
        <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.85rem', marginBottom: 4 }}>
          <span style={{ fontWeight: 600 }}>Complétude : {filled}/{QUESTIONS.length} questions</span>
          <span style={{ color: completePct === 100 ?'#16a34a':'#d97706', fontWeight: 700 }}>{completePct} %</span>
        </div>
        <div className="sim-progress-bar" style={{ height: 12 }}>
          <div
            className="sim-progress-bar__fill"
            style={{ width: `${completePct}%`, background: completePct === 100 ?'#16a34a': completePct >= 70 ?'#d97706':'#1d4ed8'}}
          />
        </div>
      </div>

      {/* Questions */}
      <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem', marginBottom:'1rem'}}>
        {QUESTIONS.map(q => {
          const isFilled = !!answers[q.key]?.trim()
          return (
            <div
              key={q.key}
              className="sim-card"
              style={{ transition: 'border-color 0.2s' }}
            >
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.5rem'}}>
                <div>
                  <span style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.95rem' }}>{q.label}</span>
                  <span style={{ marginLeft: 8, fontSize: '0.82rem', color: 'var(--muted)' }}>{q.fullLabel}</span>
                  <span style={{ marginLeft: 8, fontSize: '0.75rem', fontWeight: 650, color: isFilled ? '#0c5c34' : '#8a5a00' }}>
                    {isFilled ? 'Renseigné' : 'À compléter'}
                  </span>
                </div>
                <button
                  onClick={() => toggleHint(q.key)}
                  style={{ background:'none', border:'none', cursor:'pointer', fontSize:'0.78rem', color:'#6b7280', textDecoration:'underline'}}
                >
                  {showHints[q.key] ?'Masquer aide':'Aide'}
                </button>
              </div>

              {showHints[q.key] && (
                <div className="sim-feedback sim-feedback--blue" style={{ marginBottom:'0.5rem', fontSize:'0.8rem'}}>
                  {q.hint}
                </div>
              )}

              <textarea
                value={answers[q.key] ||''}
                onChange={e => update(q.key, e.target.value)}
                placeholder={q.placeholder}
                rows={2}
                style={{
                  width:'100%',
                  padding:'0.4rem 0.5rem',
                  border: `1px solid ${isFilled ? q.color +'60':'#e5e7eb'}`,
                  borderRadius: 8,
                  fontSize:'0.875rem',
                  resize:'vertical',
                  background: isFilled ? `${q.color}05` :'transparent',
                  transition:'border-color 0.2s',
                }}
              />
            </div>
          )
        })}
      </div>

      {/* Summary card */}
      {filled >= 5 && (
        <div className="sim-card" style={{ marginBottom:'1rem', background:'#f7f9fc', border:'1px solid #d5deea'}}>
          <p style={{ fontWeight: 700, marginBottom:'0.75rem', color:'#1e40af'}}> Synthèse QQOQCCP</p>
          {title && <p style={{ fontStyle:'italic', fontSize:'0.9rem', marginBottom:'0.75rem', color:'#374151'}}>"{title}"</p>}
          <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem'}}>
            {QUESTIONS.filter(q => answers[q.key]?.trim()).map(q => (
              <div key={q.key} style={{ display:'flex', gap: 8, fontSize:'0.85rem'}}>
                <span style={{ fontWeight: 800, color: q.color, minWidth: 80 }}>{q.label}</span>
                <span style={{ color:'#374151'}}>{answers[q.key]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* KPIs */}
      <div className="sim-grid sim-grid--3">
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${completePct === 100 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>
            {completePct} %
          </div>
          <div className="sim-kpi__label">Complétude QQOQCCP</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${combienHasNumbers ?'sim-kpi__value--green':'sim-kpi__value--red'}`}>
            {combienHasNumbers ?'':''}
          </div>
          <div className="sim-kpi__label">COMBIEN chiffré ?</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${answers.pourquoi?.trim() ?'sim-kpi__value--green':'sim-kpi__value--red'}`}>
            {answers.pourquoi?.trim() ?'':''}
          </div>
          <div className="sim-kpi__label">Impact justifié ?</div>
        </div>
      </div>

      <div className={`sim-feedback ${completePct === 100 && combienHasNumbers ?'sim-feedback--green':'sim-feedback--blue'}`} style={{ marginTop:'0.75rem'}}>
        {completePct === 100
          ?'Toutes les questions sont renseignées. Votre problème est correctement délimité — passez à l\'analyse des causes.'
          : ` ${QUESTIONS.length - filled} question(s) restante(s). Un QQOQCCP incomplet conduit à une analyse biaisée.`}
        {!combienHasNumbers && answers.combien?.trim()
          ?'La question COMBIEN devrait contenir des données chiffrées.'
          :''}
      </div>

      <button className="sim-reset-btn" onClick={() => { setAnswers(INITIAL_ANSWERS); setTitle('Gaspillages dans la chaîne et les flux de production') }}>
        Réinitialiser
      </button>
    </div>
  )
}
