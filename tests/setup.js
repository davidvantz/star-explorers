// Minimal browser stand-ins so the game modules load in Node.
const el = () => ({
  innerHTML: '', textContent: '', style: {},
  classList: { add() {}, remove() {}, contains() { return false; } },
  addEventListener() {},
});
const store = new Map();
globalThis.document = {
  addEventListener() {}, hidden: false,
  getElementById: () => el(), querySelector: () => null, querySelectorAll: () => [],
  documentElement: {}, body: {}, title: '',
};
globalThis.localStorage = {
  getItem: k => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: k => store.delete(k),
  clear: () => store.clear(),
};
globalThis.window = {};
globalThis.requestAnimationFrame = () => 0;
globalThis.cancelAnimationFrame = () => {};
