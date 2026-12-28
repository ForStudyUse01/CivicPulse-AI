// The only module that knows where issues live. Swap these functions for API calls to add a backend.
import { useSyncExternalStore } from 'react'
import { classify } from './classify.ts'
import { seedIssues } from './seed.ts'
import { overrule, type Issue, type IssueStatus, type NewIssue, type Urgency } from './types.ts'

const KEY = 'civicpulse-demo-issues-v1'
const listeners = new Set<() => void>()
let cache: Issue[] | null = null

function load(): Issue[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    // storage can be edited or stale: only trust a list of records with the fields we read
    if (Array.isArray(saved) && saved.every((i) => i?.id && i.classification?.urgency && Array.isArray(i.history))) return saved as Issue[]
  } catch {
    // unreadable storage: fall back to the demo records
  }
  return seedIssues()
}

const read = () => (cache ??= load())

/** Returns false when the browser would not keep the data (storage full or blocked). */
function write(next: Issue[]): boolean {
  cache = next
  let kept = true
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    kept = false
  }
  listeners.forEach((l) => l())
  return kept
}

export async function addIssue(input: NewIssue): Promise<{ issue: Issue; kept: boolean }> {
  const classification = await classify(input.title, input.description, input.category)
  const now = new Date().toISOString()
  const highest = Math.max(1000, ...read().map((i) => Number(i.id.slice(3)) || 0))
  const issue: Issue = {
    ...input,
    id: `CP-${highest + 1}`,
    createdAt: now,
    status: 'pending',
    reports: 1,
    classification,
    history: [{ status: 'pending', at: now, note: 'Report received' }],
  }
  return { issue, kept: write([issue, ...read()]) }
}

export function setStatus(id: string, status: IssueStatus, note: string): boolean {
  const at = new Date().toISOString()
  return write(read().map((i) => (i.id === id ? { ...i, status, history: [...i.history, { status, at, note }] } : i)))
}

export function setUrgency(id: string, urgency: Urgency, reason: string): boolean {
  const at = new Date().toISOString()
  return write(read().map((i) => (i.id === id ? overrule(i, urgency, reason, at) : i)))
}

export function resetDemo() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // nothing stored to remove
  }
  cache = seedIssues()
  listeners.forEach((l) => l())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  // another tab changed the data
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null
      listener()
    }
  }
  addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    removeEventListener('storage', onStorage)
  }
}

export const useIssues = () => useSyncExternalStore(subscribe, read, read)
