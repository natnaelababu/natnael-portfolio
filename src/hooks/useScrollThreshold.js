import { useEffect, useState } from 'react'

/**
 * Returns true once the page has scrolled further than `threshold` pixels.
 * Scroll reads are batched with requestAnimationFrame to stay lightweight.
 */
export function useScrollThreshold(threshold = 16) {
  const [passed, setPassed] = useState(
    () => typeof window !== 'undefined' && window.scrollY > threshold,
  )

  useEffect(() => {
    let frame = 0

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        setPassed(window.scrollY > threshold)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [threshold])

  return passed
}
