import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseRoute } from './router.ts'

test('routes, section anchors and bad addresses', () => {
  assert.equal(parseRoute('').page, 'home')
  assert.equal(parseRoute('#/').page, 'home')
  assert.deepEqual(parseRoute('#vision'), { page: 'home', id: '', anchor: 'vision' })
  assert.equal(parseRoute('#/map').page, 'map')
  assert.deepEqual(parseRoute('#/issue/CP-1001'), { page: 'issue', id: 'CP-1001', anchor: '' })
  assert.equal(parseRoute('#/issue').id, '')
  assert.equal(parseRoute('#/nope').page, 'missing')
  assert.equal(parseRoute('#/map/extra').page, 'missing')
  assert.deepEqual(parseRoute('#/map/CP-1003'), { page: 'map', id: 'CP-1003', anchor: '' })
})
