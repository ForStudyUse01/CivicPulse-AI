import { useCallback, useEffect, useRef } from 'react'
import type { City } from '../city/createCity'
import { hero } from '../content'
import { reducedMotion, useScrollProgress } from '../lib/motion'

// A flat skyline that shows before the 3D city loads, or instead of it without WebGL2.
const SKYLINE = Array.from({ length: 46 }, (_, i) => ({ x: i * 26, h: 30 + ((i * 73) % 97) + (i > 18 && i < 30 ? 90 : 0) }))

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const labels = useRef<HTMLUListElement>(null)
  const city = useRef<City | null>(null)
  const progress = useRef(0)

  useEffect(() => {
    let alive = true
    // Loaded separately so the headline never waits for the 3D code.
    import('../city/createCity').then(({ createCity }) => {
      if (!alive || !canvas.current || !labels.current) return
      city.current = createCity(canvas.current, { still: reducedMotion(), labels: [...labels.current.querySelectorAll('li')] })
      if (!city.current) return
      city.current.setScroll(progress.current)
      stage.current?.setAttribute('data-ready', '')
    })
    return () => {
      alive = false
      city.current?.destroy()
    }
  }, [])

  const onProgress = useCallback((p: number) => {
    progress.current = p
    stage.current?.style.setProperty('--p', p.toFixed(3))
    stage.current?.toggleAttribute('data-above', p > 0.5)
    if (!reducedMotion()) city.current?.setScroll(p)
  }, [])
  useScrollProgress(section, 'pin', onProgress)

  return (
    <section ref={section} id="top" className="hero" aria-labelledby="hero-title">
      <div ref={stage} className="hero-stage">
        <svg className="hero-fallback" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          {SKYLINE.map((b) => <rect key={b.x} x={b.x} y={300 - b.h} width="20" height={b.h} />)}
        </svg>
        <canvas ref={canvas} className="hero-canvas" role="img" aria-label="Animated 3D model of a city at night, with traffic moving along its streets" />
        <ul ref={labels} className="hero-labels" aria-hidden="true">
          {hero.labels.map((label) => <li key={label}><span>{label}</span></li>)}
        </ul>

        <div className="hero-copy wrap">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title">
            {hero.headline.map((line, i) => (
              <span key={line} className={i === hero.headline.length - 1 ? 'line line-evolve' : 'line'}>
                <span>{line}</span>{' '}
              </span>
            ))}
          </h1>
          <div className="hero-foot">
            <p>{hero.intro}</p>
            <div className="actions">
              <a className="button button-solid" href={hero.cta.href}>{hero.cta.label}</a>
              <a className="button" href={hero.secondary.href}>{hero.secondary.label}</a>
            </div>
          </div>
        </div>

        <div className="hero-above wrap">
          <p className="h2">{hero.above.title}</p>
          <p>{hero.above.text}</p>
        </div>
        <p className="scene-note">{hero.sceneNote}</p>
      </div>
    </section>
  )
}
