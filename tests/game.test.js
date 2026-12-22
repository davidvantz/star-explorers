import './setup.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORLDS, SHOP, STK, NSTK, KIND_IC, MULTI, needStars, stageVal, PRACTICE } from '../src/data.js';
import { S, load, WELCOME, isNew, totalStars } from '../src/state.js';
import { t } from '../src/i18n.js';
import { GEN, freshQ, ansOf } from '../src/questions.js';
import { G, ACT, startStage, finish, ansCoins } from '../src/game.js';
import { R, V } from '../src/ui.js';

const LANGS = ['en', 'he'];
const quizStages = () => WORLDS.flatMap((w, wi) => w.stages.map((st, si) => ({ w, wi, st, si })))
  .filter(({ st }) => st.k !== 'memory' && st.k !== 'simon');
const strip = h => String(h).replace(/<[^>]+>/g, '').trim();

test('every stage has a label, an icon and a sticker', () => {
  load({ coins: 0 });
  for (const lang of LANGS) {
    S.lang = lang;
    for (const w of WORLDS) for (const st of w.stages) {
      assert.equal(typeof t('k_' + (st.l || st.k)), 'string', `${lang} label ${st.k}`);
      assert.ok(KIND_IC[st.k], `icon ${st.k}`);
      assert.ok(STK[w.id][st.id], `sticker ${w.id} ${st.id}`);
    }
  }
  assert.equal(NSTK, 81);
});

test('every question has exactly one right answer and no broken text', () => {
  load({ coins: 0 });
  for (const lang of LANGS) {
    S.lang = lang;
    for (const { st } of quizStages()) for (let i = 0; i < 150; i++) {
      const q = GEN[st.k](st.a, st.b);
      const text = q.q + q.vis + q.opts.map(o => o.h).join('');
      assert.ok(!/undefined|NaN/.test(text), `${lang} ${st.k}: ${q.q}`);
      if (q.spell) { assert.equal(q.opts.length, q.spell.length + 1); continue; }
      assert.equal(q.opts.filter(o => o.ok).length, 1, `${lang} ${st.k}`);
      if (st.k !== 'odd') assert.equal(new Set(q.opts.map(o => o.h)).size, q.opts.length, `${lang} ${st.k} duplicate options`);
    }
  }
});

test('no question shows its answer in the picture or the prompt', () => {
  load({ coins: 0 });
  for (const lang of LANGS) {
    S.lang = lang;
    for (const { w, st } of quizStages()) {
      if (st.k === 'gone') continue; // shows the items first on purpose
      let shown = 0;
      const n = 150;
      for (let i = 0; i < n; i++) {
        const q = GEN[st.k](st.a, st.b);
        if (q.spell) continue;
        const a = String(q.opts.find(o => o.ok).h), at = strip(a);
        const wrongShown = q.opts.filter(o => !o.ok).some(o => q.vis.includes(String(o.h)));
        // Answers with markup (shapes, clocks) are compared as markup; plain answers only against visible text,
        // so a number like 3 is not "found" inside an attribute such as max-width:340px.
        const inVis = a.includes('<') ? q.vis.includes(a) : Boolean(at) && strip(q.vis).split(/\s+/).includes(at);
        const inPrompt = at && q.q.split(/[\s?.!,:]+/).includes(at);
        if ((inVis && !wrongShown) || inPrompt) shown++;
      }
      assert.ok(shown <= n * 0.2, `${lang} ${w.id} ${st.k}: answer visible in ${shown}/${n}`);
    }
  }
});

test('questions inside a stage do not repeat', () => {
  load({ coins: 0 });
  for (const lang of LANGS) {
    S.lang = lang;
    for (const { wi, si, st } of quizStages()) {
      startStage(wi, si);
      const seen = [ansOf(G.q) + '|' + G.q.vis];
      for (let i = 1; i < 6; i++) { const q = freshQ(); seen.push(ansOf(q) + '|' + q.vis); }
      assert.equal(new Set(seen).size, 6, `${lang} ${st.k}`);
    }
  }
});

test('stages with few answers still give 6 different right answers', () => {
  load({ coins: 0 });
  const want = [['jungle', 'count', 5], ['space', 'sides'], ['nature', 'home'], ['nature', 'legs']];
  for (const lang of LANGS) {
    S.lang = lang;
    for (const [wid, k, a] of want) {
      const wi = WORLDS.findIndex(w => w.id === wid);
      const si = WORLDS[wi].stages.findIndex(st => st.k === k && (a === undefined || st.a === a));
      for (let run = 0; run < 20; run++) {
        startStage(wi, si);
        const ans = [ansOf(G.q)];
        for (let i = 1; i < 6; i++) ans.push(ansOf(freshQ()));
        assert.equal(new Set(ans).size, 6, `${lang} ${wid} ${k}: ${ans}`);
      }
    }
  }
});

test('Little explorer level asks easier versions of the hardest stages', () => {
  load({ coins: 0 });
  const wi = WORLDS.findIndex(w => w.id === 'jungle'), ci = WORLDS.findIndex(w => w.id === 'clock');
  const idx = (w, k, a) => WORLDS[w].stages.findIndex(st => st.k === k && (a === undefined || st.a === a));
  for (const lang of LANGS) {
    S.lang = lang;
    S.easy = true;
    for (let r = 0; r < 30; r++) {
      startStage(wi, idx(wi, 'calc100')); assert.equal(G.k, 'calc20');
      assert.ok(+ansOf(G.q) <= 20);
      startStage(wi, idx(wi, 'times')); assert.ok(+ansOf(G.q) <= 12, 'times easy');
      startStage(wi, idx(wi, 'skip')); assert.ok(+ansOf(G.q) <= 25, 'skip easy');
      startStage(ci, idx(ci, 'clockread', 4)); assert.match(ansOf(G.q), /:(00|30)</);
    }
    S.easy = false;
    startStage(wi, idx(wi, 'calc100')); assert.equal(G.k, 'calc100');
  }
});

