'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { findClashes } = require('../src/findClashes');

// Times are minutes since midnight (09:00 = 540), as in src/clash.js.
const session = (id, room, day, start, end) => ({ id, room, day, start, end });

test('1. no sessions returns an empty list', () => {
  assert.deepEqual(findClashes([]), []);
});

test('2. two overlapping sessions in the same room give exactly one pair', () => {
  const a = session('A', 'R101', 'Mon', 540, 630); // 09:00-10:30
  const b = session('B', 'R101', 'Mon', 600, 660); // 10:00-11:00

  const result = findClashes([a, b]);

  assert.equal(result.length, 1);
  assert.deepEqual(result[0], [a, b]);
});

test('3. back-to-back sessions (09:00-10:00 and 10:00-11:00) give no pair', () => {
  const a = session('A', 'R101', 'Mon', 540, 600); // 09:00-10:00
  const b = session('B', 'R101', 'Mon', 600, 660); // 10:00-11:00

  assert.deepEqual(findClashes([a, b]), []);
});

test('4. each clashing pair appears only once (A-B, not also B-A)', () => {
  const a = session('A', 'R101', 'Mon', 540, 660); // 09:00-11:00
  const b = session('B', 'R101', 'Mon', 600, 720); // 10:00-12:00
  const c = session('C', 'R101', 'Mon', 630, 690); // 10:30-11:30

  const result = findClashes([a, b, c]);
  const keys = result.map(([x, y]) => [x.id, y.id].sort().join('-'));

  // A, B and C all overlap: 3 unordered pairs, each reported once.
  assert.equal(result.length, 3);
  assert.equal(new Set(keys).size, keys.length, `duplicate pair in ${keys}`);
  assert.deepEqual(keys.sort(), ['A-B', 'A-C', 'B-C']);
});
