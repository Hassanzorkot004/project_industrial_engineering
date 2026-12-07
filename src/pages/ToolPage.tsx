import { useState } from 'react'
import { ClipboardCheck, Factory, Lightbulb, ListChecks, FlaskConical } from 'lucide-react'
import { useParams } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import Breadcrumb from '../components/Breadcrumb'
import PhaseStepper from '../components/PhaseStepper'
import Tabs from '../components/Tabs'
import type { TabItem } from '../components/Tabs'
import ModeToggle from '../components/ModeToggle'
import Quiz from '../components/Quiz'
import OriginTag from '../components/OriginTag'
import UnderstandPanel from '../components/tool/UnderstandPanel'
import ApplyPanel from '../components/tool/ApplyPanel'
import ExamplePanel from '../components/tool/ExamplePanel'
import SimulationPanel from '../simulations/SimulationPanel'
import { getPhase } from '../data/phases'
import { getToolById } from '../data/tools'
import { getToolContent } from '../data/content'
import type { LearningMode, Tool } from '../data/types'
import { useLocalStorage } from '../utils/useLocalStorage'

type TabId = 'understand' | 'apply' | 'example' | 'practice' | 'simulate'

const TABS: TabItem[] = [
  { id: 'understand', label: 'Comprendre', icon: <Lightbulb size={16} aria-hidden="true" /> },
  { id: 'apply', label: 'Appliquer', icon: <ListChecks size={16} aria-hidden="true" /> },
  { id: 'example', label: 'Exemple', icon: <Factory size={16} aria-hidden="true" /> },
  { id: 'practice', label: "S'exercer", icon: <ClipboardCheck size={16} aria-hidden="true" /> },
  { id: 'simulate', label: 'Simuler', icon: <FlaskConical size={16} aria-hidden="true" /> },
]

const MODE_HINT: Record<LearningMode, string> = {
  quick: "Mode rapide : l'essentiel pour réviser.",
  deep: "Mode approfondi : explications détaillées pour apprendre à appliquer l'outil.",
}

function ToolView({ tool }: { tool: Tool }) {
  const phase = getPhase(tool.phaseId)
  const content = getToolContent(tool.id)
  const [mode, setMode] = useLocalStorage<LearningMode>('dmaic.mode', 'quick')
  const [tab, setTab] = useState<TabId>('understand')

  const quizQuestions = content ? (mode === 'quick' ? content.quiz.slice(0, 3) : content.quiz) : []

  return (
    <div data-phase={tool.phaseId}>
      <header className="page-header page-header--phase">
        <div className="container">
          <Breadcrumb
            items={[
              { label: 'Accueil', to: '/' },
              { label: 'DMAIC', to: '/dmaic' },
              { label: phase?.name ?? '', to: `/dmaic/${tool.phaseId}` },
              { label: tool.name },
            ]}
          />
          <div className="page-header__row">
            <span className="phase-badge">{phase?.letter}</span>
            <h1>{tool.name}</h1>
          </div>
          <div className="page-header__meta">
            <span className="pill">
              Phase {phase?.order} · {phase?.name}
            </span>
            <span className="pill pill--neutral">
              {tool.excelSheets.length} feuille{tool.excelSheets.length > 1 ? 's' : ''} de référence
            </span>
          </div>
          <PhaseStepper current={tool.phaseId} />
        </div>
      </header>

      <div className="container section">
        {content ? (
          <>
            {tab !== 'simulate' && (
              <div className="toolbar">
                <ModeToggle mode={mode} onChange={setMode} />
                <span className="muted">{MODE_HINT[mode]}</span>
              </div>
            )}

            <Tabs tabs={TABS} active={tab} onChange={(id) => setTab(id as TabId)} />

            {tab === 'understand' && <UnderstandPanel content={content} mode={mode} />}
            {tab === 'apply' && <ApplyPanel content={content} mode={mode} />}
            {tab === 'example' && <ExamplePanel content={content} />}
            {tab === 'practice' && (
              <section className="block">
                <div className="block__head">
                  <h2>Quiz</h2>
                  <OriginTag origin={content.textOrigin} />
                </div>
                <Quiz key={mode} questions={quizQuestions} />
              </section>
            )}
            {tab === 'simulate' && <SimulationPanel toolId={tool.id} />}
          </>
        ) : (
          <>
            <Tabs
              tabs={[{ id: 'simulate', label: 'Simuler', icon: <FlaskConical size={16} aria-hidden="true" /> }]}
              active="simulate"
              onChange={() => {}}
            />
            <SimulationPanel toolId={tool.id} />
          </>
        )}

        <section className="block" style={{ marginTop: '2rem' }}>
          <h2>Source de référence</h2>
          <p className="muted">Feuilles de Lean sheet.xlsx dont le contenu sert de base à cet outil :</p>
          <div className="chips">
            {tool.excelSheets.map((s) => (
              <span key={s} className="tag">
                {s.trim()}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default function ToolPage() {
  const { toolId } = useParams()
  const tool = getToolById(toolId)

  if (!tool) return <NotFoundPage />

  return <ToolView key={tool.id} tool={tool} />
}
