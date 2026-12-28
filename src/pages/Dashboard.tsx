import { useState } from 'react'
import { Bars, Columns, StackBar } from '../components/charts/charts'
import { DemoNote, Empty, IssueList, PageHead } from '../components/issues'
import { useIssues } from '../data/store'
import { CATEGORIES, STATUSES, URGENCIES, isHighPriority, type Category, type Issue } from '../data/types'
import './pages.css'

const FILTERS: [string, string, (i: Issue) => boolean][] = [
  ['all', 'All issues', () => true],
  ...Object.entries(STATUSES).map(([key, label]): [string, string, (i: Issue) => boolean] => [key, label, (i) => i.status === key]),
  ['high', 'High priority', isHighPriority],
]

export default function Dashboard() {
  const issues = useIssues()
  const [filter, setFilter] = useState('all')
  const [category, setCategory] = useState('')
  const toggleCategory = (key: string) => setCategory((c) => (c === key ? '' : key))

  const byFilter = issues.filter(FILTERS.find(([key]) => key === filter)![2])
  const shown = category ? byFilter.filter((i) => i.category === category) : byFilter
  const recent = [...shown].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 8)
  const count = (list: Issue[], test: (i: Issue) => boolean) => list.filter(test).length

  return (
    <div className="page wrap page-dashboard">
      <PageHead title="City dashboard" lead="Where the demo city stands: what has been reported, how urgent it is and what is still open.">
        <DemoNote />
      </PageHead>

      <div className="ledger" role="group" aria-label="Filter the dashboard">
        {FILTERS.map(([key, label, test]) => (
          <button key={key} type="button" className={`ledger-${key}`} aria-pressed={filter === key} onClick={() => setFilter(key)}>
            <b>{count(issues, test)}</b>
            <span>{label}</span>
          </button>
        ))}
      </div>

      <section className="panel" aria-labelledby="status-title">
        <h2 id="status-title">Status of every report</h2>
        <StackBar
          selected={filter}
          onSelect={setFilter}
          data={Object.entries(STATUSES).map(([key, label]) => ({ key, label, value: count(issues, (i) => i.status === key), color: `var(--c-${key})` }))}
        />
      </section>

      <div className="split">
        <section className="panel" aria-labelledby="category-title">
          <h2 id="category-title">Categories</h2>
          <p className="field-hint">Choose a bar to narrow the list below.</p>
          <Bars
            selected={category}
            onSelect={toggleCategory}
            data={Object.entries(CATEGORIES)
              .map(([key, label]) => ({ key, label, value: count(byFilter, (i) => i.category === key), color: 'var(--color-accent)' }))
              .sort((a, b) => b.value - a.value)}
          />
        </section>
        <section className="panel" aria-labelledby="urgency-title">
          <h2 id="urgency-title">Urgency</h2>
          <p className="field-hint">For the {shown.length} {shown.length === 1 ? 'issue' : 'issues'} in view.</p>
          <Columns data={Object.entries(URGENCIES).map(([key, label]) => ({ key, label, value: count(shown, (i) => i.classification.urgency === key), color: `var(--c-${key})` }))} />
        </section>
      </div>

      <section className="panel" aria-labelledby="recent-title">
        <div className="panel-head">
          <h2 id="recent-title">Recent reports{category && `: ${CATEGORIES[category as Category]}`}</h2>
          {(category || filter !== 'all') && <button type="button" className="button" onClick={() => { setFilter('all'); setCategory('') }}>Clear filters</button>}
        </div>
        {recent.length ? (
          <IssueList issues={recent} />
        ) : (
          <Empty title="Nothing matches these filters">
            <p>Clear them to see all reports, or <a href="#/report">file a new one</a>.</p>
          </Empty>
        )}
      </section>
    </div>
  )
}
