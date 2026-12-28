import { SectionHead, Tag } from '../components/ui'
import { features } from '../content'
import { demos } from './demos'

export function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="wrap">
        <SectionHead id="features" title={features.title}><p>{features.intro}</p></SectionHead>
        <ul className="features">
          {features.items.map((f) => {
            const Demo = demos[f.demo]
            return (
              <li key={f.title} data-reveal="">
                <div className="feature-copy">
                  <Tag status={f.status} />
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  {f.href && <a className="go" href={f.href}>{f.link}</a>}
                </div>
                <Demo />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
