import { useEffect, useRef, useState } from 'react'
import { SectionHead } from '../components/ui'
import { challenge } from '../content'

/** A city block plan; each problem lights up a different layer of it. */
function Plan({ active }: { active: number }) {
  const blocks = [0, 1, 2, 3].flatMap((c) => [0, 1, 2, 3].map((r) => ({ x: 24 + c * 92, y: 24 + r * 92 })))
  return (
    <svg className="plan" viewBox="0 0 400 400" data-active={active} aria-hidden="true">
      {blocks.map((b) => <rect key={`${b.x}-${b.y}`} className="plan-block" x={b.x} y={b.y} width="72" height="72" />)}
      <g className="layer" data-layer="0">
        <circle className="ping warn" cx="198" cy="198" r="10" />
        <circle className="ping warn" cx="198" cy="198" r="10" />
        <circle className="fill-warn" cx="198" cy="198" r="7" />
        <path className="stroke-warn dashed" d="M14 198H180M216 198H386" />
      </g>
      <g className="layer" data-layer="1">
        <path className="stroke-accent flow" d="M106 14V170" />
        <path className="stroke-accent2 flow" d="M14 290H170" />
        <path className="stroke-fg flow" d="M290 386V232" />
        <path className="stroke-warn flow" d="M386 106H232" />
        <path className="stroke-warn" d="M180 180l40 40M220 180l-40 40" />
      </g>
      <g className="layer" data-layer="2">
        <path className="stroke-accent flow" d="M14 106H198V290H386" />
        {[[198, 126], [198, 244], [268, 290]].map(([x, y]) => (
          <path key={`${x}-${y}`} className="drip fill-accent" d={`M${x + 12} ${y}q7 11 0 15q-7-4 0-15z`} />
        ))}
      </g>
      <g className="layer" data-layer="3">
        <path className="stroke-accent" d="M14 382H106V198H180" />
        <path className="stroke-warn" d="M188 184v28M198 184v28M208 184v28" />
        <path className="stroke-accent dashed" d="M216 198H290V14" />
        <circle className="fill-accent" cx="14" cy="382" r="7" />
        <circle className="stroke-accent" cx="290" cy="14" r="9" />
      </g>
    </svg>
  )
}

export function Challenge() {
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.index))),
      { rootMargin: '-55% 0px -40% 0px' },
    )
    list.current?.querySelectorAll('li').forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [])

  return (
    <section id="challenge" className="section" aria-labelledby="challenge-title">
      <div className="wrap">
        <SectionHead id="challenge" title={challenge.title}><p>{challenge.intro}</p></SectionHead>
        <div className="challenge">
          <div className="challenge-plan"><Plan active={active} /></div>
          <ol ref={list} className="problems">
            {challenge.problems.map((p, i) => (
              <li key={p.word} data-index={i} data-current={i === active || undefined}>
                <p className="problem-word">{p.word}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
