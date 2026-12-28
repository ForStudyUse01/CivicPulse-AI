import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Analysis, Empty, PageHead, StatusMark, UrgencyMark } from '../components/issues'
import { formatDate, priorityOf } from '../data/format'
import { resetDemo, setStatus, setUrgency, useIssues } from '../data/store'
import { CATEGORIES, STATUSES, URGENCIES, isHighPriority, isOpen, type Issue, type IssueStatus, type Urgency } from '../data/types'
import './pages.css'

function Review({ issue, onClose }: { issue: Issue; onClose: () => void }) {
  const [next, setNext] = useState<IssueStatus>(issue.status)
  const [note, setNote] = useState('')
  const [message, setMessage] = useState('')
  const [level, setLevel] = useState<Urgency>(issue.classification.urgency)
  const [reason, setReason] = useState('')
  const [urgencyMessage, setUrgencyMessage] = useState('')
  const panel = useRef<HTMLElement>(null)
  const p = priorityOf(issue)
  const { overruled } = issue.classification

  useEffect(() => {
    panel.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView({ block: 'nearest' })
  }, [])

  function save(e: FormEvent) {
    e.preventDefault()
    if (next === issue.status) return setMessage('Pick a different status to record a change.')
    const kept = setStatus(issue.id, next, note.trim() || `Set to ${STATUSES[next].toLowerCase()} by demo administrator`)
    setNote('')
    setMessage(kept ? `${issue.id} is now ${STATUSES[next].toLowerCase()}.` : 'Changed for now, but this browser would not store it.')
  }

  function changeUrgency(to: Urgency, why: string) {
    const kept = setUrgency(issue.id, to, why)
    setLevel(to)
    setReason('')
    setUrgencyMessage(kept ? `${issue.id} is now ${URGENCIES[to].toLowerCase()} urgency. The queue has been reordered.` : 'Changed for now, but this browser would not store it.')
  }

  function saveUrgency(e: FormEvent) {
    e.preventDefault()
    if (level === issue.classification.urgency) return setUrgencyMessage('Pick a different urgency level to overrule.')
    if (!reason.trim()) return setUrgencyMessage('Give a reason, so the ranking stays explainable.')
    changeUrgency(level, reason.trim())
  }

  return (
    <aside ref={panel} className="review" aria-label={`Review ${issue.id}`} tabIndex={-1} data-lenis-prevent>
      <div className="panel-head">
        <p className="ticket-id">{issue.id}</p>
        <button type="button" className="link-button" onClick={onClose}>Close review</button>
      </div>
      <h2>{issue.title}</h2>
      <p>{issue.description}</p>
      {issue.image && <img src={issue.image} alt="Photo attached to the report" />}
      <p className="issue-meta">{CATEGORIES[issue.category]} · {issue.place} · reported {formatDate(issue.createdAt)}</p>

      <form onSubmit={save}>
        <label>
          <span>Status</span>
          <select value={next} onChange={(e) => setNext(e.target.value as IssueStatus)}>
            {Object.entries(STATUSES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
        <label>
          <span>Note for the timeline (optional)</span>
          <input value={note} maxLength={140} onChange={(e) => setNote(e.target.value)} />
        </label>
        <button type="submit" className="button button-solid">Update status</button>
        <p role="status" className="success">{message}</p>
      </form>

      <h3>Priority</h3>
      <dl className="facts">
        <div><dt>Score</dt><dd>{p.score}</dd></div>
        <div><dt>Severity</dt><dd>{p.severity} of 5</dd></div>
        <div><dt>Residents</dt><dd>{p.affected}</dd></div>
        <div><dt>Days open</dt><dd>{p.ageDays}</dd></div>
        <div><dt>Near a sensitive place</dt><dd>{p.vulnerable ? 'Yes' : 'No'}</dd></div>
      </dl>
      <form onSubmit={saveUrgency}>
        <label>
          <span>Urgency</span>
          <select value={level} onChange={(e) => setLevel(e.target.value as Urgency)}>
            {Object.entries(URGENCIES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
        <label>
          <span>Reason for overruling</span>
          <input value={reason} maxLength={140} onChange={(e) => setReason(e.target.value)} />
        </label>
        <button type="submit" className="button">Overrule urgency</button>
        {overruled && (
          <button type="button" className="link-button" onClick={() => changeUrgency(overruled.from, '')}>
            Go back to {URGENCIES[overruled.from].toLowerCase()}, as the rules said
          </button>
        )}
        <p role="status" className="success">{urgencyMessage}</p>
      </form>
      <h3>Classification</h3>
      <Analysis result={issue.classification} />
      <a href={`#/issue/${issue.id}`}>Open the full issue page</a>
    </aside>
  )
}

export default function Admin() {
  const issues = useIssues()
  const [query, setQuery] = useState('')
  const [status, setStatusFilter] = useState('')
  const [urgency, setUrgency] = useState('')
  const [sort, setSort] = useState<'priority' | 'newest'>('priority')
  const [openId, setOpenId] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  const words = query.trim().toLowerCase()
  const scores = new Map(issues.map((i) => [i.id, priorityOf(i).score]))
  const rows = issues
    .filter((i) =>
      (!status || i.status === status) &&
      (!urgency || i.classification.urgency === urgency) &&
      (!words || `${i.id} ${i.title} ${i.place} ${CATEGORIES[i.category]}`.toLowerCase().includes(words)))
    .sort((a, b) =>
      sort === 'newest'
        ? b.createdAt.localeCompare(a.createdAt)
        // resolved work sinks to the bottom of the queue
        : Number(isOpen(b)) - Number(isOpen(a)) || scores.get(b.id)! - scores.get(a.id)!)
  const open = issues.find((i) => i.id === openId)
  const clear = () => { setQuery(''); setStatusFilter(''); setUrgency('') }

  return (
    <div className="page wrap page-admin">
      <PageHead title="Admin portal" lead="Review reports, see why each one ranks where it does, and move it along.">
        <p className="demo-note warn">
          <strong>Demo administrator</strong>
          <span>There is no sign-in and no access control. Anyone who opens this page can change the demo data in their own browser. A real deployment needs authentication and server-side authorisation first.</span>
        </p>
      </PageHead>

      <dl className="facts facts-wide">
        <div><dt>Reports</dt><dd>{issues.length}</dd></div>
        <div><dt>Open</dt><dd>{issues.filter(isOpen).length}</dd></div>
        <div><dt>Open and high priority</dt><dd>{issues.filter((i) => isOpen(i) && isHighPriority(i)).length}</dd></div>
        <div><dt>Waiting for review</dt><dd>{issues.filter((i) => i.status === 'pending').length}</dd></div>
      </dl>

      <div className="toolbar">
        <label className="grow">
          <span>Search</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Title, place or ID" />
        </label>
        <label>
          <span>Status</span>
          <select value={status} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            {Object.entries(STATUSES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
        <label>
          <span>Urgency</span>
          <select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
            <option value="">All urgency levels</option>
            {Object.entries(URGENCIES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
        <label>
          <span>Order by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as 'priority' | 'newest')}>
            <option value="priority">Priority score</option>
            <option value="newest">Newest first</option>
          </select>
        </label>
        <button
          type="button"
          className="button"
          onBlur={() => setConfirmReset(false)}
          onClick={() => {
            if (!confirmReset) return setConfirmReset(true)
            resetDemo()
            setOpenId('')
            setConfirmReset(false)
          }}
        >
          {confirmReset ? 'Click again to discard your changes' : 'Reset demo data'}
        </button>
      </div>

      <div className="admin-layout" data-reviewing={open ? '' : undefined}>
        <div className="table-scroll" data-lenis-prevent-horizontal>
          <table>
            <caption className="sr-only">Reported issues, {rows.length} shown</caption>
            <thead>
              <tr><th scope="col">Issue</th><th scope="col">Category</th><th scope="col">Urgency</th><th scope="col">Score</th><th scope="col">Status</th><th scope="col">Reported</th></tr>
            </thead>
            <tbody>
              {rows.map((i) => (
                <tr key={i.id} data-selected={openId === i.id || undefined}>
                  <th scope="row">
                    <button type="button" onClick={() => setOpenId(i.id)} aria-expanded={openId === i.id}>
                      {i.title}
                      <span>{i.id} · {i.place}{i.classification.overruled && ' · urgency set by a person'}</span>
                    </button>
                  </th>
                  <td>{CATEGORIES[i.category]}</td>
                  <td><UrgencyMark urgency={i.classification.urgency} /></td>
                  <td className="num">{scores.get(i.id)}</td>
                  <td><StatusMark status={i.status} /></td>
                  <td className="nowrap">{formatDate(i.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <Empty title="No reports match"><button type="button" className="button" onClick={clear}>Clear filters</button></Empty>}
        </div>
        {open && <Review key={open.id} issue={open} onClose={() => setOpenId('')} />}
      </div>
    </div>
  )
}
