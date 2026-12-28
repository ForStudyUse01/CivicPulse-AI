import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { SectionHead, Tag } from '../components/ui'
import { workflow } from '../content'

export function HowItWorks() {
  const [active, setActive] = useState(0)
  const tabs = useRef<HTMLDivElement>(null)
  const stages = workflow.stages
  const stage = stages[active]

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + stages.length) % stages.length
    setActive(next)
    tabs.current?.querySelectorAll('button')[next].focus()
  }

  return (
    <section id="how" className="section" aria-labelledby="how-title">
      <div className="wrap">
        <SectionHead id="how" title={workflow.title}><p>{workflow.intro}</p></SectionHead>
        <div className="flow" style={{ '--active': active, '--count': stages.length } as CSSProperties} data-reveal="">
          <div className="flow-track" aria-hidden="true"><span className="flow-done" /><span className="flow-packet"><i /></span></div>
          <div ref={tabs} className="flow-tabs" role="tablist" aria-label="Workflow steps" onKeyDown={onKey}>
            {stages.map((s, i) => (
              <button key={s.name} type="button" role="tab" id={`stage-${i}`} aria-selected={i === active} aria-controls="stage-panel" tabIndex={i === active ? 0 : -1} data-passed={i <= active || undefined} onClick={() => setActive(i)}>
                <span className="flow-node" aria-hidden="true" />
                {s.name}
              </button>
            ))}
          </div>
          <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-${active}`} className="flow-panel" key={active}>
            <div className="flow-title">
              <h3>{stage.title}</h3>
              <Tag status={stage.status} />
            </div>
            <dl>
              <div><dt>Goes in</dt><dd>{stage.input}</dd></div>
              <div><dt>What happens</dt><dd>{stage.process}</dd></div>
              <div><dt>Comes out</dt><dd>{stage.output}</dd></div>
            </dl>
            <div className="flow-actions">
            <button type="button" className="button" onClick={() => setActive((active + 1) % stages.length)}>
              {active === stages.length - 1 ? 'Start again' : `Next: ${stages[active + 1].name}`}
            </button>
            <a className="go" href={stage.href}>{stage.link}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
