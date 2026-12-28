import assert from 'node:assert/strict'
import { test } from 'node:test'
import { classifyByRules } from './classify.ts'

test('reads category and urgency from the words', () => {
  const r = classifyByRules('Sparking transformer', 'A live wire is hanging near the shops', 'other')
  assert.equal(r.category, 'electricity')
  assert.equal(r.urgency, 'critical')
})

test('keeps the chosen category and says little when nothing matches', () => {
  const r = classifyByRules('Something odd', 'Please have a look when you can', 'waste')
  assert.equal(r.category, 'waste')
  assert.equal(r.urgency, 'low')
  assert.ok(r.confidence < 0.3)
})

test('a sensitive place raises urgency one step', () => {
  const plain = classifyByRules('Pothole', 'Deep pothole on the lane', 'road')
  const school = classifyByRules('Pothole', 'Deep pothole outside the school', 'road')
  assert.equal(plain.urgency, 'medium')
  assert.equal(school.urgency, 'high')
})

test('matches whole words only', () => {
  assert.equal(classifyByRules('It will remain', 'the domain is binary', 'other').category, 'other')
})
