import { reducedMotion } from './motion'

/** Cream and coffee is the default; the choice of dark is remembered. */
export function toggleTheme() {
  const root = document.documentElement
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  const apply = () => {
    root.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#050914' : '#fbf7ee')
  }
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // storage blocked: the choice just lasts for this visit
  }
  if (document.startViewTransition && !reducedMotion()) document.startViewTransition(apply)
  else apply()
}
