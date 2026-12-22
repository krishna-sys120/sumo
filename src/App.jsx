import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import AppShell from './components/layout/AppShell'
import PageSkeleton from './components/ui/Skeleton'
import { ThemeProvider } from './context/ThemeContext'
import { SoundProvider } from './context/SoundContext'
import { ToastProvider } from './context/ToastContext'

const Home = lazy(() => import('./pages/Home'))
const CheckIn = lazy(() => import('./pages/CheckIn'))
const Talk = lazy(() => import('./pages/Talk'))
const Calm = lazy(() => import('./pages/Calm'))
const Diary = lazy(() => import('./pages/Diary'))
const Wins = lazy(() => import('./pages/Wins'))
const Download = lazy(() => import('./pages/Download'))
const NotFound = lazy(() => import('./pages/NotFound'))

const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
}

export default function App() {
  const location = useLocation()

  return (
    <ThemeProvider>
      <SoundProvider>
        <ToastProvider>
          <AppShell>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={location.pathname} {...pageTransition}>
                <Suspense fallback={<PageSkeleton />}>
                  <Routes location={location}>
                    <Route path="/" element={<Home />} />
                    <Route path="/check-in" element={<CheckIn />} />
                    <Route path="/talk" element={<Talk />} />
                    <Route path="/calm" element={<Calm />} />
                    <Route path="/diary" element={<Diary />} />
                    <Route path="/wins" element={<Wins />} />
                    <Route path="/download" element={<Download />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </AppShell>
        </ToastProvider>
      </SoundProvider>
    </ThemeProvider>
  )
}
