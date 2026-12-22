import assert from 'node:assert/strict'
import { test } from 'node:test'
import { destinations } from './content.ts'
import { PAIRS, SEGMENTS, point, slice, spans } from './wheel.ts'

test('segments and pairs cover the full circle without gaps', () => {
  for (const count of [SEGMENTS, PAIRS]) {
    const all = spans(count)
    assert.equal(all.length, count)
    assert.equal(all[0].start, 0)
    assert.equal(all[count - 1].end, 360)
    for (let i = 1; i < count; i++) assert.equal(all[i].start, all[i - 1].end)
  }
})

test('each pair is exactly two segments, and has a destination', () => {
  const segments = spans(SEGMENTS)
  spans(PAIRS).forEach((pair, i) => {
    assert.equal(pair.start, segments[i * 2].start)
    assert.equal(pair.end, segments[i * 2 + 1].end)
  })
  assert.equal(destinations.length, PAIRS)
})

test('angles run clockwise from the top', () => {
  assert.equal(point(100, 0).map(Math.round).join(), '0,-100')
  assert.equal(point(100, 90).map(Math.round).join(), '100,0')
  assert.doesNotMatch(slice(40, 100, { start: 0, end: 60 }, 1), /NaN|undefined/)
})
