import { useCallback, useRef } from 'react'
import { SectionHead } from '../components/ui'
import { journey } from '../content'
import { useScrollProgress } from '../lib/motion'

export function Journey() {
  const list = useRef<HTMLOListElement>(null)
  const onProgress = useCallback((p: number) => list.current?.style.setProperty('--p', p.toFixed(3)), [])
  useScrollProgress(list, 'read', onProgress)

  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="wrap">
        <SectionHead id="journey" title={journey.title} />
        <ol ref={list} className="timeline">
          {journey.chapters.map((c) => (
            <li key={c.name} data-reveal="">
              <h3>{c.name}{c.draft && <span className="tag">Draft</span>}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
