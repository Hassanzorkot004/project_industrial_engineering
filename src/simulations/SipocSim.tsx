import { useState } from'react'

interface SipocRow {
  supplier: string
  input: string
  process: string
  output: string
  customer: string
}

const INITIAL: SipocRow[] = [
  { supplier:'Fournisseur tôles', input:'Tôles acier', process:'Découpe plasma', output:'Pièces découpées', customer:'Ligne assemblage'},
  { supplier:'Service méthodes', input:'Dossier technique', process:'Pliage / formage', output:'Pièces formées', customer:'Poste soudure'},
  { supplier:'Fournisseur peintures', input:'Peintures / apprêts', process:'Soudure assemblage', output:'Sous-ensembles soudés', customer:'Cabine peinture'},
  { supplier:'', input:'', process:'Sablage / peinture', output:'Produit fini peint', customer:'Client final'},
  { supplier:'', input:'', process:'Contrôle qualité', output:'Bon pour livraison', customer:'Service expédition'},
]

const EMPTY_ROW: SipocRow = { supplier:'', input:'', process:'', output:'', customer:''}

const COLUMNS = [
  { key:'supplier'as keyof SipocRow, label:'S — Fournisseurs', color:'#1d4ed8', emoji:''},
  { key:'input'as keyof SipocRow, label:'I — Entrées', color:'#3b82f6', emoji:''},
  { key:'process'as keyof SipocRow, label:'P — Processus', color:'#10b981', emoji:''},
  { key:'output'as keyof SipocRow, label:'O — Sorties', color:'#f59e0b', emoji:''},
  { key:'customer'as keyof SipocRow, label:'C — Clients', color:'#334155', emoji:''},
]

