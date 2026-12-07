import { useState } from'react'

interface Question { q: string; checked: boolean }
interface SSection { id: string; label: string; title: string; questions: Question[] }

function makeS(id: string, label: string, title: string, qs: string[]): SSection {
  return { id, label, title, questions: qs.map((q) => ({ q, checked: false })) }
}

const INITIAL: SSection[] = [
  makeS('S1','Supprimer','Éliminer l\'inutile', [
    "L'environnement de travail est-il exempt d'objets inutiles ?",
    "Les abords de la zone sont-ils dégagés et propres ?",
    "Il n'existe pas d'objets qui ne servent pas au travail en cours ?",
    "La zone ne contient pas de restes ou rebuts traînants ?",
    "Les machines non utilisées ont été retirées ou identifiées ?",
    "Les documents au poste sont à jour et nécessaires ?",
    "Aucun outil non utilisé ne traîne dans les environs ?",
    "Les éléments du travail précédent ont été évacués ?",
    "Les inventaires n'incluent pas de pièces obsolètes ?",
    "Un processus de tri régulier est en place ?",
  ]),
  makeS('S2','Situer','Maintenir l\'ordre', [
    "Chaque objet utile a un emplacement défini et identifié ?",
    "Les accès, postes et équipements sont clairement délimités ?",
    "Les outils et instruments ont un lieu de rangement ?",
    "Les voies de circulation sont matérialisées au sol ?",
    "L'accès aux extincteurs est dégagé ?",
    "Les consignes de sécurité sont présentes et lisibles ?",
    "Les étagères et lieux de stockage ont des indications de localisation ?",
    "Les quantités min/max sont indiquées aux emplacements de stock ?",
    "Les câbles et tuyauteries sont identifiables et ordonnés ?",
    "Le rangement des palettes et contenants est adapté ?",
  ]),
  makeS('S3','Scintiller','Nettoyer pour détecter', [
    "Les accès sont propres, sans huile ni déchets ?",
    "Les machines sont propres et non poussiéreuses ?",
    "Les sols sont tenus propres en permanence ?",
    "Les machines sont nettoyées régulièrement ?",
    "Un responsable supervise les opérations de nettoyage ?",
    "Les opérateurs nettoient spontanément leur poste ?",
    "L'éclairage est suffisant et les lampes sont propres ?",
    "Le système d'évacuation des déchets est fonctionnel ?",
    "L'inspection des équipements est combinée au nettoyage ?",
    "Les sources de salissure ont été identifiées et traitées ?",
  ]),
  makeS('S4','Standardiser','Mettre en lumière les non-conformités', [
    "Les règles de nettoyage sont clairement définies ?",
    "Les règles de sécurité sont bien identifiées sur le lieu de travail ?",
    "Une checklist des tâches 5S (jour/semaine/mois) existe ?",
    "Une procédure d'identification des dysfonctionnements existe ?",
    "Les procédures sont clairement écrites et utilisées ?",
    "Des propositions d'amélioration sont régulièrement générées ?",
    "Les idées d'amélioration sont réellement appliquées ?",
    "Un lieu dédié pour manger et se reposer existe ?",
    "Les plans de progrès intègrent l'enjeu des 5S ?",
    "Une maintenance des 3 premiers S est formalisée ?",
  ]),
  makeS('S5','Suivre','Pérenniser les règles', [
    "Les opérations de nettoyage quotidien sont appliquées ?",
    "L'amélioration continue fait l'objet d'une dynamique suivie ?",
    "La communication sur les 5S est régulière ?",
    "Les 5S sont appliqués spontanément par tous ?",
    "Le groupe de travail se réunit selon le planning établi ?",
    "Tout le monde est formé aux procédures 5S ?",
    "Les outils et pièces sont systématiquement rangés ?",
    "Le contrôle des stocks est intégré dans les procédures ?",
    "Les procédures sont régulièrement mises à jour ?",
    "Les tableaux de bord 5S sont régulièrement mis à jour ?",
  ]),
]

const S_COLORS = ['#1d4ed8','#3b82f6','#10b981','#f59e0b','#334155']

