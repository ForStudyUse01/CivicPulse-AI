export const CATEGORIES = {
  road: 'Road damage',
  waste: 'Garbage and waste',
  water: 'Water supply',
  electricity: 'Electricity',
  lighting: 'Street lighting',
  drainage: 'Drainage and flooding',
  safety: 'Public safety',
  other: 'Other infrastructure',
} as const
export type Category = keyof typeof CATEGORIES

export const URGENCIES = { low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' } as const
export type Urgency = keyof typeof URGENCIES

export const STATUSES = { pending: 'Pending', review: 'Under review', progress: 'In progress', resolved: 'Resolved' } as const
export type IssueStatus = keyof typeof STATUSES

export type Classification = {
  category: Category
  urgency: Urgency
  /** 0..1. In demo mode this is how strongly the keyword rules matched, not a model probability. */
  confidence: number
  explanation: string
  nearSensitivePlace: boolean
  source: 'demo-rules' | 'model'
  /** Set when a person overruled the urgency. `from` is what the classifier said. */
  overruled?: { from: Urgency; reason: string; at: string }
}

export type Issue = {
  id: string
  title: string
  description: string
  category: Category
  place: string
  lat: number
  lng: number
  image?: string
  createdAt: string
  status: IssueStatus
  /** How many residents reported or confirmed it. */
  reports: number
  classification: Classification
  history: { status: IssueStatus; at: string; note: string }[]
}

export type NewIssue = Pick<Issue, 'title' | 'description' | 'category' | 'place' | 'lat' | 'lng' | 'image'>

export const isHighPriority = (i: Issue) => i.classification.urgency === 'high' || i.classification.urgency === 'critical'
export const isOpen = (i: Issue) => i.status !== 'resolved'

/** A person's call on urgency. Choosing the classifier's own level removes the override. */
export function overrule(issue: Issue, urgency: Urgency, reason: string, at: string): Issue {
  const from = issue.classification.overruled?.from ?? issue.classification.urgency
  const overruled = urgency === from ? undefined : { from, reason, at }
  return { ...issue, classification: { ...issue.classification, urgency, overruled } }
}
