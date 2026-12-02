import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import Sumo from './Sumo'
import { whispers } from '../../lib/content'

/** A little contextual Sumo who shows up around the app with a soft note. */
export default function SumoWhisper() {
  const { pathname } = useLocation()
  const [dismissed, setDismissed] = useState([])
  const messages = whispers[pathname] || whispers['/']
  // Keep her out of form-heavy and full-screen views where she could cover controls.
  const hidden = ['/', '/talk', '/check-in', '/diary'].includes(pathname) || dismissed.includes(pathname)
  const message = messages[pathname.length % messages.length] || messages[0]

  return (
    <AnimatePresence>
      {!hidden ? (
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ delay: 0.9, type: 'spring', stiffness: 240, damping: 26 }}
          className="pointer-events-none fixed bottom-6 right-6 z-40 hidden max-w-[19rem] items-end gap-1 md:flex"
        >
          <Sumo expression="happy" size={72} blink={false} className="drop-shadow-lg" />
          <div className="pointer-events-auto relative mb-3 rounded-3xl rounded-bl-md border border-white/80 bg-white/92 px-3.5 py-2.5 pr-7 text-[12.5px] font-semibold leading-snug text-plum shadow-soft backdrop-blur dark:border-white/10 dark:bg-[#3A2D46]/95 dark:text-[#FCEFF8]">
            {message}
            <button
              type="button"
              aria-label="Hide Sumo's note"
              onClick={() => setDismissed((list) => [...list, pathname])}
              className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full text-plum/40 transition hover:bg-plum/10 hover:text-plum dark:text-white/40 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <X size={11} strokeWidth={3} />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
