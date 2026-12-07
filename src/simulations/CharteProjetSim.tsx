import { useState } from'react'

interface JalonRow {
  jalon: string
  debut: string
  fin: string
  responsable: string
}

interface IndicateurRow {
  indicateur: string
  initial: string
  cible: string
  frequence: string
}

const INITIAL_JALONS: JalonRow[] = [
  { jalon:'Diagnostic et collecte de données', debut:'Semaine 1', fin:'Semaine 1', responsable:'Ingénieur méthodes'},
  { jalon:'Analyse Pareto et causes', debut:'Semaine 2', fin:'Semaine 2', responsable:'Méthodes / Production'},
  { jalon:'Élaboration du plan d\'action', debut:'Semaine 3', fin:'Semaine 3', responsable:'Équipe projet'},
  { jalon:'Mise en œuvre des actions', debut:'Semaine 4', fin:'Semaine 5', responsable:'Production / Maintenance'},
  { jalon:'Mesure et clôture', debut:'Semaine 6', fin:'Semaine 6', responsable:'Chef de projet'},
]

const INITIAL_INDICATEURS: IndicateurRow[] = [
  { indicateur:'Temps d\'arrêt total', initial:'À mesurer', cible:'−20 %', frequence:'Hebdomadaire'},
  { indicateur:'Production par heure', initial:'À mesurer', cible:'+10 %', frequence:'Hebdomadaire'},
  { indicateur:'Disponibilité de la ligne', initial:'À mesurer', cible:'En hausse', frequence:'Hebdomadaire'},
]

type Section ='general'|'objectif'|'planning'|'indicateurs'|'risques'

const SECTIONS: { key: Section; label: string; emoji: string }[] = [
  { key:'general', label:'Informations générales', emoji:''},
  { key:'objectif', label:'Objectif & périmètre', emoji:''},
  { key:'planning', label:'Planning', emoji:''},
  { key:'indicateurs', label:'Indicateurs', emoji:''},
  { key:'risques', label:'Risques & validation', emoji:''},
]