test('coins: practice stages pay nothing, wrong tries pay nothing, replays pay less', () => {
  load({ coins: 0 });
  S.stars = {};
  startStage(0, PRACTICE - 1); G.qMissed = false;
  assert.equal(ansCoins(), 0, 'practice stage');
  startStage(0, PRACTICE); G.qMissed = false;
  const full = ansCoins();
  assert.equal(full, stageVal(0, PRACTICE));
  G.qMissed = true;
  assert.equal(ansCoins(), 0, 'after a wrong try');
  G.qMissed = false; G.replay = true;
  assert.ok(ansCoins() < full, 'replay pays less');
  startStage(1, 0); G.miss = 0; finish();
  assert.equal(V.res.earn, 0);
  assert.equal(V.res.practice, true);
  assert.ok(V.res.sticker, 'practice stage still gives a sticker');
});

test('new players get welcome coins, saved players keep theirs', () => {
  localStorage.removeItem('star-explorers-v1');
  load({});
  assert.equal(isNew, true);
  assert.equal(S.coins, WELCOME);
  S.coins = 7; localStorage.setItem('star-explorers-v1', JSON.stringify(S));
  load({});
  assert.equal(isNew, false);
  assert.equal(S.coins, 7);
  localStorage.removeItem('star-explorers-v1');
});

test('old saves gain the new shop categories', () => {
  load({ coins: 10, own: { hero: ['fox', 'tiger'], pet: ['chick'], hat: [], scene: ['meadow'] }, eq: { hero: 'tiger', pet: 'chick', hat: '', scene: 'meadow' } });
  assert.ok(Array.isArray(S.eq.decor));
  for (const c in SHOP) assert.ok(Array.isArray(S.own[c]), c);
  R.home();
});

test('shop: ids are unique, room is capped, legendary items need stars, egg and deal work', () => {
  for (const c in SHOP) assert.equal(new Set(SHOP[c].map(x => x[0])).size, SHOP[c].length, c);
  load({ coins: 50000 });
  S.lang = 'en';
  ACT.tab('decor');
  for (const it of SHOP.decor.slice(0, 8)) ACT.buy(it[0]);
  assert.equal(S.eq.decor.length, MULTI.decor);
  ACT.tab('hero');
  const legend = SHOP.hero.find(it => needStars(it) > totalStars());
  ACT.buy(legend[0]);
  assert.ok(!S.own.hero.includes(legend[0]), 'legendary bought without stars');
  const before = S.coins;
  ACT.egg();
  assert.equal(V.screen, 'egg');
  assert.ok(S.coins < before);
  ACT.deal();
  R.shop();
});

test('grown-ups area needs the right answer, and erasing needs a hold', () => {
  load({ coins: 500 });
  ACT.grown();
  assert.equal(V.screen, 'gate');
  ACT.gateans(V.gq.ans + 1);
  assert.equal(V.screen, 'home');
  assert.equal(S.coins, 500, 'wrong answer erased nothing');
  ACT.grown();
  ACT.gateans(V.gq.ans);
  assert.equal(V.screen, 'parent');
  ACT.erase();
  assert.equal(V.screen, 'gate');
  assert.equal(V.step, 'hold');
  assert.equal(V.next, 'erase');
});

test('every drawing belongs to a real shop item and renders as an SVG', async () => {
  const { DRAW, MAP, artFor } = await import('../src/art.js');
  for (const cat in MAP) for (const id in MAP[cat]) {
    assert.ok(SHOP[cat].some(it => it[0] === id), `${cat}/${id} is not in the shop`);
    assert.ok(DRAW[MAP[cat][id]], `${cat}/${id} has no drawing`);
    const s = artFor(cat, id);
    assert.match(s, /^<svg class="art" viewBox="0 0 100 100"[^>]*>[\s\S]*<\/svg>$/);
    assert.ok(!/undefined|NaN/.test(s), `${cat}/${id}`);
  }
});

test('question pictures: each emoji maps to its own drawing, and drawings keep options distinct', async () => {
  const { DRAW, EMOJI, artify } = await import('../src/art.js');
  const names = Object.values(EMOJI);
  assert.equal(new Set(names).size, names.length, 'two emoji share one drawing');
  for (const [e, n] of Object.entries(EMOJI)) assert.ok(DRAW[n], `${e} -> ${n} missing`);
  // drawn options must still differ once their emoji become SVG (ignoring the unique clip-path ids)
  const norm = h => artify(h).replace(/\bh\d+\b/g, 'h');
  load({ coins: 0 });
  for (const lang of LANGS) {
    S.lang = lang;
    for (const { st } of quizStages()) for (let i = 0; i < 60; i++) {
      const q = GEN[st.k](st.a, st.b);
      if (q.spell || st.k === 'odd') continue;
      assert.equal(new Set(q.opts.map(o => norm(o.h))).size, q.opts.length, `${lang} ${st.k}`);
    }
  }
});
