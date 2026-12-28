import assert from 'node:assert/strict'
import { test } from 'node:test'
import { priorityScore, type Report } from './priority.ts'

const base: Report = { id: 'a', title: '', severity: 3, affected: 10, ageDays: 2, vulnerable: false }

test('a dangerous fault outranks a popular minor one', () => {
  assert.ok(priorityScore({ ...base, severity: 5, affected: 3 }, false) > priorityScore({ ...base, severity: 2, affected: 200 }, false))
})

test('the vulnerable-place weighting applies only when switched on', () => {
  const school = { ...base, vulnerable: true }
  assert.ok(priorityScore(school, true) > priorityScore(base, true))
  assert.equal(priorityScore(school, false), priorityScore(base, false))
})

test('waiting stops adding after 30 days', () => {
  assert.equal(priorityScore({ ...base, ageDays: 30 }, false), priorityScore({ ...base, ageDays: 300 }, false))
})
