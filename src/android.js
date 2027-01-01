// Android app only: spoken questions and the back button, through the small plugin in
// android/app/src/main/java/.../AndroidGamePlugin.java. On the website and the iPhone ANDROID is false.
import {APP} from './platform.js';

const ANDROID = APP && !!window.Capacitor.getPlatform && window.Capacitor.getPlatform() === 'android';
const plugin = () => (ANDROID && window.Capacitor.Plugins && window.Capacitor.Plugins.AndroidGame) || null;
const quiet = p => Promise.resolve(p).catch(() => {});

/** Android's web view has no speechSynthesis, so the phone's own voice reads the text. Returns false when not on Android. */
function speakAndroid(text, lang) {
  const p = plugin();
  if (p) quiet(p.speak({ text, lang }));
  return !!p;
}
function hushAndroid() { const p = plugin(); if (p) quiet(p.stop()); }

/** What the back button does: the same as the back button on that screen. null means leave the app. */
function backFrom(V) {
  switch (V.screen) {
    case 'home': return null;
    case 'play': return ['quit'];
    case 'result': return ['world', V.wi];
    case 'world': return ['go', 'map'];
    case 'egg': case 'care': return ['go', 'shop'];
    default: return ['go', 'home'];
  }
}

/** Runs that action on every press; on the home screen it leaves the app instead. */
function listenBack(getV, run) {
  const p = plugin();
  if (!p) return;
  p.addListener('back', () => {
    const act = backFrom(getV());
    if (act) run(...act); else quiet(p.leave());
  });
}

export { ANDROID, backFrom, hushAndroid, listenBack, speakAndroid };
