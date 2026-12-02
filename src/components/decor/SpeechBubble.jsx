import { motion } from 'framer-motion'

export default function SpeechBubble({
  children,
  tail = 'bottom-left',
  className = '',
  delay = 0.2,
  animate = true,
}) {
  const tails = {
    'bottom-left':
      'after:absolute after:-bottom-2.5 after:left-7 after:h-5 after:w-5 after:rotate-45 after:rounded-[3px] after:bg-inherit after:border-b after:border-r after:border-inherit',
    'bottom-right':
      'after:absolute after:-bottom-2.5 after:right-7 after:h-5 after:w-5 after:rotate-45 after:rounded-[3px] after:bg-inherit after:border-b after:border-r after:border-inherit',
    'left-middle':
      'after:absolute after:-left-2.5 after:top-8 after:h-5 after:w-5 after:rotate-45 after:rounded-[3px] after:bg-inherit',
    none: '',
  }
  const props = animate
    ? {
        initial: { opacity: 0, y: 14, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { delay, type: 'spring', stiffness: 220, damping: 22 },
      }
    : {}

  return (
    <motion.div
      {...props}
      className={`relative rounded-[1.6rem] border border-white/80 bg-white/92 px-5 py-3.5 text-[14.5px] font-semibold leading-relaxed text-plum shadow-soft backdrop-blur-md dark:border-white/10 dark:bg-[#3A2D46]/95 dark:text-[#FCEFF8] ${
        tails[tail] || ''
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}
