import './setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';

// Inside the Android app: Capacitor says 'android', and the web view has no speechSynthesis.
const native = new Map(), calls = [];
let pressBack;
globalThis.window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'android', Plugins: {
  Preferences: {
    get: async ({ key }) => ({ value: native.get(key) ?? null }),
    set: async ({ key, value }) => { native.set(key, value); },
  },
  AndroidGame: {
    speak: async o => { calls.push(['speak', o.lang, o.text]); return { ok: true }; },
    stop: async () => { calls.push(['stop']); },
    leave: async () => { calls.push(['leave']); },
    addListener: (name, fn) => { if (name === 'back') pressBack = fn; },
  },
} };
const { LS } = await import('../src/data.js');
await import('../src/main.js');
const { S } = await import('../src/state.js');
const ui = await import('../src/ui.js');
const { go } = ui;
const { ACT } = await import('../src/game.js');
const { speak } = await import('../src/audio.js');
const { backupNative, restoreNative } = await import('../src/native.js');
const tick = () => new Promise(r => setTimeout(r, 5));
await tick();

test('questions are spoken by the phone, in the language of the game, and not when sound is off', () => {
  calls.length = 0;
  S.lang = 'he'; speak('שלום');
  S.lang = 'en'; speak('hello');
  S.sound = false; speak('quiet'); S.sound = true;
  assert.deepEqual(calls, [['speak', 'he-IL', 'שלום'], ['speak', 'en-US', 'hello']]);
});

test('back does what the on-screen back button does on every screen, and leaves from home', () => {
  const back = (screen, extra) => { go(screen, extra); pressBack(); return ui.V.screen; };
  assert.equal(back('map'), 'home');
  assert.equal(back('world', { wi: 0 }), 'map');
  assert.equal(back('shop'), 'home');
  assert.equal(back('album'), 'home');
  assert.equal(back('parent'), 'home');
  ACT.grown(); pressBack();
  assert.equal(ui.V.screen, 'home');
  go('world', { wi: 0 }); ACT.stage(0);
  assert.equal(ui.V.screen, 'play');
  calls.length = 0; pressBack();
  assert.equal(ui.V.screen, 'world');
  assert.equal(ui.V.wi, 0);
  assert.deepEqual(calls, [['stop']]);
  ui.V.screen = 'result'; pressBack();
  assert.equal(ui.V.screen, 'world');
  calls.length = 0; go('home'); pressBack();
  assert.equal(ui.V.screen, 'home');
  assert.deepEqual(calls, [['leave']]);
});

test('after the app is swiped away, the newer native save wins over a stale localStorage', async () => {
  backupNative({ coins: 50 }); await tick();
  localStorage.setItem(LS, '{"coins":20}');
  localStorage.setItem(LS + ':at', '1000');
  assert.equal(await restoreNative(), true);
  assert.equal(JSON.parse(localStorage.getItem(LS)).coins, 50);
});

test('a newer localStorage save is never replaced by an older native one', async () => {
  localStorage.setItem(LS, '{"coins":90}');
  localStorage.setItem(LS + ':at', String(Date.now() + 1000));
  assert.equal(await restoreNative(), false);
  assert.equal(JSON.parse(localStorage.getItem(LS)).coins, 90);
});
