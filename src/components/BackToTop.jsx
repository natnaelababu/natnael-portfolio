import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrollThreshold } from '../hooks/useScrollThreshold.js'

/** Floating shortcut back to the top, shown after the hero is well behind you. */
export default function BackToTop() {
  const visible = useScrollThreshold(720)
  const prefersReducedMotion = useReducedMotion()

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed bottom-5 right-5 z-30 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-navy-deep/90 text-white shadow-xl backdrop-blur transition-colors duration-200 hover:bg-teal focus-visible:outline-teal-light sm:bottom-7 sm:right-7"
        >
          <ArrowUp size={18} strokeWidth={2.2} aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  )
}
