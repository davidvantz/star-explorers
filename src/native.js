// A second copy of the save in the phone's native storage (Capacitor Preferences), app only.
// iOS may clear a web view's localStorage when space runs low, and the app has no cloud save yet.
import {LS} from './data.js';
import {APP} from './platform.js';

const plugin = () => (APP && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) || null;
// Backing up starts only after the native copy was read, so a failed read can never lead to overwriting it.
let ready = false;

/** On launch: if localStorage lost the save, bring it back from native storage. Resolves true when restored. */
async function restoreNative(ms = 3000) {
  const p = plugin();
  if (!p) return false;
  try {
    const late = new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms));
    const { value } = await Promise.race([p.get({ key: LS }), late]);
    ready = true;
    if (!value || localStorage.getItem(LS)) return false;
    JSON.parse(value);
    localStorage.setItem(LS, value);
    return true;
  } catch (e) { return false; }
}

/** After every save. */
function backupNative(S) {
  const p = plugin();
  if (p && ready) Promise.resolve(p.set({ key: LS, value: JSON.stringify(S) })).catch(() => {});
}

export { backupNative, restoreNative };
