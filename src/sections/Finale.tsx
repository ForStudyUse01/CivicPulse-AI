import { Words } from '../components/ui'
import { finale, links } from '../content'

export function Finale() {
  return (
    <section id="links" className="section finale" aria-labelledby="links-title">
      <div className="rings" aria-hidden="true">{[0, 1, 2, 3].map((i) => <span key={i} style={{ animationDelay: `${i * 1.5}s` }} />)}</div>
      <div className="wrap">
        <Words id="links-title" text={finale.title} className="display" />
        <ul className="exits">
          {finale.links.map((l) => {
            const url = links[l.key]
            const body = (
              <>
                <span className="exit-label">{l.label}</span>
                <span className="exit-hint">{url ? l.hint : 'Link to be added'}</span>
                <span className="exit-arrow" aria-hidden="true">↗</span>
              </>
            )
            // No address yet means no link, so nothing on the page is ever broken.
            return <li key={l.key} data-reveal="">{url ? <a href={url} target="_blank" rel="noreferrer">{body}</a> : <div data-pending="">{body}</div>}</li>
          })}
        </ul>
      </div>
      <footer className="wrap">
        <p>{finale.footer}</p>
        <a href="#top">Back to the top</a>
      </footer>
    </section>
  )
}
