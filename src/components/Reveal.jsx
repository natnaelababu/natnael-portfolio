import { motion, useReducedMotion } from 'framer-motion'

/**
 * Fades and lifts content into view the first time it enters the viewport.
 * Motion is skipped when the visitor prefers reduced motion.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  as = 'div',
  ...rest
}) {
  const prefersReducedMotion = useReducedMotion()
  const reduced = Boolean(prefersReducedMotion)
  const Component = motion[as] ?? motion.div

  return (
    <Component
      className={className}
      initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: '0px 0px -48px 0px' }}
      transition={{
        duration: reduced ? 0 : 0.6,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...rest}
    >
      {children}
    </Component>
  )
}
