import { useState } from'react'

type OpType ='interne'|'externe'

interface Op {
  name: string
  duration: number // secondes
  type: OpType
  convertible: boolean
}

const INITIAL: Op[] = [
  { name:'Arrêt machine', duration: 95, type:'interne', convertible: false },
  { name:'Déplacement palan', duration: 52, type:'interne', convertible: true },
  { name:'Nettoyage empreintes moule', duration: 38, type:'interne', convertible: true },
  { name:'Débranchement circuit refroid.', duration: 172, type:'interne', convertible: false },
  { name:'Réduction pression plateau', duration: 75, type:'interne', convertible: true },
  { name:'Démonter queue injection', duration: 55, type:'interne', convertible: true },
  { name:'Monter barrette sécurité', duration: 80, type:'interne', convertible: true },
  { name:'Débrider partie mobile', duration: 240, type:'interne', convertible: false },
  { name:'Débrider partie fixe', duration: 293, type:'interne', convertible: false },
  { name:'Démonter moule', duration: 60, type:'interne', convertible: false },
  { name:'Monter nouveau moule', duration: 84, type:'interne', convertible: true },
  { name:'Brider partie fixe', duration: 240, type:'interne', convertible: false },
  { name:'Réglage machine', duration: 660, type:'interne', convertible: true },
  { name:'Purge machine', duration: 134, type:'interne', convertible: true },
]

function fmt(s: number) {
  const m = Math.floor(s / 60)
  const sec = Math.round(s % 60)
  return `${m}:${sec.toString().padStart(2,'0')}`
}

export default function SmedSim() {
  const [ops, setOps] = useState<Op[]>(INITIAL)

  function toggle(idx: number) {
    setOps((prev) =>
      prev.map((op, i) => {
        if (i !== idx || !op.convertible) return op
        return { ...op, type: op.type ==='interne'?'externe':'interne'}
      })
    )
  }

  const totalSec = ops.reduce((s, o) => s + o.duration, 0)
  const interneSec = ops.filter((o) => o.type ==='interne').reduce((s, o) => s + o.duration, 0)
  const externeSec = ops.filter((o) => o.type ==='externe').reduce((s, o) => s + o.duration, 0)
  const gainPct = Math.round((externeSec / totalSec) * 100)

  return (
    <div className="sim">
      <p className="sim__title">Simulateur SMED</p>
      <p className="sim__subtitle">
        Cliquez sur les opérations convertibles (en pointillés) pour les basculer en <strong>externe</strong> — le gain de temps se calcule automatiquement.
      </p>

      <div className="sim-grid sim-grid--2">
        <div className="sim-card">
          <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Opérations de changement</p>
          <div style={{ fontSize:'0.78rem', color:'#6b7280', marginBottom:'0.75rem'}}>
             Rouge = Interne (machine arrêtée) &nbsp;|&nbsp;  Vert = Externe (machine en marche) &nbsp;|&nbsp; Pointillés = convertible
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem'}}>
            {ops.map((op, i) => (
              <div
                key={i}
                onClick={() => toggle(i)}
                style={{
                  display:'flex',
                  justifyContent:'space-between',
                  alignItems:'center',
                  padding:'0.4rem 0.6rem',
                  borderRadius: 8,
                  cursor: op.convertible ?'pointer':'default',
                  border: op.convertible ?'2px dashed':'2px solid',
                  borderColor: op.type ==='externe'?'#86efac':'#fca5a5',
                  background: op.type ==='externe'?'#f0fdf4':'#fff1f2',
                  transition:'all 0.2s',
                }}
                title={op.convertible ?'Cliquez pour convertir en externe':'Non convertible'}
              >
                <span style={{ fontSize:'0.82rem'}}>{op.name}</span>
                <div style={{ display:'flex', gap: 8, alignItems:'center'}}>
                  <span style={{ fontSize:'0.8rem', fontWeight: 700 }}>{fmt(op.duration)}</span>
                  <span
                    style={{
                      fontSize:'0.7rem',
                      fontWeight: 700,
                      padding:'2px 8px',
                      borderRadius: 999,
                      background: op.type ==='externe'?'#16a34a':'#dc2626',
                      color:'#fff',
                    }}
                  >
                    {op.type.toUpperCase()}
                  </span>
                  {op.convertible && <span style={{ fontSize:'0.75rem'}}>↔</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:'1rem'}}>
          <div className="sim-card sim-kpi">
            <div className="sim-kpi__value sim-kpi__value--red">{fmt(interneSec)}</div>
            <div className="sim-kpi__label">Temps interne (machine arrêtée)</div>
          </div>
          <div className="sim-card sim-kpi">
            <div className="sim-kpi__value sim-kpi__value--green">{fmt(externeSec)}</div>
            <div className="sim-kpi__label">Temps converti en externe</div>
          </div>
          <div className="sim-card sim-kpi">
            <div className={`sim-kpi__value ${gainPct >= 30 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>
              −{gainPct}&nbsp;%
            </div>
            <div className="sim-kpi__label">Gain sur le temps de changement</div>
          </div>

          <div className="sim-card">
            <p style={{ fontWeight: 600, marginBottom:'0.5rem', fontSize:'0.9rem'}}>Répartition</p>
            <div style={{ marginBottom:'0.5rem'}}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem'}}>
                <span>Interne</span><span>{fmt(interneSec)} ({Math.round((interneSec / totalSec) * 100)} %)</span>
              </div>
              <div className="sim-progress-bar">
                <div className="sim-progress-bar__fill" style={{ width: `${(interneSec / totalSec) * 100}%`, background:'#dc2626'}} />
              </div>
            </div>
            <div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem'}}>
                <span>Externe</span><span>{fmt(externeSec)} ({gainPct} %)</span>
              </div>
              <div className="sim-progress-bar">
                <div className="sim-progress-bar__fill" style={{ width: `${gainPct}%`, background:'#16a34a'}} />
              </div>
            </div>
          </div>

          <div className={`sim-feedback ${gainPct >= 30 ?'sim-feedback--green':'sim-feedback--orange'}`}>
            {gainPct >= 50
              ? ` Excellent ! ${gainPct} % du temps de changement peut être réalisé machine en marche.`
              : gainPct >= 30
              ? ` Bien — ${gainPct} % converti. Cherchez d'autres opérations convertibles.`
              : ` Seulement ${gainPct} % converti. Analysez chaque opération interne.`}
          </div>
        </div>
      </div>

      <button className="sim-reset-btn" onClick={() => setOps(INITIAL)}>
        Réinitialiser</button>
    </div>
  )
}
