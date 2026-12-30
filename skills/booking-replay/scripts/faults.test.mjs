import test from 'node:test';
import assert from 'node:assert/strict';
import { cases, replay } from './replay.mjs';
import { collect } from './example.mjs';

test('detect a consumer that drops page two', () =>
  assert.rejects(replay(cases[0], async (list, q) => {
    await list(q);
    return [];
  }), /last page/));

test('detect loss of filter on a cursor request', () =>
  assert.rejects(replay(cases[0], async (list, q) => {
    const page = await list(q);
    return list({ cursor: page.next_cursor });
  }), /propagation/));

for (const [name, index, breakRows] of [
  ['wall clock subtraction', 1, rows => { rows[0][1] = 90; }],
  ['discarded UTC offset', 2, rows => { rows[1][0] = rows[0][0]; }],
  ['deduplication by slot', 3, rows => { rows.shift(); }],
  ['no-show treated as attendance', 3, rows => { rows[3][2] = 'attended'; }],
  ['grouping by UTC date', 0, rows => { rows[0][3] = rows[0][0].slice(0, 10); }],
]) {
  test('detect ' + name, () => assert.rejects(replay(cases[index], async (list, q) => {
    const rows = await collect(list, q);
    breakRows(rows);
    return rows;
  }), /Missing synthetic row|row count/));
}
