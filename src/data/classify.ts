// DEMONSTRATION classifier: transparent keyword rules, not an AI model.
// To connect a real service, keep this signature and replace the body with a request to your API.
import { CATEGORIES, URGENCIES, type Category, type Classification, type Urgency } from './types.ts'

const CATEGORY_WORDS: Record<Exclude<Category, 'other'>, string[]> = {
  road: ['pothole', 'road', 'pavement', 'asphalt', 'crack', 'footpath', 'sidewalk', 'speed breaker'],
  waste: ['garbage', 'waste', 'trash', 'rubbish', 'litter', 'bin', 'dumping', 'smell'],
  water: ['water supply', 'tap', 'pipe', 'leak', 'no water', 'contaminated water', 'main'],
  electricity: ['electricity', 'power', 'wire', 'transformer', 'outage', 'electric', 'cable', 'sparking'],
  lighting: ['streetlight', 'street light', 'lamp', 'lighting', 'dark street', 'bulb'],
  drainage: ['drain', 'sewage', 'sewer', 'flood', 'waterlogging', 'manhole', 'gutter', 'blocked'],
  safety: ['unsafe', 'danger', 'accident', 'collapse', 'fire', 'crime', 'stray', 'harassment'],
}

const URGENCY_WORDS: [Urgency, string[]][] = [
  ['critical', ['live wire', 'exposed wire', 'sparking', 'fire', 'collapse', 'gas leak', 'electrocution', 'open manhole', 'injured', 'sinkhole']],
  ['high', ['flood', 'accident', 'burst', 'danger', 'sewage', 'contaminated', 'no water', 'outage', 'fallen']],
  ['medium', ['leak', 'pothole', 'overflow', 'broken', 'blocked', 'dark', 'not working', 'dumping', 'smell']],
]

const SENSITIVE = ['school', 'hospital', 'clinic', 'care home', 'anganwadi', 'playground', 'old age']

/** Whole words or phrases only, so "main" does not match "remain". */
const found = (text: string, words: string[]) =>
  words.filter((w) => new RegExp(`\\b${w}(s|es|ed|ing)?\\b`, 'i').test(text))

export function classifyByRules(title: string, description: string, chosen: Category): Classification {
  const text = `${title} ${description}`
  let category: Category = chosen
  let matched: string[] = []
  for (const [name, words] of Object.entries(CATEGORY_WORDS) as [Category, string[]][]) {
    const hits = found(text, words)
    // a tie goes to what the resident picked
    if (hits.length > matched.length || (hits.length === matched.length && hits.length > 0 && name === chosen)) {
      category = name
      matched = hits
    }
  }

  let urgency: Urgency = 'low'
  let urgencyHits: string[] = []
  for (const [level, words] of URGENCY_WORDS) {
    urgencyHits = found(text, words)
    if (urgencyHits.length) {
      urgency = level
      break
    }
  }
  const sensitive = found(text, SENSITIVE)
  const raised = sensitive.length > 0 && urgency !== 'critical'
  if (raised) urgency = urgency === 'high' ? 'critical' : urgency === 'medium' ? 'high' : 'medium'

  const confidence = matched.length
    ? Math.min(0.92, 0.45 + 0.15 * matched.length + (category === chosen ? 0.1 : 0))
    : 0.25

  const why = [
    matched.length
      ? `Words matched for ${CATEGORIES[category].toLowerCase()}: ${matched.join(', ')}.`
      : 'No category words matched, so the category you chose is kept.',
    urgencyHits.length
      ? `Urgency raised by: ${urgencyHits.join(', ')}.`
      : 'No urgency words matched.',
    sensitive.length ? `Near a sensitive place (${sensitive.join(', ')})${raised ? ', so urgency is one step higher' : ''}.` : '',
  ].filter(Boolean)

  return {
    category,
    urgency,
    confidence: Math.round(confidence * 100) / 100,
    explanation: `${why.join(' ')} Result: ${URGENCIES[urgency].toLowerCase()} urgency.`,
    nearSensitivePlace: sensitive.length > 0,
    source: 'demo-rules',
  }
}

export async function classify(title: string, description: string, chosen: Category): Promise<Classification> {
  await new Promise((resolve) => setTimeout(resolve, 900)) // stands in for network time
  return classifyByRules(title, description, chosen)
}
