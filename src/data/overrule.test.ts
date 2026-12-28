import assert from 'node:assert/strict'
import { test } from 'node:test'
import { priorityOf } from './format.ts'
import { seedIssues } from './seed.ts'
import { overrule } from './types.ts'

test('a person can overrule urgency, and go back', () => {
  const issue = seedIssues().find((i) => i.classification.urgency === 'low')!
  const raised = overrule(issue, 'critical', 'Blocks the ambulance bay', '2026-01-01T00:00:00Z')
  assert.ok(priorityOf(raised).score > priorityOf(issue).score)

  // a second change still remembers what the classifier said
  const again = overrule(raised, 'high', 'Partly cleared', '2026-01-02T00:00:00Z')
  assert.equal(again.classification.overruled?.from, 'low')

  const back = overrule(again, 'low', '', '2026-01-03T00:00:00Z')
  assert.equal(back.classification.urgency, 'low')
  assert.equal(back.classification.overruled, undefined)
})
