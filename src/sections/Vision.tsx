import { useCallback, useRef, useState, type CSSProperties } from 'react'
import { PulseRule } from '../components/ui'
import { vision } from '../content'
import { useScrollProgress } from '../lib/motion'

/** The city drawn in section, like an architect would: sky, buildings, street, then what is underground. */
function CitySection({ focus }: { focus: number }) {
  const trees = [330, 372, 846]
  return (
    <svg className="drawing" viewBox="0 0 1200 470" data-focus={focus} data-reveal="" aria-label="Cross-section drawing of a city street, showing buildings, signals above them and pipes below" role="img">
      <g data-part="0">
        <path pathLength={1} d="M150 92q90-62 190-6M340 86q130-90 270-22M610 64q140-64 270 30" className="signal" />
        {[[150, 92], [340, 86], [610, 64], [880, 94]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" />)}
      </g>
      <g>
        <path pathLength={1} d="M60 310V190H150V310M172 310V120H262V140H276V310M400 310V170H446V96H520V170H548V310M572 310V222H690V310M714 310V140L760 112L806 140V310M880 310V64H894V40H938V64H952V310M975 310V196H1100V310" />
        <path pathLength={1} d="M78 214h54M78 240h54M78 266h54M190 160h68M190 190h68M190 220h68M190 250h68M466 130h34M466 200h60M466 236h60M590 246h84M590 272h84M898 100h36M898 130h36M898 160h36M898 190h36M898 220h36M995 224h85M995 254h85" className="thin" />
      </g>
      <g data-part="1">
        {[290, 562, 862, 1130].map((x) => (
          <g key={x}>
            <path pathLength={1} d={`M${x} 310V236q0-12 14-12`} />
            <path d={`M${x + 14} 224l-16 62h32z`} className="light" />
          </g>
        ))}
      </g>
      <g>
        <path pathLength={1} d="M20 310H1180" />
        {trees.map((x) => <path key={x} pathLength={1} d={`M${x} 310v-26m0 0a17 17 0 1 0 0-34a17 17 0 1 0 0 34`} />)}
        <path pathLength={1} d="M590 300V274q0-10 10-10h82q12 0 12 12v24zM606 274h22v14h-22zM636 274h22v14h-22zM666 274h18v14h-18z" />
      </g>
      <g data-part="3">
        <path pathLength={1} d="M700 310l40-9h32" />
        <circle cx="752" cy="293" r="9" />
        <path pathLength={1} d="M750 284v-14h11M750 270l1-8M751 292h13l6 9" />
        <circle cx="751" cy="256" r="4.5" />
        <path pathLength={1} d="M820 310l7-17 7 17M827 293v-18" />
        <circle cx="827" cy="267" r="5" />
      </g>
      <g data-part="2">
        <path pathLength={1} d="M20 368H330V404H790V368H1180" className="pipe" />
        <path pathLength={1} d="M20 436H520V420H1180" className="cable" />
        <path d="M215 310v58M461 310v94M737 310v94M1037 310v58" className="drop" />
      </g>
      {[[610, 40], [290, 206], [330, 388], [793, 232]].map(([x, y], i) => (
        <g key={i} className="marker" data-mark={i}>
          <circle cx={x} cy={y} r="14" />
          <text x={x} y={y + 5}>{i + 1}</text>
        </g>
      ))}
    </svg>
  )
}

export function Vision() {
  const statement = useRef<HTMLParagraphElement>(null)
  const [focus, setFocus] = useState(-1)
  const words = vision.statement.split(' ')
  const onProgress = useCallback((p: number) => statement.current?.style.setProperty('--p', p.toFixed(3)), [])
  useScrollProgress(statement, 'read', onProgress)

  return (
    <section id="vision" className="section vision" aria-labelledby="vision-title">
      <PulseRule />
      <div className="wrap">
        <h2 id="vision-title" className="eyebrow">Our vision</h2>
        <p ref={statement} className="statement" style={{ '--n': words.length } as CSSProperties}>
          {words.map((w, i) => <span key={i} style={{ '--i': i } as CSSProperties}>{w} </span>)}
        </p>
        <CitySection focus={focus} />
        <ol className="pillars" onMouseLeave={() => setFocus(-1)}>
          {vision.pillars.map((p, i) => (
            <li key={p.name} tabIndex={0} onMouseEnter={() => setFocus(i)} onFocus={() => setFocus(i)} onBlur={() => setFocus(-1)} data-reveal="">
              <span aria-hidden="true">{i + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
        <p className="footnote">{vision.note}</p>
      </div>
    </section>
  )
}
