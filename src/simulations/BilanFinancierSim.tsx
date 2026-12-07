import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface CostRow {
  phase: string
  label: string
  qty: number
  unit: number
}

interface GainRow {
  label: string
  soft: boolean
  volBefore: number
  costBefore: number
  volAfter: number
  costAfter: number
}

/* Jeu de données du classeur (projet rebuts ligne soudage, TND) */
const DEFAULT_COSTS: CostRow[] = [
  { phase: 'D', label: 'Réunion de cadrage et charte projet (équipe)', qty: 10, unit: 25 },
  { phase: 'D', label: 'SIPOC / voix du client', qty: 16, unit: 25 },
  { phase: 'M', label: 'Collecte de données et étude MSA', qty: 40, unit: 25 },
  { phase: 'M', label: 'Instruments de mesure', qty: 2, unit: 450 },
  { phase: 'A', label: 'Analyse des causes racines (Ishikawa, 5 Pourquoi)', qty: 30, unit: 25 },
  { phase: 'A', label: 'Matière pour essais / plan d\u2019expériences', qty: 1, unit: 800 },
  { phase: 'I', label: 'Mise en œuvre des solutions', qty: 60, unit: 25 },
  { phase: 'I', label: 'Gabarit / outillage', qty: 1, unit: 3500 },
  { phase: 'I', label: 'Formation des opérateurs', qty: 12, unit: 150 },
  { phase: 'C', label: 'Plan de contrôle et cartes de contrôle', qty: 20, unit: 25 },
  { phase: 'C', label: 'Audit à 3 mois', qty: 8, unit: 25 },
  { phase: 'C', label: 'Accompagnement externe (jours)', qty: 2, unit: 600 },
]

const DEFAULT_GAINS: GainRow[] = [
  { label: 'Rebuts (pièces non conformes)', soft: false, volBefore: 1200, costBefore: 15, volAfter: 400, costAfter: 15 },
  { label: 'Retouches', soft: false, volBefore: 800, costBefore: 25, volAfter: 300, costAfter: 25 },
  { label: 'Réclamations clients', soft: false, volBefore: 12, costBefore: 500, volAfter: 4, costAfter: 500 },
  { label: 'Gain de temps de cycle', soft: true, volBefore: 600, costBefore: 25, volAfter: 400, costAfter: 25 },
]

const SOFT_COEF = 0.5
const PHASE_LABELS: Record<string, string> = {
  D: 'Définir', M: 'Mesurer', A: 'Analyser', I: 'Améliorer', C: 'Contrôler',
}

const round = (v: number, d = 0) => Number(v.toFixed(d))
const fmt = (v: number) => Math.round(v).toLocaleString('fr-FR')

