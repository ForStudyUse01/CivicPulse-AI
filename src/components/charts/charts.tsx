// HTML charts: they size with the layout, share the page's type, and each mark is a real
// button, so the tooltip works with a mouse, a finger or the keyboard.
import type { CSSProperties } from 'react'

export type Datum = { key: string; label: string; value: number; color: string }

const share = (value: number, total: number) => (total ? Math.round((value / total) * 100) : 0)
const tip = (d: Datum, total: number) => `${d.label}: ${d.value} of ${total} (${share(d.value, total)}%)`
const vars = (d: Datum, n: number, extra: object = {}) => ({ '--c': d.color, '--i': n, ...extra }) as CSSProperties

type Props = { data: Datum[]; selected?: string; onSelect?: (key: string) => void }

/** One bar split by share, with a legend that carries the counts. */
export function StackBar({ data, selected, onSelect }: Props) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  return (
    <div className="chart">
      <div className="stack-bar">
        {data.map((d, n) => d.value > 0 && (
          <button key={d.key} type="button" className="mark" style={vars(d, n, { flexGrow: d.value })} data-tip={tip(d, total)} aria-label={tip(d, total)} aria-pressed={selected === d.key} onClick={() => onSelect?.(d.key)} />
        ))}
      </div>
      <ul className="legend">
        {data.map((d, n) => <li key={d.key} style={vars(d, n)}>{d.label} <b>{d.value}</b></li>)}
      </ul>
    </div>
  )
}

/** Horizontal bars, longest first is the caller's choice. */
export function Bars({ data, selected, onSelect }: Props) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <ul className="chart bars">
      {data.map((d, n) => (
        <li key={d.key}>
          <button type="button" data-tip={tip(d, total)} aria-pressed={selected === d.key} onClick={() => onSelect?.(d.key)}>
            <span>{d.label}</span>
            <span className="track"><i style={vars(d, n, { width: `${(d.value / max) * 100}%` })} /></span>
            <b>{d.value}</b>
          </button>
        </li>
      ))}
    </ul>
  )
}

/** Columns for an ordered scale. */
export function Columns({ data, selected, onSelect }: Props) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <ul className="chart columns">
      {data.map((d, n) => (
        <li key={d.key}>
          <button type="button" data-tip={tip(d, total)} aria-label={`${d.value} ${d.label}, ${share(d.value, total)}% of ${total}`} aria-pressed={selected === d.key} onClick={() => onSelect?.(d.key)}>
            <b>{d.value}</b>
            <span className="track"><i style={vars(d, n, { height: `${(d.value / max) * 100}%` })} /></span>
            <span>{d.label}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
