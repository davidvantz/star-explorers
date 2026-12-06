// Star Explorers: art
// Original character art drawn as SVG. Every face is built from the same parts (head, ears, eyes,
// muzzle, markings) on a 100×100 grid with one ink outline, so the whole set looks like one family.
// Items without a drawing here still show their emoji.

const INK = '#1b2145';
const BLUSH = '#ff8fa3';
let uid = 0;

const svg = (body, defs = '') =>
  `<svg class="art" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`;
const ln = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const thin = `stroke="${INK}" stroke-width="2.6" stroke-linecap="round" fill="none"`;

/* ---------- parts ---------- */
const HEAD = {
  round: { cx: 50, cy: 56, rx: 33, ry: 32 },
  wide: { cx: 50, cy: 58, rx: 38, ry: 30 },
  tall: { cx: 50, cy: 54, rx: 30, ry: 35 },
};
const headEl = (h, fill, extra = '') => `<ellipse cx="${h.cx}" cy="${h.cy}" rx="${h.rx}" ry="${h.ry}" fill="${fill}" ${extra}/>`;

function ears(type, c, inner) {
  switch (type) {
    case 'point': return `<path d="M20 44 L24 10 L48 30 Z" fill="${c}" ${ln}/><path d="M80 44 L76 10 L52 30 Z" fill="${c}" ${ln}/>`
      + `<path d="M26 36 L28 19 L40 29 Z" fill="${inner}"/><path d="M74 36 L72 19 L60 29 Z" fill="${inner}"/>`;
    case 'round': return `<circle cx="25" cy="29" r="12" fill="${c}" ${ln}/><circle cx="75" cy="29" r="12" fill="${c}" ${ln}/>`
      + `<circle cx="25" cy="30" r="6" fill="${inner}"/><circle cx="75" cy="30" r="6" fill="${inner}"/>`;
    case 'big': return `<circle cx="20" cy="34" r="17" fill="${c}" ${ln}/><circle cx="80" cy="34" r="17" fill="${c}" ${ln}/>`
      + `<circle cx="21" cy="35" r="10" fill="${inner}"/><circle cx="79" cy="35" r="10" fill="${inner}"/>`;
    case 'small': return `<circle cx="27" cy="31" r="8" fill="${c}" ${ln}/><circle cx="73" cy="31" r="8" fill="${c}" ${ln}/>`;
    case 'long': return `<ellipse cx="37" cy="18" rx="8.5" ry="21" transform="rotate(-10 37 18)" fill="${c}" ${ln}/><ellipse cx="63" cy="18" rx="8.5" ry="21" transform="rotate(10 63 18)" fill="${c}" ${ln}/>`
      + `<ellipse cx="37" cy="20" rx="4" ry="14" transform="rotate(-10 37 20)" fill="${inner}"/><ellipse cx="63" cy="20" rx="4" ry="14" transform="rotate(10 63 20)" fill="${inner}"/>`;
    case 'side': return `<circle cx="17" cy="56" r="11" fill="${c}" ${ln}/><circle cx="83" cy="56" r="11" fill="${c}" ${ln}/>`
      + `<circle cx="17" cy="56" r="5.5" fill="${inner}"/><circle cx="83" cy="56" r="5.5" fill="${inner}"/>`;
    case 'floppy': return `<ellipse cx="21" cy="52" rx="10" ry="20" transform="rotate(18 21 52)" fill="${c}" ${ln}/><ellipse cx="79" cy="52" rx="10" ry="20" transform="rotate(-18 79 52)" fill="${c}" ${ln}/>`;
    case 'tall': return `<ellipse cx="33" cy="20" rx="7" ry="19" transform="rotate(-18 33 20)" fill="${c}" ${ln}/><ellipse cx="67" cy="20" rx="7" ry="19" transform="rotate(18 67 20)" fill="${c}" ${ln}/>`
      + `<ellipse cx="33" cy="22" rx="3.2" ry="12" transform="rotate(-18 33 22)" fill="${inner}"/><ellipse cx="67" cy="22" rx="3.2" ry="12" transform="rotate(18 67 22)" fill="${inner}"/>`;
    case 'bigpoint': return `<path d="M24 46 L10 4 L48 30 Z" fill="${c}" ${ln}/><path d="M76 46 L90 4 L52 30 Z" fill="${c}" ${ln}/>`
      + `<path d="M26 37 L18 14 L40 30 Z" fill="${inner}"/><path d="M74 37 L82 14 L60 30 Z" fill="${inner}"/>`;
    case 'pig': return `<path d="M24 38 L22 18 L42 28 Z" fill="${c}" ${ln}/><path d="M76 38 L78 18 L58 28 Z" fill="${c}" ${ln}/>`;
    default: return '';
  }
}

/** Dark eyes with a shine; `white` draws white eyes with dark pupils (for faces with dark eye patches). */
function eyes(y = 52, gap = 11, white = false) {
  const one = x => white
    ? `<circle cx="${x}" cy="${y}" r="4.6" fill="#fff"/><circle cx="${x + 0.6}" cy="${y + 0.4}" r="2.6" fill="${INK}"/>`
    : `<ellipse cx="${x}" cy="${y}" rx="4.4" ry="5.4" fill="${INK}"/><circle cx="${x + 1.5}" cy="${y - 2}" r="1.7" fill="#fff"/>`;
  return one(50 - gap) + one(50 + gap);
}
const cheeks = (y = 64, gap = 19) => `<ellipse cx="${50 - gap}" cy="${y}" rx="5.5" ry="3.4" fill="${BLUSH}" opacity=".6"/><ellipse cx="${50 + gap}" cy="${y}" rx="5.5" ry="3.4" fill="${BLUSH}" opacity=".6"/>`;
const nose = (y = 63, c = INK, w = 5) => `<path d="M${50 - w} ${y} Q50 ${y - 3} ${50 + w} ${y} Q${50 + 2} ${y + 5} 50 ${y + 5} Q${50 - 2} ${y + 5} ${50 - w} ${y} Z" fill="${c}"/>`;
const smile = (y = 70) => `<path d="M44 ${y} Q47 ${y + 4} 50 ${y} Q53 ${y + 4} 56 ${y}" ${thin}/>`;
const muzzle = (c, y = 67, rx = 14, ry = 10) => `<ellipse cx="50" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const whiskers = (y = 66) => `<path d="M22 ${y - 3} L33 ${y - 1} M22 ${y + 4} L33 ${y + 2} M78 ${y - 3} L67 ${y - 1} M78 ${y + 4} L67 ${y + 2}" ${thin} stroke-width="2"/>`;

/** A face: ears behind, head, markings clipped to the head, then features on top. */
function face({ head = 'round', c, ear, earC, earIn = BLUSH, marks = '', features, behind = '', top = '' }) {
  const h = HEAD[head], id = 'h' + (++uid);
  const clip = `<clipPath id="${id}">${headEl(h, '#000')}</clipPath>`;
  return svg(behind + ears(ear, earC || c, earIn) + headEl(h, c, ln)
    + (marks ? `<g clip-path="url(#${id})">${marks}</g>` : '') + headEl(h, 'none', ln) + features + top, clip);
}
const classic = (c, muzC, opts = {}) => (opts.muz === false ? '' : muzzle(muzC)) + eyes() + cheeks() + nose() + smile();


/** A child's face: optional back layer (hair, wings, cape), ears, head, front hair, features, then a hat or costume on top. */
function person({ skin, hair = '', back = '', ears: earShape = 'round', front = '', top = '', features = '' }) {
  const earsEl = earShape === 'elf'
    ? `<path d="M22 54 L4 40 L22 66 Z" fill="${skin}" ${ln}/><path d="M78 54 L96 40 L78 66 Z" fill="${skin}" ${ln}/>`
    : earShape === 'none' ? '' : `<circle cx="20" cy="58" r="7" fill="${skin}" ${ln}/><circle cx="80" cy="58" r="7" fill="${skin}" ${ln}/>`;
  return svg(back + earsEl + `<ellipse cx="50" cy="57" rx="30" ry="31" fill="${skin}" ${ln}/>`
    + (hair ? `<path d="${hair}" fill="${front}" ${ln}/>` : '')
    + (features || eyes(58, 11) + cheeks(68, 19) + `<path d="M44 74 Q50 79 56 74" ${thin}/>`) + top);
}
const BANGS = 'M20 54 C18 28 34 20 50 20 C66 20 82 28 80 54 Q72 40 60 38 Q54 46 44 40 Q32 42 20 54 Z';
const BOB = 'M20 58 C16 28 34 18 50 18 C66 18 84 28 80 58 Q74 44 66 40 Q50 44 34 40 Q26 44 20 58 Z';


/** Food with a tiny face. `fy` places the face (0 = no face); `small` makes it smaller; `slice` hides the cheeks. */
function food(body, fy = 58, fx = 50, small = false, slice = false) {
  if (!fy) return svg(body);
  const k = small ? 0.75 : 1, gx = 8 * k, r = 3.4 * k;
  const face = `<ellipse cx="${fx - gx}" cy="${fy}" rx="${r}" ry="${r * 1.25}" fill="${INK}"/><ellipse cx="${fx + gx}" cy="${fy}" rx="${r}" ry="${r * 1.25}" fill="${INK}"/>`
    + `<circle cx="${fx - gx + 1.1}" cy="${fy - 1.4}" r="${1.2 * k}" fill="#fff"/><circle cx="${fx + gx + 1.1}" cy="${fy - 1.4}" r="${1.2 * k}" fill="#fff"/>`
    + (slice ? '' : `<ellipse cx="${fx - gx - 5 * k}" cy="${fy + 6 * k}" rx="${4 * k}" ry="${2.4 * k}" fill="${BLUSH}" opacity=".6"/><ellipse cx="${fx + gx + 5 * k}" cy="${fy + 6 * k}" rx="${4 * k}" ry="${2.4 * k}" fill="${BLUSH}" opacity=".6"/>`)
    + `<path d="M${fx - 4 * k} ${fy + 5 * k} Q${fx} ${fy + 9 * k} ${fx + 4 * k} ${fy + 5 * k}" ${thin} stroke-width="${2.2 * k}"/>`;
  return svg(body + face);
}


const wheel = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3a3f55" ${ln}/><circle cx="${x}" cy="${y}" r="${r * 0.4}" fill="#c9d3e6"/>`;
/** A vehicle body with windows, wheels and a small face on the side. */
const ride = (body, wheels, fx = 50, fy = 58) => food(body + wheels, fy, fx, true);

/* ---------- characters ---------- */
const lionMane = c => {
  let s = '';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    s += `<circle cx="${(50 + Math.cos(a) * 34).toFixed(1)}" cy="${(54 + Math.sin(a) * 33).toFixed(1)}" r="11.5" fill="${c}" ${ln}/>`;
  }
  return s + `<circle cx="50" cy="54" r="36" fill="${c}"/>`;
};
const tigerStripes = `<path d="M42 22 L46 36 L50 22 Z M54 24 L56 34 L60 25 Z M40 26 L38 33 L45 31 Z" fill="${INK}"/>`
  + `<path d="M14 50 L30 54 L14 58 Z M14 62 L28 63 L16 69 Z M86 50 L70 54 L86 58 Z M86 62 L72 63 L84 69 Z" fill="${INK}"/>`;
