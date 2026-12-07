import OriginTag from '../OriginTag'
import type { LearningMode, ToolContent } from '../../data/types'

interface Props {
  content: ToolContent
  mode: LearningMode
}

export default function ApplyPanel({ content, mode }: Props) {
  return (
    <section className="block">
      <div className="block__head">
        <h2>Les étapes pour l'appliquer</h2>
        <OriginTag origin={content.textOrigin} />
      </div>
      <ol className="steps">
        {content.steps.map((s) => (
          <li key={s.title} className="steps__item">
            <div>
              <p className="steps__title">{s.title}</p>
              {mode === 'deep' && <p className="steps__desc">{s.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}