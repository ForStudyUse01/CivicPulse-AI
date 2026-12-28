import { SectionHead } from '../components/ui'
import { demo, links } from '../content'

export function Demo() {
  return (
    <section id="demo" className="section" aria-labelledby="demo-title">
      <div className="wrap">
        <SectionHead id="demo" title={demo.title}><p>{demo.intro}</p></SectionHead>
        <video className="demo-video" controls preload="none" playsInline width="1280" height="720" poster={demo.poster} aria-describedby="demo-text">
          <source src={links.video} type="video/mp4" />
          <a href={links.video}>Download the walkthrough video</a>
        </video>
        <p id="demo-text" className="demo-text">{demo.text}</p>
      </div>
    </section>
  )
}
