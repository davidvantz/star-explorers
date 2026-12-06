// Star Explorers: fx
// Small motion effects: a rising coin count, confetti, sparkle bursts, screen entrances.
// Every effect is skipped when the player asks for reduced motion, and when there is no DOM (tests).

const CONFETTI = ['#ffc93c', '#ff6b5e', '#3ccf91', '#6ec6ff', '#7a5cff', '#ff7ac0'];

function reduced() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function canAnimate() {
  return typeof document !== 'undefined' && typeof document.createElement === 'function' && !reduced();
}
const rectOf = x => (x && typeof x.getBoundingClientRect === 'function' ? x.getBoundingClientRect() : x && 'left' in x ? x : null);

function layer() {
  let l = document.getElementById('fxlayer');
  if (!l) {
    l = document.createElement('div');
    l.id = 'fxlayer';
    l.setAttribute('aria-hidden', 'true');
    document.body.appendChild(l);
  }
  return l;
}
function piece(cls, text) {
  const p = document.createElement('span');
  p.className = cls;
  p.textContent = text;
  layer().appendChild(p);
  return p;
}

/** A small "+N" rises from the wallet pill when coins are earned. */
function coinGain(n) {
  const pill = typeof document !== 'undefined' && document.getElementById('coins');
  const r = rectOf(pill);
  if (!canAnimate() || !r || !(r.width > 0)) return;
  const p = piece('coinup', '+' + n);
  p.dir = 'ltr'; // keep "+6" from turning into "6+" in Hebrew
  const x = r.left + r.width / 2, y = r.bottom + 6;
  p.animate([
    { transform: `translate(${x}px,${y + 10}px) scale(.7)`, opacity: 0 },
    { transform: `translate(${x}px,${y}px) scale(1.1)`, opacity: 1, offset: 0.25 },
    { transform: `translate(${x}px,${y - 14}px) scale(1)`, opacity: 0 },
  ], { duration: 900, easing: 'ease-out', fill: 'both' }).onfinish = () => p.remove();
}

/** Sparkles burst out of an element, e.g. a just-bought item. */
function burst(el, delay = 0) {
  const r = rectOf(el);
  if (!canAnimate() || !r) return;
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let i = 0; i < 10; i++) {
    const p = piece('spark', i % 2 ? '✨' : '⭐');
    const ang = (i / 10) * Math.PI * 2, d = 55 + Math.random() * 35;
    p.animate([
      { transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 1 },
      { transform: `translate(${x + Math.cos(ang) * d}px,${y + Math.sin(ang) * d}px) scale(1)`, opacity: 0 },
    ], { duration: 650, delay, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }).onfinish = () => p.remove();
  }
}

/** Confetti rains over the whole screen, for a 3-star finish. */
function confetti() {
  if (!canAnimate()) return;
  const w = innerWidth, h = innerHeight;
  for (let i = 0; i < 46; i++) {
    const p = piece('confetti', '');
    p.style.background = CONFETTI[i % CONFETTI.length];
    const x = Math.random() * w, drift = (Math.random() - 0.5) * 160, spin = 360 + Math.random() * 540;
    p.animate([
      { transform: `translate(${x}px,-30px) rotate(0deg)` },
      { transform: `translate(${x + drift}px,${h + 30}px) rotate(${spin}deg)` },
    ], { duration: 1600 + Math.random() * 1200, delay: Math.random() * 400, easing: 'cubic-bezier(.3,.1,.6,1)', fill: 'both' })
      .onfinish = () => p.remove();
  }
}

/** The new screen slides up and fades in. */
function enter() {
  if (!canAnimate()) return;
  const a = document.getElementById('app');
  if (a && typeof a.animate === 'function') {
    a.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' });
  }
}

export { burst, coinGain, confetti, enter, reduced };
