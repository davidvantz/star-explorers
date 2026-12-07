// Star Explorers: cloud
// Google sign-in and cloud saves with Firebase. The game works fully without this module:
// Firebase loads only when a grown-up opens the parent area, or on a device that signed in before.
//
// Data in Firestore (each parent can only reach their own; see firestore.rules):
//   families/{uid}                 { profiles: [{ id, name, hero }], updatedAt }
//   families/{uid}/profiles/{pid}  { save: "<game progress as JSON>", updatedAt }

import {CLOUD_FLAG, MAX_PROFILES, activeKey, cleanName, mergeSaves, newId} from './sync.js';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCW_oTDPJ9COJb84T9vJ8B_X-d9snRlEnc',
  authDomain: 'star-explorers.firebaseapp.com',
  projectId: 'star-explorers',
  storageBucket: 'star-explorers.firebasestorage.app',
  messagingSenderId: '300249699716',
  appId: '1:300249699716:web:b7c19e0af9e3a4c3d4f9d1',
};
const SDK = 'https://www.gstatic.com/firebasejs/11.0.2/';
// OAuth web client of the Firebase project (Authentication > Sign-in method > Google > Web SDK configuration).
// With it, sign-in uses Google's own button and hands Firebase a token. That works in phone browsers that
// block cross-site storage, where Firebase's popup/redirect fails with "missing initial state".
const GOOGLE_CLIENT_ID = '300249699716-vd6uhri6ig6d8nvvqeiag1f6kko7rbuk.apps.googleusercontent.com';
const GIS = 'https://accounts.google.com/gsi/client';

let gisLoad = null, gisReady = false, gisDone = null;
/** Load Google Identity Services once. */
function loadGis() {
  if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve();
  return gisLoad = gisLoad || new Promise((ok, no) => {
    const sc = document.createElement('script');
    sc.src = GIS; sc.async = true;
    sc.onload = () => ok();
    sc.onerror = () => { gisLoad = null; no(new Error('gis')); };
    document.head.appendChild(sc);
  });
}

