// Hash routing keeps every page working on GitHub Pages, including after a refresh.
// "#/report" is a page; "#vision" is a section of the home page.
import { useSyncExternalStore } from 'react'

export type Page = 'home' | 'report' | 'dashboard' | 'map' | 'admin' | 'about' | 'issue' | 'missing'

export function parseRoute(hash: string): { page: Page; id: string; anchor: string } {
  if (!hash.startsWith('#/')) return { page: 'home', id: '', anchor: hash.slice(1) }
  const [name, id = ''] = hash.slice(2).split('/')
  if (name === '') return { page: 'home', id: '', anchor: '' }
  // "#/map/CP-1003" opens the map on one issue
  if (name === 'map' && /^CP-\d+$/.test(id)) return { page: 'map', id, anchor: '' }
  if (name === 'issue') return { page: 'issue', id, anchor: '' }
  const known = ['report', 'dashboard', 'map', 'admin', 'about'] as const
  return { page: known.find((p) => p === name && !id) ?? 'missing', id: '', anchor: '' }
}

const subscribe = (listener: () => void) => {
  addEventListener('hashchange', listener)
  return () => removeEventListener('hashchange', listener)
}

export const useRoute = () => parseRoute(useSyncExternalStore(subscribe, () => location.hash, () => ''))
