// Star Explorers: sync
// Pure helpers for profiles and syncing. No Firebase here, so all of it is testable.
import {LS} from './data.js';

/** localStorage key for one child's progress; the plain key LS is used when nobody is signed in. */
const profileKey = (uid, pid) => (uid && pid ? `${LS}:${uid}:${pid}` : LS);
/** Remembers on this device which child was playing last, per parent account. */
const activeKey = uid => `${LS}:active:${uid}`;
/** Set while a parent is signed in on this device, so Firebase only loads where it is needed. */
const CLOUD_FLAG = `${LS}:cloud`;

const MAX_PROFILES = 4;
const MAX_NAME = 20;
const cleanName = n => String(n || '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);
const newId = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/**
 * Merge two saves of the same child, for example this device and the cloud.
 * Nothing earned on either side is lost: best stars per stage, every owned item and sticker,
 * the higher coin count, every pet's growth and toys. Settings and what the hero is wearing come from `local`.
 */
function mergeSaves(local, remote) {
  if (!remote) return local || null;
  if (!local) return remote;
  const m = JSON.parse(JSON.stringify(local));
  m.coins = Math.max(local.coins || 0, remote.coins || 0);
  m.stars = { ...(remote.stars || {}) };
  for (const [k, v] of Object.entries(local.stars || {})) m.stars[k] = Math.max(v, m.stars[k] || 0);
  m.own = { ...(remote.own || {}) };
  for (const [c, ids] of Object.entries(local.own || {})) m.own[c] = [...new Set([...(m.own[c] || []), ...ids])];
  m.stickers = [...new Set([...(remote.stickers || []), ...(local.stickers || [])])];
  // Only when a side has pet care, so saves from before it stay exactly as they were.
  if (local.care || remote.care) {
    const a = local.care || {}, b = remote.care || {};
    m.care = {};
    for (const id of new Set([...Object.keys(b), ...Object.keys(a)])) {
      const x = a[id] || {}, y = b[id] || {};
      m.care[id] = { f: Math.max(x.f || 0, y.f || 0), t: [...new Set([...(y.t || []), ...(x.t || [])])] };
    }
  }
  return m;
}

export { CLOUD_FLAG, MAX_NAME, MAX_PROFILES, activeKey, cleanName, mergeSaves, newId, profileKey };