export default function FiveSAuditSim() {
  const [sections, setSections] = useState<SSection[]>(INITIAL)
  const [active, setActive] = useState(0)

  function toggle(sIdx: number, qIdx: number) {
    setSections((prev) =>
      prev.map((s, i) =>
        i !== sIdx ? s : { ...s, questions: s.questions.map((q, j) => j !== qIdx ? q : { ...q, checked: !q.checked }) }
      )
    )
  }

  const scores = sections.map((s) => s.questions.filter((q) => q.checked).length)
  const total = scores.reduce((a, b) => a + b, 0)
  const anyFailed = scores.some((s) => s < 5)
  const result = anyFailed ?'red': total < 35 ?'red': total < 45 ?'orange':'green'
  const resultLabel = anyFailed
    ?'Refusé — au moins un S est insuffisant (< 5/10)'
    : total < 35
    ?'Refusé — score global insuffisant'
    : total < 45
    ?'Accepté avec améliorations nécessaires'
    :'Audit accepté — Excellent niveau 5S !'

  return (
    <div className="sim">
      <p className="sim__title">Audit 5S interactif</p>
      <p className="sim__subtitle">Cochez les critères respectés sur votre poste de travail — le score se calcule automatiquement.</p>

      {/* S tabs */}
      <div style={{ display:'flex', gap:'0.5rem', marginBottom:'1rem', flexWrap:'wrap'}}>
        {sections.map((s, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              padding:'0.4rem 0.9rem',
              borderRadius: 8,
              border: `2px solid ${S_COLORS[i]}`,
              background: active === i ? S_COLORS[i] :'transparent',
              color: active === i ?'#fff': S_COLORS[i],
              fontWeight: 700,
              cursor:'pointer',
              fontSize:'0.85rem',
            }}
          >
            {s.id} — {s.label} ({scores[i]}/10)
          </button>
        ))}
      </div>

      {/* Active section */}
      <div className="sim-card">
        <p style={{ fontWeight: 700, marginBottom:'0.25rem', color: S_COLORS[active] }}>
          {sections[active].id} — {sections[active].title}
        </p>
        <p style={{ fontSize:'0.8rem', color:'#6b7280', marginBottom:'0.75rem'}}>Score : {scores[active]} / 10</p>
        <div className="sim-progress-bar" style={{ marginBottom:'1rem'}}>
          <div className="sim-progress-bar__fill" style={{ width: `${scores[active] * 10}%`, background: scores[active] >= 7 ?'#16a34a': scores[active] >= 5 ?'#d97706':'#dc2626'}} />
        </div>
        {sections[active].questions.map((q, j) => (
          <label
            key={j}
            style={{
              display:'flex',
              alignItems:'flex-start',
              gap:'0.75rem',
              padding:'0.5rem',
              marginBottom:'0.25rem',
              borderRadius: 8,
              cursor:'pointer',
              background: q.checked ?'#f0fdf4':'transparent',
              transition:'background 0.15s',
            }}
          >
            <input
              type="checkbox"
              checked={q.checked}
              onChange={() => toggle(active, j)}
              style={{ marginTop: 2, accentColor: S_COLORS[active], width: 16, height: 16 }}
            />
            <span style={{ fontSize:'0.875rem'}}>{q.q}</span>
          </label>
        ))}
      </div>

      {/* Global score */}
      <div className="sim-grid sim-grid--3" style={{ marginTop:'1rem'}}>
        {sections.map((s, i) => (
          <div key={i} className="sim-card sim-kpi" style={{ }}>
            <div className="sim-kpi__value" style={{ color: scores[i] >= 7 ?'#16a34a': scores[i] >= 5 ?'#d97706':'#dc2626'}}>
              {scores[i]}/10
            </div>
            <div className="sim-kpi__label">{s.id} — {s.label}</div>
          </div>
        ))}
        <div className="sim-card sim-kpi" style={{}}>
          <div className="sim-kpi__value" style={{ color: result ==='green'?'#16a34a': result ==='orange'?'#d97706':'#dc2626'}}>
            {total}/50
          </div>
          <div className="sim-kpi__label">Score total</div>
        </div>
      </div>

      <div className={`sim-feedback sim-feedback--${result ==='green'?'green': result ==='orange'?'orange':'red'}`} style={{ marginTop:'0.75rem'}}>
        {resultLabel}
      </div>

      <button className="sim-reset-btn" onClick={() => setSections(INITIAL)}>
        Réinitialiser</button>
    </div>
  )
}
