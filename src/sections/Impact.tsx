import { PulseRule, SectionHead } from '../components/ui'
import { impact } from '../content'

export function Impact() {
  return (
    <section id="impact" className="section" aria-labelledby="impact-title">
      <PulseRule />
      <div className="wrap">
        <SectionHead id="impact" title={impact.title} />
        <ul className="goals">
          {impact.goals.map((g) => (
            <li key={g.word} data-reveal="">
              <h3>{g.word}</h3>
              <p>{g.goal}</p>
              <p className="measure"><span>What we would measure</span>{g.measure}</p>
            </li>
          ))}
        </ul>
        <p className="footnote">{impact.note}</p>
      </div>
    </section>
  )
}
