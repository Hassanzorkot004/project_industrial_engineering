import { useMemo, useState } from 'react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

/* Jeu de données du classeur : micromètre vertical, cote 25 mm, 3 opérateurs × 10 pièces × 2 essais */
const DEFAULT_DATA: Record<string, number[][]> = {
  A: [
    [25.012, 25.041, 24.968, 25.086, 24.991, 25.055, 25.022, 24.974, 25.103, 25.008],
    [25.018, 25.036, 24.975, 25.079, 24.998, 25.049, 25.028, 24.981, 25.096, 25.014],
  ],
  B: [
    [25.02, 25.048, 24.98, 25.092, 25.004, 25.061, 25.033, 24.988, 25.11, 25.019],
    [25.015, 25.044, 24.973, 25.088, 24.997, 25.056, 25.027, 24.983, 25.104, 25.012],
  ],
  C: [
    [25.008, 25.033, 24.962, 25.074, 24.986, 25.047, 25.016, 24.969, 25.091, 25.002],
    [25.014, 25.039, 24.97, 25.081, 24.993, 25.052, 25.023, 24.976, 25.098, 25.009],
  ],
}

const OPS = ['A', 'B', 'C'] as const
const NB_PARTS = 10
const D2_2_TRIALS = 1.128 // d2 pour 2 essais
const K2_3_OPS = 5.15 / 1.911 // ≈ 2,694 pour 3 opérateurs
const D2STAR_10_PARTS = 3.18 // d2* pour 10 pièces

function fmt(v: number, d = 4) {
  return Number.isFinite(v) ? v.toFixed(d) : '—'
}

