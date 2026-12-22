import './setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { NAMES, commitBody, count, price, useSender } from '../src/stats.js';

test('counters go up once per device and send no identifiers', () => {
  localStorage.clear();
  const sent = [];
  useSender(b => sent.push(b));
  assert.equal(count('players'), true);
  assert.equal(count('players'), false);
  assert.equal(count('made_up'), false);
  assert.equal(sent.length, 1);
  const w = sent[0].writes[0].transform;
  assert.match(w.document, /\/stats\/players$/);
  assert.deepEqual(w.fieldTransforms, [{ fieldPath: 'n', increment: { integerValue: '1' } }]);
  assert.deepEqual(Object.keys(sent[0]), ['writes']);
  for (const n of NAMES) assert.ok(commitBody(n).writes[0].transform.document.endsWith('/stats/' + n));
});

test('each device keeps one price', () => {
  localStorage.clear();
  const p = price();
  assert.ok([29, 49].includes(p));
  for (let i = 0; i < 10; i++) assert.equal(price(), p);
});
