import { priorityScore } from '../lib/priority.ts'
import type { Issue, Urgency } from './types.ts'

const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
export const formatDate = (iso: string) => day.format(new Date(iso))

export function timeAgo(iso: string, now = Date.now()) {
  const hours = Math.floor((now - Date.parse(iso)) / 3_600_000)
  if (hours < 1) return 'just now'
  if (hours < 24) return `${hours} h ago`
  const days = Math.floor(hours / 24)
  return days === 1 ? '1 day ago' : `${days} days ago`
}

const SEVERITY: Record<Urgency, 2 | 3 | 4 | 5> = { low: 2, medium: 3, high: 4, critical: 5 }

/** The inputs behind an issue's place in the queue, and the resulting score. */
export function priorityOf(issue: Issue, now = Date.now()) {
  const inputs = {
    id: issue.id,
    title: issue.title,
    severity: SEVERITY[issue.classification.urgency],
    affected: issue.reports,
    ageDays: Math.max(0, Math.floor((now - Date.parse(issue.createdAt)) / 86_400_000)),
    vulnerable: issue.classification.nearSensitivePlace,
  }
  return { ...inputs, score: priorityScore(inputs, true) }
}
