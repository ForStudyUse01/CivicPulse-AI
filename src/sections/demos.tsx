import { useState, type CSSProperties, type MouseEvent } from 'react'
import { priorityScore, type Report } from '../lib/priority'

const KINDS = ['Pothole', 'Streetlight', 'Water leak'] as const
const STREETS = 'M0 62H320M0 138H320M70 0V200M178 0V200M262 0V200'

function ReportDemo() {
  const [kind, setKind] = useState<string>(KINDS[0])
  const [pins, setPins] = useState<{ x: number; y: number; kind: string }[]>([])
  const add = (x: number, y: number) => setPins((all) => [...all.slice(-5), { x, y, kind }])

  const onMap = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    // keyboard "clicks" have no position, so place those along the streets
    if (e.detail === 0) add(22 + ((pins.length * 27) % 60), pins.length % 2 ? 31 : 69)
    else add(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <div className="demo">
      <div className="chips" role="group" aria-label="Type of problem">
        {KINDS.map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>)}
      </div>
      <button type="button" className="map" onClick={onMap} aria-label={`Drop a ${kind.toLowerCase()} report on the map`}>
        <svg viewBox="0 0 320 200" preserveAspectRatio="none" aria-hidden="true">
          <path className="water" d="M0 188C80 150 130 196 200 172S290 150 320 160" />
          <path d={STREETS} />
        </svg>
        {pins.map((p, i) => <span key={i} className="pin" style={{ left: `${p.x}%`, top: `${p.y}%` }} />)}
      </button>
      <p className="demo-status" role="status">
        {pins.length ? `${pins[pins.length - 1].kind} pinned. ${pins.length} on this sample map.` : 'Tap the map to drop a report.'}
      </p>
    </div>
  )
}

const QUEUE: Report[] = [
  { id: 'light', title: 'Streetlight out by a school', severity: 3, affected: 14, ageDays: 6, vulnerable: true },
  { id: 'leak', title: 'Water main leaking', severity: 4, affected: 40, ageDays: 1, vulnerable: false },
  { id: 'pothole', title: 'Pothole on a busy road', severity: 2, affected: 190, ageDays: 20, vulnerable: false },
  { id: 'drain', title: 'Open drain near a clinic', severity: 5, affected: 6, ageDays: 2, vulnerable: true },
]

function TriageDemo() {
  const [protect, setProtect] = useState(true)
  const ranked = [...QUEUE].sort((a, b) => priorityScore(b, protect) - priorityScore(a, protect))
  return (
    <div className="demo">
      <label className="switch">
        <input type="checkbox" checked={protect} onChange={(e) => setProtect(e.target.checked)} />
        Give weight to schools, clinics and care homes
      </label>
      <ol className="queue" style={{ '--n': QUEUE.length } as CSSProperties}>
        {QUEUE.map((r) => {
          const rank = ranked.indexOf(r)
          return (
            <li key={r.id} style={{ '--rank': rank } as CSSProperties}>
              <b>{rank + 1}</b>
              <div>
                <p>{r.title}</p>
                <small>Severity {r.severity} of 5 · {r.affected} affected · {r.ageDays} {r.ageDays === 1 ? 'day' : 'days'} open{r.vulnerable ? ' · exposed location' : ''}</small>
              </div>
              <output>{priorityScore(r, protect)}</output>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

const LAYERS = [
  { name: 'Transit', d: 'M0 138H178V62H320', dot: [178, 62] },
  { name: 'Water', d: 'M70 0V62H262V200', dot: [176, 66] },
  { name: 'Power', d: 'M0 30H120L178 62L230 110H320', dot: [182, 66] },
] as const

function LayersDemo() {
  const [on, setOn] = useState<string[]>(['Transit', 'Water'])
  const toggle = (name: string) => setOn((v) => (v.includes(name) ? v.filter((n) => n !== name) : [...v, name]))
  return (
    <div className="demo">
      <div className="chips" role="group" aria-label="City layers">
        {LAYERS.map((l, i) => <button key={l.name} type="button" data-tone={i} aria-pressed={on.includes(l.name)} onClick={() => toggle(l.name)}>{l.name}</button>)}
      </div>
      <div className="map">
        <svg viewBox="0 0 320 200" aria-hidden="true">
          <path d={STREETS} />
          {LAYERS.map((l, i) => (
            <g key={l.name} className="net" data-tone={i} data-on={on.includes(l.name) || undefined}>
              <path d={l.d} />
              <circle cx={l.dot[0]} cy={l.dot[1]} r="6" />
            </g>
          ))}
        </svg>
      </div>
      <p className="demo-status" role="status">
        {on.length > 1 ? `${on.join(' and ')} overlap at one junction. Worth a single visit.` : on.length ? `Showing ${on[0]} only.` : 'All layers are off.'}
      </p>
    </div>
  )
}

function AccessDemo() {
  const [large, setLarge] = useState(false)
  const [contrast, setContrast] = useState(false)
  const [plain, setPlain] = useState(false)
  return (
    <div className="demo">
      <div className="chips" role="group" aria-label="Reading options">
        <button type="button" aria-pressed={large} onClick={() => setLarge(!large)}>Larger text</button>
        <button type="button" aria-pressed={contrast} onClick={() => setContrast(!contrast)}>High contrast</button>
        <button type="button" aria-pressed={plain} onClick={() => setPlain(!plain)}>Plain words</button>
      </div>
      <div className="alert" data-large={large || undefined} data-contrast={contrast || undefined} role="status">
        <p><strong>{plain ? 'Water will be off tomorrow' : 'Scheduled interruption to water supply'}</strong></p>
        <p>{plain ? 'No tap water from 10 am to 2 pm on Elm Street. Fill a bucket tonight.' : 'Owing to essential maintenance, supply to Elm Street will be suspended between 10:00 and 14:00. Residents are advised to make alternative arrangements.'}</p>
        <small>Sample alert</small>
      </div>
    </div>
  )
}

export const demos = { report: ReportDemo, triage: TriageDemo, layers: LayersDemo, access: AccessDemo }
