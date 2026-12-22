import './setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';

// Inside the iPhone/Android app Capacitor adds window.Capacitor.
globalThis.window.Capacitor = { isNativePlatform: () => true };
const { APP } = await import('../src/platform.js');
const { count, useSender } = await import('../src/stats.js');

test('the app build sends no counts', () => {
  assert.equal(APP, true);
  const sent = [];
  useSender(b => sent.push(b));
  assert.equal(count('players'), false);
  assert.equal(sent.length, 0);
});
