import { useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import type { QuizQuestion } from '../data/types'

export default function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  if (questions.length === 0) return null

  const q = questions[index]
  const answered = selected !== null

  const choose = (i: number) => {
    if (answered) return
    setSelected(i)
    if (i === q.correctIndex) setScore((s) => s + 1)
  }

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  const restart = () => {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const ratio = score / questions.length
    const message =
      ratio >= 0.8
        ? "Très bien, vous maîtrisez l'essentiel."
        : "Relisez l'onglet « Comprendre », puis réessayez."
    return (
      <div>
        <h3>Résultat</h3>
        <p className="quiz__score">
          {score} / {questions.length}
        </p>
        <p className="muted">{message}</p>
        <button type="button" className="btn btn--outline" onClick={restart}>
          <RotateCcw size={16} aria-hidden="true" /> Recommencer
        </button>
      </div>
    )
  }

  const progress = ((index + (answered ? 1 : 0)) / questions.length) * 100

  return (
    <div>
      <div className="quiz__progress">
        <span>
          Question {index + 1} / {questions.length}
        </span>
        <span>Score : {score}</span>
      </div>
      <div className="quiz__bar">
        <span style={{ width: `${progress}%` }} />
      </div>

      <p className="quiz__prompt">{q.prompt}</p>

      <div className="quiz__options">
        {q.options.map((opt, i) => {
          const state = !answered ? '' : i === q.correctIndex ? ' is-correct' : i === selected ? ' is-wrong' : ''
          return (
            <button key={opt} type="button" className={`quiz__option${state}`} disabled={answered} onClick={() => choose(i)}>
              <span>{opt}</span>
              {answered && i === q.correctIndex && <CheckCircle2 size={18} aria-hidden="true" />}
              {answered && i === selected && i !== q.correctIndex && <XCircle size={18} aria-hidden="true" />}
            </button>
          )
        })}
      </div>

      {answered && (
        <>
          <div className="quiz__feedback" role="status">
            <strong>{selected === q.correctIndex ? 'Bonne réponse' : 'Pas tout à fait'}</strong>
            {q.explanation}
          </div>
          <div className="quiz__actions">
            <button type="button" className="btn btn--primary" onClick={next}>
              {index + 1 < questions.length ? 'Question suivante' : 'Voir le résultat'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}