export default function CharteProjetSim() {
  const [section, setSection] = useState<Section>('general')
  const [jalons, setJalons] = useState<JalonRow[]>(INITIAL_JALONS)
  const [indicateurs, setIndicateurs] = useState<IndicateurRow[]>(INITIAL_INDICATEURS)

  const [form, setForm] = useState({
    // General
    nomProjet:'Réduction des arrêts et amélioration du rendement',
    chefProjet:'Ingénieur méthodes',
    sponsor:'Direction usine',
    service:'Production / Maintenance',
    dateDebut:'',
    duree:'6 semaines',
    // Objectif
    probleme:'La ligne de production subit des arrêts récurrents qui réduisent sa disponibilité et entraînent des pertes.',
    finalite:'Améliorer la performance de la ligne en réduisant les arrêts non planifiés.',
    objectifSMART:'Réduire de 20 % le temps d\'arrêt total et augmenter de 10 % la production par heure.',
    livrables:'Diagnostic, analyse Pareto, analyse des causes, plan d\'actions, bilan avant/après.',
    inclus:'Collecte des données, observation des arrêts, analyse des causes, suivi des actions.',
    exclus:'Remplacement complet de la ligne, investissements lourds non validés par la direction.',
    // Risques
    risques:'Données incomplètes, disponibilité limitée des opérateurs, actions nécessitant un arrêt machine.',
    contraintes:'Respect des règles de sécurité, du planning de production et du budget validé.',
    hypotheses:'Historiques de production et de maintenance accessibles, services concernés disponibles.',
    // Equipe
    equipe:'Ingénieur méthodes, responsable production, technicien maintenance, représentant qualité, opérateurs.',
  })

  function set(field: string, val: string) {
    setForm(prev => ({ ...prev, [field]: val }))
  }

  function updateJalon(idx: number, field: keyof JalonRow, val: string) {
    setJalons(prev => prev.map((j, i) => i !== idx ? j : { ...j, [field]: val }))
  }

  function updateIndicateur(idx: number, field: keyof IndicateurRow, val: string) {
    setIndicateurs(prev => prev.map((r, i) => i !== idx ? r : { ...r, [field]: val }))
  }

  // Completeness
  const generalFilled = [form.nomProjet, form.chefProjet, form.sponsor, form.service].filter(v => v.trim()).length
  const objectifFilled = [form.probleme, form.finalite, form.objectifSMART].filter(v => v.trim()).length
  const planningFilled = jalons.filter(j => j.jalon.trim()).length
  const indicsFilled = indicateurs.filter(r => r.indicateur.trim()).length
  const risksFilled = [form.risques, form.contraintes].filter(v => v.trim()).length

  const totalSections = 5
  const completedSections = [
    generalFilled >= 3,
    objectifFilled >= 3,
    planningFilled >= 3,
    indicsFilled >= 2,
    risksFilled >= 2,
  ].filter(Boolean).length

  function textarea(field: string, placeholder: string, rows = 2) {
    return (
      <textarea
        value={form[field as keyof typeof form] ||''}
        onChange={e => set(field, e.target.value)}
        placeholder={placeholder}
        rows={rows}
        style={{ width:'100%', padding:'0.4rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 8, fontSize:'0.85rem', resize:'vertical', marginBottom:'0.5rem'}}
      />
    )
  }

  function input(field: string, placeholder: string) {
    return (
      <input
        type="text"
        value={form[field as keyof typeof form] ||''}
        onChange={e => set(field, e.target.value)}
        placeholder={placeholder}
        style={{ width:'100%', padding:'0.4rem 0.5rem', border:'1px solid #e5e7eb', borderRadius: 8, fontSize:'0.85rem', marginBottom:'0.5rem'}}
      />
    )
  }

  function label(text: string) {
    return <label style={{ fontSize:'0.82rem', fontWeight: 600, display:'block', marginBottom: 3 }}>{text}</label>
  }

  const renderSection = () => {
    switch (section) {
      case'general':
        return (
          <div className="sim-grid sim-grid--2">
            <div>
              {label('Nom du projet')}
              {input('nomProjet','Titre du projet DMAIC...')}
              {label('Chef de projet')}
              {input('chefProjet','Nom et fonction...')}
              {label('Sponsor / Décideur')}
              {input('sponsor','Direction, responsable...')}
            </div>
            <div>
              {label('Service(s) concerné(s)')}
              {input('service','Production, Maintenance...')}
              {label('Date de début')}
              {input('dateDebut','JJ/MM/AAAA')}
              {label('Durée prévue')}
              {input('duree','Ex : 6 semaines')}
            </div>
            <div style={{ gridColumn:'1 / -1'}}>
              {label('Équipe projet')}
              {textarea('equipe','Membres, fonctions, disponibilités...')}
            </div>
          </div>
        )
      case'objectif':
        return (
          <>
            {label('Problème / Enjeu')}
            {textarea('probleme','Décrivez le problème constaté et son impact...')}
            {label('Finalité du projet')}
            {textarea('finalite','Résultat attendu à la fin du projet...')}
            {label('Objectif SMART')}
            {textarea('objectifSMART','Spécifique, Mesurable, Atteignable, Réaliste, Temporel...')}
            {label('Livrables attendus')}
            {textarea('livrables','Documents, rapports, standards à produire...')}
            <div className="sim-grid sim-grid--2">
              <div>
                {label('Inclus dans le périmètre')}
                {textarea('inclus','Ce qui est dans le scope...')}
              </div>
              <div>
                {label('Hors périmètre')}
                {textarea('exclus','Ce qui est exclu du projet...')}
              </div>
            </div>
          </>
        )
      case'planning':
        return (
          <>
            <table className="sim-table">
              <thead>
                <tr>
                  <th>Jalon clé</th>
                  <th>Début</th>
                  <th>Fin</th>
                  <th>Responsable</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {jalons.map((j, i) => (
                  <tr key={i}>
                    <td><input type="text" value={j.jalon} onChange={e => updateJalon(i,'jalon', e.target.value)} /></td>
                    <td><input type="text" value={j.debut} onChange={e => updateJalon(i,'debut', e.target.value)} style={{ width: 90 }} /></td>
                    <td><input type="text" value={j.fin} onChange={e => updateJalon(i,'fin', e.target.value)} style={{ width: 90 }} /></td>
                    <td><input type="text" value={j.responsable} onChange={e => updateJalon(i,'responsable', e.target.value)} /></td>
                    <td><button onClick={() => setJalons(prev => prev.filter((_, j) => j !== i))} style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626'}}></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              onClick={() => setJalons(prev => [...prev, { jalon:'', debut:'', fin:'', responsable:''}])}
              className="sim-add-btn"
            >
              + Ajouter un jalon
            </button>

            {/* Gantt-style visual */}
            <div style={{ marginTop:'1rem'}}>
              <p style={{ fontWeight: 600, fontSize:'0.9rem', marginBottom:'0.5rem'}}> Vue planning</p>
              <div style={{ display:'flex', flexDirection:'column', gap: 4 }}>
                {jalons.map((j, i) => (
                  <div key={i} style={{ display:'flex', alignItems:'center', gap: 8, fontSize:'0.78rem'}}>
                    <span style={{ minWidth: 200, color:'#374151'}}>{j.jalon || `Jalon ${i + 1}`}</span>
                    <div
                      style={{
                        height: 20,
                        borderRadius: 4,
                        background: `hsl(${i * 45}, 70%, 55%)`,
                        flex: 1,
                        maxWidth:'100%',
                        display:'flex',
                        alignItems:'center',
                        paddingLeft: 6,
                        color:'#fff',
                        fontSize:'0.7rem',
                        fontWeight: 600,
                      }}
                    >
                      {j.debut && j.fin ? `${j.debut} → ${j.fin}` :''}
                    </div>
                    <span style={{ minWidth: 120, color:'#6b7280', fontSize:'0.72rem'}}>{j.responsable}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )
      case'indicateurs':
        return (
          <>
            <table className="sim-table">
              <thead>
                <tr>
                  <th>Indicateur</th>
                  <th>Situation initiale</th>
                  <th>Cible</th>
                  <th>Fréquence</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {indicateurs.map((r, i) => (
                  <tr key={i}>
                    <td><input type="text" value={r.indicateur} onChange={e => updateIndicateur(i,'indicateur', e.target.value)} /></td>
                    <td><input type="text" value={r.initial} onChange={e => updateIndicateur(i,'initial', e.target.value)} style={{ width: 100 }} /></td>
                    <td>
                      <input
                        type="text"
                        value={r.cible}
                        onChange={e => updateIndicateur(i,'cible', e.target.value)}
                        style={{ width: 90, fontWeight: 700, color:'#16a34a'}}
                      />
                    </td>
                    <td>
                      <select
                        value={r.frequence}
                        onChange={e => updateIndicateur(i,'frequence', e.target.value)}
                        style={{ padding:'0.3rem', border:'1px solid #e5e7eb', borderRadius: 6, fontSize:'0.82rem'}}
                      >
                        <option>Quotidienne</option>
                        <option>Hebdomadaire</option>
                        <option>Mensuelle</option>
                        <option>À chaque arrêt</option>
                      </select>
                    </td>
                    <td><button onClick={() => setIndicateurs(prev => prev.filter((_, j) => j !== i))} style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626'}}></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              onClick={() => setIndicateurs(prev => [...prev, { indicateur:'', initial:'À mesurer', cible:'', frequence:'Hebdomadaire'}])}
              className="sim-add-btn"
            >
              + Ajouter un indicateur
            </button>
          </>
        )
      case'risques':
        return (
          <>
            {label('Risques identifiés')}
            {textarea('risques','Risques pouvant compromettre le projet...')}
            {label('Contraintes')}
            {textarea('contraintes','Règles à respecter impérativement...')}
            {label('Hypothèses')}
            {textarea('hypotheses','Conditions supposées vraies pour le projet...')}

            {/* Validation summary */}
            <div style={{ marginTop:'1rem', padding:'1rem', border:'2px solid #1d4ed8', borderRadius: 10, background:'#f4f7fb'}}>
              <p style={{ fontWeight: 700, color:'#1d4ed8', marginBottom:'0.75rem'}}> Résumé de la charte</p>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.4rem', fontSize:'0.82rem'}}>
                {[
                  { l:'Projet', v: form.nomProjet },
                  { l:'Chef de projet', v: form.chefProjet },
                  { l:'Objectif', v: form.objectifSMART.substring(0, 60) + (form.objectifSMART.length > 60 ?'...':'') },
                  { l:'Durée', v: form.duree },
                  { l:'Jalons', v: `${jalons.filter(j => j.jalon).length} définis` },
                  { l:'Indicateurs', v: `${indicateurs.filter(r => r.indicateur).length} définis` },
                ].map(({ l, v }) => (
                  <div key={l}>
                    <span style={{ color:'#6b7280', fontWeight: 600 }}>{l} : </span>
                    <span style={{ color: v ?'#374151':'#dc2626'}}>{v ||'Non renseigné'}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )
      default:
        return null
    }
  }

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Charte de projet DMAIC</p>
      <p className="sim__subtitle">
        Remplissez les cinq sections de la charte pour formaliser votre projet d&apos;amélioration.
      </p>

      {/* Section progress */}
      <div style={{ display:'flex', gap: 4, marginBottom:'1.25rem', flexWrap:'wrap'}}>
        {SECTIONS.map((s, i) => {
          const done = [generalFilled >= 3, objectifFilled >= 3, planningFilled >= 3, indicsFilled >= 2, risksFilled >= 2][i]
          return (
            <button
              key={s.key}
              onClick={() => setSection(s.key)}
              style={{
                padding:'0.4rem 0.75rem',
                borderRadius: 8,
                border: `2px solid ${section === s.key ?'#1d4ed8': done ?'#16a34a':'#e5e7eb'}`,
                background: section === s.key ?'#1d4ed8': done ?'#dcfce7':'transparent',
                color: section === s.key ?'#fff': done ?'#16a34a':'#6b7280',
                fontWeight: 600,
                cursor:'pointer',
                fontSize:'0.82rem',
                display:'flex',
                alignItems:'center',
                gap: 4,
              }}
            >
              {done ?'OK':''} {s.label}
            </button>
          )
        })}
        <span style={{ fontSize:'0.8rem', color:'#6b7280', display:'flex', alignItems:'center', marginLeft: 4 }}>
          {completedSections}/{totalSections} sections
        </span>
      </div>

      <div className="sim-card">
        <p style={{ fontWeight: 700, marginBottom:'1rem', color:'#1d4ed8'}}>
          {SECTIONS.find(s => s.key === section)?.emoji} {SECTIONS.find(s => s.key === section)?.label}
        </p>
        {renderSection()}
      </div>

      <div style={{ display:'flex', justifyContent:'space-between', marginTop:'1rem'}}>
        <button
          onClick={() => setSection(SECTIONS[Math.max(0, SECTIONS.findIndex(s => s.key === section) - 1)].key)}
          disabled={section ==='general'}
          style={{ padding:'0.4rem 1rem', borderRadius: 8, border:'1px solid #e5e7eb', background:'transparent', cursor:'pointer', opacity: section ==='general'? 0.4 : 1 }}
        >
          ← Précédent
        </button>
        <button
          onClick={() => setSection(SECTIONS[Math.min(SECTIONS.length - 1, SECTIONS.findIndex(s => s.key === section) + 1)].key)}
          disabled={section ==='risques'}
          style={{ padding:'0.4rem 1rem', borderRadius: 8, border:'none', background:'#1d4ed8', color:'#fff', cursor:'pointer', fontWeight: 600, opacity: section ==='risques'? 0.4 : 1 }}
        >
          Suivant →
        </button>
      </div>

      <div className={`sim-feedback ${completedSections >= 4 ?'sim-feedback--green':'sim-feedback--blue'}`} style={{ marginTop:'0.75rem'}}>
        {completedSections >= 5
          ?'Charte complète — votre projet est bien cadré. Faites-la valider par le sponsor avant de démarrer.'
          : ` ${completedSections}/${totalSections} sections complétées. Une charte bien remplie garantit l'accord de toutes les parties prenantes.`}
      </div>

      <button className="sim-reset-btn" onClick={() => {
        setJalons(INITIAL_JALONS)
        setIndicateurs(INITIAL_INDICATEURS)
        setSection('general')
      }}>
        Réinitialiser la planification
      </button>
    </div>
  )
}
