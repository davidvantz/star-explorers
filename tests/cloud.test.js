import './setup.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeSaves, profileKey, cleanName, MAX_PROFILES } from '../src/sync.js';
import { cloud, useBackend, startCloud, addProfile, renameProfile, removeProfile, openProfile, pushSave, flushSave, deleteAccount, signIn, signOut } from '../src/cloud.js';

test('merging two saves keeps everything earned on either device', () => {
  const local = { coins: 50, stars: { 'jungle-0': 3, 'jungle-1': 1 }, own: { hero: ['fox', 'lion'], pet: [] }, eq: { hero: 'lion' }, stickers: [1], lang: 'he' };
  const remote = { coins: 80, stars: { 'jungle-1': 2, 'ocean-0': 3 }, own: { hero: ['fox', 'tiger'], pet: ['chick'] }, eq: { hero: 'tiger' }, stickers: [2], lang: 'en' };
  const m = mergeSaves(local, remote);
  assert.equal(m.coins, 80);
  assert.deepEqual(m.stars, { 'jungle-0': 3, 'jungle-1': 2, 'ocean-0': 3 });
  assert.deepEqual(m.own.hero.sort(), ['fox', 'lion', 'tiger']);
  assert.deepEqual(m.own.pet, ['chick']);
  assert.deepEqual(m.stickers.sort(), [1, 2]);
  assert.equal(m.eq.hero, 'lion', 'what the hero wears comes from this device');
  assert.equal(m.lang, 'he');
  assert.equal(mergeSaves(null, remote), remote);
  assert.equal(mergeSaves(local, null), local);
  assert.equal(local.coins, 50, 'inputs are not changed');
});

test('names are trimmed and kept short; each child gets its own storage key', () => {
  assert.equal(cleanName('   Noam   the   great  '), 'Noam the great');
  assert.equal(cleanName('x'.repeat(40)).length, 20);
  assert.equal(cleanName('   '), '');
  assert.notEqual(profileKey('u1', 'p1'), profileKey('u1', 'p2'));
  assert.equal(profileKey(null, null), 'star-explorers-v1');
});

/** An in-memory stand-in for Firebase, so the whole flow runs without the network. */
function fakeBackend() {
  const db = { families: {}, saves: {} };
  let authCb = null, user = null;
  return {
    db,
    load: async () => {},
    loaded: () => true,
    onAuth: cb => { authCb = cb; cb(user); },
    signIn: async () => { user = { uid: 'u1', email: 'parent@example.com' }; await authCb(user); },
    signOut: async () => { user = null; await authCb(null); },
    deleteUser: async () => { user = null; },
    getFamily: async uid => db.families[uid] || null,
    setFamily: async (uid, d) => { db.families[uid] = JSON.parse(JSON.stringify(d)); },
    getSave: async (uid, pid) => db.saves[uid + '/' + pid] || null,
    setSave: async (uid, pid, d) => { db.saves[uid + '/' + pid] = d; },
    deleteSave: async (uid, pid) => { delete db.saves[uid + '/' + pid]; },
    deleteFamily: async uid => { delete db.families[uid]; },
  };
}

test('sign in, add children, sync a save, then delete everything', async () => {
  const fb = fakeBackend();
  useBackend(fb);
  await startCloud();
  assert.equal(cloud.status, 'out');
  await signIn();
  await new Promise(r => setTimeout(r, 0));
  assert.equal(cloud.status, 'in');
  assert.equal(cloud.user.uid, 'u1');

  const a = await addProfile('  Noam ', { coins: 10, stars: {}, own: { hero: ['fox'], pet: ['chick'] }, eq: { hero: 'fox' }, care: { chick: { f: 7, t: ['yarn'] } } });
  const b = await addProfile('Naya', { coins: 0, stars: {}, own: { hero: ['fox'] }, eq: { hero: 'fox' } });
  assert.equal(a.name, 'Noam');
  assert.equal(fb.db.families.u1.profiles.length, 2);
  for (let i = 2; i < MAX_PROFILES; i++) await addProfile('Kid' + i, {});
  assert.equal(await addProfile('One too many', {}), null);
  assert.equal(await addProfile('   ', {}), null);

  await renameProfile(b.id, 'Naya B');
  assert.equal(fb.db.families.u1.profiles.find(p => p.id === b.id).name, 'Naya B');

  // This device played offline: its copy merges with the cloud copy when the profile opens.
  const merged = await openProfile(a.id, { coins: 25, stars: { 'jungle-3': 2 }, own: { hero: ['fox', 'lion'] }, eq: { hero: 'lion' } });
  assert.equal(cloud.active, a.id);
  assert.equal(merged.coins, 25);
  assert.deepEqual(merged.care, { chick: { f: 7, t: ['yarn'] } }, 'pet growth follows the child to this device');
  assert.deepEqual(merged.own.hero.sort(), ['fox', 'lion']);

  pushSave({ ...merged, coins: 40 }, 10_000);
  await flushSave();
  assert.equal(JSON.parse(fb.db.saves['u1/' + a.id].save).coins, 40);
  assert.equal(fb.db.families.u1.profiles.find(p => p.id === a.id).hero, 'lion', 'profile picker shows the new hero');

  await removeProfile(b.id);
  assert.ok(!fb.db.saves['u1/' + b.id]);
  assert.equal(fb.db.families.u1.profiles.length, MAX_PROFILES - 1);

  assert.equal(await deleteAccount(), true);
  assert.deepEqual(fb.db.families, {});
  assert.deepEqual(fb.db.saves, {});
});

test('sign-out clears the signed-in state', async () => {
  await signIn();
  await new Promise(r => setTimeout(r, 0));
  assert.equal(cloud.status, 'in');
  await signOut();
  assert.equal(cloud.status, 'out');
  assert.equal(cloud.user, null);
  assert.equal(cloud.active, null);
});