/** The real backend: Firebase Auth + Firestore, loaded from Google's CDN on first use. */
function firebaseBackend() {
  let fb = null;
  const load = async () => {
    if (fb) return fb;
    const [app, auth, fs] = await Promise.all([
      import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')]);
    const a = app.initializeApp(FIREBASE_CONFIG);
    fb = { auth, fs, au: auth.getAuth(a), db: fs.getFirestore(a) };
    return fb;
  };
  const fam = uid => fb.fs.doc(fb.db, 'families', uid);
  const prof = (uid, pid) => fb.fs.doc(fb.db, 'families', uid, 'profiles', pid);
  return {
    load,
    loaded: () => !!fb,
    onAuth: cb => fb.auth.onAuthStateChanged(fb.au, u => cb(u ? { uid: u.uid, email: u.email, name: u.displayName } : null)),
    // Fallback when Google's button can't load: Firebase popup (fine on most computers).
    signIn: () => fb.auth.signInWithPopup(fb.au, new fb.auth.GoogleAuthProvider()),
    hasButton: () => !!GOOGLE_CLIENT_ID,
    /** Draw Google's sign-in button into `el`; `done(err)` runs after Firebase accepts (or rejects) the token. */
    mountButton: async (el, lang, done) => {
      await loadGis();
      const id = window.google.accounts.id;
      if (!gisReady) {
        id.initialize({
          client_id: GOOGLE_CLIENT_ID, ux_mode: 'popup', use_fedcm_for_button: true,
          callback: r => fb.auth.signInWithCredential(fb.au, fb.auth.GoogleAuthProvider.credential(r.credential))
            .then(() => gisDone && gisDone(), e => gisDone && gisDone(e)),
        });
        gisReady = true;
      }
      gisDone = done;
      id.renderButton(el, { theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with', locale: lang });
    },
    signOut: () => fb.auth.signOut(fb.au),
    deleteUser: async () => {
      try { await fb.auth.deleteUser(fb.au.currentUser); }
      catch (e) {
        // Google asks for a fresh sign-in before deleting an account that signed in long ago.
        if (e && e.code === 'auth/requires-recent-login' && !GOOGLE_CLIENT_ID) {
          await fb.auth.reauthenticateWithPopup(fb.au.currentUser, new fb.auth.GoogleAuthProvider());
          await fb.auth.deleteUser(fb.au.currentUser);
        } else throw e;
      }
    },
    getFamily: async uid => { const s = await fb.fs.getDoc(fam(uid)); return s.exists() ? s.data() : null; },
    setFamily: (uid, data) => fb.fs.setDoc(fam(uid), data),
    getSave: async (uid, pid) => { const s = await fb.fs.getDoc(prof(uid, pid)); return s.exists() ? s.data() : null; },
    setSave: (uid, pid, data) => fb.fs.setDoc(prof(uid, pid), data),
    deleteSave: (uid, pid) => fb.fs.deleteDoc(prof(uid, pid)),
    deleteFamily: uid => fb.fs.deleteDoc(fam(uid)),
  };
}

let backend = null;
const listeners = [];
/** What the screens show. `status`: 'off' (not loaded), 'loading', 'out' (signed out), 'in' (signed in). */
const cloud = { status: 'off', user: null, profiles: [], active: null, error: '' };
const notify = () => listeners.forEach(f => { try { f(cloud); } catch (e) { /* a screen failing must not stop sync */ } });
const ls = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* storage full or blocked */ } },
  del: k => { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
};
const fail = (e, what) => { cloud.error = what + (e && e.code ? ` (${e.code})` : ''); notify(); };

function useBackend(b) { backend = b; }
function onCloud(fn) { listeners.push(fn); }
/** True when this device signed in before, so the game should reconnect on start. */
const wasSignedIn = () => ls.get(CLOUD_FLAG) === '1';

/** Load Firebase and start listening for the signed-in parent. Safe to call more than once. */
async function startCloud() {
  if (cloud.status !== 'off') return;
  backend = backend || firebaseBackend();
  cloud.status = 'loading'; cloud.error = ''; notify();
  try { await backend.load(); }
  catch (e) { cloud.status = 'off'; return fail(e, 'Could not reach Google. Check the internet connection.'); }
  backend.onAuth(async u => {
    cloud.user = u;
    if (!u) { cloud.status = 'out'; cloud.profiles = []; cloud.active = null; ls.del(CLOUD_FLAG); return notify(); }
    ls.set(CLOUD_FLAG, '1');
    try {
      const f = await backend.getFamily(u.uid);
      cloud.profiles = (f && f.profiles) || [];
    } catch (e) { cloud.profiles = []; fail(e, 'Could not load the children\'s profiles.'); }
    const last = ls.get(activeKey(u.uid));
    cloud.active = cloud.profiles.some(p => p.id === last) ? last : null;
    cloud.status = 'in';
    notify();
  });
}

async function signIn() {
  if (!backend || !backend.loaded()) return fail(null, 'Still connecting to Google. Try again in a moment.');
  cloud.error = '';
  try { await backend.signIn(); }
  catch (e) {
    if (e && (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request')) return;
    fail(e, e && e.code === 'auth/popup-blocked' ? 'The sign-in window was blocked. Allow pop-ups for this site and try again.' : 'Sign-in did not work.');
  }
}
/** True when the sign-in screen should show Google's own button instead of ours. */
const googleButton = () => !!(backend && backend.hasButton && backend.hasButton());
let buttonFailed = false;
/** Put Google's button into `el`. If it can't load, fall back to our button (Firebase popup). */
async function mountSignIn(el, lang) {
  if (!el || !googleButton() || buttonFailed) return;
  try {
    await backend.mountButton(el, lang, e => {
      if (e) fail(e, 'Sign-in did not work.');
    });
  } catch (e) { buttonFailed = true; notify(); }
}
const useOwnButton = () => !googleButton() || buttonFailed;

async function signOut() {
  try { await backend.signOut(); } catch (e) { fail(e, 'Sign-out did not work.'); }
}

const saveFamily = () => backend.setFamily(cloud.user.uid, { profiles: cloud.profiles, updatedAt: Date.now() });

/** Add a child. `save` is the progress to start from (this device's progress, or a fresh game). */
async function addProfile(name, save) {
  const n = cleanName(name);
  if (!n || cloud.profiles.length >= MAX_PROFILES) return null;
  const p = { id: newId(), name: n, hero: (save && save.eq && save.eq.hero) || 'fox' };
  cloud.profiles = [...cloud.profiles, p];
  try {
    await saveFamily();
    await backend.setSave(cloud.user.uid, p.id, { save: JSON.stringify(save), updatedAt: Date.now() });
  } catch (e) { fail(e, 'Could not save the new profile.'); }
  notify();
  return p;
}
async function renameProfile(pid, name) {
  const n = cleanName(name);
  if (!n) return;
  cloud.profiles = cloud.profiles.map(p => (p.id === pid ? { ...p, name: n } : p));
  try { await saveFamily(); } catch (e) { fail(e, 'Could not rename the profile.'); }
  notify();
}
async function removeProfile(pid, removeLocal) {
  cloud.profiles = cloud.profiles.filter(p => p.id !== pid);
  if (cloud.active === pid) cloud.active = null;
  try { await saveFamily(); await backend.deleteSave(cloud.user.uid, pid); } catch (e) { fail(e, 'Could not delete the profile.'); }
  if (removeLocal) removeLocal(pid);
  notify();
}

/** Open a child's progress: this device's copy merged with the cloud copy. Returns the merged save. */
async function openProfile(pid, localSave) {
  cloud.active = pid;
  ls.set(activeKey(cloud.user.uid), pid);
  let remote = null;
  try { const r = await backend.getSave(cloud.user.uid, pid); remote = r && r.save ? JSON.parse(r.save) : null; }
  catch (e) { fail(e, 'Could not load the saved progress from the cloud. Playing with this device\'s copy.'); }
  notify();
  return mergeSaves(localSave, remote);
}
function closeProfile() {
  if (cloud.user) ls.del(activeKey(cloud.user.uid));
  cloud.active = null;
  notify();
}

let pushTimer = null, pending = null;
/** Called on every save while a child is playing: waits for a quiet moment, then uploads once. */
function pushSave(S, delay = 1500) {
  if (cloud.status !== 'in' || !cloud.active) return;
  pending = { uid: cloud.user.uid, pid: cloud.active, data: JSON.stringify(S), hero: S.eq && S.eq.hero };
  clearTimeout(pushTimer);
  pushTimer = setTimeout(flushSave, delay);
}
async function flushSave() {
  clearTimeout(pushTimer);
  const p = pending; pending = null;
  if (!p) return;
  try {
    await backend.setSave(p.uid, p.pid, { save: p.data, updatedAt: Date.now() });
    const prof = cloud.profiles.find(x => x.id === p.pid);
    if (prof && p.hero && prof.hero !== p.hero) { prof.hero = p.hero; await saveFamily(); notify(); }
  } catch (e) { fail(e, 'Saving to the cloud did not work. Progress is still saved on this device.'); }
}

/** Delete every profile, the family record and the Google sign-in for this game. */
async function deleteAccount(removeLocal) {
  const uid = cloud.user.uid, pids = cloud.profiles.map(p => p.id);
  try {
    for (const pid of pids) await backend.deleteSave(uid, pid);
    await backend.deleteFamily(uid);
    await backend.deleteUser();
  } catch (e) {
    if (e && e.code === 'auth/requires-recent-login') {
      await signOut();
      return fail(null, 'For safety, Google needs a fresh sign-in. Sign in again, then tap delete.');
    }
    return fail(e, 'Could not delete everything. Try again.');
  }
  pids.forEach(pid => removeLocal && removeLocal(pid));
  ls.del(activeKey(uid)); ls.del(CLOUD_FLAG);
  return true;
}

export {
  addProfile, closeProfile, cloud, deleteAccount, flushSave, mountSignIn, onCloud, openProfile, pushSave, removeProfile,
  renameProfile, signIn, signOut, startCloud, useBackend, useOwnButton, wasSignedIn,
};