export default function BilanFinancierSim() {
  const [costs, setCosts] = useState<CostRow[]>(DEFAULT_COSTS.map((c) => ({ ...c })))
  const [gains, setGains] = useState<GainRow[]>(DEFAULT_GAINS.map((g) => ({ ...g })))
  const [discount, setDiscount] = useState(0.08)
  const [years, setYears] = useState(3)

  const updateCost = (i: number, field: 'qty' | 'unit' | 'phase', raw: string) => {
    const v = field === 'phase' ? raw : Math.max(0, parseFloat(raw.replace(',', '.')) || 0)
    setCosts((prev) => prev.map((c, j) => (j === i ? { ...c, [field]: v } : c)))
  }

  const updateGain = (i: number, field: keyof GainRow, raw: string) => {
    if (field === 'label' || field === 'soft') return
    const v = Math.max(0, parseFloat(raw.replace(',', '.')) || 0)
    setGains((prev) => prev.map((g, j) => (j === i ? { ...g, [field]: v } : g)))
  }

  const toggleSoft = (i: number) => {
    setGains((prev) => prev.map((g, j) => (j === i ? { ...g, soft: !g.soft } : g)))
  }

  const calc = useMemo(() => {
    const invest = costs.reduce((s, c) => s + c.qty * c.unit, 0)

    const byPhase: Record<string, number> = { D: 0, M: 0, A: 0, I: 0, C: 0 }
    costs.forEach((c) => {
      const ph = (c.phase || 'D').trim().toUpperCase()[0]
      if (byPhase[ph] !== undefined) byPhase[ph] += c.qty * c.unit
    })

    const detailed = gains.map((g) => {
      const before = g.volBefore * g.costBefore
      const after = g.volAfter * g.costAfter
      const brut = before - after
      const retained = brut * (g.soft ? SOFT_COEF : 1)
      return { ...g, before, after, brut, retained }
    })
    const gainRetenu = detailed.reduce((s, g) => s + g.retained, 0)

    const horizon = Math.max(1, Math.round(years))
    const roi = invest > 0 ? (horizon * gainRetenu - invest) / invest : 0

    // VAN + flux cumulés actualisés
    let van = -invest
    const flowData: { annee: string; flux: number; cumul: number }[] = [
      { annee: 'An 0', flux: -invest, cumul: -invest },
    ]
    let cumul = -invest
    for (let y = 1; y <= horizon; y++) {
      const discounted = gainRetenu / (1 + discount) ** y
      van += discounted
      cumul += gainRetenu
      flowData.push({ annee: `An ${y}`, flux: gainRetenu, cumul })
    }

    const paybackMonths = gainRetenu > 0 ? invest / (gainRetenu / 12) : Infinity

    return { invest, byPhase, detailed, gainRetenu, roi, van, paybackMonths, flowData }
  }, [costs, gains, discount, years])

  const vanOk = calc.van > 0
  const paybackOk = Number.isFinite(calc.paybackMonths) && calc.paybackMonths <= 12

  const reset = () => {
    setCosts(DEFAULT_COSTS.map((c) => ({ ...c })))
    setGains(DEFAULT_GAINS.map((g) => ({ ...g })))
    setDiscount(0.08)
    setYears(3)
  }

  return (
    <div className="sim">
      <p className="sim__title">Simulateur de bilan financier DMAIC</p>
      <p className="sim__subtitle">
        Coûts par phase et gains avant/après sont modifiables : ROI, VAN et délai de retour se recalculent en
        direct. Les valeurs pré-chargées sont celles du projet « rebuts ligne soudage » du classeur (12 800 DT
        investis, 31 000 DT de gain annuel retenu).
      </p>

      <div className="sim-card">
        <p>Coûts du projet par phase</p>
        <div className="sim-matrix" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Phase</th>
                <th>Désignation</th>
                <th>Qté (h ou unités)</th>
                <th>Coût unitaire</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {costs.map((c, i) => (
                <tr key={i}>
                  <td>
                    <select
                      value={(c.phase || 'D').trim().toUpperCase()[0]}
                      onChange={(e) => updateCost(i, 'phase', e.target.value)}
                      style={{ width: 58, fontSize: '0.78rem' }}
                    >
                      {Object.keys(PHASE_LABELS).map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input
                      type="text"
                      value={c.label}
                      onChange={(e) => setCosts((prev) => prev.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
                      style={{ minWidth: 200, fontSize: '0.78rem' }}
                    />
                  </td>
                  <td>
                    <input type="number" min="0" value={c.qty} onChange={(e) => updateCost(i, 'qty', e.target.value)} style={{ width: 64, fontSize: '0.78rem', textAlign: 'right' }} />
                  </td>
                  <td>
                    <input type="number" min="0" value={c.unit} onChange={(e) => updateCost(i, 'unit', e.target.value)} style={{ width: 70, fontSize: '0.78rem', textAlign: 'right' }} />
                  </td>
                  <td style={{ fontWeight: 600, textAlign: 'right' }}>{fmt(c.qty * c.unit)}</td>
                </tr>
              ))}
              <tr style={{ fontWeight: 700, background: '#f6f8fb' }}>
                <td colSpan={4}>INVESTISSEMENT TOTAL</td>
                <td style={{ textAlign: 'right' }}>{fmt(calc.invest)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
          {Object.entries(calc.byPhase).map(([ph, val]) => (
            <span key={ph} className="tag" title={PHASE_LABELS[ph]}>
              {PHASE_LABELS[ph]} : {fmt(val)} ({calc.invest > 0 ? Math.round((val / calc.invest) * 100) : 0} %)
            </span>
          ))}
        </div>
      </div>

      <div className="sim-card">
        <p>Gains / coûts de non-qualité avant vs après</p>
        <div className="sim-matrix" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Famille</th>
                <th>Type</th>
                <th>Vol. AVANT</th>
                <th>Coût unit. AVANT</th>
                <th>Vol. APRÈS</th>
                <th>Coût unit. APRÈS</th>
                <th>Gain brut</th>
                <th>Retenu</th>
              </tr>
            </thead>
            <tbody>
              {calc.detailed.map((g, i) => (
                <tr key={i}>
                  <td>
                    <input
                      type="text"
                      value={g.label}
                      onChange={(e) => setGains((prev) => prev.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
                      style={{ minWidth: 160, fontSize: '0.78rem' }}
                    />
                  </td>
                  <td>
                    <button
                      className="sim-chip"
                      onClick={() => toggleSoft(i)}
                      style={{
                        background: g.soft ? 'var(--warn-bg)' : 'var(--ok-bg)',
                        color: g.soft ? 'var(--warn)' : 'var(--ok)',
                        border: `1px solid ${g.soft ? 'var(--warn-line)' : 'var(--ok-line)'}`,
                        fontSize: '0.72rem',
                        padding: '0.2rem 0.55rem',
                      }}
                    >
                      {g.soft ? 'Soft ×0,5' : 'Hard ×1'}
                    </button>
                  </td>
                  <td><input type="number" min="0" value={g.volBefore} onChange={(e) => updateGain(i, 'volBefore', e.target.value)} style={{ width: 62, fontSize: '0.78rem', textAlign: 'right' }} /></td>
                  <td><input type="number" min="0" value={g.costBefore} onChange={(e) => updateGain(i, 'costBefore', e.target.value)} style={{ width: 66, fontSize: '0.78rem', textAlign: 'right' }} /></td>
                  <td><input type="number" min="0" value={g.volAfter} onChange={(e) => updateGain(i, 'volAfter', e.target.value)} style={{ width: 62, fontSize: '0.78rem', textAlign: 'right' }} /></td>
                  <td><input type="number" min="0" value={g.costAfter} onChange={(e) => updateGain(i, 'costAfter', e.target.value)} style={{ width: 66, fontSize: '0.78rem', textAlign: 'right' }} /></td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{fmt(g.brut)}</td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}>{fmt(g.retained)}</td>
                </tr>
              ))}
              <tr style={{ fontWeight: 700, background: '#f6f8fb' }}>
                <td colSpan={7}>GAIN ANNUEL RETENU</td>
                <td style={{ textAlign: 'right' }}>{fmt(calc.gainRetenu)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="sim-grid sim-grid--2">
        <div className="sim-card">
          <p>Indicateurs de rentabilité</p>
          <div className="sim-grid sim-grid--2" style={{ gap: '0.9rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Taux d&apos;actualisation</label>
              <input type="number" step="0.01" min="0" max="0.5" value={discount} onChange={(e) => setDiscount(Math.max(0, Math.min(0.5, parseFloat(e.target.value) || 0)))} style={{ marginTop: '0.3rem' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Horizon (années)</label>
              <input type="number" step="1" min="1" max="10" value={years} onChange={(e) => setYears(Math.max(1, Math.min(10, Math.round(parseFloat(e.target.value) || 3))))} style={{ marginTop: '0.3rem' }} />
            </div>
          </div>
          <table className="sim-table" style={{ marginTop: '0.9rem' }}>
            <tbody>
              <tr>
                <td>Investissement total</td>
                <td><strong>{fmt(calc.invest)}</strong></td>
              </tr>
              <tr>
                <td>Gain annuel retenu</td>
                <td><strong>{fmt(calc.gainRetenu)}</strong></td>
              </tr>
              <tr>
                <td>ROI sur {Math.round(years)} ans</td>
                <td><strong>{round(calc.roi, 2)}</strong></td>
                <td className="muted">(n × gain − invest) / invest</td>
              </tr>
              <tr>
                <td>VAN (actualisée)</td>
                <td><strong style={{ color: vanOk ? 'var(--ok)' : 'var(--bad)' }}>{fmt(calc.van)}</strong></td>
                <td className="muted">{vanOk ? 'positive ✓' : 'négative ✗'}</td>
              </tr>
              <tr>
                <td>Délai de retour</td>
                <td><strong style={{ color: paybackOk ? 'var(--ok)' : 'var(--warn)' }}>
                  {Number.isFinite(calc.paybackMonths) ? `${round(calc.paybackMonths, 1)} mois` : '—'}
                </strong></td>
                <td className="muted">invest. / gain mensuel</td>
              </tr>
            </tbody>
          </table>

          <div
            className={`sim-feedback ${vanOk && paybackOk ? 'sim-feedback--green' : vanOk ? 'sim-feedback--orange' : 'sim-feedback--red'}`}
            style={{ marginTop: '0.9rem' }}
          >
            {vanOk && paybackOk
              ? `VAN positive et payback de ${round(calc.paybackMonths, 1)} mois : l'investissement est validé, le projet est généralisable.`
              : vanOk
              ? 'VAN positive mais retour sur plus de 12 mois : à renforcer (gains Hard supplémentaires) ou à justifier stratégiquement.'
              : 'VAN négative : les gains retenus ne couvrent pas l\u2019investissement actualisé. Revoir les solutions ou les coûts.'}
          </div>
        </div>

        <div className="sim-card">
          <p>Flux de trésorerie cumulés</p>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={calc.flowData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="annee" tick={{ fontSize: 11 }} />
              <YAxis tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => fmt(Number(v))} />
              <ReferenceLine y={0} stroke="var(--bad)" />
              <Area type="monotone" dataKey="cumul" stroke="var(--navy)" fill="var(--accent-soft, #c9d8f5)" strokeWidth={2} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
          <p style={{ fontSize: '0.75rem', color: 'var(--muted)', margin: '0.4rem 0 0' }}>
            La courbe croise l&apos;axe zéro au point mort : le délai de retour du projet.
          </p>
        </div>
      </div>

      <button className="sim-reset-btn" onClick={reset}>
        Recharger les données du classeur
      </button>
    </div>
  )
}
