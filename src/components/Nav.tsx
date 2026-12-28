import { useEffect, useRef, useState } from 'react'
import { sections } from '../content'
import { toggleTheme } from '../lib/theme'
import type { Page } from '../router'

const PAGES: { page: Page; href: string; label: string; short: string }[] = [
  { page: 'home', href: '#/', label: 'Home', short: 'Home' },
  { page: 'report', href: '#/report', label: 'Report an issue', short: 'Report' },
  { page: 'dashboard', href: '#/dashboard', label: 'Dashboard', short: 'Dashboard' },
  { page: 'map', href: '#/map', label: 'Explore map', short: 'Map' },
  { page: 'admin', href: '#/admin', label: 'Admin', short: 'Admin' },
  { page: 'about', href: '#/about', label: 'About', short: 'About' },
]

export function Nav({ page }: { page: Page }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const progress = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      progress.current?.parentElement?.toggleAttribute('data-scrolled', scrollY > 40)
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    setCurrent('')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(sections.find((s) => s.id === e.target.id)?.label ?? '')),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    if (page === 'home') document.querySelectorAll('main > section').forEach((s) => io.observe(s))
    return () => {
      removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [page])

  const close = () => dialog.current?.close()
  const active = page === 'issue' ? 'dashboard' : page

  return (
    <>
      <header className="nav">
        <span ref={progress} className="nav-progress" />
        <a href="#/" className="brand">
          <svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true"><path d="M0 11h7l3-9 5 16 4-11 2 4h7" /></svg>
          CivicPulse <span>AI</span>
        </a>
        <p className="nav-current" aria-hidden="true" key={current}>{current}</p>
        <nav aria-label="Primary">
          {PAGES.map((p) => (
            <a key={p.page} href={p.href} aria-current={p.page === active ? 'page' : undefined}>{p.short}</a>
          ))}
          <button type="button" className="theme-button" onClick={toggleTheme} aria-label="Switch between light and dark theme">
            <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.500 4a8 8 0 1 0 10.5 10.500z" /></svg>
            <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19" /></svg>
          </button>
          <button type="button" className="menu-button" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">
            Menu <i aria-hidden="true" />
          </button>
        </nav>
      </header>
      <dialog ref={dialog} className="menu" aria-label="Site menu" data-lenis-prevent>
        <button type="button" className="menu-close" onClick={close}>Close</button>
        <ol>
          {PAGES.map((p, i) => (
            <li key={p.page} style={{ '--i': i } as React.CSSProperties}>
              <a href={p.href} onClick={close} aria-current={p.page === active ? 'page' : undefined}>
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {p.label}
              </a>
            </li>
          ))}
        </ol>
        <h2 className="menu-sub">On the home page</h2>
        <ul className="menu-sections">
          {sections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} onClick={close}>{s.label}</a></li>
          ))}
        </ul>
      </dialog>
    </>
  )
}
