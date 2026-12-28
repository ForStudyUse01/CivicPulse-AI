import assert from 'node:assert/strict'
import { test } from 'node:test'
import { validateReport } from './validate.ts'

test('an empty report names every field, a full one passes', () => {
  const empty = validateReport({ title: '', description: '  ', category: '', place: '', point: null })
  assert.deepEqual(Object.keys(empty).sort(), ['category', 'description', 'place', 'point', 'title'])
  const full = validateReport({ title: 'Broken lamp', description: 'The lamp has been dark for a week.', category: 'lighting', place: 'Library', point: [1, 2] })
  assert.deepEqual(full, {})
})
