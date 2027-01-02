import './setup.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LS, SHOP, stageVal } from '../src/data.js';
import { S, WELCOME, load, save } from '../src/state.js';
import { T } from '../src/i18n.js';
import { DRAW, petPic } from '../src/art.js';
import { FOOD, FULL, GROW, TOYS, careOf, hearts, stageAt, stageOf } from '../src/pet.js';
import { mergeSaves } from '../src/sync.js';
import { ACT } from '../src/game.js';
import { R, V, go } from '../src/ui.js';

const withPet = (coins, extra = {}) => { load({ coins, own: { hero: ['fox'], pet: ['chick', 'puppy'] }, eq: { hero: 'fox', pet: 'chick' }, ...extra }); S.lang = 'en'; go('pet'); };
/** Draw a screen and return its markup. */
const html = screen => {
  const box = { innerHTML: '' }, was = document.getElementById;
  document.getElementById = id => (id === 'app' ? box : was(id));
  try { R[screen](); } finally { document.getElementById = was; }
  return box.innerHTML;
};

test('a save from before pet care loads with everything as it was', () => {
  const old = { lang: 'he', coins: 77, stars: { 'jungle-0': 3 }, own: { hero: ['fox', 'lion'], pet: ['chick'], hat: [], ride: [], toy: [], fx: [], decor: [], scene: ['meadow'] }, eq: { hero: 'lion', pet: 'chick', hat: '', ride: '', toy: '', fx: '', decor: [], scene: 'meadow' }, stickers: [], sound: false, easy: true, offer: 'no' };
  load(JSON.parse(JSON.stringify(old)));
  const { care, ...rest } = JSON.parse(JSON.stringify(S));
  assert.deepEqual(rest, old);
  assert.deepEqual(care, {});
  assert.equal(stageOf('chick'), 0);
  assert.equal(petPic(SHOP.pet[0], 0).replace(/h\d+/g, ''), DRAW.chick().replace(/h\d+/g, ''), 'a new pet looks as it always did');
  load({ coins: 5, care: 'broken' });
  assert.deepEqual(S.care, {});
});

test('food costs coins, gives hearts and makes only that pet grow', () => {
  withPet(100);
  ACT.feed('cake');
  assert.equal(S.coins, 60);
  assert.equal(hearts('chick'), 4);
  assert.equal(stageOf('chick'), 0);
  ACT.feed('biscuit');
  assert.equal(stageOf('chick'), 1);
  assert.match(V.msg, /grew/);
  assert.equal(hearts('puppy'), 0);
  ACT.carepet('puppy');
  ACT.feed('fruit');
  assert.equal(hearts('puppy'), 2);
  assert.equal(hearts('chick'), 5);
});

test('a toy is paid for once per pet and then is free to play with', () => {
  withPet(100);
  ACT.toy('yarn');
  assert.equal(S.coins, 70);
  assert.equal(hearts('chick'), 3);
  ACT.toy('yarn');
  assert.equal(S.coins, 70);
  assert.equal(hearts('chick'), 3);
  assert.deepEqual(careOf('puppy').t, []);
});

test('coins are never taken for nothing: too poor, too big or fully grown', () => {
  withPet(9);
  ACT.feed('biscuit');
  assert.equal(S.coins, 9);
  assert.equal(hearts('chick'), 0);
  ACT.toy('bed');
  assert.equal(S.coins, 9);
  withPet(500, { care: { chick: { f: FULL - 1, t: [] } } });
  ACT.feed('cake');
  assert.equal(S.coins, 500);
  ACT.feed('biscuit');
  assert.equal(S.coins, 490);
  assert.equal(stageOf('chick'), GROW.length - 1);
  for (const f of FOOD) ACT.feed(f[0]);
  assert.equal(S.coins, 490);
  ACT.feed('nothing-like-this-is-sold');
});

