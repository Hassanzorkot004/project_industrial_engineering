import { useMemo, useState } from 'react'
import {
  CartesianGrid,
  Dot,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type ChartType = 'p' | 'np' | 'c' | 'u'

interface Sample {
  n: number
  count: number // np (défectueux) ou c (défauts) selon la carte
}

/* Jeux de données du classeur (20 prélèvements) */
const DATASETS: Record<ChartType, Sample[]> = {
  p: [
    [121, 22], [142, 24], [105, 19], [144, 38], [111, 20], [102, 21], [111, 19], [41, 12], [48, 10],
    [129, 34], [132, 28], [150, 31], [104, 14], [115, 20], [83, 24], [115, 18], [106, 23], [94, 20],
    [118, 19], [116, 19],
  ].map(([n, count]) => ({ n, count })),
  np: Array.from({ length: 20 }, (_, i) => ({
    n: 50,
    count: [3, 4, 4, 7, 5, 2, 4, 4, 7, 3, 7, 4, 4, 5, 2, 6, 8, 2, 6, 1][i],
  })),
  c: Array.from({ length: 20 }, (_, i) => ({
    n: 1,
    count: [3, 4, 4, 7, 5, 2, 4, 4, 7, 3, 7, 4, 4, 5, 2, 6, 8, 2, 6, 1][i],
  })),
  u: [
    [366, 11], [315, 15], [474, 12], [425, 21], [344, 10], [374, 16], [450, 10], [423, 17], [480, 17],
    [441, 8], [349, 6], [301, 11], [490, 11], [331, 15], [488, 12], [412, 11], [312, 18], [359, 14],
    [436, 18], [450, 12],
  ].map(([n, count]) => ({ n, count })),
}

const CHART_INFO: Record<ChartType, { label: string; countLabel: string; stat: string; law: string }> = {
  p: { label: 'Carte p', countLabel: 'np (défectueux)', stat: 'proportion p', law: 'Binomiale — n variable' },
  np: { label: 'Carte np', countLabel: 'np (défectueux)', stat: 'nombre np', law: 'Binomiale — n constant' },
  c: { label: 'Carte c', countLabel: 'c (défauts)', stat: 'comptage c', law: 'Poisson — échantillon constant' },
  u: { label: 'Carte u', countLabel: 'c (défauts)', stat: 'taux u = c/n', law: 'Poisson — n variable' },
}

const round = (v: number, d = 4) => Number(v.toFixed(d))

export default function CartesControleSim() {
  const [type, setType] = useState<ChartType>('p')
  const [samples, setSamples] = useState<Sample[]>(DATASETS.p)

  const switchType = (t: ChartType) => {
    setType(t)
    setSamples(DATASETS[t])
  }

  const update = (idx: number, field: 'n' | 'count', raw: string) => {
    const v = Math.max(0, Math.round(parseFloat(raw.replace(',', '.')) || 0))
    setSamples((prev) => prev.map((s, i) => (i === idx ? { ...s, [field]: v } : s)))
  }

  const calc = useMemo(() => {
    const k = samples.length
    const sumN = samples.reduce((s, x) => s + x.n, 0)
    const sumC = samples.reduce((s, x) => s + x.count, 0)
    const nbar = sumN / k
    const cbar = sumC / k

    let center: number
    let sigma: number
    let ucl: number
    let lcl: number

    if (type === 'p') {
      const pbar = sumC / sumN
      center = pbar
      sigma = Math.sqrt((pbar * (1 - pbar)) / nbar)
      ucl = pbar + 3 * sigma
      lcl = pbar - 3 * sigma
    } else if (type === 'np') {
      const pbar = cbar / nbar
      center = cbar
      sigma = Math.sqrt(cbar * (1 - pbar))
      ucl = cbar + 3 * sigma
      lcl = cbar - 3 * sigma
    } else if (type === 'c') {
      center = cbar
      sigma = Math.sqrt(cbar)
      ucl = cbar + 3 * sigma
      lcl = cbar - 3 * sigma
    } else {
      const ubar = sumC / sumN
      center = ubar
      sigma = Math.sqrt(ubar / nbar)
      ucl = ubar + 3 * sigma
      lcl = ubar - 3 * sigma
    }
    lcl = Math.max(0, lcl)

    const points = samples.map((s, i) => {
      const value = type === 'p' ? s.count / s.n : type === 'u' ? s.count / s.n : s.count
      const pct = (value - center) / (3 * sigma)
      return { idx: i + 1, value, s, out: value > ucl + 1e-9 || value < lcl - 1e-9, z: pct }
    })

    const outCount = points.filter((p) => p.out).length
    const nSides = runLengths(points.map((p) => p.value >= center))
    const drift = nSides // 9+ du même côté

    return { center, sigma, ucl, lcl, points, outCount, drift, nbar, cbar }
  }, [samples, type])

  const statLabel = CHART_INFO[type].stat

  const chartData = calc.points.map((p) => ({
    name: `${p.idx}`,
    value: round(p.value, 5),
    out: p.out,
  }))

  const feedback = calc.outCount > 0
    ? {
        cls: 'sim-feedback--red',
        msg: `${calc.outCount} point(s) hors limites de contrôle — cause assignable à rechercher (5 Pourquoi, Ishikawa), corriger, puis recalculer les limites sans le(s) point(s) aberrant(s).`,
      }
    : calc.drift
    ? {
        cls: 'sim-feedback--orange',
        msg: 'Tous les points sont entre les limites mais une longue série du même côté de la moyenne est visible : le procédé dérive, enquêter avant le premier point hors contrôle.',
      }
    : {
        cls: 'sim-feedback--green',
        msg: 'Tous les points sont entre la LIC et la LSC, sans motif particulier : le procédé est sous contrôle statistique. Continuez le prélèvement.',
      }

  return (
    <div className="sim">
      <p className="sim__title">Simulateur de cartes de contrôle aux attributs</p>
      <p className="sim__subtitle">
        Choisissez la carte (p, np, c, u), ajustez les prélèvements (taille n et comptage) : le simulateur
        recalcule la moyenne, l&apos;écart-type, les limites LSC / LIC à ±3 σ et met en évidence les points
        hors contrôle. Les jeux de données pré-chargés sont ceux du classeur Excel.
      </p>

      <div className="sim-steps" style={{ marginBottom: '0.9rem' }}>
        {(['p', 'np', 'c', 'u'] as ChartType[]).map((t) => (
          <button
            key={t}
            className="sim-chip"
            onClick={() => switchType(t)}
            style={{
              background: type === t ? 'var(--navy)' : undefined,
              color: type === t ? '#fff' : undefined,
              border: '1px solid var(--border)',
              padding: '0.35rem 0.9rem',
            }}
          >
            {CHART_INFO[t].label}
          </button>
        ))}
      </div>

      <div className="sim-card">
        <p>
          {'Données — '}
          {CHART_INFO[type].law}
        </p>
        <div className="sim-matrix" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>n (taille)</th>
                <th>{CHART_INFO[type].countLabel}</th>
                <th>{type === 'p' || type === 'u' ? 'taux' : 'total'}</th>
              </tr>
            </thead>
            <tbody>
              {samples.map((s, i) => {
                const p = calc.points[i]
                return (
                  <tr key={i} style={p.out ? { background: 'var(--bad-bg)' } : undefined}>
                    <td>{i + 1}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={s.n}
                        onChange={(e) => update(i, 'n', e.target.value)}
                        style={{ width: 64, padding: '0.15rem 0.3rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.78rem', textAlign: 'right' }}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        value={s.count}
                        onChange={(e) => update(i, 'count', e.target.value)}
                        style={{ width: 64, padding: '0.15rem 0.3rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.78rem', textAlign: 'right' }}
                      />
                    </td>
                    <td style={{ fontWeight: 600, color: p.out ? 'var(--bad)' : undefined }}>
                      {round(p.value, 5)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--muted)', margin: '0.5rem 0 0' }}>
          Modifiez un comptage pour créer un point hors contrôle et observez la réaction de la carte.
        </p>
      </div>

      <div className="sim-card">
        <p>{`Carte ${type} — ${statLabel} par prélèvement`}</p>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={chartData} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} label={{ value: 'Prélèvement', position: 'insideBottomRight', offset: -2, fontSize: 11 }} />
            <YAxis domain={[Math.max(0, Math.min(calc.lcl, ...chartData.map((d) => d.value)) * 0.9), Math.max(calc.ucl, ...chartData.map((d) => d.value)) * 1.08]} tickFormatter={(v: number) => v.toFixed(3)} />
            <Tooltip formatter={(v) => Number(v).toFixed(5)} labelFormatter={(l) => `Prélèvement ${l}`} />
            <Legend />
            <ReferenceLine y={round(calc.ucl, 5)} stroke="var(--bad)" strokeDasharray="6 3" label={{ value: `LSC ${round(calc.ucl, 4)}`, position: 'insideTopRight', fill: 'var(--bad)', fontSize: 11 }} />
            <ReferenceLine y={round(calc.center, 5)} stroke="#64748b" label={{ value: `Moyenne ${round(calc.center, 4)}`, position: 'insideTopLeft', fill: '#64748b', fontSize: 11 }} />
            <ReferenceLine y={round(calc.lcl, 5)} stroke="var(--warn)" strokeDasharray="6 3" label={{ value: `LIC ${round(calc.lcl, 4)}`, position: 'insideBottomRight', fill: 'var(--warn)', fontSize: 11 }} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--navy)"
              strokeWidth={2}
              isAnimationActive={false}
              dot={(props: unknown) => {
                const { cx, cy, payload } = props as { cx: number; cy: number; payload: { out: boolean } }
                return <Dot key={cx} cx={cx} cy={cy} r={4} fill={payload.out ? 'var(--bad)' : 'var(--navy)'} stroke="#fff" strokeWidth={1} />
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="sim-card">
        <p>Limites de contrôle calculées</p>
        <table className="sim-table">
          <tbody>
            <tr>
              <td>Moyenne (ligne centrale)</td>
              <td><strong>{round(calc.center, 5)}</strong></td>
              <td className="muted">{type === 'p' ? 'p̄ = Σnp / Σn' : type === 'u' ? 'ū = Σc / Σn' : type === 'c' ? 'c̄ = moyenne des c' : 'np̄ = moyenne des np'}</td>
            </tr>
            <tr>
              <td>Écart-type σ</td>
              <td><strong>{round(calc.sigma, 5)}</strong></td>
              <td className="muted">
                {type === 'p' ? '√(p̄(1−p̄)/n̄)' : type === 'u' ? '√(ū/n̄)' : type === 'c' ? '√c̄' : '√(np̄(1−p̄))'}
              </td>
            </tr>
            <tr>
              <td>n̄ (taille moyenne)</td>
              <td><strong>{round(calc.nbar, 2)}</strong></td>
              <td className="muted">Σn / k</td>
            </tr>
            <tr style={{ fontWeight: 700, color: 'var(--bad)' }}>
              <td>LSC = moyenne + 3σ</td>
              <td>{round(calc.ucl, 5)}</td>
            </tr>
            <tr style={{ fontWeight: 700, color: 'var(--warn)' }}>
              <td>LIC = moyenne − 3σ</td>
              <td>{round(calc.lcl, 5)}</td>
              <td className="muted">0 si négative</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={`sim-feedback ${feedback.cls}`}>{feedback.msg}</div>

      <button
        className="sim-reset-btn"
        onClick={() => {
          setSamples(DATASETS[type])
        }}
      >
        Recharger les données du classeur pour la carte {type}
      </button>
    </div>
  )
}

/** Détecte une série ≥ 9 points du même côté de la moyenne */
function runLengths(sides: boolean[]): boolean {
  let run = 1
  for (let i = 1; i < sides.length; i++) {
    if (sides[i] === sides[i - 1]) {
      run++
      if (run >= 9) return true
    } else {
      run = 1
    }
  }
  return false
}
