import { useEffect, type RefObject } from 'react'

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Calls `onProgress` with 0..1 while the element is on screen, without re-rendering React.
 * 'pin': progress through a tall section with a sticky child.
 * 'read': progress as a block travels up through the viewport.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, mode: 'pin' | 'read', onProgress: (p: number) => void) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const measure = () => {
      frame = 0
      const { top, height } = el.getBoundingClientRect()
      const raw = mode === 'pin' ? -top / Math.max(1, height - innerHeight) : (innerHeight * 0.85 - top) / (height + innerHeight * 0.3)
      onProgress(Math.min(1, Math.max(0, raw)))
    }
    const schedule = () => { frame ||= requestAnimationFrame(measure) }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) addEventListener('scroll', schedule, { passive: true })
      else removeEventListener('scroll', schedule)
      schedule()
    })
    io.observe(el)
    addEventListener('resize', schedule)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [ref, mode, onProgress])
}

/** One observer for scroll reveals ([data-reveal]) and one that pauses CSS animation off screen. */
export function observePage() {
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        ;(e.target as HTMLElement).dataset.in = ''
        reveal.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el))

  const pause = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.toggleAttribute('data-offscreen', !e.isIntersecting)
  })
  document.querySelectorAll('main > section').forEach((el) => pause.observe(el))

  return () => {
    reveal.disconnect()
    pause.disconnect()
  }
}