test('pet care needs a pet, and never gives coins', () => {
  load({ coins: 50 });
  S.lang = 'en';
  ACT.care();
  assert.equal(V.screen, 'shop');
  assert.equal(V.tab, 'pet');
  ACT.feed('biscuit'); ACT.toy('yarn'); ACT.carepet('chick');
  assert.equal(S.coins, 50);
  assert.equal(S.eq.pet, '');
  withPet(300);
  let last = S.coins;
  for (const [a, v] of [['feed', 'biscuit'], ['toy', 'duck'], ['toy', 'duck'], ['feed', 'cake']]) { ACT[a](v); assert.ok(S.coins <= last); last = S.coins; }
});

test('time away changes nothing', () => {
  withPet(200);
  ACT.feed('cake'); ACT.toy('yarn');
  const before = JSON.stringify(S.care), real = Date.now;
  Date.now = () => real() + 400 * 864e5;
  try { load({}); assert.equal(JSON.stringify(S.care), before); assert.equal(stageOf('chick'), 1); } finally { Date.now = real; localStorage.removeItem(LS); }
});

test('growth is saved on the device and merged between devices without loss', () => {
  localStorage.removeItem(LS);
  withPet(200);
  ACT.feed('fruit');
  load({});
  assert.equal(hearts('chick'), 2);
  localStorage.removeItem(LS);
  const local = { coins: 1, care: { chick: { f: 6, t: ['yarn'] }, puppy: { f: 1, t: [] } } };
  const remote = { coins: 2, care: { chick: { f: 2, t: ['bed'] }, owl: { f: 9, t: [] } } };
  const m = mergeSaves(local, remote);
  assert.equal(m.care.chick.f, 6);
  assert.deepEqual(m.care.chick.t.sort(), ['bed', 'yarn']);
  assert.deepEqual([m.care.puppy.f, m.care.owl.f], [1, 9]);
  assert.deepEqual(remote.care.chick, { f: 2, t: ['bed'] }, 'inputs are not changed');
  assert.deepEqual(mergeSaves({ coins: 1 }, remote).care.owl, { f: 9, t: [] }, 'an older save on this device keeps the cloud growth');
  assert.equal('care' in mergeSaves({ coins: 1 }, { coins: 2 }), false);
  assert.equal(hearts('chick', { care: { chick: { f: 999, t: ['yarn'] } } }), FULL);
});

test('prices: a fair rate, and a first growth within the welcome coins', () => {
  for (const x of [...FOOD, ...TOYS]) assert.equal(x[2], x[3] * 10, x[0]);
  assert.ok(SHOP.pet[0][2] + GROW[1] * 10 <= WELCOME, 'first pet and its first growth fit the welcome coins');
  assert.ok(FOOD[0][2] <= 6 * Math.ceil(stageVal(0, 3) / 3), 'replaying the first paying stage buys a snack');
  assert.ok(stageAt(GROW[3] - 1) === 2 && stageAt(GROW[3]) === 3);
});

test('the care screen draws every pet at every stage in both languages', () => {
  for (const k of Object.keys(T.en)) assert.ok(k in T.he, `Hebrew is missing ${k}`);
  for (const lang of ['en', 'he']) for (const p of SHOP.pet) for (const f of GROW) {
    load({ coins: 20, own: { hero: ['fox'], pet: [p[0]] }, eq: { hero: 'fox', pet: p[0] }, care: { [p[0]]: { f, t: ['yarn'] } } });
    S.lang = lang;
    go('pet');
    const h = html('pet');
    assert.ok(!/undefined|NaN/.test(h), `${lang} ${p[0]} ${f}`);
    assert.equal((h.match(/<svg/g) || []).length, (h.match(/<\/svg>/g) || []).length);
  }
  const looks = GROW.map((_, i) => petPic(SHOP.pet[1], i).replace(/h\d+/g, ''));
  assert.equal(new Set(looks).size, GROW.length, 'each stage looks different');
  assert.match(html('home'), /class="pet g3"/, 'the grown pet stands beside the hero');
});
