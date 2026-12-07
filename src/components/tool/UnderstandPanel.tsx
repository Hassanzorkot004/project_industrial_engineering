import OriginTag from '../OriginTag'
import type { LearningMode, ToolContent } from '../../data/types'

interface Props {
  content: ToolContent
  mode: LearningMode
}

export default function UnderstandPanel({ content, mode }: Props) {
  const deep = mode === 'deep'

  return (
    <div>
      <section className="block">
        <div className="block__head">
          <h2>L'outil en deux mots</h2>
          <OriginTag origin={content.textOrigin} />
        </div>
        <p style={{ marginBottom: 0 }}>{content.simple}</p>
      </section>

      {deep && (
        <section className="block">
          <div className="block__head">
            <h2>Pour comprendre en profondeur</h2>
            <OriginTag origin={content.textOrigin} />
          </div>
          {content.deep.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      )}

      {deep && (
        <section className="block">
          <h2>Objectifs</h2>
          <ul className="list">
            {content.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="block">
        <h2>Quand l'utiliser ?</h2>
        <ul className="list">
          {content.whenToUse.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>À retenir</h2>
        <ul className="list">
          {content.keyPoints.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}