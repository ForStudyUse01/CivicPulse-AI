import { useEffect, useMemo, useRef, useState } from 'react'
import { DemoNote, Empty, IssueList, PageHead, StatusMark, UrgencyMark } from '../components/issues'
import { IssueMap } from '../components/map/IssueMap'
import { useIssues } from '../data/store'
import { CATEGORIES, STATUSES, URGENCIES } from '../data/types'
import './pages.css'

export default function MapPage({ id }: { id: string }) {
  const issues = useIssues()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [view, setView] = useState<'map' | 'list'>('map')
  const [selected, setSelected] = useState('')
  const side = useRef<HTMLUListElement>(null)

  const shown = useMemo(() => {
    const words = query.trim().toLowerCase()
    return issues.filter((i) =>
      (!category || i.category === category) &&
      (!status || i.status === status) &&
      (!words || `${i.id} ${i.title} ${i.description} ${i.place} ${CATEGORIES[i.category]}`.toLowerCase().includes(words)))
  }, [issues, query, category, status])

  // "#/map/CP-1003" opens with that marker selected, once the map has drawn its markers
  useEffect(() => {
    if (id) setSelected(id)
  }, [id])

  useEffect(() => {
    side.current?.querySelector(`[data-id="${selected}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  const clear = () => { setQuery(''); setCategory(''); setStatus('') }
  const filtered = query || category || status

  return (
    <div className="page wrap page-map">
      <PageHead title="Explore the map" lead="Every report, placed. Marker shape and size show urgency.">
        <DemoNote>Demonstration records placed on a real street map for illustration. None of these events happened.</DemoNote>
      </PageHead>

      <div className="toolbar" role="search">
        <label className="grow">
          <span>Search</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Title, place or ID" />
        </label>
        <label>
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {Object.entries(CATEGORIES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
        <label>
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {Object.entries(STATUSES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
        <div className="segmented" role="group" aria-label="View">
          <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')}>Map</button>
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>List</button>
        </div>
      </div>

      <div className="toolbar-status">
        <p role="status">{shown.length} of {issues.length} reports</p>
        {filtered && <button type="button" className="link-button" onClick={clear}>Clear filters</button>}
        <ul className="mk-key" aria-label="Marker key">
          {Object.entries(URGENCIES).map(([key, name]) => <li key={key}><span className={`mk mk-${key}`} aria-hidden="true" />{name}</li>)}
        </ul>
      </div>

      {view === 'list' ? (
        shown.length ? <IssueList issues={shown} /> : <Empty title="No reports match"><button type="button" className="button" onClick={clear}>Clear filters</button></Empty>
      ) : (
        <div className="map-layout">
          <ul ref={side} className="side-list" aria-label="Reports on the map" data-lenis-prevent>
            {shown.map((i) => (
              <li key={i.id} data-id={i.id} data-selected={selected === i.id || undefined}>
                <button type="button" aria-pressed={selected === i.id} onClick={() => setSelected(i.id)}>
                  <span className="issue-title">{i.title}</span>
                  <span className="issue-meta">{CATEGORIES[i.category]} · {i.place}</span>
                  <span className="issue-marks"><UrgencyMark urgency={i.classification.urgency} /><StatusMark status={i.status} /></span>
                </button>
                <a href={`#/issue/${i.id}`}>Details<span className="sr-only"> for {i.title}</span></a>
              </li>
            ))}
            {!shown.length && <li><Empty title="No reports match"><button type="button" className="button" onClick={clear}>Clear filters</button></Empty></li>}
          </ul>
          <IssueMap label="Map of reported issues" issues={shown} selected={selected} onSelect={setSelected} />
        </div>
      )}
    </div>
  )
}
