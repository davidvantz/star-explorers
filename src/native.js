// A second copy of the save in the phone's native storage (Capacitor Preferences), app only.
// iOS may clear a web view's localStorage when space runs low, and the app has no cloud save yet.
import {LS} from './data.js';
import {APP} from './platform.js';
import {ANDROID} from './android.js';

const plugin = () => (APP && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) || null;
// Backing up starts only after the native copy was read, so a failed read can never lead to overwriting it.
let ready = false;
// Android writes localStorage to disk late, so swiping the app away can lose the last stages there but not in
// Preferences. On Android both copies carry the time of the save, and the newer one wins. iPhone: unchanged.
const AT = () => LS + ':at';

/** On launch: if localStorage lost the save, bring it back from native storage. Resolves true when restored. */
async function restoreNative(ms = 3000) {
  const p = plugin();
  if (!p) return false;
  try {
    const late = new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms));
    const { value } = await Promise.race([p.get({ key: LS }), late]);
    const at = ANDROID && value ? Number((await Promise.race([p.get({ key: AT() }), late])).value) || 0 : 0;
    ready = true;
    const newer = ANDROID && at > (Number(localStorage.getItem(AT())) || 0);
    if (!value || (localStorage.getItem(LS) && !newer)) return false;
    JSON.parse(value);
    localStorage.setItem(LS, value);
    return true;
  } catch (e) { return false; }
}

/** After every save. */
function backupNative(S) {
  const p = plugin();
  const at = ANDROID && String(Date.now());
  if (at) try { localStorage.setItem(AT(), at); } catch (e) { /* storage full: the native copy stays newer */ }
  if (!p || !ready) return;
  Promise.resolve(p.set({ key: LS, value: JSON.stringify(S) })).then(() => at && p.set({ key: AT(), value: at })).catch(() => {});
}

export { backupNative, restoreNative };
