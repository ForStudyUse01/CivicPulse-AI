import { useState } from 'react'
import { SectionHead, Tag } from '../components/ui'
import { stack } from '../content'

/** Each layer of the technology is a floor in an isometric tower. */
export function Stack() {
  const [active, setActive] = useState(0)
  const floors = stack.floors
  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <div className="wrap">
        <SectionHead id="stack" title={stack.title}><p>{stack.intro}</p></SectionHead>
        <div className="stack">
          <svg className="tower" viewBox="0 0 400 440" data-reveal="" aria-hidden="true">
            {[...floors].reverse().map((f, j) => {
              const i = floors.length - 1 - j
              const y = 70 + i * 66
              return (
                <g key={f.name} transform={`translate(0 ${y})`}>
                  <g className={`slab ${f.status === 'built' ? '' : 'slab-open'}`} data-on={i === active || undefined} style={{ transitionDelay: `${j * 60}ms` }} onMouseEnter={() => setActive(i)}>
                    <path className="slab-left" d="M20 100L200 190V212L20 122Z" transform="translate(0 -100)" />
                    <path className="slab-right" d="M200 190L380 100V122L200 212Z" transform="translate(0 -100)" />
                    <path className="slab-top" d="M200 -90L380 0L200 90L20 0Z" />
                  </g>
                </g>
              )
            })}
          </svg>
          <ul className="floors">
            {floors.map((f, i) => (
              <li key={f.name} data-reveal="">
                <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                  <span className="floor-name">{f.name}</span>
                  <span className="floor-tools">{f.tools.length ? f.tools.join(', ') : 'To be confirmed'}</span>
                  <Tag status={f.status} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
