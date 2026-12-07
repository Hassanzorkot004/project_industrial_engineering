import { useState } from'react'

interface Step {
  id: number
  name: string
  ct: number   // cycle time (s)
  co: number   // changeover (s)
  stock: number // stock avant cette étape (pièces)
  va: boolean
}

const INITIAL: Step[] = [
  { id: 1, name:'Réception MP', ct: 0, co: 0, stock: 500, va: false },
  { id: 2, name:'Découpe plasma', ct: 32, co: 300, stock: 120, va: true },
  { id: 3, name:'Cisaillement', ct: 12, co: 180, stock: 80, va: true },
  { id: 4, name:'Pliage', ct: 8, co: 120, stock: 60, va: true },
  { id: 5, name:'Soudure', ct: 45, co: 60, stock: 40, va: true },
  { id: 6, name:'Peinture', ct: 20, co: 90, stock: 30, va: true },
  { id: 7, name:'Expédition', ct: 5, co: 0, stock: 20, va: false },
]

const DEMAND = 10 // pièces/jour
const WORK_TIME = 27000 // secondes/jour

export default function VsmSim() {
  const [steps, setSteps] = useState<Step[]>(INITIAL)
  const [demand, setDemand] = useState(DEMAND)

  function update(id: number, field: keyof Step, val: string | boolean) {
    setSteps(prev => prev.map(s => s.id !== id ? s : { ...s, [field]: typeof val ==='boolean'? val : Math.max(0, parseFloat(val as string) || 0) }))
  }

  function addStep() {
    const newId = Math.max(...steps.map(s => s.id)) + 1
    setSteps(prev => [...prev, { id: newId, name: `Étape ${newId}`, ct: 10, co: 60, stock: 20, va: true }])
  }

  function removeStep(id: number) {
    setSteps(prev => prev.filter(s => s.id !== id))
  }

  const takt = demand > 0 ? Math.round(WORK_TIME / demand) : 0

  // Lead time = sum of wait times (stock / demand) + process times
  const totalVaTime = steps.reduce((s, st) => s + (st.va ? st.ct : 0), 0)
  const totalWaitTime = steps.reduce((s, st) => s + (demand > 0 ? (st.stock / demand) * 86400 : 0), 0)
  const leadTimeDays = demand > 0 ? +(totalWaitTime / 86400).toFixed(1) : 0
  const vaRatio = totalWaitTime + totalVaTime > 0 ? Math.round((totalVaTime / (totalWaitTime + totalVaTime)) * 100) : 0
  const bottleneck = steps.filter(s => s.va).reduce((max, s) => s.ct > max.ct ? s : max, { ct: 0, name:'—'} as Pick<Step,'ct'|'name'>)

  return (
    <div className="sim">
      <p className="sim__title">Simulateur VSM — Value Stream Mapping</p>
      <p className="sim__subtitle">
        Configurez votre flux de valeur — le Lead Time, le ratio VA/NVA et le goulot se calculent en direct.
      </p>

      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <div className="sim-slider-row">
          <label style={{ fontWeight: 700 }}> Demande client (pièces/jour)</label>
          <input type="range" min={1} max={50} value={demand} onChange={e => setDemand(Number(e.target.value))} />
          <span className="sim-val">{demand} pcs/j</span>
        </div>
        <div style={{ fontSize:'0.85rem', color:'#1d4ed8', fontWeight: 600 }}>
          Takt Time = {takt} s/pièce ({Math.round(takt / 60)} min {takt % 60} s)
        </div>
      </div>

      {/* Flow diagram */}
      <div className="sim-card" style={{ marginBottom:'1rem', overflowX:'auto'}}>
        <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Flux de valeur</p>
        <div style={{ display:'flex', alignItems:'center', gap: 4, minWidth: steps.length * 110 }}>
          {steps.map((s, i) => (
            <div key={s.id} style={{ display:'flex', alignItems:'center', gap: 4 }}>
              {/* Stock triangle */}
              <div style={{ textAlign:'center', minWidth: 40 }}>
                <div style={{ fontSize:'1.2rem'}}>▽</div>
                <div style={{ fontSize:'0.65rem', fontWeight: 700, color: s.stock > 100 ?'#dc2626':'#6b7280'}}>{s.stock}</div>
              </div>
              {/* Process box */}
              <div style={{
                minWidth: 80, padding:'0.4rem 0.3rem', border: `2px solid ${s.ct > takt && s.va ?'#dc2626': s.va ?'#1d4ed8':'#9ca3af'}`,
                borderRadius: 8, background: s.va ?'#e8eef8':'#f9fafb', textAlign:'center',
              }}>
                <div style={{ fontSize:'0.7rem', fontWeight: 700, marginBottom: 2 }}>{s.name}</div>
                <div style={{ fontSize:'0.65rem', color:'#6b7280'}}>CT: {s.ct}s</div>
                {s.ct > takt && s.va && <div style={{ fontSize:'0.6rem', color:'#dc2626', fontWeight: 700 }}> Goulot</div>}
              </div>
              {i < steps.length - 1 && <div style={{ fontSize:'1rem', color:'#6b7280'}}>→</div>}
            </div>
          ))}
          <div style={{ textAlign: 'center', minWidth: 52 }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#1e3a8a' }}>Client</div>
          </div>
        </div>

        {/* Timeline */}
        <div style={{ display:'flex', alignItems:'center', gap: 4, minWidth: steps.length * 110, marginTop:'0.5rem', borderTop:'1px solid #e5e7eb', paddingTop:'0.5rem'}}>
          {steps.map((s) => (
            <div key={s.id} style={{ display:'flex', alignItems:'center', gap: 4 }}>
              <div style={{ minWidth: 40, textAlign:'center', fontSize:'0.6rem', color:'#dc2626', fontWeight: 600 }}>
                {demand > 0 ? `${+(s.stock / demand).toFixed(1)}j` :'—'}
              </div>
              <div style={{ minWidth: 80, textAlign:'center', fontSize:'0.6rem', color:'#16a34a', fontWeight: 600 }}>
                {s.va ? `${s.ct}s` :'—'}
              </div>
              <div style={{ width: 10 }} />
            </div>
          ))}
        </div>
        <div style={{ display:'flex', gap:'1rem', fontSize:'0.7rem', marginTop:'0.25rem'}}>
          <span style={{ color:'#dc2626'}}>■ Attente (jours)</span>
          <span style={{ color:'#16a34a'}}>■ VA (secondes)</span>
        </div>
      </div>

      {/* Edit table */}
      <div className="sim-card" style={{ marginBottom:'1rem', overflowX:'auto'}}>
        <p style={{ fontWeight: 600, marginBottom:'0.75rem'}}> Paramètres des étapes</p>
        <table className="sim-table">
          <thead>
            <tr>
              <th>Étape</th>
              <th>CT (s)</th>
              <th>C/O (s)</th>
              <th>Stock amont</th>
              <th>VA ?</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {steps.map(s => (
              <tr key={s.id}>
                <td><input type="text" value={s.name} onChange={e => update(s.id,'name', e.target.value)} style={{ minWidth: 120 }} /></td>
                <td><input type="number" min={0} value={s.ct} onChange={e => update(s.id,'ct', e.target.value)} style={{ width: 70 }} /></td>
                <td><input type="number" min={0} value={s.co} onChange={e => update(s.id,'co', e.target.value)} style={{ width: 70 }} /></td>
                <td><input type="number" min={0} value={s.stock} onChange={e => update(s.id,'stock', e.target.value)} style={{ width: 70 }} /></td>
                <td>
                  <input type="checkbox" checked={s.va} onChange={e => update(s.id,'va', e.target.checked)} style={{ accentColor:'#1d4ed8', width: 18, height: 18 }} />
                </td>
                <td>
                  <button onClick={() => removeStep(s.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626'}}></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={addStep} className="sim-add-btn">
          + Ajouter une étape
        </button>
      </div>

      {/* KPIs */}
      <div className="sim-grid sim-grid--3">
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${leadTimeDays <= 5 ?'sim-kpi__value--green': leadTimeDays <= 15 ?'sim-kpi__value--orange':'sim-kpi__value--red'}`}>{leadTimeDays} j</div>
          <div className="sim-kpi__label">Lead Time total</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${vaRatio >= 20 ?'sim-kpi__value--green': vaRatio >= 5 ?'sim-kpi__value--orange':'sim-kpi__value--red'}`}>{vaRatio} %</div>
          <div className="sim-kpi__label">Ratio VA / Lead Time</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className="sim-kpi__value sim-kpi__value--red">{bottleneck.name !=='—'? bottleneck.ct :'—'}{bottleneck.name !=='—'?'s':''}</div>
          <div className="sim-kpi__label">Goulot : {bottleneck.name}</div>
        </div>
      </div>

      <div className={`sim-feedback ${vaRatio >= 10 ?'sim-feedback--green':'sim-feedback--orange'}`} style={{ marginTop:'0.75rem'}}>
        {vaRatio < 5
          ? ` Seulement ${vaRatio} % de VA — plus de 95 % du Lead Time est du gaspillage (stock et attente). Réduisez les en-cours entre étapes.`
          : vaRatio < 20
          ? ` ${vaRatio} % de VA — potentiel d'amélioration important. Ciblez les stocks les plus élevés.`
          : ` ${vaRatio} % de VA — bon ratio. Continuez à réduire les stocks intermédiaires.`}
      </div>

      <button className="sim-reset-btn" onClick={() => { setSteps(INITIAL); setDemand(DEMAND) }}>
        Réinitialiser</button>
    </div>
  )
}
