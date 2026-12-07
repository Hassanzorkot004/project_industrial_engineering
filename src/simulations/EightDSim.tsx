import { useState } from'react'

const STEPS = [
  { id:'D0', label:'D0 — Évaluation', title:'D0 — Préparation et évaluation initiale'},
  { id:'D1', label:'D1 — Équipe', title:'D1 — Constitution de l\'équipe'},
  { id:'D2', label:'D2 — Problème', title:'D2 — Description du problème (QQOQCCP)'},
  { id:'D3', label:'D3 — Sécurisation', title:'D3 — Actions immédiates de sécurisation'},
  { id:'D4', label:'D4 — Causes', title:'D4 — Analyse des causes racines'},
  { id:'D5D6', label:'D5/D6 — Actions', title:'D5 & D6 — Actions correctives permanentes'},
  { id:'D7', label:'D7 — Prévention', title:'D7 — Prévention de la récidive'},
  { id:'D8', label:'D8 — Clôture', title:'D8 — Clôture et reconnaissance'},
]

export default function EightDSim() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<Record<string, Record<string, string>>>({})

  function set(section: string, field: string, val: string) {
    setData((prev) => ({ ...prev, [section]: { ...(prev[section] || {}), [field]: val } }))
  }

  function get(section: string, field: string) {
    return data[section]?.[field] ||''
  }

  const completed = STEPS.map((s) => {
    const d = data[s.id] || {}
    return Object.values(d).some((v) => v.trim() !=='')
  })

  function textarea(section: string, field: string, placeholder: string) {
    return (
      <textarea
        value={get(section, field)}
        onChange={(e) => set(section, field, e.target.value)}
        placeholder={placeholder}
        rows={2}
        style={{ width:'100%', padding:'0.4rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 8, fontSize:'0.85rem', resize:'vertical', marginBottom:'0.5rem'}}
      />
    )
  }

  function field(section: string, fieldName: string, label: string, placeholder: string) {
    return (
      <div style={{ marginBottom:'0.5rem'}}>
        <label style={{ fontSize:'0.82rem', fontWeight: 600, display:'block', marginBottom: 2 }}>{label}</label>
        {textarea(section, fieldName, placeholder)}
      </div>
    )
  }

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <>
            {field('D0','symptom','Symptôme observé / alerte initiale','Décrivez ce qui a été constaté...')}
            <div className="sim-grid sim-grid--2">
              {field('D0','criteria','Critères de déclenchement','Récurrence ? Impact client ? Sécurité ? Coût élevé ?')}
              <div>
                <label style={{ fontSize:'0.82rem', fontWeight: 600, display:'block', marginBottom: 2 }}>Urgence</label>
                <select value={get('D0','urgence')} onChange={(e) => set('D0','urgence', e.target.value)} style={{ width:'100%', padding:'0.4rem', border:'1px solid #e5e7eb', borderRadius: 8, fontSize:'0.85rem'}}>
                  <option value="">Sélectionner</option>
                  <option value="1">1 — Faible</option>
                  <option value="2">2 — Modérée</option>
                  <option value="3">3 — Haute</option>
                </select>
              </div>
            </div>
          </>
        )
      case 1:
        return (
          <>
            {field('D1','pilot','Pilote 8D','Nom, fonction, disponibilité...')}
            {field('D1','team','Membres de l\'équipe','Noms, fonctions et expertises...')}
            {field('D1','sponsor','Sponsor / Décideur','Qui valide et finance ?')}
          </>
        )
      case 2:
        return (
          <table className="sim-table">
            <thead><tr><th>Question</th><th>Est (constaté)</th><th>N&apos;est pas (exclu)</th></tr></thead>
            <tbody>
              {[['QUOI ?','quoi_est','quoi_nest'], ['QUI ?','qui_est','qui_nest'], ['OÙ ?','ou_est','ou_nest'], ['QUAND ?','quand_est','quand_nest'], ['COMMENT ?','comment_est','comment_nest'], ['COMBIEN ?','combien_est','combien_nest']].map(([q, f1, f2]) => (
                <tr key={q}>
                  <td style={{ fontWeight: 700, whiteSpace:'nowrap'}}>{q}</td>
                  <td><textarea value={get('D2', f1)} onChange={(e) => set('D2', f1, e.target.value)} rows={1} placeholder="Constaté..." style={{ width:'100%', border:'1px solid #e5e7eb', borderRadius: 6, padding:'0.3rem', fontSize:'0.82rem', resize:'vertical'}} /></td>
                  <td><textarea value={get('D2', f2)} onChange={(e) => set('D2', f2, e.target.value)} rows={1} placeholder="Exclu..." style={{ width:'100%', border:'1px solid #e5e7eb', borderRadius: 6, padding:'0.3rem', fontSize:'0.82rem', resize:'vertical'}} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      case 3:
        return (
          <>
            {field('D3','actions','Actions de sécurisation (tri, blocage, contrôle 100 %)','Décrivez les actions immédiates mises en place...')}
            {field('D3','scope','Périmètre concerné','Stock, en-cours, client...')}
            {field('D3','responsible','Responsable et délai','Qui fait quoi avant quelle date ?')}
          </>
        )
      case 4:
        return (
          <>
            {field('D4','occurrence','Cause d\'occurrence (Ishikawa + 5 Pourquoi)','Pourquoi le défaut s\'est-il produit ?')}
            {field('D4','nondetection','Cause de non-détection','Pourquoi n\'a-t-il pas été détecté ?')}
            {field('D4','systemic','Cause systémique','Quelle défaillance organisationnelle ou de standard ?')}
          </>
        )
      case 5:
        return (
          <>
            {field('D5','actions','Actions correctives permanentes','Listez les actions qui traitent les causes racines...')}
            {field('D5','validation','Validation d\'efficacité','Comment vérifier que l\'action fonctionne ?')}
            {field('D5','lift_d3','Levée des sécurisations D3','Conditions requises pour lever D3...')}
          </>
        )
      case 6:
        return (
          <>
            {field('D7','amdec','Mise à jour AMDEC','Nouveaux risques identifiés à intégrer...')}
            {field('D7','plan','Plan de surveillance mis à jour','Nouveaux contrôles à ajouter...')}
            {field('D7','instruction','Instructions de travail / Gammes','Standards à modifier ou créer...')}
            {field('D7','horizontal','Horizontalisation','Autres produits ou processus concernés par la même cause...')}
          </>
        )
      case 7:
        return (
          <>
            {field('D8','bilan','Bilan des résultats et leçons apprises','Résumé des gains obtenus...')}
            {field('D8','validated_by','Validé par','Pilote et responsable qualité...')}
            {field('D8','congratulations','Reconnaissance de l\'équipe','Comment l\'équipe est-elle remerciée ?')}
          </>
        )
      default:
        return null
    }
  }

  return (
    <div className="sim">
      <p className="sim__title">Simulateur 8D — Résolution de problème</p>
      <p className="sim__subtitle">Remplissez chaque étape du 8D — passez d&apos;une discipline à l&apos;autre avec les boutons.</p>

      {/* Step dots */}
      <div className="sim-steps">
        {STEPS.map((s, i) => (
          <button
            key={i}
            className={`sim-step-dot ${completed[i] ?'sim-step-dot--done': i === step ?'sim-step-dot--active':'sim-step-dot--pending'}`}
            onClick={() => setStep(i)}
            title={s.title}
          >
            {completed[i] ?'': i + 1}
          </button>
        ))}
        <span style={{ fontSize:'0.8rem', color:'#6b7280', display:'flex', alignItems:'center'}}>
          {completed.filter(Boolean).length}/{STEPS.length} complétés
        </span>
      </div>

      <div className="sim-card">
        <p style={{ fontWeight: 700, marginBottom:'1rem', color:'#1d4ed8', fontSize:'1rem'}}>{STEPS[step].title}</p>
        {renderStep()}
      </div>

      <div style={{ display:'flex', justifyContent:'space-between', marginTop:'1rem'}}>
        <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} style={{ padding:'0.4rem 1rem', borderRadius: 8, border:'1px solid #e5e7eb', background:'transparent', cursor: step === 0 ?'not-allowed':'pointer', opacity: step === 0 ? 0.4 : 1 }}>
          ← Précédent
        </button>
        <button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={step === STEPS.length - 1} style={{ padding:'0.4rem 1rem', borderRadius: 8, border:'none', background:'#1d4ed8', color:'#fff', cursor: step === STEPS.length - 1 ?'not-allowed':'pointer', opacity: step === STEPS.length - 1 ? 0.4 : 1, fontWeight: 600 }}>
          Suivant →
        </button>
      </div>

      <button className="sim-reset-btn" onClick={() => { setData({}); setStep(0) }}>
        Réinitialiser</button>
    </div>
  )
}
