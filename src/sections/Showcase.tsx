import { useCallback, useRef, type FocusEvent } from 'react'
import { SectionHead, Tag } from '../components/ui'
import { showcase } from '../content'
import { useScrollProgress } from '../lib/motion'

type ScreenId = (typeof showcase.screens)[number]['id']

/** Drawn interface mock-ups. Each is replaced by a real image once `screenshot` is set in content.ts. */
function Mock({ id }: { id: ScreenId }) {
  if (id === 'overview')
    return (
      <div className="mock mock-overview" aria-hidden="true">
        <aside><b>CivicPulse</b><span data-on="">Overview</span><span>Queue</span><span>Teams</span></aside>
        <div className="mock-map">
          <svg viewBox="0 0 600 380" preserveAspectRatio="xMidYMid slice">
            <path className="roads" d="M0 80H600M0 190H600M0 300H600M90 0V380M230 0V380M390 0V380M520 0V380M0 340L600 40" />
            <path className="river" d="M0 250C140 200 240 330 380 260S540 170 600 190" />
            {[[90, 80], [230, 300], [390, 190], [520, 80], [230, 190]].map(([x, y], i) => <circle key={i} className={i === 2 ? 'hot' : ''} cx={x} cy={y} r={i === 2 ? 11 : 6} />)}
          </svg>
          <div className="mock-callout"><b>Open drain near a clinic</b><span>Severity 5 · reported 2 days ago</span></div>
        </div>
      </div>
    )
  if (id === 'report')
    return (
      <div className="mock mock-phone" aria-hidden="true">
        <div className="phone">
          <b>New report</b>
          <span className="steps"><i data-on="" /><i data-on="" /><i /></span>
          <div className="phone-map"><span className="pin" style={{ left: '52%', top: '46%' }} /></div>
          <span className="phone-label">What is wrong?</span>
          <span className="choice" data-on="">Water leak</span>
          <span className="choice">Streetlight</span>
          <span className="choice">Pothole</span>
          <span className="send">Continue</span>
        </div>
      </div>
    )
  return (
    <div className="mock mock-queue" aria-hidden="true">
      <b>Priority queue</b>
      {[['Open drain near a clinic', 'Severity, exposed location', 92], ['Streetlight out by a school', 'Exposed location, 6 days open', 78], ['Water main leaking', 'Severity, 40 affected', 68], ['Pothole on a busy road', '190 affected, 20 days open', 45]].map(([title, why, score]) => (
        <div key={title}>
          <p>{title}<small>{why}</small></p>
          <i style={{ width: `${score}%` }} />
        </div>
      ))}
    </div>
  )
}

export function Showcase() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  // On wide screens vertical scrolling drives the gallery sideways; elsewhere it is a normal swipe row.
  const onProgress = useCallback((p: number) => {
    const el = track.current
    if (!el) return
    const pinned = getComputedStyle(el).overflowX === 'visible'
    el.style.transform = pinned ? `translate3d(${-p * Math.max(0, el.scrollWidth - el.parentElement!.clientWidth)}px,0,0)` : ''
  }, [])
  useScrollProgress(section, 'pin', onProgress)

  const reveal = (e: FocusEvent<HTMLUListElement>) => {
    const el = e.currentTarget
    const item = (e.target as HTMLElement).closest('li.screen') as HTMLElement | null
    const travel = el.scrollWidth - el.parentElement!.clientWidth
    if (!item || e.target === el || getComputedStyle(el).overflowX !== 'visible' || travel <= 0) return
    const box = section.current!
    const top = box.getBoundingClientRect().top + window.scrollY
    // a frame later, so it wins over the browser's own scroll-to-focus
    requestAnimationFrame(() => window.scrollTo({ top: top + Math.min(1, item.offsetLeft / travel) * (box.offsetHeight - window.innerHeight), behavior: 'instant' }))
  }

  return (
    <section ref={section} id="showcase" className="section showcase" aria-labelledby="showcase-title">
      <div className="showcase-stage">
        <div className="wrap">
          <SectionHead id="showcase" title={showcase.title} />
        </div>
        <div className="showcase-window">
          <ul ref={track} className="showcase-track" tabIndex={0} onFocus={reveal} aria-label="Screens, scrolls sideways">
            {showcase.screens.map((s) => (
              <li key={s.id} className="screen">
                <div className="screen-frame">
                  {s.screenshot
                    ? <img src={import.meta.env.BASE_URL + s.screenshot} alt={`${s.title} screen of CivicPulse AI`} width="1600" height="1000" loading="lazy" decoding="async" />
                    : <Mock id={s.id} />}
                </div>
                <div className="screen-text">
                  <h3>{s.title}</h3>
                  {!s.screenshot && <span className="tag">Concept mock-up</span>}
                  <p>{s.text}</p>
                  <a className="go" href={s.href}>{s.link}</a>
                </div>
              </li>
            ))}
            <li className="screen screen-highlights">
              <h3>{showcase.highlights.title} <Tag status="built" /></h3>
              <ul>{showcase.highlights.items.map((h) => <li key={h}>{h}</li>)}</ul>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
