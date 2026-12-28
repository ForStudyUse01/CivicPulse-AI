import Lenis from 'lenis'
import { reducedMotion } from './motion'

let lenis: Lenis | null = null

export function scrollToTarget(target: HTMLElement | number, immediate = false) {
  if (lenis) lenis.scrollTo(target, { immediate, force: true })
  else if (typeof target === 'number') scrollTo(0, target)
  else target.scrollIntoView()
}

/** Smooth wheel scrolling plus smooth jumps for "#section" links (never for "#/page" links). */
export function startSmoothScroll() {
  lenis = reducedMotion() ? null : new Lenis({ autoRaf: true })
  const onClick = (e: MouseEvent) => {
    const href = (e.target as Element).closest('a')?.getAttribute('href')
    if (!lenis || e.defaultPrevented || !href?.startsWith('#') || href.startsWith('#/')) return
    const target = document.getElementById(href.slice(1))
    if (!target) return // not on this page: let the router take it
    e.preventDefault()
    history.pushState(null, '', href)
    lenis.scrollTo(target)
  }
  document.addEventListener('click', onClick)
  return () => {
    document.removeEventListener('click', onClick)
    lenis?.destroy()
    lenis = null
  }
}