const leopardSpots = [[30, 38], [62, 30], [74, 46], [26, 54], [44, 30], [80, 62]]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="#c97b2a" stroke="${INK}" stroke-width="2.2"/>`).join('');

const DRAW = {
  fox: () => face({ c: '#ff8a3d', ear: 'point', earIn: '#ffd9c2',
    marks: `<path d="M14 56 Q32 58 50 74 Q68 58 86 56 L86 92 L14 92 Z" fill="#fff6ea"/>`,
    features: eyes() + cheeks() + nose(64) + smile(71) }),
  wolf: () => face({ c: '#8e9bb5', ear: 'point', earIn: '#dfe5f2',
    marks: `<path d="M16 58 Q33 58 50 72 Q67 58 84 58 L84 92 L16 92 Z" fill="#eef2fa"/><path d="M40 22 L50 40 L60 22 Z" fill="#6f7d99"/>`,
    features: eyes() + cheeks() + nose(64) + smile(71) }),
  kitten: () => face({ c: '#ffb052', ear: 'point', earIn: '#ffd9df',
    marks: `<path d="M44 22 L47 34 L50 22 Z M54 22 L52 33 L57 24 Z" fill="#e8892c"/>`,
    features: muzzle('#fff3e3', 67, 13, 9) + eyes() + cheeks() + nose(63, '#ff7a8a', 4) + smile() + whiskers() }),
  tiger: () => face({ c: '#ff9b2f', ear: 'round', earIn: '#fff1df', marks: tigerStripes,
    features: muzzle('#fff6ea', 68, 16, 11) + eyes() + cheeks(63, 21) + nose(64) + smile(71) }),
  leopard: () => face({ c: '#ffcf5c', ear: 'round', earIn: '#fff1df', marks: leopardSpots,
    features: muzzle('#fff6e0', 68, 15, 10) + eyes() + cheeks(63, 21) + nose(64) + smile(71) }),
  lion: () => face({ c: '#ffc857', ear: 'round', earC: '#ffc857', earIn: '#ffe7ad', behind: lionMane('#e0762b'),
    features: muzzle('#fff1cf', 68, 15, 10) + eyes() + cheeks() + nose(64) + smile(71) }),
  bear: () => face({ c: '#a8693a', ear: 'round', earIn: '#e3b48a',
    features: muzzle('#e8c49c', 67, 15, 11) + eyes() + cheeks(60, 21) + nose(63, INK, 6) + smile(71) }),
  panda: () => face({ c: '#ffffff', ear: 'round', earC: INK, earIn: INK,
    marks: `<ellipse cx="38" cy="52" rx="8" ry="10.5" transform="rotate(-28 38 52)" fill="${INK}"/><ellipse cx="62" cy="52" rx="8" ry="10.5" transform="rotate(28 62 52)" fill="${INK}"/>`,
    features: eyes(51, 11.5, true) + cheeks(64, 22) + nose(63) + smile(70) }),
  koala: () => face({ c: '#a9b3c4', ear: 'big', earIn: '#eef1f6',
    features: eyes(52, 14) + cheeks(66, 22) + `<ellipse cx="50" cy="62" rx="8" ry="10.5" fill="${INK}"/><ellipse cx="47.5" cy="58" rx="2.4" ry="3" fill="#fff" opacity=".6"/>` + `<path d="M45 76 Q50 79 55 76" ${thin}/>` }),
  monkey: () => face({ c: '#9a5b33', ear: 'side', earIn: '#f0c59b',
    marks: `<path d="M50 40 C40 30 22 38 26 54 C28 66 34 82 50 84 C66 82 72 66 74 54 C78 38 60 30 50 40 Z" fill="#f3cfa4"/>`,
    features: eyes(53, 10) + cheeks(66, 18) + `<circle cx="47" cy="64" r="1.6" fill="${INK}"/><circle cx="53" cy="64" r="1.6" fill="${INK}"/>` + `<path d="M42 71 Q50 77 58 71" ${thin}/>` }),
  gorilla: () => face({ c: '#4b4f63', ear: 'side', earIn: '#9da1b4',
    marks: `<path d="M50 44 C38 36 24 42 27 56 C29 70 36 84 50 85 C64 84 71 70 73 56 C76 42 62 36 50 44 Z" fill="#9da1b4"/><path d="M27 44 Q50 30 73 44 Q50 38 27 44 Z" fill="#33364a"/>`,
    features: eyes(52, 10) + `<ellipse cx="50" cy="65" rx="8" ry="5" fill="#33364a"/>` + `<path d="M42 74 Q50 79 58 74" ${thin}/>` }),
  puppy: () => face({ c: '#f2d3a6', ear: 'floppy', earC: '#9c6a3e',
    marks: `<ellipse cx="62" cy="48" rx="11" ry="10" fill="#c9965f"/>`,
    features: muzzle('#fff6e8', 67, 14, 10) + eyes() + cheeks() + nose(63, INK, 6) + `<path d="M44 70 Q47 74 50 70 Q53 74 56 70" ${thin}/><path d="M48 73 Q50 80 52 73" fill="#ff7a8a" stroke="${INK}" stroke-width="2"/>` }),
  mouse: () => face({ c: '#c3c9d6', ear: 'big', earIn: '#ffc2cf', head: 'round',
    features: eyes(54, 10) + cheeks(66, 18) + nose(64, '#ff7a8a', 4) + smile(71) + whiskers(66) }),
  hamster: () => face({ c: '#f3b06b', ear: 'small', earIn: '#ffd9df', head: 'wide',
    marks: `<ellipse cx="24" cy="70" rx="15" ry="13" fill="#fff4e4"/><ellipse cx="76" cy="70" rx="15" ry="13" fill="#fff4e4"/><ellipse cx="50" cy="74" rx="12" ry="10" fill="#fff4e4"/>`,
    features: eyes(55, 12) + cheeks(66, 23) + nose(64, '#ff7a8a', 3.5) + smile(70) }),
  bunny: () => face({ c: '#f4f1fb', ear: 'long', earIn: '#ffc2cf',
    features: eyes(55, 11) + cheeks(66, 20) + nose(63, '#ff7a8a', 3.5) + smile(70) + whiskers(66) }),
  pig: () => face({ c: '#ffb3c4', ear: 'pig', head: 'wide',
    features: eyes(52, 13) + cheeks(62, 24) + `<ellipse cx="50" cy="66" rx="12" ry="8.5" fill="#ff93ab" ${ln} stroke-width="3"/><ellipse cx="46" cy="66" rx="2" ry="3" fill="${INK}"/><ellipse cx="54" cy="66" rx="2" ry="3" fill="${INK}"/>` + `<path d="M45 78 Q50 81 55 78" ${thin}/>` }),
  rhino: () => face({ c: '#a7aec0', ear: 'small', head: 'wide',
    features: muzzle('#c3c9d6', 70, 18, 11) + eyes(52, 15) + `<path d="M40 66 Q44 50 56 32 Q58 50 60 64 Q50 70 40 66 Z" fill="#fff6e8" ${ln}/>` + `<circle cx="44" cy="72" r="1.8" fill="${INK}"/><circle cx="56" cy="72" r="1.8" fill="${INK}"/>` + `<path d="M44 79 Q50 82 56 79" ${thin}/>` }),
  hippo: () => face({ c: '#b49ad6', ear: 'small', earC: '#b49ad6', head: 'wide',
    features: `<ellipse cx="50" cy="71" rx="25" ry="14" fill="#cdb8eb" ${ln}/>` + eyes(48, 14) + `<ellipse cx="41" cy="67" rx="2.6" ry="3.4" fill="${INK}"/><ellipse cx="59" cy="67" rx="2.6" ry="3.4" fill="${INK}"/>` + `<path d="M40 77 Q50 82 60 77" ${thin}/>` + cheeks(58, 26) }),
  frog: () => svg(
    `<circle cx="32" cy="32" r="14" fill="#5fd16b" ${ln}/><circle cx="68" cy="32" r="14" fill="#5fd16b" ${ln}/>`
    + `<ellipse cx="50" cy="62" rx="40" ry="28" fill="#5fd16b" ${ln}/>`
    + `<circle cx="32" cy="31" r="8.5" fill="#fff"/><circle cx="68" cy="31" r="8.5" fill="#fff"/><circle cx="33.5" cy="32" r="4.8" fill="${INK}"/><circle cx="66.5" cy="32" r="4.8" fill="${INK}"/><circle cx="35" cy="30" r="1.6" fill="#fff"/><circle cx="68" cy="30" r="1.6" fill="#fff"/>`
    + cheeks(66, 25) + `<path d="M30 64 Q50 82 70 64" ${thin} stroke-width="3.4"/>` + `<circle cx="45" cy="54" r="1.6" fill="${INK}"/><circle cx="55" cy="54" r="1.6" fill="${INK}"/>`),
  unicorn: () => face({ c: '#ffffff', ear: 'point', earIn: '#ffd9ef',
    top: `<path d="M43 26 L50 0 L57 26 Z" fill="#ffd35c" ${ln}/><path d="M45.5 19 L54 16 M47 11 L53 9" ${thin} stroke-width="2"/>`
      + `<circle cx="38" cy="25" r="7" fill="#c69cff" ${ln}/><circle cx="30" cy="31" r="6" fill="#ff9ccf" ${ln}/>`,
    features: muzzle('#ffe6f3', 69, 15, 10) + eyes() + cheeks() + `<circle cx="45" cy="68" r="1.6" fill="${INK}"/><circle cx="55" cy="68" r="1.6" fill="${INK}"/>` + `<path d="M45 74 Q50 77 55 74" ${thin}/>` }),
  chick: () => svg(
    `<path d="M44 16 Q48 4 52 16 Q56 6 58 18" ${thin} stroke-width="3.4"/>`
    + `<circle cx="50" cy="56" r="36" fill="#ffd84d" ${ln}/>` + eyes(50, 12) + cheeks(62, 23)
    + `<path d="M41 60 L50 54 L59 60 L50 68 Z" fill="#ff9a3c" ${ln} stroke-width="3"/>`),
  penguin: () => svg(
    `<circle cx="50" cy="56" r="36" fill="#2f3a66" ${ln}/>`
    + `<path d="M50 34 C38 26 22 36 24 54 C26 72 38 86 50 86 C62 86 74 72 76 54 C78 36 62 26 50 34 Z" fill="#fff"/>`
    + eyes(52, 11) + cheeks(64, 20) + `<path d="M42 62 L50 57 L58 62 L50 69 Z" fill="#ff9a3c" ${ln} stroke-width="3"/>`),
  owl: () => face({ c: '#a5774f', ear: 'point', earIn: '#d9b48a', head: 'round',
    marks: `<path d="M18 60 Q50 92 82 60 L82 95 L18 95 Z" fill="#d9b48a"/>`,
    features: `<circle cx="37" cy="50" r="13" fill="#fff6e3" ${ln} stroke-width="3"/><circle cx="63" cy="50" r="13" fill="#fff6e3" ${ln} stroke-width="3"/>`
      + `<circle cx="38" cy="51" r="6" fill="${INK}"/><circle cx="62" cy="51" r="6" fill="${INK}"/><circle cx="40" cy="48.5" r="2" fill="#fff"/><circle cx="64" cy="48.5" r="2" fill="#fff"/>`
      + `<path d="M45 62 L55 62 L50 72 Z" fill="#ff9a3c" ${ln} stroke-width="3"/>` }),
  ghost: () => svg(
    `<path d="M18 90 L18 46 C18 22 32 12 50 12 C68 12 82 22 82 46 L82 90 L72 82 L61 90 L50 82 L39 90 L28 82 Z" fill="#f7f5ff" ${ln}/>`
    + eyes(44, 12) + cheeks(55, 22) + `<ellipse cx="50" cy="62" rx="5" ry="6.5" fill="${INK}"/>`),
  robot: () => svg(
    `<line x1="50" y1="20" x2="50" y2="8" ${ln}/><circle cx="50" cy="7" r="5.5" fill="#ff6b5e" ${ln} stroke-width="3"/>`
    + `<rect x="9" y="42" width="10" height="20" rx="4" fill="#8fd3ff" ${ln}/><rect x="81" y="42" width="10" height="20" rx="4" fill="#8fd3ff" ${ln}/>`
    + `<rect x="18" y="20" width="64" height="62" rx="16" fill="#c9d3e6" ${ln}/>`
    + `<rect x="28" y="38" width="16" height="14" rx="5" fill="#2bd4ff" ${ln} stroke-width="3"/><rect x="56" y="38" width="16" height="14" rx="5" fill="#2bd4ff" ${ln} stroke-width="3"/>`
    + `<rect x="33" y="41" width="5" height="5" rx="1.5" fill="#fff"/><rect x="61" y="41" width="5" height="5" rx="1.5" fill="#fff"/>`
    + `<rect x="34" y="62" width="32" height="10" rx="4" fill="#fff" ${ln} stroke-width="3"/><path d="M42 62 V72 M50 62 V72 M58 62 V72" ${thin} stroke-width="2"/>`),
  alien: () => svg(
    `<path d="M34 22 Q28 10 22 8" ${thin} stroke-width="3.4"/><circle cx="21" cy="8" r="4.5" fill="#ffe14d" ${ln} stroke-width="3"/>`
    + `<path d="M66 22 Q72 10 78 8" ${thin} stroke-width="3.4"/><circle cx="79" cy="8" r="4.5" fill="#ffe14d" ${ln} stroke-width="3"/>`
    + `<path d="M50 16 C76 16 86 38 82 56 C78 76 62 90 50 90 C38 90 22 76 18 56 C14 38 24 16 50 16 Z" fill="#7be07b" ${ln}/>`
    + `<ellipse cx="36" cy="52" rx="9.5" ry="13" transform="rotate(-25 36 52)" fill="${INK}"/><ellipse cx="64" cy="52" rx="9.5" ry="13" transform="rotate(25 64 52)" fill="${INK}"/>`
    + `<ellipse cx="33" cy="47" rx="3" ry="4" fill="#fff" opacity=".85"/><ellipse cx="61" cy="47" rx="3" ry="4" fill="#fff" opacity=".85"/>`
    + `<path d="M43 74 Q50 79 57 74" ${thin}/>`),
  trex: () => svg(
    `<path d="M14 58 C14 30 34 16 58 18 C80 20 92 36 88 56 C86 70 78 78 62 80 L30 80 C20 80 14 70 14 58 Z" fill="#4fc36a" ${ln}/>`
    + `<path d="M24 66 Q50 74 84 62" ${thin} stroke-width="3.4"/>`
    + `<path d="M32 69 L35 75 L38 70 M46 71 L49 77 L52 71 M60 70 L63 76 L66 69 M72 67 L75 72 L78 65" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    + `<ellipse cx="60" cy="38" rx="5" ry="6" fill="${INK}"/><circle cx="62" cy="36" r="1.8" fill="#fff"/>` + `<circle cx="82" cy="46" r="2" fill="${INK}"/>`
    + `<ellipse cx="44" cy="56" rx="6" ry="3.6" fill="${BLUSH}" opacity=".6"/>` + `<path d="M40 28 L44 22 L48 27 L52 21 L56 26" fill="none" stroke="#2f9a4c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
  dragon: () => face({ c: '#3fb5a0', ear: 'point', earIn: '#ffd35c',
    top: `<path d="M34 28 L26 6 L42 22 Z M66 28 L74 6 L58 22 Z" fill="#fff6e3" ${ln} stroke-width="3"/>`,
    marks: `<path d="M44 20 L50 32 L56 20 Z" fill="#2c8f7e"/>`,
    features: muzzle('#8fe0cf', 69, 17, 11) + eyes(50, 13) + cheeks(60, 23) + `<ellipse cx="44" cy="67" rx="2.2" ry="3" fill="${INK}"/><ellipse cx="56" cy="67" rx="2.2" ry="3" fill="${INK}"/>` + `<path d="M42 75 Q50 80 58 75" ${thin}/>` }),

  /* ---- set 2: remaining animals ---- */
  shark: () => face({ c: '#6f9fd8', head: 'wide',
    behind: `<path d="M50 6 Q66 18 66 34 L36 34 Q40 16 50 6 Z" fill="#5a88c2" ${ln}/>`,
    marks: `<path d="M10 64 Q50 56 90 64 L90 95 L10 95 Z" fill="#eef4ff"/>`,
    features: eyes(50, 15) + cheeks(60, 27) + `<path d="M30 68 Q50 80 70 68 Z" fill="#fff" ${ln} stroke-width="3"/><path d="M36 69 L39 74 L42 70 M46 71 L49 76 L52 71 M56 70 L59 74 L62 69" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` }),
  croc: () => svg(
    `<circle cx="34" cy="28" r="11" fill="#4f9e4a" ${ln}/><circle cx="66" cy="28" r="11" fill="#4f9e4a" ${ln}/>`
    + `<path d="M12 56 C12 36 30 30 50 30 C70 30 88 36 88 56 L88 70 C88 84 70 90 50 90 C30 90 12 84 12 70 Z" fill="#5fb85a" ${ln}/>`
    + `<circle cx="34" cy="27" r="6.5" fill="#fff6c9"/><circle cx="66" cy="27" r="6.5" fill="#fff6c9"/><ellipse cx="34.5" cy="27.5" rx="2" ry="4.5" fill="${INK}"/><ellipse cx="66.5" cy="27.5" rx="2" ry="4.5" fill="${INK}"/>`
    + `<ellipse cx="42" cy="52" rx="2.4" ry="3" fill="${INK}"/><ellipse cx="58" cy="52" rx="2.4" ry="3" fill="${INK}"/>`
    + `<path d="M20 70 Q50 80 80 70" ${thin} stroke-width="3.4"/><path d="M28 72 L31 77 L34 73 M44 75 L47 80 L50 75 M56 75 L59 80 L62 74 M70 72 L73 76 L76 71" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    + `<circle cx="36" cy="44" r="3" fill="#4f9e4a"/><circle cx="64" cy="44" r="3" fill="#4f9e4a"/><circle cx="50" cy="40" r="3" fill="#4f9e4a"/>` + cheeks(62, 28)),
  eagle: () => face({ c: '#ffffff', head: 'tall',
    marks: `<path d="M10 74 Q50 66 90 74 L90 95 L10 95 Z" fill="#8a5a33"/>`,
    features: eyes(46, 13) + `<path d="M30 40 L44 43 M70 40 L56 43" ${thin} stroke-width="3"/>` + `<path d="M40 54 Q50 48 60 54 Q60 66 50 72 Q52 64 46 62 Q40 60 40 54 Z" fill="#ffc83d" ${ln} stroke-width="3"/>` + cheeks(56, 22) }),
  mammoth: () => face({ c: '#9b6a45', ear: 'floppy', earC: '#7d5234',
    top: `<path d="M38 20 Q44 10 50 18 Q56 8 62 20" ${thin} stroke-width="3.4"/>`,
    features: eyes(46, 13) + cheeks(56, 22)
      + `<path d="M32 66 Q22 80 34 88 M68 66 Q78 80 66 88" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M32 66 Q22 80 34 88 M68 66 Q78 80 66 88" fill="none" stroke="#fff6e3" stroke-width="5" stroke-linecap="round"/>`
      + `<path d="M44 54 Q44 76 52 84 Q60 90 62 82 Q56 80 56 70 L56 54 Q50 50 44 54 Z" fill="#c99a70" ${ln} stroke-width="3"/><path d="M45 62 H55 M46 70 H56" ${thin} stroke-width="1.8" opacity=".5"/>` }),
  turtle: () => face({ c: '#7ccf6a', head: 'round',
    behind: `<path d="M14 50 Q14 14 50 12 Q86 14 86 50 Z" fill="#b8863d" ${ln}/><path d="M30 26 L42 20 L58 20 L70 26 M36 40 L50 30 L64 40" ${thin} stroke-width="2.4"/>`,
    features: eyes(56, 12) + cheeks(67, 21) + `<path d="M42 72 Q50 78 58 72" ${thin}/>` }),
  ladybug: () => svg(
    `<path d="M40 14 Q34 4 28 6 M60 14 Q66 4 72 6" ${thin} stroke-width="3"/>`
    + `<circle cx="50" cy="58" r="36" fill="#ff4d4d" ${ln}/><path d="M50 26 L50 94" ${thin} stroke-width="3"/>`
    + `<circle cx="32" cy="58" r="6" fill="${INK}"/><circle cx="68" cy="58" r="6" fill="${INK}"/><circle cx="34" cy="78" r="5" fill="${INK}"/><circle cx="66" cy="78" r="5" fill="${INK}"/>`
    + `<path d="M22 36 Q50 4 78 36 Q50 46 22 36 Z" fill="${INK}"/>`
    + `<circle cx="40" cy="28" r="4.5" fill="#fff"/><circle cx="60" cy="28" r="4.5" fill="#fff"/><circle cx="41" cy="29" r="2.4" fill="${INK}"/><circle cx="61" cy="29" r="2.4" fill="${INK}"/>`),
  bee: () => face({ c: '#ffd84d', head: 'round',
    behind: `<ellipse cx="24" cy="30" rx="14" ry="10" transform="rotate(-30 24 30)" fill="#dff3ff" ${ln} stroke-width="3"/><ellipse cx="76" cy="30" rx="14" ry="10" transform="rotate(30 76 30)" fill="#dff3ff" ${ln} stroke-width="3"/>`,
    top: `<path d="M42 26 Q38 10 32 10 M58 26 Q62 10 68 10" ${thin} stroke-width="3"/><circle cx="31" cy="10" r="3.6" fill="${INK}"/><circle cx="69" cy="10" r="3.6" fill="${INK}"/>`,
    marks: `<path d="M10 72 L90 72 L90 82 L10 82 Z M10 36 L90 36 L90 30 L10 30 Z" fill="${INK}"/>`,
    features: eyes(53, 11) + cheeks(62, 20) + smile(64) }),
  butterfly: () => svg(
    `<path d="M48 48 C30 16 8 22 12 40 C14 54 32 56 48 52 Z" fill="#ff9ccf" ${ln} stroke-width="3.4"/><path d="M52 48 C70 16 92 22 88 40 C86 54 68 56 52 52 Z" fill="#ff9ccf" ${ln} stroke-width="3.4"/>`
    + `<path d="M48 56 C30 58 16 70 22 82 C28 90 42 80 48 62 Z" fill="#8fd3ff" ${ln} stroke-width="3.4"/><path d="M52 56 C70 58 84 70 78 82 C72 90 58 80 52 62 Z" fill="#8fd3ff" ${ln} stroke-width="3.4"/>`
    + `<circle cx="26" cy="38" r="5" fill="#fff" opacity=".7"/><circle cx="74" cy="38" r="5" fill="#fff" opacity=".7"/>`
    + `<path d="M46 26 Q40 12 34 12 M54 26 Q60 12 66 12" ${thin} stroke-width="2.6"/>`
    + `<rect x="42" y="24" width="16" height="62" rx="8" fill="#7a5cff" ${ln} stroke-width="3.4"/>`
    + `<circle cx="47" cy="36" r="2.4" fill="#fff"/><circle cx="53" cy="36" r="2.4" fill="#fff"/><path d="M46 42 Q50 45 54 42" ${thin} stroke="#fff" stroke-width="2"/>`),
  crab: () => svg(
    `<path d="M22 46 Q8 40 12 24 Q18 16 26 22 L22 30 L30 30 Q32 40 22 46 Z" fill="#ff6b4a" ${ln} stroke-width="3.4"/><path d="M78 46 Q92 40 88 24 Q82 16 74 22 L78 30 L70 30 Q68 40 78 46 Z" fill="#ff6b4a" ${ln} stroke-width="3.4"/>`
    + `<path d="M38 44 L38 28 M62 44 L62 28" ${ln}/><circle cx="38" cy="26" r="7" fill="#fff" ${ln} stroke-width="3"/><circle cx="62" cy="26" r="7" fill="#fff" ${ln} stroke-width="3"/><circle cx="39" cy="27" r="3.4" fill="${INK}"/><circle cx="63" cy="27" r="3.4" fill="${INK}"/>`
    + `<path d="M18 80 L8 88 M24 84 L18 94 M82 80 L92 88 M76 84 L82 94" ${ln}/>`
    + `<ellipse cx="50" cy="66" rx="34" ry="24" fill="#ff6b4a" ${ln}/>` + cheeks(68, 20) + `<path d="M42 70 Q50 76 58 70" ${thin}/>`),
  hedgehog: () => face({ c: '#e8c49c', head: 'round', ear: 'small', earC: '#e8c49c',
    behind: `<path d="M10 62 L4 44 L16 46 L12 28 L26 32 L26 14 L38 22 L44 6 L52 18 L60 6 L64 22 L76 14 L76 32 L90 28 L84 46 L96 44 L90 62 Z" fill="#7d5a3c" ${ln}/>`,
    features: eyes(56, 11) + cheeks(66, 20) + `<circle cx="50" cy="66" r="4" fill="#ff7a8a" ${ln} stroke-width="2.4"/>` + `<path d="M44 74 Q50 77 56 74" ${thin}/>` }),
  snake: () => face({ c: '#6fd37a', head: 'wide',
    marks: `<path d="M38 30 L44 36 L50 30 L56 36 L62 30 L56 24 L50 30 L44 24 Z" fill="#3fa457"/>`,
    features: eyes(52, 14) + cheeks(62, 25) + `<path d="M40 68 Q50 74 60 68" ${thin}/>` + `<path d="M50 72 L50 84 M50 84 L45 90 M50 84 L55 90" stroke="#ff4d6d" stroke-width="3" stroke-linecap="round" fill="none"/>` }),
  parrot: () => face({ c: '#3cc46a', head: 'round',
    top: `<path d="M42 26 Q40 6 50 4 Q46 16 52 24 Q56 10 66 12 Q58 18 58 28 Z" fill="#ff5a4d" ${ln} stroke-width="3"/>`,
    marks: `<circle cx="36" cy="52" r="11" fill="#fff6c9"/><circle cx="64" cy="52" r="11" fill="#fff6c9"/>`,
    features: eyes(52, 14) + `<path d="M40 60 Q50 52 62 60 Q64 74 52 82 Q54 72 48 70 Q40 68 40 60 Z" fill="#ffc83d" ${ln} stroke-width="3"/>` }),
  octopus: () => svg(
    `<path d="M20 70 Q12 84 20 90 Q26 82 30 74 M36 76 Q32 92 40 94 Q44 86 44 78 M56 78 Q56 86 60 94 Q68 92 64 76 M70 74 Q74 82 80 90 Q88 84 80 70" fill="#b07cf5" ${ln}/>`
    + `<path d="M50 10 C76 10 86 32 84 52 C82 70 68 80 50 80 C32 80 18 70 16 52 C14 32 24 10 50 10 Z" fill="#b07cf5" ${ln}/>`
    + `<circle cx="32" cy="30" r="4" fill="#d6b8ff"/><circle cx="66" cy="24" r="3" fill="#d6b8ff"/>` + eyes(52, 12) + cheeks(62, 22) + smile(64)),
  squid: () => svg(
    `<path d="M30 66 Q24 84 30 94 M40 70 Q38 86 42 96 M50 70 L50 96 M60 70 Q62 86 58 96 M70 66 Q76 84 70 94" ${thin} stroke="#ff7fa8" stroke-width="7"/><path d="M30 66 Q24 84 30 94 M40 70 Q38 86 42 96 M50 70 L50 96 M60 70 Q62 86 58 96 M70 66 Q76 84 70 94" ${thin} stroke-width="2" opacity=".35"/>`
    + `<path d="M50 4 L66 24 Q76 46 72 66 Q62 76 50 76 Q38 76 28 66 Q24 46 34 24 Z" fill="#ff9cbb" ${ln}/>`
    + `<path d="M34 24 L18 30 L30 42 Z M66 24 L82 30 L70 42 Z" fill="#ff7fa8" ${ln} stroke-width="3"/>` + eyes(52, 10) + cheeks(62, 17) + smile(63)),
  flamingo: () => face({ c: '#ff9ccf', head: 'round',
    top: `<path d="M46 26 Q48 14 56 12" ${thin} stroke-width="3"/>`,
    features: eyes(48, 12) + cheeks(58, 22) + `<path d="M44 58 Q56 56 64 66 Q66 76 58 80 Q60 70 54 66 Q48 64 44 58 Z" fill="#fff6e3" ${ln} stroke-width="3"/><path d="M58 70 Q64 72 62 79 Q58 80 57 76 Z" fill="${INK}"/>` }),
  peacock: () => {
    let fan = '';
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (1.05 + i * 0.15), x = 50 + Math.cos(a) * 34, y = 58 + Math.sin(a) * 34;
      fan += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="#2fb7a6" ${ln} stroke-width="3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#2f5fd0"/>`;
    }
    return face({ c: '#2f7fe0', head: 'tall', behind: fan,
      top: `<path d="M44 22 L40 10 M50 20 L50 6 M56 22 L60 10" ${thin} stroke-width="2.4"/><circle cx="40" cy="9" r="3" fill="#2fb7a6" ${ln} stroke-width="2"/><circle cx="50" cy="5" r="3" fill="#2fb7a6" ${ln} stroke-width="2"/><circle cx="60" cy="9" r="3" fill="#2fb7a6" ${ln} stroke-width="2"/>`,
      marks: `<ellipse cx="38" cy="50" rx="9" ry="7" fill="#fff"/><ellipse cx="62" cy="50" rx="9" ry="7" fill="#fff"/>`,
      features: eyes(50, 12) + `<path d="M44 60 L56 60 L50 70 Z" fill="#ffc83d" ${ln} stroke-width="3"/>` + cheeks(64, 20) });
  },
  sloth: () => face({ c: '#b99472', head: 'wide',
    marks: `<ellipse cx="50" cy="60" rx="30" ry="24" fill="#e9d3b5"/><path d="M26 50 Q36 44 44 54 Q40 60 30 58 Z M74 50 Q64 44 56 54 Q60 60 70 58 Z" fill="#5a3f2b"/>`,
    features: `<circle cx="37" cy="53" r="3" fill="#fff"/><circle cx="63" cy="53" r="3" fill="#fff"/>` + `<ellipse cx="50" cy="64" rx="5" ry="3.6" fill="${INK}"/>` + `<path d="M40 70 Q50 78 60 70" ${thin}/>` + cheeks(66, 24) }),
  otter: () => face({ c: '#9a6a46', ear: 'small', earC: '#9a6a46',
    marks: `<ellipse cx="50" cy="72" rx="30" ry="18" fill="#f1dcc2"/>`,
    features: eyes(52, 12) + cheeks(64, 22) + nose(64, INK, 5) + smile(70) + whiskers(70) }),
  llama: () => face({ c: '#fff3df', head: 'tall', ear: 'tall', earIn: '#f2c9a0',
    top: `<circle cx="42" cy="22" r="8" fill="#fff3df" ${ln} stroke-width="3"/><circle cx="52" cy="18" r="9" fill="#fff3df" ${ln} stroke-width="3"/><circle cx="61" cy="23" r="7" fill="#fff3df" ${ln} stroke-width="3"/>`,
    features: muzzle('#f2dcc0', 70, 14, 11) + eyes(50, 12) + cheeks(60, 22) + `<path d="M46 67 Q48 69 50 67 Q52 69 54 67 M50 68 L50 73" ${thin}/>` + `<path d="M44 76 Q50 79 56 76" ${thin}/>` }),
  kangaroo: () => face({ c: '#c98a52', head: 'round', ear: 'tall', earIn: '#f1c59b',
    features: muzzle('#f1d3ae', 68, 16, 12) + eyes(50, 12) + cheeks(60, 22) + nose(63, INK, 5) + smile(71) }),
  scorpion: () => face({ c: '#f2a65a', head: 'wide',
    behind: `<path d="M74 52 Q94 40 88 18 Q82 6 70 12 Q78 16 76 24" fill="none" ${ln} stroke="#d9823a" stroke-width="9"/><path d="M74 52 Q94 40 88 18 Q82 6 70 12" fill="none" ${thin}/><path d="M70 12 L62 8 L68 18 Z" fill="${INK}"/>`
      + `<path d="M16 58 Q4 50 8 38 Q14 32 20 38 L16 44 L24 44 Q26 52 16 58 Z" fill="#f2a65a" ${ln} stroke-width="3"/>`,
    features: eyes(54, 13) + cheeks(64, 24) + smile(66) }),
  bat: () => face({ c: '#7a6aa8', head: 'round', ear: 'bigpoint', earIn: '#c7b8ee',
    behind: `<path d="M20 56 Q4 40 2 60 Q10 62 12 72 Q20 66 26 74 Z M80 56 Q96 40 98 60 Q90 62 88 72 Q80 66 74 74 Z" fill="#5e4f8c" ${ln} stroke-width="3"/>`,
    features: eyes(54, 11) + cheeks(64, 21) + `<path d="M42 68 Q50 74 58 68" ${thin}/><path d="M45 69 L46.5 73 L48 69.6 M52 69.6 L53.5 73 L55 69" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` }),
  swan: () => face({ c: '#ffffff', head: 'round',
    features: eyes(50, 12) + cheeks(60, 22) + `<path d="M40 58 Q50 52 60 58 L50 72 Z" fill="#ff9a3c" ${ln} stroke-width="3"/><path d="M42 57 Q50 52 58 57 L56 60 Q50 57 44 60 Z" fill="${INK}"/>` }),
  whale: () => svg(
    `<path d="M50 20 Q44 10 36 12 M50 20 Q50 8 50 4 M50 20 Q56 10 64 12" ${thin} stroke="#6ec6ff" stroke-width="4"/>`
    + `<ellipse cx="50" cy="60" rx="40" ry="30" fill="#4f8fe0" ${ln}/>`
    + `<path d="M12 66 Q50 92 88 66 Q86 88 50 90 Q14 88 12 66 Z" fill="#dff0ff"/><ellipse cx="50" cy="60" rx="40" ry="30" fill="none" ${ln}/>`
    + eyes(54, 14) + cheeks(64, 26) + `<path d="M40 70 Q50 76 60 70" ${thin}/>`),
  dodo: () => face({ c: '#8f9cc2', head: 'round',
    top: `<path d="M48 26 Q44 12 50 8 Q52 16 56 14 Q54 22 54 26" fill="#fff6e3" ${ln} stroke-width="3"/>`,
    features: eyes(48, 13) + cheeks(58, 23) + `<path d="M38 58 Q50 50 62 58 Q66 72 54 80 Q56 70 50 68 Q40 66 38 58 Z" fill="#ffd77a" ${ln} stroke-width="3"/>` }),

  /* ---- set 3: people heroes ---- */
  cowboy: () => person({ skin: '#f2c29a', hair: BANGS, front: '#8a5a33',
    top: `<path d="M30 30 Q30 8 50 8 Q70 8 70 30 Z" fill="#b5713b" ${ln}/><path d="M30 26 H70" stroke="#7d4a22" stroke-width="5"/><ellipse cx="50" cy="31" rx="42" ry="8" fill="#c8823f" ${ln}/>` }),
  chef: () => person({ skin: '#e8b48c', hair: BANGS, front: '#4a3326',
    top: `<circle cx="34" cy="16" r="11" fill="#fff" ${ln}/><circle cx="50" cy="10" r="12" fill="#fff" ${ln}/><circle cx="66" cy="16" r="11" fill="#fff" ${ln}/><rect x="28" y="18" width="44" height="16" rx="3" fill="#fff" ${ln}/>`,
    features: eyes(57, 11) + cheeks(67, 19) + `<path d="M38 70 Q44 64 50 69 Q56 64 62 70 Q56 74 50 71 Q44 74 38 70 Z" fill="#4a3326"/>` + `<path d="M45 77 Q50 80 55 77" ${thin}/>` }),
  pilot: () => person({ skin: '#c98b5e', hair: BANGS, front: '#2b2b38',
    top: `<path d="M20 38 Q22 12 50 12 Q78 12 80 38 Z" fill="#2f4a8a" ${ln}/><path d="M16 38 H84" ${ln} stroke-width="5"/><path d="M38 24 Q44 20 50 26 Q56 20 62 24 Q56 30 50 28 Q44 30 38 24 Z" fill="#ffc83d" stroke="${INK}" stroke-width="2"/>` }),
  firefighter: () => person({ skin: '#f6d0b0', hair: BANGS, front: '#a8551f',
    top: `<path d="M18 40 Q18 8 50 8 Q82 8 82 40 Z" fill="#ff4d3d" ${ln}/><path d="M50 8 L50 40" stroke="#c9302a" stroke-width="4"/><ellipse cx="50" cy="40" rx="40" ry="6" fill="#ff4d3d" ${ln}/><path d="M42 18 L50 12 L58 18 L58 28 L50 33 L42 28 Z" fill="#ffc83d" stroke="${INK}" stroke-width="2.4"/>` }),
  astronaut: () => svg(
    `<rect x="44" y="0" width="12" height="8" rx="3" fill="#c9d3e6" ${ln} stroke-width="3"/>`
    + `<circle cx="50" cy="54" r="44" fill="#f4f6fb" ${ln}/><circle cx="50" cy="56" r="33" fill="#9fd2ff" ${ln} stroke-width="3"/>`
    + `<ellipse cx="50" cy="60" rx="24" ry="25" fill="#c98b5e"/><path d="M26 56 C26 36 36 32 50 32 C64 32 74 36 74 56 Q66 44 50 44 Q34 44 26 56 Z" fill="#2b2b38"/>`
    + eyes(60, 9) + cheeks(69, 16) + `<path d="M45 74 Q50 78 55 74" ${thin}/>` + `<path d="M28 38 Q36 30 46 30" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/>`
    + `<circle cx="18" cy="78" r="5" fill="#ff6b5e" ${ln} stroke-width="2.4"/>`),
  ninja: () => svg(
    `<path d="M80 56 Q96 52 98 62 Q90 62 84 66 Z M80 62 Q94 66 92 76 Q86 72 80 70 Z" fill="#33364a" ${ln} stroke-width="3"/>`
    + `<ellipse cx="50" cy="56" rx="32" ry="33" fill="#33364a" ${ln}/>`
    + `<rect x="22" y="44" width="56" height="20" rx="10" fill="#f2c29a" ${ln} stroke-width="3"/>`
    + `<path d="M18 46 H82" stroke="#ff4d3d" stroke-width="5"/>` + eyes(55, 12) + `<ellipse cx="31" cy="60" rx="4.5" ry="2.6" fill="${BLUSH}" opacity=".6"/><ellipse cx="69" cy="60" rx="4.5" ry="2.6" fill="${BLUSH}" opacity=".6"/>`),
  elf: () => person({ skin: '#f6d0b0', ears: 'elf', hair: BANGS, front: '#ffd25c',
    top: `<path d="M22 36 Q36 -4 84 10 Q66 12 78 36 Z" fill="#3cb46e" ${ln}/><path d="M20 38 H80" ${ln} stroke-width="5"/><circle cx="86" cy="11" r="5" fill="#ffd25c" ${ln} stroke-width="2.4"/>` }),
  mermaid: () => person({ skin: '#f2c29a', front: '#2fc3b0', hair: BOB,
    back: `<path d="M22 50 Q8 80 20 96 Q30 90 30 70 Z M78 50 Q92 80 80 96 Q70 90 70 70 Z" fill="#2fc3b0" ${ln}/>`,
    top: `<path d="M66 26 L69 33 L76 33 L70 37 L72 44 L66 40 L60 44 L62 37 L56 33 L63 33 Z" fill="#ffb3c4" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` }),
  super: () => person({ skin: '#d9a06b', hair: BANGS, front: '#2b2b38',
    back: `<path d="M24 76 L6 98 L94 98 L76 76 Z" fill="#ff4d3d" ${ln}/>`,
    features: `<path d="M24 54 Q34 46 50 54 Q66 46 76 54 Q74 64 64 64 Q56 64 50 58 Q44 64 36 64 Q26 64 24 54 Z" fill="#ff4d3d" ${ln} stroke-width="3"/>`
      + `<circle cx="39" cy="57" r="3.6" fill="#fff"/><circle cx="61" cy="57" r="3.6" fill="#fff"/>` + cheeks(69, 19) + `<path d="M43 74 Q50 80 57 74" ${thin}/>` }),
  genie: () => person({ skin: '#5fa8ff', hair: '', front: '',
    top: `<path d="M44 26 Q40 6 54 4 Q64 4 62 14 Q56 8 52 14 Q58 20 56 26 Z" fill="#2b2b38" ${ln} stroke-width="3"/><rect x="42" y="22" width="16" height="6" rx="3" fill="#ffc83d" ${ln} stroke-width="2.4"/>`
      + `<circle cx="20" cy="70" r="4.5" fill="none" stroke="#ffc83d" stroke-width="3"/><circle cx="80" cy="70" r="4.5" fill="none" stroke="#ffc83d" stroke-width="3"/>`,
    features: eyes(56, 11) + cheeks(66, 19) + `<path d="M40 72 Q50 82 60 72" ${thin}/>` + `<path d="M36 44 L44 42 M64 44 L56 42" ${thin} stroke-width="3"/>` }),
  wizard: () => person({ skin: '#f6d0b0',
    features: eyes(54, 11) + cheeks(62, 20)
      + `<path d="M24 60 Q26 98 50 98 Q74 98 76 60 Q68 70 58 66 Q50 72 42 66 Q32 70 24 60 Z" fill="#fff" ${ln}/><path d="M40 66 Q50 60 60 66 Q50 70 40 66 Z" fill="#fff" ${ln} stroke-width="2.4"/>`,
    top: `<path d="M24 38 L52 -2 L78 38 Z" fill="#7a5cff" ${ln}/><ellipse cx="50" cy="38" rx="38" ry="7" fill="#7a5cff" ${ln}/>`
      + `<path d="M48 16 L50 11 L52 16 L57 16 L53 19 L55 24 L50 21 L45 24 L47 19 L43 16 Z" fill="#ffd25c"/><circle cx="62" cy="28" r="2.4" fill="#ffd25c"/><circle cx="38" cy="30" r="2" fill="#ffd25c"/>` }),
  fairy: () => person({ skin: '#f6d0b0', hair: BOB, front: '#ff8fc4',
    back: `<ellipse cx="18" cy="42" rx="16" ry="22" transform="rotate(-25 18 42)" fill="#dff3ff" ${ln} stroke-width="3" opacity=".95"/><ellipse cx="82" cy="42" rx="16" ry="22" transform="rotate(25 82 42)" fill="#dff3ff" ${ln} stroke-width="3" opacity=".95"/>`
      + `<ellipse cx="20" cy="74" rx="11" ry="15" transform="rotate(25 20 74)" fill="#ffe0f1" ${ln} stroke-width="3"/><ellipse cx="80" cy="74" rx="11" ry="15" transform="rotate(-25 80 74)" fill="#ffe0f1" ${ln} stroke-width="3"/>`,
    top: `<circle cx="34" cy="25" r="5" fill="#ffd25c" ${ln} stroke-width="2.4"/><circle cx="50" cy="20" r="5.5" fill="#ff6b9a" ${ln} stroke-width="2.4"/><circle cx="66" cy="25" r="5" fill="#8fd3ff" ${ln} stroke-width="2.4"/>` }),

  /* ---- set 4: fruit and vegetables (question pictures) ---- */
  apple: () => food(`<path d="M50 30 C30 16 10 34 15 56 C20 80 38 92 50 85 C62 92 80 80 85 56 C90 34 70 16 50 30 Z" fill="#ff5a4d" ${ln}/>`
    + `<path d="M50 30 Q50 18 56 12" ${thin} stroke-width="3.4"/><path d="M56 22 Q66 10 76 16 Q68 26 56 22 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`, 56),
  banana: () => food(`<path d="M18 30 Q20 74 56 82 Q80 84 88 66 Q60 70 44 56 Q30 42 28 24 Z" fill="#ffd84d" ${ln}/><path d="M18 30 L22 18 L30 22 L28 24" fill="#8a5a33" ${ln} stroke-width="3"/><path d="M88 66 L92 70" ${ln}/>`, 62, 52),
  grapes: () => {
    const g = [[38, 34], [54, 32], [70, 36], [30, 50], [46, 48], [62, 50], [38, 64], [54, 64], [46, 78]];
    return food(`<path d="M50 30 Q52 16 60 10" ${thin} stroke-width="3.4"/><path d="M58 18 Q72 8 80 18 Q70 26 58 18 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`
      + g.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#9b6bf2" ${ln} stroke-width="3"/>`).join(''), 49, 46, true);
  },
  strawberry: () => food(`<path d="M50 90 C26 78 12 52 18 36 C24 24 40 26 50 30 C60 26 76 24 82 36 C88 52 74 78 50 90 Z" fill="#ff4d6d" ${ln}/>`
    + [[34, 44], [50, 46], [66, 44], [28, 58], [72, 58], [40, 70], [60, 70], [50, 80]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.8" ry="2.6" fill="#ffe28a"/>`).join('')
    + `<path d="M30 30 L40 20 L46 28 L50 14 L54 28 L60 20 L70 30 Q50 38 30 30 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`, 56),
  watermelon: () => food(`<path d="M8 36 A42 42 0 0 0 92 36 Z" fill="#3fb85a" ${ln}/><path d="M16 36 A34 34 0 0 0 84 36 Z" fill="#ff5a6e"/>`
    + `<path d="M8 36 H92" ${ln}/>` + [[32, 48], [50, 54], [68, 48], [42, 62], [58, 62]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="3" fill="${INK}"/>`).join(''), 44, 50, false, true),
  orange: () => food(`<circle cx="50" cy="56" r="34" fill="#ff9a2e" ${ln}/><path d="M50 22 Q50 14 54 10" ${thin} stroke-width="3.4"/><path d="M52 18 Q64 8 74 14 Q66 24 52 18 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`
    + `<circle cx="34" cy="40" r="1.6" fill="#e07d14"/><circle cx="68" cy="42" r="1.6" fill="#e07d14"/><circle cx="70" cy="70" r="1.6" fill="#e07d14"/>`, 56),
  cherries: () => food(`<path d="M34 64 Q40 34 60 14 M68 62 Q64 36 60 14" ${thin} stroke-width="3.4"/><path d="M60 14 Q74 4 84 12 Q74 22 60 14 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`
    + `<circle cx="32" cy="70" r="17" fill="#e8304a" ${ln}/><circle cx="68" cy="68" r="17" fill="#e8304a" ${ln}/><circle cx="26" cy="64" r="4" fill="#fff" opacity=".5"/>`, 70, 32),
  lemon: () => food(`<path d="M12 56 Q16 30 50 26 Q84 30 88 56 Q84 82 50 86 Q16 82 12 56 Z" fill="#ffe14d" ${ln}/><path d="M88 56 L95 54 M12 56 L5 58" ${ln}/>`, 58),
  pineapple: () => food(`<path d="M50 30 L38 8 L46 14 L50 2 L54 14 L62 8 Z M50 30 L30 16 L44 22 Z M50 30 L70 16 L56 22 Z" fill="#3fb85a" ${ln} stroke-width="3"/>`
    + `<ellipse cx="50" cy="62" rx="28" ry="32" fill="#ffc83d" ${ln}/><path d="M30 46 L70 86 M24 62 L54 92 M40 34 L76 70 M70 46 L30 86 M76 62 L46 92 M60 34 L24 70" stroke="#e09a1a" stroke-width="2.4" fill="none"/>`, 62, 50, true),
  pear: () => food(`<path d="M50 20 C40 20 38 34 36 42 C22 52 18 70 24 80 C32 92 68 92 76 80 C82 70 78 52 64 42 C62 34 60 20 50 20 Z" fill="#b7e05a" ${ln}/><path d="M50 20 Q50 12 54 8" ${thin} stroke-width="3.4"/><path d="M53 14 Q63 6 70 12 Q62 20 53 14 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`, 66),
  peach: () => food(`<path d="M50 28 C26 22 12 44 16 62 C20 82 40 90 50 86 C60 90 80 82 84 62 C88 44 74 22 50 28 Z" fill="#ffb27a" ${ln}/><path d="M50 28 Q58 50 50 86" ${thin} stroke-width="2.4" opacity=".5"/><path d="M50 28 Q60 12 74 16 Q66 28 50 28 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`, 58),
  kiwi: () => food(`<circle cx="50" cy="54" r="38" fill="#9a6a46" ${ln}/><circle cx="50" cy="54" r="31" fill="#8fd14f"/><ellipse cx="50" cy="54" rx="11" ry="8" fill="#f4f7d6"/>`
    + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<ellipse cx="${(50 + Math.cos(a) * 17).toFixed(1)}" cy="${(54 + Math.sin(a) * 15).toFixed(1)}" rx="1.6" ry="2.4" fill="${INK}"/>`; }).join(''), 0),
  coconut: () => food(`<circle cx="50" cy="54" r="36" fill="#8a5a33" ${ln}/><path d="M24 40 L30 36 M70 32 L76 38 M78 58 L84 60 M20 62 L26 64 M40 84 L46 86" stroke="#6b4325" stroke-width="2.6" stroke-linecap="round"/>`, 56),
  mango: () => food(`<path d="M20 58 C16 32 42 18 64 24 C86 30 90 56 78 74 C66 92 32 90 20 58 Z" fill="#ffb02e" ${ln}/><path d="M64 24 Q66 12 72 8" ${thin} stroke-width="3.4"/><path d="M70 14 Q82 6 88 14 Q80 22 70 14 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`, 58),
  melon: () => food(`<ellipse cx="50" cy="56" rx="38" ry="34" fill="#d6ea8a" ${ln}/><path d="M18 46 Q50 36 82 46 M14 62 Q50 50 86 62 M26 80 Q50 66 74 80 M36 26 Q30 56 36 86 M64 26 Q70 56 64 86" stroke="#9fbf4a" stroke-width="2.4" fill="none"/>`, 58),
  carrot: () => food(`<path d="M34 34 L66 34 L52 94 Q50 98 48 94 Z" fill="#ff8a2e" ${ln}/><path d="M40 50 L46 50 M54 64 L60 64 M44 76 L50 76" stroke="#d96a14" stroke-width="2.4"/>`
    + `<path d="M50 34 Q40 14 30 10 Q44 14 50 26 Q50 8 54 4 Q56 18 52 28 Q62 14 72 12 Q62 22 50 34 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`, 46, 50, true),
  broccoli: () => food(`<path d="M42 56 L40 92 L60 92 L58 56 Z" fill="#b7e07a" ${ln}/>`
    + [[30, 44, 15], [50, 34, 17], [70, 44, 15], [40, 58, 13], [60, 58, 13]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3fb85a" ${ln} stroke-width="3"/>`).join(''), 72, 50, true),
  corn: () => food(`<path d="M50 6 Q72 10 74 50 Q74 84 50 92 Q26 84 26 50 Q28 10 50 6 Z" fill="#ffd84d" ${ln}/>`
    + `<path d="M34 24 H66 M30 38 H70 M28 52 H72 M30 66 H70 M34 80 H66 M42 10 V90 M58 10 V90" stroke="#e8b21a" stroke-width="2.2" fill="none"/>`
    + `<path d="M50 92 Q20 84 14 50 Q30 70 46 76 Z M50 92 Q80 84 86 50 Q70 70 54 76 Z" fill="#5ccf6a" ${ln} stroke-width="3"/>`, 50, 50, true),
  eggplant: () => food(`<path d="M58 26 C80 30 90 54 80 74 C70 92 40 96 26 82 C14 70 22 54 34 46 C42 40 44 26 58 26 Z" fill="#8a4fd6" ${ln}/><path d="M48 30 Q56 16 70 22 Q72 34 58 34 Q50 34 48 30 Z" fill="#5ccf6a" ${ln} stroke-width="3"/><path d="M62 22 Q64 12 70 8" ${thin} stroke-width="3.4"/>`, 64, 52, true),
  cucumber: () => food(`<rect x="14" y="34" width="72" height="34" rx="17" transform="rotate(-20 50 51)" fill="#4fbf5a" ${ln}/>`
    + `<circle cx="30" cy="62" r="1.8" fill="#2f8a3d"/><circle cx="56" cy="50" r="1.8" fill="#2f8a3d"/><circle cx="72" cy="40" r="1.8" fill="#2f8a3d"/>`, 52),
  onion: () => food(`<path d="M50 26 C22 34 14 60 26 78 C36 92 64 92 74 78 C86 60 78 34 50 26 Z" fill="#c89ae0" ${ln}/><path d="M50 26 Q44 14 48 6 M50 26 Q56 14 54 6" ${thin} stroke-width="3" stroke="#3fb85a"/><path d="M50 30 Q36 56 44 88 M50 30 Q64 56 56 88" stroke="#a774c4" stroke-width="2.2" fill="none"/>`, 60),
  potato: () => food(`<path d="M16 54 C14 34 34 24 54 26 C78 28 90 42 86 60 C82 80 60 88 40 84 C24 80 18 70 16 54 Z" fill="#d9a66b" ${ln}/><circle cx="30" cy="44" r="2" fill="#a8763f"/><circle cx="70" cy="40" r="2" fill="#a8763f"/><circle cx="74" cy="70" r="2" fill="#a8763f"/>`, 58),
  garlic: () => food(`<path d="M50 20 C28 30 14 56 24 76 C32 90 68 90 76 76 C86 56 72 30 50 20 Z" fill="#fbf6ee" ${ln}/><path d="M50 22 Q36 50 42 88 M50 22 Q64 50 58 88" stroke="#d8cdbb" stroke-width="2.4" fill="none"/><path d="M46 22 Q48 10 50 6 Q52 10 54 22 Z" fill="#fbf6ee" ${ln} stroke-width="3"/>`, 62),

  /* ---- set 5: vehicles, balls, instruments ---- */
  car: () => ride(`<path d="M8 70 L10 54 Q12 46 22 44 L32 30 Q36 26 44 26 L62 26 Q68 26 72 32 L80 44 Q90 46 92 56 L92 70 Z" fill="#ff5a4d" ${ln}/><path d="M36 32 L46 32 L46 44 L28 44 Z M52 32 L64 32 L72 44 L52 44 Z" fill="#bfe6ff" ${ln} stroke-width="3"/>`, wheel(28, 72) + wheel(72, 72), 50, 56),
  taxi: () => ride(`<rect x="40" y="16" width="20" height="10" rx="3" fill="#fff6c9" ${ln} stroke-width="3"/><path d="M8 70 L10 54 Q12 46 22 44 L32 30 Q36 26 44 26 L62 26 Q68 26 72 32 L80 44 Q90 46 92 56 L92 70 Z" fill="#ffd84d" ${ln}/><path d="M36 32 L46 32 L46 44 L28 44 Z M52 32 L64 32 L72 44 L52 44 Z" fill="#bfe6ff" ${ln} stroke-width="3"/><path d="M10 62 H90" stroke="${INK}" stroke-width="5" stroke-dasharray="6 6"/>`, wheel(28, 72) + wheel(72, 72), 50, 54),
  police: () => ride(`<rect x="38" y="16" width="12" height="9" rx="3" fill="#ff4d4d" ${ln} stroke-width="3"/><rect x="50" y="16" width="12" height="9" rx="3" fill="#3f7fff" ${ln} stroke-width="3"/><path d="M8 70 L10 54 Q12 46 22 44 L32 30 Q36 26 44 26 L62 26 Q68 26 72 32 L80 44 Q90 46 92 56 L92 70 Z" fill="#fff" ${ln}/><path d="M10 52 H90 V62 H10 Z" fill="#3f6fd8"/><path d="M36 32 L46 32 L46 44 L28 44 Z M52 32 L64 32 L72 44 L52 44 Z" fill="#bfe6ff" ${ln} stroke-width="3"/>`, wheel(28, 72) + wheel(72, 72), 50, 66),
  ambulance: () => ride(`<rect x="22" y="12" width="12" height="9" rx="3" fill="#ff4d4d" ${ln} stroke-width="3"/><path d="M8 72 L8 22 L62 22 L62 34 L78 34 L92 50 L92 72 Z" fill="#fff" ${ln}/><path d="M66 38 L76 38 L86 50 L66 50 Z" fill="#bfe6ff" ${ln} stroke-width="3"/><path d="M30 30 H40 V40 H50 V50 H40 V60 H30 V50 H20 V40 H30 Z" fill="#ff4d4d"/>`, wheel(26, 74) + wheel(74, 74), 76, 62),
  bus: () => ride(`<rect x="6" y="20" width="88" height="52" rx="10" fill="#ffc83d" ${ln}/><path d="M14 30 H30 V44 H14 Z M36 30 H52 V44 H36 Z M58 30 H74 V44 H58 Z M80 30 H88 V52 H80 Z" fill="#bfe6ff" ${ln} stroke-width="3"/><path d="M6 56 H94" stroke="#e8902a" stroke-width="4"/>`, wheel(24, 74) + wheel(76, 74), 46, 60),
  firetruck: () => ride(`<path d="M12 26 L64 18 M18 30 L18 22 M30 28 L30 20 M42 26 L42 18 M54 24 L54 16" stroke="#c9d3e6" stroke-width="4" stroke-linecap="round"/><path d="M12 26 L64 18" ${thin}/><path d="M6 72 L6 32 L66 32 L66 40 L80 40 L94 54 L94 72 Z" fill="#ff4d3d" ${ln}/><path d="M70 44 L78 44 L88 54 L70 54 Z" fill="#bfe6ff" ${ln} stroke-width="3"/><path d="M6 58 H66" stroke="#ffc83d" stroke-width="4"/>`, wheel(24, 74) + wheel(76, 74), 36, 46),
  tractor: () => ride(`<path d="M30 30 L56 30 L60 52 L84 52 Q92 52 92 60 L92 70 L24 70 Z" fill="#4fbf5a" ${ln}/><path d="M36 34 L52 34 L54 50 L36 50 Z" fill="#bfe6ff" ${ln} stroke-width="3"/><rect x="72" y="36" width="6" height="16" fill="#3a3f55" ${ln} stroke-width="3"/>`, wheel(30, 70, 17) + wheel(80, 76, 10), 74, 61),
  train: () => ride(`<rect x="62" y="14" width="12" height="20" rx="2" fill="#3a3f55" ${ln} stroke-width="3"/><path d="M10 72 L10 26 L44 26 L44 40 L90 40 L90 72 Z" fill="#3f7fe0" ${ln}/><rect x="16" y="32" width="22" height="16" rx="3" fill="#bfe6ff" ${ln} stroke-width="3"/><path d="M90 58 L98 70 L90 70 Z" fill="#ff5a4d" ${ln} stroke-width="3"/><path d="M10 62 H90" stroke="#ffc83d" stroke-width="4"/>`, wheel(24, 76, 9) + wheel(50, 76, 9) + wheel(76, 76, 9), 66, 52),
  plane: () => ride(`<path d="M14 40 L8 20 L20 20 L34 40 Z" fill="#ff5a4d" ${ln} stroke-width="3"/><path d="M10 40 Q10 34 20 34 L76 34 Q96 36 96 48 Q96 58 76 60 L20 60 Q10 60 10 52 Z" fill="#f4f7fb" ${ln}/><path d="M40 60 L52 86 L64 86 L60 60 Z" fill="#3f7fe0" ${ln} stroke-width="3"/><path d="M78 38 Q90 40 92 46 L78 46 Z" fill="#bfe6ff" ${ln} stroke-width="3"/><circle cx="30" cy="46" r="3" fill="#bfe6ff" ${ln} stroke-width="2"/><circle cx="42" cy="46" r="3" fill="#bfe6ff" ${ln} stroke-width="2"/>`, '', 62, 50),
  rocket: () => ride(`<path d="M34 70 L18 86 L34 82 Z M66 70 L82 86 L66 82 Z" fill="#ff5a4d" ${ln} stroke-width="3"/><path d="M42 84 Q50 98 58 84 Z" fill="#ffc83d" ${ln} stroke-width="3"/><path d="M50 6 C70 20 70 56 64 80 L36 80 C30 56 30 20 50 6 Z" fill="#f4f7fb" ${ln}/><circle cx="50" cy="38" r="9" fill="#bfe6ff" ${ln} stroke-width="3"/>`, '', 50, 60),
  boat: () => ride(`<path d="M50 10 L50 62" ${ln}/><path d="M54 14 L84 56 L54 56 Z" fill="#fff" ${ln} stroke-width="3"/><path d="M46 22 L22 56 L46 56 Z" fill="#ff9ccf" ${ln} stroke-width="3"/><path d="M8 62 L92 62 L80 84 L20 84 Z" fill="#b8863d" ${ln}/><path d="M4 90 Q16 84 28 90 T52 90 T76 90 T100 90" stroke="#3f9fe0" stroke-width="3.4" fill="none" stroke-linecap="round"/>`, '', 50, 71),
  speedboat: () => ride(`<path d="M30 44 L52 30 L62 44 Z" fill="#bfe6ff" ${ln} stroke-width="3"/><path d="M4 46 L92 44 Q90 64 74 70 L18 70 Z" fill="#ff5a4d" ${ln}/><path d="M6 54 H88" stroke="#fff" stroke-width="4"/><path d="M2 80 Q14 74 26 80 T50 80 T74 80 T98 80" stroke="#3f9fe0" stroke-width="3.4" fill="none" stroke-linecap="round"/>`, '', 50, 60),
  helicopter: () => ride(`<path d="M14 18 H86" ${ln} stroke-width="5"/><path d="M50 18 V28" ${ln}/><path d="M60 50 L92 44 L96 34 L90 34 L84 42 L60 44" fill="#ffc83d" ${ln} stroke-width="3"/><path d="M16 50 Q16 28 42 28 Q66 28 66 50 Q66 70 42 70 Q16 70 16 50 Z" fill="#ffc83d" ${ln}/><path d="M24 48 Q24 34 40 34 L40 48 Z" fill="#bfe6ff" ${ln} stroke-width="3"/><path d="M26 78 H62 M32 70 L30 78 M54 70 L56 78" ${ln} stroke-width="3"/>`, '', 52, 52),
  bike: () => svg(wheel(24, 66, 16) + wheel(76, 66, 16) + `<path d="M24 66 L42 40 L66 40 L76 66 M42 40 L54 66 L66 40 M54 66 L24 66" fill="none" stroke="#ff5a4d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M36 32 H48 M66 40 L64 28 L72 26" ${ln}/>`),
  moped: () => ride(`<path d="M24 66 Q22 46 40 46 L60 46 L66 28 L74 28" fill="none" ${ln}/><path d="M18 64 Q18 48 34 46 L62 46 Q74 48 78 64 Z" fill="#5fd0c0" ${ln}/><rect x="28" y="38" width="20" height="8" rx="4" fill="#3a3f55" ${ln} stroke-width="3"/>`, wheel(24, 70, 11) + wheel(78, 70, 11), 52, 54),
  kickscooter: () => svg(wheel(20, 76, 9) + wheel(80, 76, 9) + `<path d="M20 70 L76 70 L66 14 M58 14 H74" fill="none" stroke="#3f9fe0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`),
  soccer: () => food(`<circle cx="50" cy="50" r="40" fill="#fff" ${ln}/><path d="M50 30 L62 38 L58 52 L42 52 L38 38 Z" fill="${INK}"/><path d="M50 10 L50 30 M62 38 L84 30 M58 52 L70 72 M42 52 L30 72 M38 38 L16 30" ${thin}/><path d="M14 34 L22 28 L18 22 M86 34 L78 28 L82 22 M26 80 L36 74 L30 68 M74 80 L64 74 L70 68" fill="${INK}" stroke="${INK}" stroke-width="2"/>`, 0),
  basketball: () => food(`<circle cx="50" cy="50" r="40" fill="#ff8a2e" ${ln}/><path d="M10 50 H90 M50 10 V90 M22 22 Q40 50 22 78 M78 22 Q60 50 78 78" ${thin} stroke-width="3"/>`, 0),
  tennis: () => food(`<circle cx="50" cy="50" r="40" fill="#d9ef3a" ${ln}/><path d="M16 28 Q40 50 16 72 M84 28 Q60 50 84 72" stroke="#fff" stroke-width="4" fill="none"/>`, 0),
  football: () => food(`<path d="M10 50 Q50 8 90 50 Q50 92 10 50 Z" fill="#a8551f" ${ln}/><path d="M36 50 H64 M40 44 V56 M47 44 V56 M54 44 V56 M61 44 V56" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`, 0),
  baseball: () => food(`<circle cx="50" cy="50" r="40" fill="#fff" ${ln}/><path d="M22 20 Q38 50 22 80 M78 20 Q62 50 78 80" stroke="#ff4d4d" stroke-width="3" fill="none" stroke-dasharray="4 4"/>`, 0),
  volleyball: () => food(`<circle cx="50" cy="50" r="40" fill="#fff" ${ln}/><path d="M50 10 Q40 46 70 82 M12 40 Q48 44 74 18 M24 80 Q50 60 88 62" stroke="#3f7fe0" stroke-width="3.4" fill="none"/><path d="M50 10 Q62 30 88 62" stroke="#ffc83d" stroke-width="3.4" fill="none"/>`, 0),
  eightball: () => food(`<circle cx="50" cy="50" r="40" fill="#2b2b38" ${ln}/><circle cx="50" cy="44" r="15" fill="#fff"/><text x="50" y="51" text-anchor="middle" font-size="20" font-weight="700" fill="${INK}" font-family="sans-serif">8</text><ellipse cx="34" cy="28" rx="7" ry="4" fill="#fff" opacity=".35"/>`, 0),
  guitar: () => svg(`<path d="M58 40 L86 12" stroke="#8a5a33" stroke-width="8" stroke-linecap="round"/><path d="M82 8 L94 12 L90 20 Z" fill="#3a3f55" ${ln} stroke-width="3"/><path d="M56 42 C66 52 62 64 52 66 C56 78 46 92 30 88 C14 84 10 64 22 56 C24 44 40 38 46 46 C50 40 54 40 56 42 Z" fill="#ff9a3c" ${ln}/><circle cx="40" cy="62" r="7" fill="#5a3a22"/><path d="M58 40 L86 12" stroke="#fff6e3" stroke-width="1.6"/>`),
  piano: () => svg(`<rect x="8" y="22" width="84" height="56" rx="6" fill="#fff" ${ln}/>` + [20, 32, 44, 56, 68, 80].map(x => `<path d="M${x} 22 V78" ${thin} stroke-width="2.4"/>`).join('') + [16, 28, 52, 64, 76].map(x => `<rect x="${x}" y="22" width="8" height="32" rx="2" fill="${INK}"/>`).join('')),
  drum: () => svg(`<path d="M28 20 L46 34 M72 20 L54 34" stroke="#c98a52" stroke-width="5" stroke-linecap="round"/><circle cx="26" cy="18" r="4" fill="#fff6e3" ${ln} stroke-width="2.4"/><circle cx="74" cy="18" r="4" fill="#fff6e3" ${ln} stroke-width="2.4"/><path d="M14 44 L14 76 Q50 92 86 76 L86 44" fill="#ff4d4d" ${ln}/><path d="M18 50 L34 80 L50 52 L66 82 L82 50" stroke="#ffc83d" stroke-width="3.4" fill="none" stroke-linejoin="round"/><ellipse cx="50" cy="44" rx="36" ry="11" fill="#fff6e3" ${ln}/>`),
  trumpet: () => svg(`<path d="M10 46 H62 M10 54 H62" stroke="#e8a91a" stroke-width="7" stroke-linecap="round"/><path d="M62 38 L90 24 L90 76 L62 62 Z" fill="#ffd25c" ${ln}/><path d="M10 40 V60" ${ln}/><rect x="28" y="30" width="5" height="14" rx="2" fill="#ffd25c" ${ln} stroke-width="2.4"/><rect x="38" y="30" width="5" height="14" rx="2" fill="#ffd25c" ${ln} stroke-width="2.4"/><rect x="48" y="30" width="5" height="14" rx="2" fill="#ffd25c" ${ln} stroke-width="2.4"/><path d="M20 58 Q40 72 60 58" fill="none" stroke="#e8a91a" stroke-width="5"/>`),
  violin: () => svg(`<path d="M50 4 V38" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/><path d="M50 30 C66 30 70 42 62 50 C72 56 72 76 62 84 C54 92 46 92 38 84 C28 76 28 56 38 50 C30 42 34 30 50 30 Z" fill="#c8682a" ${ln}/><path d="M42 60 Q40 56 44 54 M58 60 Q60 56 56 54" ${thin} stroke-width="2.2"/><path d="M50 40 V82" stroke="#fff6e3" stroke-width="1.6"/><path d="M14 90 L86 22" stroke="#8a5a33" stroke-width="3" stroke-linecap="round"/>`),
  sax: () => svg(`<path d="M42 8 L48 8 L52 60 Q54 82 70 80 Q80 78 78 64 L70 56" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 8 L48 8 L52 60 Q54 82 70 80 Q80 78 78 64 L70 56" fill="none" stroke="#ffd25c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 50 L84 46 L82 66 Z" fill="#ffd25c" ${ln} stroke-width="3"/>` + [24, 34, 44].map(y => `<circle cx="56" cy="${y}" r="3.4" fill="#fff6e3" ${ln} stroke-width="2"/>`).join('')),
};

/** Shop ids that use a drawing; the key is the category, the value maps item id to drawing name. */
const MAP = {
  hero: { fox: 'fox', frog: 'frog', monkey: 'monkey', panda: 'panda', koala: 'koala', tiger: 'tiger', lion: 'lion', unicorn: 'unicorn',
    wolf: 'wolf', bear: 'bear', rhino: 'rhino', hippo: 'hippo', leopard: 'leopard', gorilla: 'gorilla', ghost: 'ghost',
    robot: 'robot', alien: 'alien', trex: 'trex', dragon: 'dragon', shark: 'shark', croc: 'croc', eagle: 'eagle', mammoth: 'mammoth',
    cowboy: 'cowboy', chef: 'chef', pilot: 'pilot', firefighter: 'firefighter', astronaut: 'astronaut', ninja: 'ninja', elf: 'elf',
    mermaid: 'mermaid', super: 'super', genie: 'genie', wizard: 'wizard', fairy: 'fairy' },
  ride: { scooter: 'kickscooter', bike: 'bike', tractor: 'tractor', boat: 'boat', firetruck: 'firetruck', train: 'train',
    heli: 'helicopter', rocket: 'rocket' },
  toy: { ball: 'soccer', hoop: 'basketball', drum: 'drum', trumpet: 'trumpet', guitar: 'guitar' },
  pet: { chick: 'chick', puppy: 'puppy', kitten: 'kitten', mouse: 'mouse', hamster: 'hamster', bunny: 'bunny', pig: 'pig',
    penguin: 'penguin', owl: 'owl', turtle: 'turtle', ladybug: 'ladybug', bee: 'bee', butterfly: 'butterfly', crab: 'crab',
    hedgehog: 'hedgehog', snake: 'snake', parrot: 'parrot', octopus: 'octopus', squid: 'squid', flamingo: 'flamingo',
    peacock: 'peacock', sloth: 'sloth', otter: 'otter', llama: 'llama', kangaroo: 'kangaroo', scorpion: 'scorpion', bat: 'bat',
    swan: 'swan', dino: 'trex', whale: 'whale', dodo: 'dodo', babydragon: 'dragon' },
};

/** Emoji in questions and memory cards that have a drawing. Each emoji maps to one drawing, so options never look alike. */
const EMOJI = {
  '🐶': 'puppy', '🐱': 'kitten', '🦁': 'lion', '🐸': 'frog', '🐷': 'pig', '🐰': 'bunny', '🐵': 'monkey', '🐼': 'panda', '🐯': 'tiger',
  '🐻': 'bear', '🦊': 'fox', '🐨': 'koala', '🐢': 'turtle', '🐳': 'whale', '🐙': 'octopus', '🦀': 'crab', '🦈': 'shark', '🦋': 'butterfly',
  '🐝': 'bee', '🐞': 'ladybug', '🐍': 'snake', '🦉': 'owl', '🐧': 'penguin', '🦜': 'parrot', '🦅': 'eagle', '🐭': 'mouse', '🐹': 'hamster',
  '🦏': 'rhino', '🐊': 'croc', '🦇': 'bat', '🦢': 'swan', '🦩': 'flamingo', '🦚': 'peacock', '🦥': 'sloth', '🦦': 'otter', '🦙': 'llama',
  '🦘': 'kangaroo', '🦂': 'scorpion', '🦍': 'gorilla', '🐺': 'wolf', '🐉': 'dragon', '🦖': 'trex', '🦄': 'unicorn', '🐥': 'chick',
  '🦛': 'hippo', '🐆': 'leopard', '🦣': 'mammoth', '👻': 'ghost', '🤖': 'robot', '👽': 'alien', '🦤': 'dodo', '🦔': 'hedgehog',
  '🍎': 'apple', '🍌': 'banana', '🍇': 'grapes', '🍓': 'strawberry', '🍉': 'watermelon', '🍊': 'orange', '🍒': 'cherries', '🍋': 'lemon',
  '🍍': 'pineapple', '🍐': 'pear', '🍑': 'peach', '🥝': 'kiwi', '🥥': 'coconut', '🥭': 'mango', '🍈': 'melon',
  '🚗': 'car', '🚕': 'taxi', '🚓': 'police', '🚑': 'ambulance', '🚌': 'bus', '🚒': 'firetruck', '🚜': 'tractor', '🚂': 'train',
  '✈️': 'plane', '🚀': 'rocket', '⛵': 'boat', '🚤': 'speedboat', '🚁': 'helicopter', '🚲': 'bike', '🛵': 'moped', '🛴': 'kickscooter',
  '⚽': 'soccer', '🏀': 'basketball', '🎾': 'tennis', '🏈': 'football', '⚾': 'baseball', '🏐': 'volleyball', '🎱': 'eightball',
  '🎸': 'guitar', '🎹': 'piano', '🥁': 'drum', '🎺': 'trumpet', '🎻': 'violin', '🎷': 'sax',
  '🥕': 'carrot', '🥦': 'broccoli', '🌽': 'corn', '🍆': 'eggplant', '🥒': 'cucumber', '🧅': 'onion', '🥔': 'potato', '🧄': 'garlic',
};
const EMOJI_RE = new RegExp(Object.keys(EMOJI).sort((a, b) => b.length - a.length).join('|'), 'gu');
/** Swap every emoji that has a drawing for its SVG; everything else in the markup stays as it is. */
const artify = html => String(html).replace(EMOJI_RE, m => DRAW[EMOJI[m]]());

/** SVG markup for a shop item, or null when it still uses its emoji. */
function artFor(cat, id) {
  const name = MAP[cat] && MAP[cat][id];
  return name && DRAW[name] ? DRAW[name]() : null;
}
/** The item's picture: its drawing if it has one, otherwise its emoji. */
const pic = (cat, it) => artFor(cat, it[0]) || it[1];

export { DRAW, EMOJI, MAP, artFor, artify, pic };
