import { useEffect } from 'react'
import { SectionHead, Words } from '../components/ui'
import { about, challenge, journey } from '../content'
import { observePage } from '../lib/motion'
import './pages.css'

/** Many separate reports flow into one ranked queue. */
function Converge() {
  const sources = [30, 80, 130, 180, 230]
  return (
    <svg className="converge" viewBox="0 0 960 260" role="img" aria-label="Five separate reports flow into one ranked queue">
      {sources.map((y, i) => (
        <g key={y}>
          <circle className="source" cx={16 + (i % 2) * 40} cy={y} r="8" />
          <path className="feed" d={`M${30 + (i % 2) * 40} ${y} C 320 ${y}, 330 130, 560 130`} />
        </g>
      ))}
      <text x="580" y="44">One ranked queue</text>
      {[270, 215, 165, 120].map((w, i) => <rect key={w} className={i === 0 ? 'first' : ''} x="580" y={66 + i * 42} width={w} height="28" />)}
    </svg>
  )
}

export default function About() {
  useEffect(() => observePage(), [])
  return (
    <div className="page-about">
      <section className="about-hero wrap" aria-labelledby="about-title">
        <Words id="about-title" as="h1" text={about.title} className="display" />
        <p className="about-mission" data-reveal="">{about.mission}</p>
      </section>

      <section className="section wrap" aria-labelledby="problem-title">
        <SectionHead id="problem" title="The urban problem">{challenge.title}</SectionHead>
        <ul className="problem-rows">
          {challenge.problems.map((item) => (
            <li key={item.word} data-reveal="">
              <span className="big">{item.word}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap" aria-labelledby="solution-title">
        <SectionHead id="solution" title="Our solution">{about.solution}</SectionHead>
        <div data-reveal=""><Converge /></div>
      </section>

      <section className="section wrap" aria-labelledby="loop-title">
        <SectionHead id="loop" title="How CivicPulse AI works">The loop as this demo runs it, and what a real backend would add.</SectionHead>
        <ol className="loop">
          {about.loop.map((step) => (
            <li key={step.name} data-reveal="">
              <h3>{step.name}</h3>
              <p>{step.now}</p>
              <p><strong>Later:</strong> {step.later}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap" aria-labelledby="tech-title">
        <SectionHead id="tech" title="AI and technology">{about.techNote}</SectionHead>
        <table className="compare" data-reveal="">
          <thead><tr><th scope="col">Part</th><th scope="col">In this demo</th><th scope="col">Planned</th></tr></thead>
          <tbody>
            {about.tech.map((row) => (
              <tr key={row.part}><th scope="row">{row.part}</th><td>{row.now}</td><td>{row.planned}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="section wrap" aria-labelledby="story-title">
        <SectionHead id="story" title="Development journey" />
        <ol className="story">
          {journey.chapters.map((c) => (
            <li key={c.name} data-reveal="">
              <h3>{c.name}</h3>
              <p>{c.text} {c.draft && <span className="tag">Draft</span>}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap" aria-labelledby="lessons-title">
        <SectionHead id="lessons" title="Challenges and learnings" />
        <ul className="story">
          {about.lessons.map((l) => (
            <li key={l.challenge} data-reveal="">
              <h3>{l.challenge}</h3>
              <p>{l.learned} <span className="tag">Draft</span></p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap" aria-labelledby="future-title">
        <SectionHead id="future" title="Future scope">None of these are built yet.</SectionHead>
        <ul className="future" data-reveal="">
          {about.future.map((item) => <li key={item}>{item}.</li>)}
        </ul>
        <div className="about-exit">
          <a className="button button-solid" href="#/report">Try reporting an issue</a>
          <a className="button" href="#/dashboard">See the demo dashboard</a>
        </div>
      </section>
    </div>
  )
}
