import './setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';

const native = new Map();
let broken = false;
globalThis.window.Capacitor = { isNativePlatform: () => true, Plugins: { Preferences: {
  get: ({ key }) => broken ? new Promise(() => {}) : Promise.resolve({ value: native.get(key) ?? null }),
  set: ({ key, value }) => { native.set(key, value); return Promise.resolve(); },
} } };
const { LS } = await import('../src/data.js');
const { backupNative, restoreNative } = await import('../src/native.js');

test('a failed native read never overwrites the native copy', async () => {
  native.set(LS, '{"coins":7}');
  broken = true;
  assert.equal(await restoreNative(20), false);
  backupNative({ coins: 100 });
  assert.equal(native.get(LS), '{"coins":7}');
  broken = false;
});

test('a wiped localStorage is restored, an existing one is kept', async () => {
  localStorage.clear();
  assert.equal(await restoreNative(), true);
  assert.equal(JSON.parse(localStorage.getItem(LS)).coins, 7);
  localStorage.setItem(LS, '{"coins":9}');
  assert.equal(await restoreNative(), false);
  assert.equal(localStorage.getItem(LS), '{"coins":9}');
  backupNative({ coins: 9 });
  assert.equal(native.get(LS), '{"coins":9}');
});

test('pet growth survives a wiped localStorage in the app', async () => {
  const state = await import('../src/state.js');
  const { feed, hearts } = await import('../src/pet.js');
  state.load({ coins: 50, own: { hero: ['fox'], pet: ['chick'] }, eq: { hero: 'fox', pet: 'chick' } });
  assert.equal(feed('chick', 'fruit'), 'ok');
  backupNative(state.S);
  localStorage.clear();
  assert.equal(await restoreNative(), true);
  state.load({});
  assert.equal(hearts('chick'), 2);
});
