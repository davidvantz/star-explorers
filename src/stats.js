// Anonymous demand-test counters (DAV-584).
// Each counter goes up by one, at most once per device. Nothing that identifies a child, a parent or a device
// is sent: no IDs, no cookies, no names. Counts are kept in Firestore under stats/{name}, see firestore.rules.
import {LS} from './data.js';
import {APP} from './platform.js';

const PROJECT = 'star-explorers';
const KEY = 'AIzaSyCW_oTDPJ9COJb84T9vJ8B_X-d9snRlEnc';
const URL = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents:commit?key=${KEY}`;
/** Counter names firestore.rules accepts. */
const NAMES = ['players', 'reached', 'seen_29', 'seen_49', 'want_29', 'want_49'];
const PRICES = [29, 49];
const DONE = `${LS}:counted`;
const PRICE = `${LS}:price`;

// Only the live site counts, so local testing and previews don't add to the numbers.
let send = (body) => {
  if (typeof location === 'undefined' || location.hostname !== 'davidvantz.github.io') return;
  fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true })
    .catch(() => {});
};
/** For tests: replace the sender. */
const useSender = (fn) => { send = fn; };

const read = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode: count again next time */ } };

/** The Firestore commit that adds 1 to stats/{name}. */
function commitBody(name) {
  return { writes: [{ transform: {
    document: `projects/${PROJECT}/databases/(default)/documents/stats/${name}`,
    fieldTransforms: [{ fieldPath: 'n', increment: { integerValue: '1' } }],
  } }] };
}

/** Add 1 to a counter, once per device. */
function count(name) {
  if (APP || !NAMES.includes(name)) return false;
  let done = [];
  try { done = JSON.parse(read(DONE) || '[]'); } catch (e) { done = []; }
  if (done.includes(name)) return false;
  done.push(name);
  write(DONE, JSON.stringify(done));
  send(commitBody(name));
  return true;
}

/** The price this device is shown: picked at random once, then kept. */
function price() {
  const p = +read(PRICE);
  if (PRICES.includes(p)) return p;
  const n = PRICES[Math.floor(Math.random() * PRICES.length)];
  write(PRICE, String(n));
  return n;
}

export { NAMES, commitBody, count, price, useSender };
