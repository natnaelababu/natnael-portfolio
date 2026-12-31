import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/** A quiet reading-progress line along the very top of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const prefersReducedMotion = useReducedMotion()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-teal-light via-teal-bright to-teal"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
    />
  )
}