export default function MsaRrSim() {
  const [data, setData] = useState<Record<string, number[][]>>(() =>
    JSON.parse(JSON.stringify(DEFAULT_DATA)) as Record<string, number[][]>,
  )
  const [tolerance, setTolerance] = useState(0.2)

  const setMeasure = (op: string, trial: number, part: number, raw: string) => {
    const v = parseFloat(raw.replace(',', '.'))
    setData((prev) => {
      const next = { ...prev, [op]: prev[op].map((t) => [...t]) as number[][] }
      next[op][trial][part] = Number.isFinite(v) ? v : 0
      return next
    })
  }

  const reset = () => setData(JSON.parse(JSON.stringify(DEFAULT_DATA)))

  const calc = useMemo(() => {
    // moyennes et étendues par opérateur
    const means: Record<string, number[]> = {}
    const ranges: Record<string, number[]> = {}
    const Xa: Record<string, number> = {}
    const Ra: Record<string, number> = {}
    for (const op of OPS) {
      means[op] = []
      ranges[op] = []
      for (let i = 0; i < NB_PARTS; i++) {
        const t1 = data[op][0][i]
        const t2 = data[op][1][i]
        means[op].push((t1 + t2) / 2)
        ranges[op].push(Math.abs(t1 - t2))
      }
      Xa[op] = means[op].reduce((s, x) => s + x, 0) / NB_PARTS
      Ra[op] = ranges[op].reduce((s, x) => s + x, 0) / NB_PARTS
    }

    // moyennes par pièce (tous opérateurs)
    const partAvgs: number[] = []
    for (let i = 0; i < NB_PARTS; i++) {
      partAvgs.push((means.A[i] + means.B[i] + means.C[i]) / 3)
    }
    const Rp = Math.max(...partAvgs) - Math.min(...partAvgs)

    const Xdiff = Math.max(...OPS.map((o) => Xa[o])) - Math.min(...OPS.map((o) => Xa[o]))
    const Rbar = OPS.reduce((s, o) => s + Ra[o], 0) / 3

    const EV = (5.15 * Rbar) / D2_2_TRIALS
    const inside = (K2_3_OPS * Xdiff) ** 2 - (EV * EV) / (NB_PARTS * 2)
    const AV = Math.sqrt(Math.max(inside, 0))
    const RR = Math.sqrt(EV * EV + AV * AV)
    const PV = (Rp * 5.15) / D2STAR_10_PARTS
    const TV = Math.sqrt(RR * RR + PV * PV)

    return {
      means, Xa, Ra, Rp, Xdiff, Rbar, EV, AV, RR, PV, TV,
      pctTol: {
        EV: (100 * EV) / tolerance,
        AV: (100 * AV) / tolerance,
        RR: (100 * RR) / tolerance,
      },
      pctTV: {
        RR: (100 * RR) / TV,
        EV: (100 * EV) / TV,
        AV: (100 * AV) / TV,
        PV: (100 * PV) / TV,
      },
    }
  }, [data, tolerance])

  const rr = calc.pctTol.RR
  const verdict =
    rr < 10
      ? { label: 'Système de mesure acceptable', cls: 'sim-feedback--green' }
      : rr < 30
      ? { label: 'Système de mesure à surveiller', cls: 'sim-feedback--orange' }
      : { label: 'Système de mesure défaillant', cls: 'sim-feedback--red' }

  // Graphe d'interaction : moyenne de chaque pièce par opérateur
  const interactionData = Array.from({ length: NB_PARTS }, (_, i) => ({
    piece: `${i + 1}`,
    A: calc.means.A[i],
    B: calc.means.B[i],
    C: calc.means.C[i],
  }))

  const dominant = calc.pctTV.EV >= calc.pctTV.AV ? 'la répétabilité (instrument)' : 'la reproductibilité (opérateurs)'

  const lineColor = (op: string) => (op === 'A' ? '#1d4ed8' : op === 'B' ? '#d97706' : '#16a34a')

  return (
    <div className="sim">
      <p className="sim__title">Simulateur Gage R&R (méthode des moyennes et étendues)</p>
      <p className="sim__subtitle">
        Modifiez les mesures (3 opérateurs × 10 pièces × 2 essais) et l&apos;intervalle de tolérance :
        le simulateur recalcule EV, AV, R&R, PV, le %R&R et le verdict d&apos;acceptation. Les valeurs
        pré-chargées sont celles de l&apos;étude micromètre du classeur.
      </p>

      <div className="sim-card">
        <p>Paramètres de l&apos;étude</p>
        <div className="sim-grid sim-grid--3" style={{ gap: '0.9rem', marginBottom: '0.9rem' }}>
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Intervalle de tolérance (mm)</label>
            <input
              type="number"
              step="0.01"
              min="0.001"
              value={tolerance}
              onChange={(e) => setTolerance(Math.max(0.001, parseFloat(e.target.value) || 0.2))}
              style={{ marginTop: '0.3rem' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Essais par opérateur</label>
            <input value="2" disabled style={{ marginTop: '0.3rem', opacity: 0.6 }} />
          </div>
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Opérateurs / pièces</label>
            <input value="3 × 10" disabled style={{ marginTop: '0.3rem', opacity: 0.6 }} />
          </div>
        </div>
      </div>

      <div className="sim-card">
        <p>Relevé des mesures (mm)</p>
        <div className="sim-matrix" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Op.</th>
                <th>Essai</th>
                {Array.from({ length: NB_PARTS }, (_, i) => (
                  <th key={i}>P{i + 1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {OPS.map((op) =>
                [0, 1].map((t) => (
                  <tr key={`${op}-${t}`}>
                    {t === 0 && (
                      <td rowSpan={2} style={{ fontWeight: 700, color: lineColor(op) }}>
                        {op}
                      </td>
                    )}
                    <td>{t + 1}</td>
                    {Array.from({ length: NB_PARTS }, (_, i) => (
                      <td key={i}>
                        <input
                          type="number"
                          step="0.001"
                          value={data[op][t][i]}
                          onChange={(e) => setMeasure(op, t, i, e.target.value)}
                          style={{
                            width: 76, padding: '0.18rem 0.3rem', border: '1px solid var(--border)',
                            borderRadius: 6, fontSize: '0.78rem', textAlign: 'right',
                          }}
                        />
                      </td>
                    ))}
                  </tr>
                )),
              )}
              <tr style={{ background: '#f6f8fb', fontWeight: 600 }}>
                <td colSpan={2}>Xa (moyenne op.)</td>
                {OPS.map((op) => (
                  <td key={op} colSpan={Math.floor(NB_PARTS / 3)} style={{ color: lineColor(op) }}>
                    {fmt(calc.Xa[op], 4)}
                  </td>
                ))}
                <td colSpan={NB_PARTS - 3 * Math.floor(NB_PARTS / 3)}></td>
              </tr>
              <tr style={{ background: '#f6f8fb', fontWeight: 600 }}>
                <td colSpan={2}>Ra (étendue moy.)</td>
                {OPS.map((op) => (
                  <td key={op} colSpan={Math.floor(NB_PARTS / 3)} style={{ color: lineColor(op) }}>
                    {fmt(calc.Ra[op], 4)}
                  </td>
                ))}
                <td colSpan={NB_PARTS - 3 * Math.floor(NB_PARTS / 3)}></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="sim-grid sim-grid--2">
        <div className="sim-card">
          <p>Résultats du calcul</p>
          <table className="sim-table">
            <tbody>
              <tr>
                <td>R̄ (étendue moyenne globale)</td>
                <td><strong>{fmt(calc.Rbar)}</strong></td>
              </tr>
              <tr>
                <td>Xdiff (écart entre opérateurs)</td>
                <td><strong>{fmt(calc.Xdiff)}</strong></td>
              </tr>
              <tr>
                <td>Rp (étendue des pièces)</td>
                <td><strong>{fmt(calc.Rp)}</strong></td>
              </tr>
              <tr>
                <td>EV — répétabilité</td>
                <td><strong>{fmt(calc.EV)}</strong></td>
                <td>{fmt(calc.pctTol.EV, 1)} % tol.</td>
              </tr>
              <tr>
                <td>AV — reproductibilité</td>
                <td><strong>{fmt(calc.AV)}</strong></td>
                <td>{fmt(calc.pctTol.AV, 1)} % tol.</td>
              </tr>
              <tr>
                <td>PV — variabilité pièce</td>
                <td><strong>{fmt(calc.PV)}</strong></td>
                <td>{fmt(calc.pctTV.PV, 1)} % TV</td>
              </tr>
              <tr>
                <td>TV — variabilité totale</td>
                <td><strong>{fmt(calc.TV)}</strong></td>
              </tr>
              <tr style={{ fontWeight: 700, background: '#f6f8fb' }}>
                <td>R&amp;R</td>
                <td style={{ fontSize: '1.05rem', color: rr < 10 ? 'var(--ok)' : rr < 30 ? 'var(--warn)' : 'var(--bad)' }}>
                  {fmt(calc.RR)}
                </td>
                <td style={{ fontSize: '1.05rem', color: rr < 10 ? 'var(--ok)' : rr < 30 ? 'var(--warn)' : 'var(--bad)' }}>
                  %R&amp;R = {fmt(rr, 1)} % de la tolérance
                </td>
              </tr>
            </tbody>
          </table>

          <div className={`sim-feedback ${verdict.cls}`} style={{ marginTop: '0.9rem' }}>
            {verdict.label} — %R&amp;R = {fmt(rr, 1)} % (critère : &lt; 10 % acceptable, 10–30 % à surveiller, &gt; 30 %
            défaillant). Variabilité dominante : {dominant}.
          </div>
        </div>

        <div className="sim-card">
          <p>Graphe d&apos;interaction opérateur / pièce</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '-0.4rem' }}>
            Lignes parallèles = tous les opérateurs mesurent de la même manière. Lignes qui se croisent ou divergent =
            un opérateur a une méthode différente.
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={interactionData} margin={{ top: 10, right: 10, bottom: 0, left: -18 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="piece" tick={{ fontSize: 11 }} />
              <YAxis domain={['auto', 'auto']} tickFormatter={(v: number) => v.toFixed(2)} />
              <Tooltip formatter={(v) => Number(v).toFixed(4)} labelFormatter={(l) => `Pièce ${l}`} />
              <Legend />
              {OPS.map((op) => (
                <Line
                  key={op}
                  type="monotone"
                  dataKey={op}
                  stroke={lineColor(op)}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <button className="sim-reset-btn" onClick={reset}>
        Recharger les données de l&apos;étude Excel
      </button>
    </div>
  )
}
