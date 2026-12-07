import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import DMAICPage from './pages/DMAICPage'
import PhasePage from './pages/PhasePage'
import ToolPage from './pages/ToolPage'
import ExercisePage from './pages/ExercisePage'
import ProgressPage from './pages/ProgressPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="dmaic" element={<DMAICPage />} />
        <Route path="dmaic/:phaseId" element={<PhasePage />} />
        <Route path="outils/:toolId" element={<ToolPage />} />
        <Route path="exercices" element={<ExercisePage />} />
        <Route path="progression" element={<ProgressPage />} />
        <Route path="a-propos" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}