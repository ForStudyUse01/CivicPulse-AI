import type { ReactNode } from 'react'
import { formatDate, timeAgo } from '../data/format'
import { CATEGORIES, STATUSES, URGENCIES, type Classification, type Issue, type IssueStatus, type Urgency } from '../data/types'

export function PageHead({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <h1 className="page-title">{title}</h1>
      <p className="lede">{lead}</p>
      {children}
    </header>
  )
}

export function DemoNote({ children }: { children?: ReactNode }) {
  return (
    <p className="demo-note">
      <strong>Demo data</strong>
      <span>{children ?? 'Made-up records that live in your browser. None of this is a real city statistic.'}</span>
    </p>
  )
}

export const StatusMark = ({ status }: { status: IssueStatus }) => <span className={`status status-${status}`}>{STATUSES[status]}</span>

export const UrgencyMark = ({ urgency }: { urgency: Urgency }) => <span className={`urgency urgency-${urgency}`}>{URGENCIES[urgency]}</span>

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty" role="status">
      <h2>{title}</h2>
      {children}
    </div>
  )
}

export function IssueList({ issues }: { issues: Issue[] }) {
  return (
    <ul className="issue-list">
      {issues.map((i) => (
        <li key={i.id}>
          <a href={`#/issue/${i.id}`}>
            <span className="issue-title">{i.title}</span>
            <span className="issue-meta">
              {i.id} · {CATEGORIES[i.category]} · {i.place} · <time dateTime={i.createdAt} title={formatDate(i.createdAt)}>{timeAgo(i.createdAt)}</time>
            </span>
            <span className="issue-marks">
              <UrgencyMark urgency={i.classification.urgency} />
              <StatusMark status={i.status} />
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Analysis({ result }: { result: Classification }) {
  const percent = Math.round(result.confidence * 100)
  const level = Object.keys(URGENCIES).indexOf(result.urgency)
  return (
    <div className="analysis">
      <p className="analysis-mode">Demonstration mode: keyword rules, not an AI model.</p>
      {result.overruled && (
        <p className="overruled">
          <strong>Urgency set by a person on {formatDate(result.overruled.at)}.</strong> The rules said {URGENCIES[result.overruled.from].toLowerCase()}. Reason: {result.overruled.reason}
        </p>
      )}
      <dl>
        <div>
          <dt>Predicted category</dt>
          <dd>{CATEGORIES[result.category]}</dd>
        </div>
        <div>
          <dt>Urgency</dt>
          <dd>
            <UrgencyMark urgency={result.urgency} />
            <span className="meter" aria-hidden="true">
              {Object.keys(URGENCIES).map((u, n) => <i key={u} data-on={n <= level || undefined} style={{ '--c': `var(--c-${result.urgency})`, '--i': n } as React.CSSProperties} />)}
            </span>
          </dd>
        </div>
        <div>
          <dt>Rule match strength</dt>
          <dd>
            {percent}%
            <span className="confidence" aria-hidden="true"><i style={{ width: `${percent}%` }} /></span>
            <small>Stands in for model confidence. It is not a probability.</small>
          </dd>
        </div>
      </dl>
      <p>{result.overruled && 'What the rules found: '}{result.explanation}</p>
    </div>
  )
}
