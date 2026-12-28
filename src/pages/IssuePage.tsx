import { useMemo } from 'react'
import { Analysis, Empty, IssueList, StatusMark, UrgencyMark } from '../components/issues'
import { IssueMap } from '../components/map/IssueMap'
import { formatDate } from '../data/format'
import { useIssues } from '../data/store'
import { CATEGORIES, STATUSES, type IssueStatus } from '../data/types'
import './pages.css'

const Back = () => (
  <nav className="crumbs" aria-label="Back to">
    <a href="#/dashboard">Back to dashboard</a>
    <a href="#/map">Back to map</a>
  </nav>
)

export default function IssuePage({ id }: { id: string }) {
  const issues = useIssues()
  const issue = issues.find((i) => i.id === id)
  const only = useMemo(() => (issue ? [issue] : []), [issue])

  if (!issue) {
    return (
      <div className="page wrap">
        <Empty title={id ? `No issue with the ID “${id}”` : 'No issue ID in this address'}>
          <p>It may have been cleared with the demo data, or filed in another browser.</p>
          <Back />
        </Empty>
      </div>
    )
  }

  const reached = new Map<IssueStatus, { at: string; note: string }>(issue.history.map((h) => [h.status, h]))
  const related = issues.filter((i) => i.id !== issue.id && (i.category === issue.category || i.place === issue.place)).slice(0, 4)

  return (
    <article className="page wrap page-issue">
      <Back />
      <header className="page-head">
        <p className="ticket-id">{issue.id}</p>
        <h1 className="page-title">{issue.title}</h1>
        <p className="issue-marks"><UrgencyMark urgency={issue.classification.urgency} /><StatusMark status={issue.status} /></p>
        <p className="demo-note"><strong>Demo data</strong><span>This record is a demonstration, not a real incident.</span></p>
      </header>

      <div className="dossier">
        <div>
          <p className="dossier-text">{issue.description}</p>
          {issue.image && <img src={issue.image} alt="Photo attached to the report" />}
          <dl className="facts">
            <div><dt>Category</dt><dd>{CATEGORIES[issue.category]}</dd></div>
            <div><dt>Location</dt><dd>{issue.place}</dd></div>
            <div><dt>Coordinates</dt><dd>{issue.lat.toFixed(4)}, {issue.lng.toFixed(4)}</dd></div>
            <div><dt>Reported</dt><dd><time dateTime={issue.createdAt}>{formatDate(issue.createdAt)}</time></dd></div>
            <div><dt>Residents reporting</dt><dd>{issue.reports}</dd></div>
          </dl>
          <h2>Classification</h2>
          <Analysis result={issue.classification} />
        </div>

        <div>
          <h2>Status timeline</h2>
          <ol className="history">
            {(Object.keys(STATUSES) as IssueStatus[]).map((s) => {
              const entry = reached.get(s)
              return (
                <li key={s} data-done={entry ? '' : undefined} aria-current={issue.status === s ? 'step' : undefined}>
                  <strong>{STATUSES[s]}</strong>
                  <span>{entry ? `${formatDate(entry.at)}: ${entry.note}` : 'Not reached'}</span>
                </li>
              )
            })}
          </ol>
          <h2>Where</h2>
          <IssueMap label={`Map showing ${issue.title}`} issues={only} />
          <p><a href={`#/map/${issue.id}`}>Show on the city map</a></p>
        </div>
      </div>

      <section aria-labelledby="related-title">
        <h2 id="related-title">Related reports</h2>
        {related.length ? <IssueList issues={related} /> : <p>No other report shares this category or place.</p>}
      </section>
    </article>
  )
}
