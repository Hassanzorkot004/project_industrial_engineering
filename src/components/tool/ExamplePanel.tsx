import OriginTag from '../OriginTag'
import type { ToolContent } from '../../data/types'

export default function ExamplePanel({ content }: { content: ToolContent }) {
  if (content.examples.length === 0) {
    return <div className="empty-state">Aucun exemple pour cet outil pour le moment.</div>
  }

  return (
    <div>
      {content.examples.map((ex) => (
        <section key={ex.title} className="block">
          <div className="block__head">
            <h2>{ex.title}</h2>
            <OriginTag origin={ex.origin} />
          </div>

          {ex.text && <p>{ex.text}</p>}

          {ex.tables?.map((t, i) => (
            <div key={i}>
              {t.caption && <p className="table-caption">{t.caption}</p>}
              <div className="table-wrap">
                <table className="data-table" style={{ minWidth: t.headers.length * 140 }}>
                  <thead>
                    <tr>
                      {t.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {ex.sourceSheet && <p className="source-note">Source : feuille « {ex.sourceSheet} » de Lean sheet.xlsx</p>}
          {ex.note && <p style={{ marginTop: '1rem', marginBottom: 0 }}>{ex.note}</p>}
        </section>
      ))}
    </div>
  )
}