export default function SipocSim() {
  const [rows, setRows] = useState<SipocRow[]>(INITIAL)
  const [processName, setProcessName] = useState('Fabrication de bennes et semi-remorques')
  const [processStart, setProcessStart] = useState('Réception de la matière première')
  const [processEnd, setProcessEnd] = useState('Livraison au client')

  function update(rowIdx: number, field: keyof SipocRow, val: string) {
    setRows(prev => prev.map((r, i) => i !== rowIdx ? r : { ...r, [field]: val }))
  }

  function addRow() {
    setRows(prev => [...prev, { ...EMPTY_ROW }])
  }

  function removeRow(idx: number) {
    setRows(prev => prev.filter((_, i) => i !== idx))
  }

  // Completeness check
  const filled = {
    suppliers: rows.filter(r => r.supplier.trim()).length,
    inputs: rows.filter(r => r.input.trim()).length,
    process: rows.filter(r => r.process.trim()).length,
    outputs: rows.filter(r => r.output.trim()).length,
    customers: rows.filter(r => r.customer.trim()).length,
  }

  const totalFilled = Object.values(filled).reduce((s, v) => s + v, 0)
  const totalPossible = rows.length * 5

  return (
    <div className="sim">
      <p className="sim__title">Simulateur SIPOC</p>
      <p className="sim__subtitle">
        Remplissez les cinq colonnes pour cartographier votre processus — commencez par la colonne Processus, puis Sorties, Clients, Entrées et Fournisseurs.
      </p>

      {/* Process header */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 700, marginBottom:'0.75rem'}}> Définition du processus</p>
        <div className="sim-grid sim-grid--3" style={{ gap:'0.75rem'}}>
          <div>
            <label style={{ fontSize:'0.82rem', fontWeight: 600, display:'block', marginBottom: 3 }}>Nom du processus</label>
            <input
              type="text"
              value={processName}
              onChange={e => setProcessName(e.target.value)}
              style={{ width:'100%', padding:'0.4rem 0.5rem', border:'1px solid #1d4ed8', borderRadius: 8, fontSize:'0.9rem'}}
            />
          </div>
          <div>
            <label style={{ fontSize:'0.82rem', fontWeight: 600, display:'block', marginBottom: 3 }}> Début du processus</label>
            <input
              type="text"
              value={processStart}
              onChange={e => setProcessStart(e.target.value)}
              style={{ width:'100%', padding:'0.4rem 0.5rem', border:'1px solid #16a34a', borderRadius: 8, fontSize:'0.9rem'}}
            />
          </div>
          <div>
            <label style={{ fontSize:'0.82rem', fontWeight: 600, display:'block', marginBottom: 3 }}> Fin du processus</label>
            <input
              type="text"
              value={processEnd}
              onChange={e => setProcessEnd(e.target.value)}
              style={{ width:'100%', padding:'0.4rem 0.5rem', border:'1px solid #dc2626', borderRadius: 8, fontSize:'0.9rem'}}
            />
          </div>
        </div>
      </div>

      {/* SIPOC visual header */}
      <div style={{ display:'flex', gap: 4, marginBottom:'0.5rem'}}>
        {COLUMNS.map(col => (
          <div
            key={col.key}
            style={{
              flex: 1,
              background: col.color,
              color:'#fff',
              borderRadius:'8px 8px 0 0',
              padding:'0.5rem 0.4rem',
              textAlign:'center',
              fontWeight: 800,
              fontSize:'0.9rem',
            }}
          >
            <div style={{ fontSize:'1.1rem'}}></div>
            <div>{col.key.toUpperCase()[0]}</div>
          </div>
        ))}
      </div>

      {/* SIPOC table */}
      <div className="sim-card" style={{ padding:'0.75rem', marginBottom:'1rem'}}>
        <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem'}}>
          {rows.map((row, ri) => (
            <div key={ri} style={{ display:'flex', gap: 4, alignItems:'stretch'}}>
              {COLUMNS.map(col => (
                <div key={col.key} style={{ flex: 1 }}>
                  <input
                    type="text"
                    value={row[col.key]}
                    onChange={e => update(ri, col.key, e.target.value)}
                    placeholder={col.label.split('—')[1]}
                    style={{
                      width:'100%',
                      padding:'0.4rem 0.5rem',
                      border: `1px solid ${row[col.key] ? col.color :'#e5e7eb'}`,
                      borderRadius: 6,
                      fontSize:'0.82rem',
                      background: row[col.key] ? `${col.color}08` :'transparent',
                      transition:'border-color 0.2s, background 0.2s',
                    }}
                  />
                </div>
              ))}
              <button
                onClick={() => removeRow(ri)}
                style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626', fontSize:'0.9rem', padding:'0 4px', flexShrink: 0 }}
                title="Supprimer la ligne"
              >

              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addRow}
          className="sim-add-btn"
        >
          + Ajouter une ligne
        </button>
      </div>

      {/* Visual flow arrow */}
      <div className="sim-card" style={{ marginBottom:'1rem'}}>
        <p style={{ fontWeight: 600, marginBottom:'0.75rem', fontSize:'0.9rem'}}> Flux de lecture du SIPOC</p>
        <div style={{ display:'flex', alignItems:'center', gap: 4, overflowX:'auto', padding:'0.25rem 0'}}>
          {COLUMNS.map((col, i) => (
            <div key={col.key} style={{ display:'flex', alignItems:'center', gap: 4, flexShrink: 0 }}>
              <div style={{
                background: col.color,
                color:'#fff',
                borderRadius: 8,
                padding:'0.5rem 0.75rem',
                textAlign:'center',
                minWidth: 90,
              }}>
                <div style={{ fontSize:'1rem'}}></div>
                <div style={{ fontSize:'0.72rem', fontWeight: 700, marginTop: 2 }}>{col.label.split('—')[1]}</div>
                <div style={{ fontSize:'1rem', fontWeight: 800, marginTop: 2 }}>
                  {filled[col.key ==='supplier'?'suppliers': col.key ==='input'?'inputs': col.key ==='process'?'process': col.key ==='output'?'outputs':'customers']}
                </div>
                <div style={{ fontSize:'0.65rem', opacity: 0.8 }}>entrée(s)</div>
              </div>
              {i < COLUMNS.length - 1 && (
                <div style={{ fontSize:'1.2rem', color:'#9ca3af'}}>→</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Completeness */}
      <div className="sim-grid sim-grid--3">
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${filled.process >= 3 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>{filled.process}</div>
          <div className="sim-kpi__label">Étapes processus définies</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${filled.customers >= 2 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>{filled.customers}</div>
          <div className="sim-kpi__label">Clients identifiés</div>
        </div>
        <div className="sim-card sim-kpi">
          <div className={`sim-kpi__value ${totalFilled >= totalPossible * 0.7 ?'sim-kpi__value--green':'sim-kpi__value--orange'}`}>
            {Math.round((totalFilled / totalPossible) * 100)} %
          </div>
          <div className="sim-kpi__label">Complétude globale</div>
        </div>
      </div>

      <div className={`sim-feedback ${totalFilled >= totalPossible * 0.7 ?'sim-feedback--green':'sim-feedback--blue'}`} style={{ marginTop:'0.75rem'}}>
        <strong>Rappel ordre de construction :</strong> P (étapes) → O (sorties) → C (clients) → I (entrées) → S (fournisseurs).
        {processName && processStart && processEnd
          ? ` Périmètre défini : de "${processStart}" jusqu'à "${processEnd}".`
          :'Renseignez le début et la fin du processus pour délimiter le périmètre.'}
      </div>

      <button className="sim-reset-btn" onClick={() => { setRows(INITIAL); setProcessName('Fabrication de bennes et semi-remorques'); setProcessStart('Réception de la matière première'); setProcessEnd('Livraison au client') }}>
        Réinitialiser
      </button>
    </div>
  )
}
