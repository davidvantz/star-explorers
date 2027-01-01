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


/** A rounded badge with a short label, for symbol-like icons (123, +, ABC). */
const badge = (label, bg, size = 40) => svg(`<rect x="8" y="8" width="84" height="84" rx="22" fill="${bg}" ${ln}/><text x="50" y="${50 + size * 0.36}" text-anchor="middle" font-size="${size}" font-weight="800" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke" font-family="Fredoka, 'Arial Rounded MT Bold', sans-serif">${label}</text>`);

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
    + `<path d="M19 62 L5 58 M18 70 L4 72 M20 77 L7 85 M25 83 L15 94 M81 62 L95 58 M82 70 L96 72 M80 77 L93 85 M75 83 L85 94" ${ln}/>`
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
  // 8 arms on purpose: the legs stage asks children to count them.
  octopus: () => svg(
    `<path d="M17.0 60 Q15.0 80 11.0 92 M26.4 60 Q24.4 80 22.4 92 M35.8 60 Q33.8 80 31.8 92 M45.2 60 Q43.2 80 41.2 92 M54.6 60 Q56.6 80 58.6 92 M64.0 60 Q66.0 80 68.0 92 M73.4 60 Q75.4 80 77.4 92 M82.8 60 Q84.8 80 88.8 92" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M17.0 60 Q15.0 80 11.0 92 M26.4 60 Q24.4 80 22.4 92 M35.8 60 Q33.8 80 31.8 92 M45.2 60 Q43.2 80 41.2 92 M54.6 60 Q56.6 80 58.6 92 M64.0 60 Q66.0 80 68.0 92 M73.4 60 Q75.4 80 77.4 92 M82.8 60 Q84.8 80 88.8 92" fill="none" stroke="#b07cf5" stroke-width="6" stroke-linecap="round"/>`
    + `<path d="M50 8 C74 8 84 28 82 46 C80 62 68 70 50 70 C32 70 20 62 18 46 C16 28 26 8 50 8 Z" fill="#b07cf5" ${ln}/>`
    + `<circle cx="32" cy="26" r="4" fill="#d6b8ff"/><circle cx="66" cy="20" r="3" fill="#d6b8ff"/>` + eyes(44, 12) + cheeks(54, 22) + smile(56)),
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

  /* ---- set 6: word pictures and clothes ---- */
  sun: () => food(Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(50 + Math.cos(a) * 30).toFixed(1)} ${(50 + Math.sin(a) * 30).toFixed(1)} L${(50 + Math.cos(a) * 44).toFixed(1)} ${(50 + Math.sin(a) * 44).toFixed(1)}" stroke="#ffb02e" stroke-width="6" stroke-linecap="round"/>`; }).join('')
    + `<circle cx="50" cy="50" r="26" fill="#ffd84d" ${ln}/>`, 50),
  moon: () => food(`<path d="M62 10 C36 12 20 36 24 60 C28 82 52 94 74 86 C50 84 34 66 36 46 C38 28 48 16 62 10 Z" fill="#ffe27a" ${ln}/>`, 52, 36, true),
  star: () => food(`<path d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z" fill="#ffd84d" ${ln}/>`, 52, 50, true),
  rainbow: () => svg([['#ff5a4d', 44], ['#ffb02e', 37], ['#ffe14d', 30], ['#5fd16b', 23], ['#4f8fe0', 16]].map(([c, r]) => `<path d="M${50 - r} 70 A${r} ${r} 0 0 1 ${50 + r} 70" stroke="${c}" stroke-width="8" fill="none"/>`).join('')
    + `<circle cx="14" cy="74" r="9" fill="#fff" ${ln} stroke-width="3"/><circle cx="24" cy="76" r="8" fill="#fff" ${ln} stroke-width="3"/><circle cx="86" cy="74" r="9" fill="#fff" ${ln} stroke-width="3"/><circle cx="76" cy="76" r="8" fill="#fff" ${ln} stroke-width="3"/>`),
  heart: () => food(`<path d="M50 88 C12 62 6 36 22 24 C34 16 46 22 50 34 C54 22 66 16 78 24 C94 36 88 62 50 88 Z" fill="#ff4d6d" ${ln}/>`, 50),
  house: () => svg(`<path d="M12 46 L50 12 L88 46 Z" fill="#ff5a4d" ${ln}/><rect x="20" y="44" width="60" height="44" fill="#ffe7b8" ${ln}/><rect x="42" y="60" width="16" height="28" rx="3" fill="#a8551f" ${ln} stroke-width="3"/><rect x="26" y="54" width="12" height="12" fill="#bfe6ff" ${ln} stroke-width="3"/><rect x="62" y="54" width="12" height="12" fill="#bfe6ff" ${ln} stroke-width="3"/><rect x="64" y="20" width="9" height="16" fill="#a8551f" ${ln} stroke-width="3"/>`),
  door: () => svg(`<rect x="24" y="8" width="52" height="86" rx="6" fill="#b8763d" ${ln}/><rect x="32" y="16" width="36" height="28" rx="3" fill="none" stroke="#8a5420" stroke-width="3"/><rect x="32" y="52" width="36" height="34" rx="3" fill="none" stroke="#8a5420" stroke-width="3"/><circle cx="66" cy="50" r="4" fill="#ffd25c" ${ln} stroke-width="2"/>`),
  key: () => svg(`<circle cx="28" cy="50" r="18" fill="#ffd25c" ${ln}/><circle cx="28" cy="50" r="7" fill="#fffaf0" ${ln} stroke-width="3"/><path d="M44 46 H90 V54 H44 Z M74 54 V66 H82 V54 M62 54 V62 H68 V54" fill="#ffd25c" ${ln} stroke-width="3.4"/>`),
  tree: () => svg(`<rect x="42" y="56" width="16" height="36" fill="#9a6a46" ${ln}/><circle cx="50" cy="30" r="20" fill="#4fbf5a" ${ln}/><circle cx="30" cy="48" r="18" fill="#4fbf5a" ${ln}/><circle cx="70" cy="48" r="18" fill="#4fbf5a" ${ln}/><circle cx="50" cy="44" r="18" fill="#4fbf5a"/><circle cx="38" cy="36" r="3" fill="#ff5a4d"/><circle cx="62" cy="50" r="3" fill="#ff5a4d"/><circle cx="46" cy="54" r="3" fill="#ff5a4d"/>`),
  book: () => svg(`<path d="M50 24 Q30 14 8 18 L8 80 Q30 76 50 86 Q70 76 92 80 L92 18 Q70 14 50 24 Z" fill="#fff" ${ln}/><path d="M50 24 V86" ${ln} stroke-width="3"/><path d="M18 32 H40 M18 42 H40 M18 52 H40 M60 32 H82 M60 42 H82 M60 52 H82" stroke="#bfc6d8" stroke-width="3" stroke-linecap="round"/><path d="M8 80 Q30 76 50 86 Q70 76 92 80 L92 88 Q70 84 50 94 Q30 84 8 88 Z" fill="#3f7fe0" ${ln} stroke-width="3"/>`),
  egg: () => food(`<path d="M50 8 C28 8 16 44 18 62 C20 82 34 92 50 92 C66 92 80 82 82 62 C84 44 72 8 50 8 Z" fill="#fff8ec" ${ln}/>`, 60),
  umbrella: () => svg(`<path d="M50 50 V82 Q50 92 40 90 Q34 88 34 82" fill="none" ${ln}/><path d="M6 52 Q8 14 50 12 Q92 14 94 52 Q84 44 72 52 Q62 44 50 52 Q38 44 28 52 Q16 44 6 52 Z" fill="#7a5cff" ${ln}/><path d="M50 12 Q38 30 28 52 M50 12 Q62 30 72 52" stroke="#5a3fd6" stroke-width="3" fill="none"/>`),
  gift: () => svg(`<rect x="12" y="40" width="76" height="50" rx="4" fill="#ff5a6e" ${ln}/><rect x="8" y="28" width="84" height="16" rx="4" fill="#ff7a8a" ${ln}/><rect x="44" y="28" width="12" height="62" fill="#ffd25c" ${ln} stroke-width="3"/><path d="M50 28 Q30 4 22 16 Q20 28 50 28 Q70 4 78 16 Q80 28 50 28 Z" fill="#ffd25c" ${ln} stroke-width="3"/>`),
  pizza: () => food(`<path d="M50 92 L10 22 Q50 2 90 22 Z" fill="#ffd27a" ${ln}/><path d="M10 22 Q50 2 90 22 L84 32 Q50 14 16 32 Z" fill="#d9944a" ${ln} stroke-width="3"/><circle cx="40" cy="40" r="6" fill="#ff5a4d"/><circle cx="62" cy="44" r="6" fill="#ff5a4d"/><circle cx="50" cy="66" r="5" fill="#ff5a4d"/>`, 54, 50, true),
  kite: () => svg(`<path d="M50 6 L82 40 L50 74 L18 40 Z" fill="#ff5a4d" ${ln}/><path d="M50 6 V74 M18 40 H82" stroke="${INK}" stroke-width="2.4"/><path d="M50 6 L82 40 L50 40 Z" fill="#ffd25c"/><path d="M50 40 L18 40 L50 74 Z" fill="#3f9fe0"/><path d="M50 6 L82 40 L50 74 L18 40 Z" fill="none" ${ln}/><path d="M50 74 Q40 84 50 88 Q60 92 52 98" fill="none" ${thin}/><path d="M44 84 L50 80 L50 88 Z M54 92 L60 90 L58 96 Z" fill="#7a5cff"/>`),
  van: () => ride(`<path d="M6 72 L6 30 Q6 22 14 22 L70 22 Q80 22 86 32 L94 50 L94 72 Z" fill="#5fd0c0" ${ln}/><path d="M66 30 L78 30 L86 48 L66 48 Z M14 30 H36 V48 H14 Z M42 30 H60 V48 H42 Z" fill="#bfe6ff" ${ln} stroke-width="3"/>`, wheel(24, 74) + wheel(76, 74), 50, 60),
  juice: () => food(`<rect x="22" y="22" width="56" height="70" rx="6" fill="#ff9a2e" ${ln}/><path d="M22 34 H78" ${ln} stroke-width="3"/><path d="M60 22 L64 6 L76 4" fill="none" ${ln} stroke-width="3"/><circle cx="50" cy="76" r="9" fill="#ffd84d" ${ln} stroke-width="2.4"/>`, 52),
  peanut: () => food(`<path d="M50 8 C30 8 26 30 34 42 C24 54 26 92 50 92 C74 92 76 54 66 42 C74 30 70 8 50 8 Z" fill="#e3b06b" ${ln}/><path d="M40 22 L44 24 M56 20 L60 22 M38 66 L42 68 M58 70 L62 72" stroke="#b5823e" stroke-width="2.4" stroke-linecap="round"/>`, 62, 50, true),
  ice: () => food(`<path d="M20 30 L50 16 L84 28 L84 70 L54 86 L20 72 Z" fill="#cfeeff" ${ln}/><path d="M20 30 L52 42 L84 28 M52 42 L54 86" stroke="${INK}" stroke-width="3" fill="none"/><path d="M28 40 L36 44" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`, 62, 38, true),
  honey: () => food(`<rect x="34" y="8" width="32" height="12" rx="3" fill="#b8763d" ${ln} stroke-width="3"/><path d="M28 20 H72 Q90 40 86 66 Q82 92 50 92 Q18 92 14 66 Q10 40 28 20 Z" fill="#ffc83d" ${ln}/><path d="M22 34 Q34 44 30 52 Q40 46 46 36 Q56 46 64 38 Q70 46 78 36" fill="#ff9e1a" stroke="none"/>`, 64),
  flower: () => food([0, 1, 2, 3, 4].map(i => { const a = i * Math.PI * 2 / 5 - Math.PI / 2; return `<circle cx="${(50 + Math.cos(a) * 22).toFixed(1)}" cy="${(46 + Math.sin(a) * 22).toFixed(1)}" r="16" fill="#ff9ccf" ${ln}/>`; }).join('') + `<circle cx="50" cy="46" r="16" fill="#ffd84d" ${ln}/><path d="M50 72 V96" stroke="#3fb85a" stroke-width="5"/>`, 46, 50, true),
  rose: () => svg(`<path d="M50 56 V96" stroke="#3fb85a" stroke-width="5"/><path d="M50 78 Q34 66 26 78 Q38 86 50 80 Z" fill="#5ccf6a" ${ln} stroke-width="3"/><path d="M22 30 Q20 62 50 64 Q80 62 78 30 Q66 40 50 32 Q34 40 22 30 Z" fill="#ff4d6d" ${ln}/><path d="M34 22 Q50 6 66 22 Q62 40 50 40 Q38 40 34 22 Z" fill="#ff6b84" ${ln} stroke-width="3"/><path d="M44 26 Q50 18 56 26 Q54 32 50 32" fill="none" ${thin} stroke-width="2.4"/>`),
  crown: () => svg(`<path d="M10 76 L14 30 L32 50 L50 20 L68 50 L86 30 L90 76 Z" fill="#ffd25c" ${ln}/><rect x="10" y="72" width="80" height="12" rx="3" fill="#ffc22e" ${ln}/><circle cx="50" cy="56" r="6" fill="#ff4d6d" ${ln} stroke-width="2.4"/><circle cx="30" cy="62" r="4" fill="#3f9fe0" ${ln} stroke-width="2"/><circle cx="70" cy="62" r="4" fill="#3f9fe0" ${ln} stroke-width="2"/>`),
  balloon: () => food(`<path d="M50 70 Q44 84 54 98" fill="none" ${thin}/><path d="M50 6 C74 6 86 26 82 44 C78 62 62 72 50 72 C38 72 22 62 18 44 C14 26 26 6 50 6 Z" fill="#ff5a4d" ${ln}/><path d="M46 72 L54 72 L50 78 Z" fill="#ff5a4d" ${ln} stroke-width="3"/><ellipse cx="34" cy="26" rx="5" ry="9" fill="#fff" opacity=".45"/>`, 40),
  phone: () => svg(`<rect x="28" y="6" width="44" height="88" rx="10" fill="#3a3f55" ${ln}/><rect x="33" y="16" width="34" height="62" rx="4" fill="#9fd2ff"/><circle cx="50" cy="86" r="3.6" fill="#c9d3e6"/><rect x="40" y="30" width="8" height="8" rx="2" fill="#ffd25c"/><rect x="52" y="30" width="8" height="8" rx="2" fill="#ff7a8a"/><rect x="40" y="44" width="8" height="8" rx="2" fill="#5fd16b"/><rect x="52" y="44" width="8" height="8" rx="2" fill="#b07cf5"/>`),
  icecream: () => food(`<path d="M30 52 L50 96 L70 52 Z" fill="#e8b46b" ${ln}/><path d="M36 60 L60 74 M40 70 L56 82 M64 60 L42 76" stroke="#c98a3e" stroke-width="2.4"/><circle cx="38" cy="44" r="14" fill="#ffb3c4" ${ln}/><circle cx="62" cy="44" r="14" fill="#fff3c9" ${ln}/><circle cx="50" cy="28" r="15" fill="#8fd3ff" ${ln}/><circle cx="50" cy="10" r="5" fill="#ff4d6d" ${ln} stroke-width="2.4"/>`, 30, 50, true),
  milk: () => food(`<path d="M30 26 L50 8 L70 26 Z" fill="#c9e4ff" ${ln} stroke-width="3"/><rect x="26" y="26" width="48" height="68" rx="4" fill="#fff" ${ln}/><path d="M26 44 H74" stroke="#3f7fe0" stroke-width="6"/>`, 66),
  mountain: () => svg(`<path d="M4 88 L36 26 L54 56 L66 40 L96 88 Z" fill="#8f9cc2" ${ln}/><path d="M28 42 L36 26 L46 42 L40 46 L36 40 L32 46 Z" fill="#fff" ${ln} stroke-width="2.4"/><path d="M62 46 L66 40 L72 50 L68 52 Z" fill="#fff"/><circle cx="80" cy="20" r="9" fill="#ffd84d" ${ln} stroke-width="3"/>`),
  candle: () => svg(`<path d="M50 6 Q60 18 56 26 Q54 32 50 32 Q46 32 44 26 Q40 18 50 6 Z" fill="#ffb02e" ${ln} stroke-width="3"/><path d="M50 32 V38" ${ln} stroke-width="3"/><rect x="36" y="38" width="28" height="48" rx="4" fill="#fff3c9" ${ln}/><path d="M40 38 Q42 50 46 46 Q48 52 50 38" fill="#ffe27a"/><rect x="26" y="84" width="48" height="8" rx="4" fill="#ffd25c" ${ln} stroke-width="3"/>`),
  cake: () => food(`<path d="M50 6 Q56 14 52 18 Q48 18 48 14 Q48 10 50 6 Z" fill="#ffb02e"/><rect x="47" y="18" width="6" height="14" fill="#ff9ccf" ${ln} stroke-width="2"/><rect x="14" y="32" width="72" height="56" rx="8" fill="#fff3e3" ${ln}/><path d="M14 46 Q22 54 30 46 Q38 54 46 46 Q54 54 62 46 Q70 54 78 46 Q84 52 86 46 L86 40 Q86 32 78 32 L22 32 Q14 32 14 40 Z" fill="#ff9ccf"/><rect x="14" y="32" width="72" height="56" rx="8" fill="none" ${ln}/>`, 66),
  nose: () => svg(`<path d="M50 10 C44 30 30 52 30 66 C30 80 42 86 50 82 C58 86 70 80 70 66 C70 52 56 30 50 10 Z" fill="#f2c29a" ${ln}/><ellipse cx="42" cy="72" rx="4" ry="5" fill="#b5764a"/><ellipse cx="58" cy="72" rx="4" ry="5" fill="#b5764a"/>`),
  foot: () => svg(`<path d="M30 38 C22 60 24 92 46 92 C66 92 70 70 66 50 C64 38 60 28 48 28 C38 28 34 30 30 38 Z" fill="#f2c29a" ${ln}/>` + [[30, 22, 7], [42, 14, 6], [53, 12, 5.5], [63, 16, 5], [71, 24, 4.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2c29a" ${ln} stroke-width="3"/>`).join('')),
  ring: () => svg(`<ellipse cx="50" cy="64" rx="30" ry="26" fill="none" stroke="${INK}" stroke-width="13"/><ellipse cx="50" cy="64" rx="30" ry="26" fill="none" stroke="#ffd25c" stroke-width="7"/><path d="M36 30 L50 14 L64 30 L50 44 Z" fill="#9fe6ff" ${ln}/><path d="M36 30 H64 M50 14 L46 30 L50 44 M50 14 L54 30" stroke="${INK}" stroke-width="1.8" fill="none"/>`),
  bed: () => svg(`<rect x="8" y="30" width="12" height="56" rx="3" fill="#b8763d" ${ln}/><rect x="80" y="46" width="12" height="40" rx="3" fill="#b8763d" ${ln}/><rect x="16" y="54" width="70" height="22" rx="4" fill="#7a9cff" ${ln}/><rect x="20" y="40" width="24" height="16" rx="7" fill="#fff" ${ln} stroke-width="3"/><path d="M44 54 Q62 46 84 54" fill="#9fb6ff" ${ln} stroke-width="3"/>`),
  horse: () => face({ c: '#b07a4a', ear: 'point', earIn: '#e3b48a', head: 'tall',
    top: `<path d="M38 20 Q46 6 56 12 Q50 16 54 24 Q44 18 38 26 Z" fill="#5a3a22" ${ln} stroke-width="3"/>`,
    features: muzzle('#e8c49c', 72, 18, 13) + eyes(46, 13) + cheeks(58, 22) + `<ellipse cx="43" cy="72" rx="2.4" ry="3.4" fill="${INK}"/><ellipse cx="57" cy="72" rx="2.4" ry="3.4" fill="${INK}"/>` + `<path d="M44 80 Q50 84 56 80" ${thin}/>` }),
  zebra: () => face({ c: '#ffffff', ear: 'point', earIn: '#e3e7f2', head: 'tall',
    top: `<path d="M38 20 Q44 4 54 8 Q50 14 56 22 Q46 16 38 26 Z" fill="${INK}"/>`,
    marks: `<path d="M20 30 Q34 34 36 24 M18 46 Q34 48 40 36 M80 30 Q66 34 64 24 M82 46 Q66 48 60 36 M44 22 L48 34 M56 22 L52 34" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    features: muzzle('#3a3f55', 72, 18, 13) + eyes(48, 13) + cheeks(60, 22) + `<ellipse cx="43" cy="72" rx="2.6" ry="3.6" fill="#8f9cc2"/><ellipse cx="57" cy="72" rx="2.6" ry="3.6" fill="#8f9cc2"/>` }),
  cow: () => face({ c: '#ffffff', ear: 'small', earC: '#ffffff', head: 'wide',
    top: `<path d="M28 30 Q20 18 26 10 Q30 22 36 26 Z M72 30 Q80 18 74 10 Q70 22 64 26 Z" fill="#fff3c9" ${ln} stroke-width="3"/>`,
    marks: `<path d="M14 40 Q26 30 36 40 Q34 54 22 56 Q12 52 14 40 Z M70 32 Q84 30 86 44 Q80 52 70 48 Q64 40 70 32 Z" fill="${INK}"/>`,
    features: `<ellipse cx="50" cy="72" rx="22" ry="13" fill="#ffb3c4" ${ln} stroke-width="3"/><ellipse cx="42" cy="72" rx="3" ry="4" fill="${INK}"/><ellipse cx="58" cy="72" rx="3" ry="4" fill="${INK}"/>` + eyes(50, 13) + cheeks(60, 26) }),
  sheep: () => {
    let wool = '';
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; wool += `<circle cx="${(50 + Math.cos(a) * 30).toFixed(1)}" cy="${(52 + Math.sin(a) * 28).toFixed(1)}" r="13" fill="#fff" ${ln}/>`; }
    return svg(wool + `<circle cx="50" cy="52" r="30" fill="#fff"/><ellipse cx="22" cy="54" rx="10" ry="6" fill="#5a4f63" ${ln} stroke-width="3"/><ellipse cx="78" cy="54" rx="10" ry="6" fill="#5a4f63" ${ln} stroke-width="3"/>`
      + `<ellipse cx="50" cy="60" rx="20" ry="24" fill="#5a4f63" ${ln}/><circle cx="42" cy="56" r="4" fill="#fff"/><circle cx="58" cy="56" r="4" fill="#fff"/><circle cx="42.6" cy="56.4" r="2.2" fill="${INK}"/><circle cx="58.6" cy="56.4" r="2.2" fill="${INK}"/><path d="M45 72 Q50 75 55 72" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      + `<circle cx="40" cy="34" r="9" fill="#fff" ${ln} stroke-width="3"/><circle cx="52" cy="30" r="10" fill="#fff" ${ln} stroke-width="3"/><circle cx="62" cy="36" r="8" fill="#fff" ${ln} stroke-width="3"/>`);
  },
  giraffe: () => face({ c: '#ffd25c', ear: 'small', earC: '#ffd25c', head: 'tall',
    top: `<path d="M40 22 V8 M60 22 V8" ${ln}/><circle cx="40" cy="7" r="5" fill="#a8551f" ${ln} stroke-width="3"/><circle cx="60" cy="7" r="5" fill="#a8551f" ${ln} stroke-width="3"/>`,
    marks: `<path d="M24 34 L34 30 L36 40 L26 44 Z M64 30 L76 34 L72 44 L62 40 Z M40 22 L50 20 L52 28 L42 30 Z M18 56 L26 52 L28 62 Z M82 56 L74 52 L72 62 Z" fill="#c97b2a"/>`,
    features: muzzle('#ffe9a8', 72, 18, 13) + eyes(48, 12) + cheeks(60, 22) + `<ellipse cx="43" cy="72" rx="2.4" ry="3.2" fill="${INK}"/><ellipse cx="57" cy="72" rx="2.4" ry="3.2" fill="${INK}"/>` + `<path d="M44 80 Q50 84 56 80" ${thin}/>` }),
  elephant: () => face({ c: '#a7b0c8', ear: 'big', earIn: '#ffc2cf', head: 'round',
    features: eyes(46, 13) + cheeks(58, 22) + `<path d="M44 54 Q44 76 52 84 Q60 92 64 82 Q56 80 56 70 L56 54 Q50 50 44 54 Z" fill="#b9c1d6" ${ln} stroke-width="3"/><path d="M45 62 H55 M46 70 H56" ${thin} stroke-width="1.8" opacity=".5"/>` }),
  duck: () => svg(`<circle cx="50" cy="50" r="36" fill="#ffe14d" ${ln}/><path d="M44 14 Q46 4 52 6 Q50 12 54 16" fill="none" ${thin} stroke-width="3"/>` + eyes(44, 12) + cheeks(54, 24)
    + `<path d="M30 60 Q50 50 70 60 Q66 74 50 74 Q34 74 30 60 Z" fill="#ff9a3c" ${ln} stroke-width="3"/><path d="M32 61 Q50 64 68 61" ${thin} stroke-width="2"/>`),
  hen: () => svg(`<path d="M36 22 Q32 6 42 8 Q44 0 52 4 Q58 0 62 8 Q70 8 64 22 Z" fill="#ff4d4d" ${ln} stroke-width="3"/><circle cx="50" cy="52" r="34" fill="#fff" ${ln}/>` + eyes(46, 12) + cheeks(58, 22)
    + `<path d="M42 54 L50 48 L58 54 L50 62 Z" fill="#ffb02e" ${ln} stroke-width="3"/><path d="M46 62 Q50 74 54 62 Z" fill="#ff4d4d" ${ln} stroke-width="2.4"/>`),
  dolphin: () => svg(`<path d="M56 22 L66 6 L70 26 Z" fill="#5fa8e8" ${ln} stroke-width="3"/><path d="M8 62 Q12 34 44 26 Q76 20 90 44 Q94 56 82 58 Q80 74 60 78 L46 92 L46 78 Q20 82 8 62 Z" fill="#5fa8e8" ${ln}/><path d="M20 66 Q46 74 80 58" fill="#dff0ff" stroke="none"/><path d="M82 58 Q88 54 94 56" ${thin}/>`
    + `<ellipse cx="66" cy="42" rx="4" ry="5" fill="${INK}"/><circle cx="67.5" cy="40" r="1.6" fill="#fff"/><ellipse cx="58" cy="52" rx="5" ry="3" fill="${BLUSH}" opacity=".6"/>`),
  fish: () => svg(`<path d="M70 50 L94 30 L90 50 L94 70 Z" fill="#ff8a3d" ${ln}/><path d="M8 50 Q24 18 54 20 Q78 24 80 50 Q78 76 54 80 Q24 82 8 50 Z" fill="#ffb02e" ${ln}/><path d="M38 22 Q46 8 58 14 L56 22 Z" fill="#ff8a3d" ${ln} stroke-width="3"/><path d="M52 32 Q60 50 52 68" ${thin} stroke-width="2.4"/>`
    + `<ellipse cx="30" cy="44" rx="4.4" ry="5.4" fill="${INK}"/><circle cx="31.5" cy="42" r="1.7" fill="#fff"/><path d="M16 56 Q22 60 28 56" ${thin}/><ellipse cx="34" cy="56" rx="4" ry="2.4" fill="${BLUSH}" opacity=".6"/>`),
  ant: () => svg(`<path d="M30 40 L16 28 M30 56 L14 62 M50 56 L44 80 M54 56 L62 80 M70 54 L84 72 M70 50 L88 42" ${ln}/><circle cx="26" cy="48" r="14" fill="#5a3a22" ${ln}/><circle cx="50" cy="52" r="11" fill="#5a3a22" ${ln}/><ellipse cx="74" cy="54" rx="16" ry="13" fill="#5a3a22" ${ln}/>`
    + `<path d="M22 36 Q14 18 6 20 M30 36 Q30 18 24 12" ${thin} stroke-width="3"/><circle cx="22" cy="46" r="4" fill="#fff"/><circle cx="23" cy="47" r="2.2" fill="${INK}"/><path d="M18 54 Q22 58 26 55" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  tshirt: () => svg(`<path d="M34 12 Q50 22 66 12 L92 28 L82 46 L72 40 L72 90 L28 90 L28 40 L18 46 L8 28 Z" fill="#4f8fe0" ${ln}/><path d="M38 12 Q50 26 62 12" fill="none" ${ln} stroke-width="3"/><path d="M42 58 L50 48 L58 58 L50 70 Z" fill="#ffd25c" ${ln} stroke-width="2.4"/>`),
  jeans: () => svg(`<path d="M24 8 H76 L84 94 H58 L50 40 L42 94 H16 Z" fill="#3f6fd8" ${ln}/><path d="M24 18 H76" ${ln} stroke-width="3"/><path d="M50 18 V40" ${thin}/><path d="M30 28 Q38 32 42 26 M70 28 Q62 32 58 26" stroke="#9fb6ff" stroke-width="2.4" fill="none"/>`),
  dress: () => svg(`<path d="M38 8 L42 24 Q50 28 58 24 L62 8" fill="none" ${ln} stroke-width="3"/><path d="M36 22 Q50 30 64 22 L66 42 L88 92 L12 92 L34 42 Z" fill="#ff7ac0" ${ln}/><path d="M34 42 H66" stroke="#ffd25c" stroke-width="5"/><circle cx="36" cy="72" r="3" fill="#fff"/><circle cx="56" cy="64" r="3" fill="#fff"/><circle cx="64" cy="80" r="3" fill="#fff"/>`),
  sock: () => svg(`<path d="M34 6 H66 V60 L80 70 Q92 80 80 90 Q72 96 60 90 L38 76 Q30 70 34 60 Z" fill="#fff" ${ln}/><path d="M34 6 H66 V18 H34 Z" fill="#ff5a4d" stroke="none"/><path d="M34 26 H66 M34 34 H66" stroke="#ff5a4d" stroke-width="4"/><path d="M34 6 H66 V60 L80 70 Q92 80 80 90 Q72 96 60 90 L38 76 Q30 70 34 60 Z" fill="none" ${ln}/>`),
  sneaker: () => svg(`<path d="M10 74 L10 44 Q10 34 22 36 L40 40 Q50 30 58 40 L72 52 Q94 58 92 74 Z" fill="#ff5a4d" ${ln}/><path d="M8 74 H94 V84 Q94 88 88 88 H14 Q8 88 8 84 Z" fill="#fff" ${ln}/><path d="M42 46 L50 40 M48 52 L56 46 M54 58 L62 52" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  cap: () => svg(`<path d="M14 64 Q12 24 50 22 Q86 24 84 64 Z" fill="#3f7fe0" ${ln}/><path d="M50 22 V64 M30 28 Q34 46 34 64 M70 28 Q66 46 66 64" stroke="#2f5fbf" stroke-width="2.4" fill="none"/><path d="M14 64 H96 Q96 74 84 74 H14 Z" fill="#2f5fbf" ${ln}/><circle cx="50" cy="21" r="4" fill="#2f5fbf" ${ln} stroke-width="2"/>`),
  gloves: () => svg(`<path d="M14 90 V48 Q14 40 20 42 V24 Q20 18 25 18 Q30 18 30 24 V40 V18 Q30 12 35 12 Q40 12 40 18 V40 V22 Q40 16 45 16 Q50 16 50 22 V58 L58 50 Q64 44 68 50 L52 76 L50 90 Z" fill="#ff7a8a" ${ln}/><path d="M14 78 H50" stroke="#fff" stroke-width="5"/><path d="M14 90 V48 Q14 40 20 42 V24 Q20 18 25 18 Q30 18 30 24 V40 V18 Q30 12 35 12 Q40 12 40 18 V40 V22 Q40 16 45 16 Q50 16 50 22 V58 L58 50 Q64 44 68 50 L52 76 L50 90 Z" fill="none" ${ln}/><path d="M60 90 V56 Q60 50 66 52 L78 44 Q86 40 88 48 L88 90 Z" fill="#ff9ccf" ${ln}/>`),
  scarf: () => svg(`<path d="M16 30 Q50 46 84 30 L84 44 Q50 60 16 44 Z" fill="#5fd16b" ${ln}/><path d="M58 46 L70 92 L54 94 L46 50 Z" fill="#5fd16b" ${ln}/><path d="M60 64 L48 66 M64 80 L52 82" stroke="#2f9a4c" stroke-width="3"/><path d="M54 94 L52 98 M60 93 L60 98 M66 92 L68 97" ${thin}/><path d="M26 40 V46 M38 44 V50 M74 40 V46" stroke="#2f9a4c" stroke-width="3"/>`),
  shirt: () => svg(`<path d="M34 10 L50 20 L66 10 L92 26 L82 44 L72 38 L72 92 L28 92 L28 38 L18 44 L8 26 Z" fill="#fff" ${ln}/><path d="M34 10 L42 28 L50 20 L58 28 L66 10" fill="#e3e7f2" ${ln} stroke-width="3"/><path d="M50 20 L45 30 L50 70 L55 30 Z" fill="#ff4d6d" ${ln} stroke-width="2.4"/>`),
  coat: () => svg(`<path d="M34 8 L50 18 L66 8 L88 22 L92 90 L72 92 L72 40 L66 92 L34 92 L28 40 L28 92 L8 90 L12 22 Z" fill="#c8823f" ${ln}/><path d="M34 8 L44 30 L50 18 L56 30 L66 8" fill="#a8651f" ${ln} stroke-width="3"/><path d="M50 30 V92" ${thin}/><circle cx="44" cy="46" r="3" fill="${INK}"/><circle cx="44" cy="62" r="3" fill="${INK}"/><circle cx="44" cy="78" r="3" fill="${INK}"/>`),
  blouse: () => svg(`<path d="M34 12 Q50 24 66 12 L90 26 L82 44 L72 38 L74 88 Q50 96 26 88 L28 38 L18 44 L10 26 Z" fill="#c69cff" ${ln}/><path d="M38 14 Q50 30 62 14" fill="none" ${ln} stroke-width="3"/><path d="M28 60 Q50 68 72 60" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round"/>`),
  sunhat: () => svg(`<ellipse cx="50" cy="62" rx="44" ry="14" fill="#ffd77a" ${ln}/><path d="M26 60 Q26 28 50 28 Q74 28 74 60 Z" fill="#ffd77a" ${ln}/><path d="M26 54 Q50 62 74 54 L74 60 Q50 68 26 60 Z" fill="#ff7ac0" ${ln} stroke-width="3"/><circle cx="68" cy="52" r="6" fill="#ff4d6d" ${ln} stroke-width="2.4"/>`),
  tophat: () => svg(`<rect x="28" y="14" width="44" height="52" rx="4" fill="#33364a" ${ln}/><rect x="28" y="50" width="44" height="10" fill="#ff4d6d"/><rect x="28" y="14" width="44" height="52" rx="4" fill="none" ${ln}/><ellipse cx="50" cy="68" rx="42" ry="9" fill="#33364a" ${ln}/>`),
  heels: () => svg(`<path d="M10 70 Q10 40 30 42 Q48 44 62 58 L84 58 Q92 58 92 66 L92 70 Z" fill="#ff4d6d" ${ln}/><path d="M78 70 L76 92 L84 92 L88 70 Z" fill="#ff4d6d" ${ln} stroke-width="3"/><path d="M10 70 H92" ${ln}/>`),
  boots: () => svg(`<path d="M28 8 H60 V62 L84 70 Q94 74 92 86 L92 90 H24 V66 Q24 40 28 8 Z" fill="#a8651f" ${ln}/><path d="M28 8 H60 V18 H28 Z" fill="#8a5420"/><path d="M24 82 H92" ${ln} stroke-width="3"/><path d="M28 8 H60 V62 L84 70 Q94 74 92 86 L92 90 H24 V66 Q24 40 28 8 Z" fill="none" ${ln}/>`),

  /* ---- set 7: the rest of the question pictures ---- */
  cow2: () => svg(`<path d="M18 46 Q14 28 32 30 L72 30 Q86 30 86 46 L86 62 L18 62 Z" fill="#fff" ${ln}/><path d="M30 32 Q40 36 38 46 Q30 52 24 46 Z M58 40 Q70 36 74 48 Q66 56 58 50 Z" fill="${INK}"/><path d="M24 62 V88 M36 62 V88 M70 62 V88 M80 62 V88" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M24 62 V88 M36 62 V88 M70 62 V88 M80 62 V88" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`
    + `<ellipse cx="14" cy="44" rx="13" ry="15" fill="#fff" ${ln}/><ellipse cx="10" cy="54" rx="10" ry="7" fill="#ffb3c4" ${ln} stroke-width="3"/><circle cx="14" cy="38" r="3" fill="${INK}"/><path d="M8 28 L4 20 M20 28 L24 20" ${ln} stroke-width="3"/><path d="M86 40 Q96 50 92 60" fill="none" ${thin}/>`),
  monkey2: () => svg(`<path d="M70 80 Q94 76 90 54 Q88 44 80 48" fill="none" stroke="#9a5b33" stroke-width="7" stroke-linecap="round"/><path d="M70 80 Q94 76 90 54 Q88 44 80 48" fill="none" ${thin} stroke-width="1.6" opacity=".4"/>`
    + `<ellipse cx="54" cy="76" rx="20" ry="18" fill="#9a5b33" ${ln}/><ellipse cx="54" cy="80" rx="11" ry="10" fill="#f3cfa4"/>`
    + `<circle cx="22" cy="40" r="9" fill="#9a5b33" ${ln}/><circle cx="66" cy="40" r="9" fill="#9a5b33" ${ln}/><circle cx="44" cy="40" r="22" fill="#9a5b33" ${ln}/><path d="M44 30 C36 24 26 30 28 42 C30 54 38 60 44 60 C50 60 58 54 60 42 C62 30 52 24 44 30 Z" fill="#f3cfa4"/>`
    + `<ellipse cx="38" cy="40" rx="3.4" ry="4.2" fill="${INK}"/><ellipse cx="50" cy="40" rx="3.4" ry="4.2" fill="${INK}"/><path d="M38 50 Q44 55 50 50" ${thin}/>`),
  lizard: () => svg(`<path d="M76 62 Q96 70 92 86 Q86 92 80 84" fill="none" stroke="#6fd37a" stroke-width="8" stroke-linecap="round"/><path d="M22 52 L12 44 M24 66 L12 74 M62 58 L72 48 M60 70 L72 78" ${ln}/><ellipse cx="50" cy="62" rx="28" ry="13" fill="#6fd37a" ${ln}/><ellipse cx="22" cy="48" rx="16" ry="12" fill="#6fd37a" ${ln}/>`
    + `<circle cx="18" cy="44" r="3.6" fill="${INK}"/><circle cx="19" cy="43" r="1.2" fill="#fff"/><path d="M8 52 Q14 55 20 52" ${thin}/><circle cx="44" cy="58" r="3" fill="#3fa457"/><circle cx="58" cy="62" r="3" fill="#3fa457"/>`),
  hibiscus: () => svg([0, 1, 2, 3, 4].map(i => `<ellipse cx="50" cy="28" rx="15" ry="22" transform="rotate(${i * 72} 50 52)" fill="#ff5a6e" ${ln}/>`).join('') + `<circle cx="50" cy="52" r="8" fill="#ffd84d" ${ln} stroke-width="3"/><path d="M50 52 L66 34" stroke="#ffd84d" stroke-width="3"/><circle cx="67" cy="33" r="3" fill="#ffd84d" ${ln} stroke-width="2"/>`),
  mushroom: () => food(`<path d="M36 52 Q34 82 42 90 L58 90 Q66 82 64 52 Z" fill="#fff3df" ${ln}/><path d="M8 56 Q8 12 50 12 Q92 12 92 56 Q50 64 8 56 Z" fill="#ff4d4d" ${ln}/><circle cx="32" cy="32" r="7" fill="#fff"/><circle cx="62" cy="26" r="6" fill="#fff"/><circle cx="76" cy="44" r="5" fill="#fff"/><circle cx="20" cy="48" r="4" fill="#fff"/>`, 70, 50, true),
  oldkey: () => svg(`<circle cx="24" cy="50" r="15" fill="none" stroke="${INK}" stroke-width="12"/><circle cx="24" cy="50" r="15" fill="none" stroke="#c9a14a" stroke-width="6"/><path d="M38 50 H90" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M38 50 H90" stroke="#c9a14a" stroke-width="6" stroke-linecap="round"/><path d="M78 52 V68 H86 V52 M64 52 V62 H70 V52" fill="#c9a14a" ${ln} stroke-width="3"/>`),
  shield: () => svg(`<path d="M50 6 L88 18 Q88 64 50 94 Q12 64 12 18 Z" fill="#3f7fe0" ${ln}/><path d="M50 6 V94 M12 38 H88" stroke="#ffd25c" stroke-width="5"/><path d="M50 6 L88 18 Q88 64 50 94 Q12 64 12 18 Z" fill="none" ${ln}/><circle cx="50" cy="38" r="9" fill="#ffd25c" ${ln} stroke-width="3"/>`),
  castle: () => svg(`<path d="M10 92 V40 H18 V32 H26 V40 H34 V32 H42 V40 H58 V32 H66 V40 H74 V32 H82 V40 H90 V92 Z" fill="#c9b8f0" ${ln}/><path d="M36 92 V24 L50 8 L64 24 V92" fill="#d9ccf7" ${ln}/><path d="M36 24 L50 8 L64 24 Z" fill="#7a5cff" ${ln}/><path d="M42 92 V70 Q50 60 58 70 V92 Z" fill="#8a5a33" ${ln} stroke-width="3"/><rect x="45" y="34" width="10" height="12" rx="5" fill="#ffd25c" ${ln} stroke-width="2.4"/><path d="M50 8 V0 L58 3 L50 6" fill="#ff4d6d" stroke="${INK}" stroke-width="2"/>`),
  swords: () => svg(`<path d="M16 16 L76 76 M84 16 L24 76" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M16 16 L76 76 M84 16 L24 76" stroke="#dfe6f2" stroke-width="5" stroke-linecap="round"/><path d="M66 82 L82 66 M34 82 L18 66" stroke="#ffd25c" stroke-width="7" stroke-linecap="round"/><path d="M74 80 L88 94 M26 80 L12 94" stroke="#8a5a33" stroke-width="7" stroke-linecap="round"/>`),
  potion: () => food(`<rect x="40" y="6" width="20" height="12" rx="3" fill="#b8763d" ${ln} stroke-width="3"/><path d="M42 18 V36 Q18 46 20 70 Q22 92 50 92 Q78 92 80 70 Q82 46 58 36 V18 Z" fill="#e9f4ff" ${ln}/><path d="M22 62 Q36 56 50 62 Q64 68 78 62 Q78 90 50 90 Q22 90 22 62 Z" fill="#b07cf5"/><path d="M42 18 V36 Q18 46 20 70 Q22 92 50 92 Q78 92 80 70 Q82 46 58 36 V18 Z" fill="none" ${ln}/><circle cx="34" cy="74" r="3" fill="#fff" opacity=".7"/><circle cx="64" cy="70" r="2" fill="#fff" opacity=".7"/>`, 74, 50, true),
  pumpkin: () => food(`<path d="M50 24 Q52 10 60 8" fill="none" stroke="#3fb85a" stroke-width="5" stroke-linecap="round"/><ellipse cx="32" cy="58" rx="22" ry="30" fill="#ff8a2e" ${ln}/><ellipse cx="68" cy="58" rx="22" ry="30" fill="#ff8a2e" ${ln}/><ellipse cx="50" cy="58" rx="20" ry="32" fill="#ff9a3c" ${ln}/>`, 56),
  glowstar: () => food(`<path d="M50 14 L59 38 L84 40 L65 56 L71 82 L50 68 L29 82 L35 56 L16 40 L41 38 Z" fill="#ffe14d" ${ln}/><path d="M12 14 L14 22 L22 24 L14 26 L12 34 L10 26 L2 24 L10 22 Z M88 66 L90 72 L96 74 L90 76 L88 82 L86 76 L80 74 L86 72 Z" fill="#ffd25c"/>`, 54, 50, true),
  clover: () => svg([0, 90, 180, 270].map(r => `<path d="M50 50 C36 40 30 22 42 18 C48 16 50 24 50 24 C50 24 52 16 58 18 C70 22 64 40 50 50 Z" transform="rotate(${r} 50 50)" fill="#4fbf5a" ${ln} stroke-width="3"/>`).join('') + `<path d="M50 50 Q58 76 70 92" fill="none" stroke="#3fa457" stroke-width="5" stroke-linecap="round"/>`),
  donut: () => food(`<circle cx="50" cy="52" r="38" fill="#e3a65a" ${ln}/><path d="M16 46 Q20 20 50 18 Q80 20 84 46 Q86 62 76 66 Q70 60 62 66 Q54 72 46 66 Q36 60 28 68 Q14 64 16 46 Z" fill="#ff9ccf"/><circle cx="50" cy="52" r="38" fill="none" ${ln}/><circle cx="50" cy="48" r="11" fill="#fffaf0" ${ln} stroke-width="3"/><path d="M28 36 L32 32 M66 30 L70 34 M74 50 L76 44 M38 26 L42 28" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`, 0),
  raincloud: () => food(`<path d="M30 74 L26 86 M50 74 L46 90 M70 74 L66 86" stroke="#4f8fe0" stroke-width="4" stroke-linecap="round"/><path d="M20 66 Q6 64 8 50 Q10 36 26 38 Q28 20 48 20 Q66 20 70 36 Q90 32 92 50 Q94 66 78 66 Z" fill="#c9d3e6" ${ln}/>`, 48),
  pencil: () => svg(`<path d="M20 70 L66 24 L80 38 L34 84 Z" fill="#ffd25c" ${ln}/><path d="M66 24 L74 16 Q80 12 86 18 Q90 24 88 28 L80 38 Z" fill="#ff7a8a" ${ln} stroke-width="3"/><path d="M20 70 L34 84 L12 92 Z" fill="#f2c29a" ${ln} stroke-width="3"/><path d="M14 86 L12 92 L18 90 Z" fill="${INK}"/><path d="M27 77 L73 31" stroke="#e8a91a" stroke-width="2.4"/>`),
  notebook: () => svg(`<rect x="22" y="8" width="58" height="84" rx="6" fill="#4fbf5a" ${ln}/><rect x="34" y="22" width="36" height="16" rx="3" fill="#fff" ${ln} stroke-width="2.4"/>` + [20, 34, 48, 62, 76].map(y => `<circle cx="22" cy="${y}" r="4" fill="#fffaf0" ${ln} stroke-width="2.4"/>`).join('')),
  spoon: () => svg(`<ellipse cx="34" cy="34" rx="18" ry="24" transform="rotate(-40 34 34)" fill="#dfe6f2" ${ln}/><path d="M46 48 L86 88" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M46 48 L86 88" stroke="#dfe6f2" stroke-width="5" stroke-linecap="round"/><ellipse cx="28" cy="28" rx="5" ry="9" transform="rotate(-40 28 28)" fill="#fff"/>`),
  bowl: () => food(`<path d="M30 30 Q44 14 40 4 M58 30 Q72 14 68 4" stroke="#c9d3e6" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M6 42 H94 Q92 84 50 86 Q8 84 6 42 Z" fill="#ff9ccf" ${ln}/><path d="M8 42 Q50 30 92 42" fill="#fff3df" ${ln} stroke-width="3"/>`, 62),
  goal: () => svg(`<path d="M12 84 V20 H88 V84" fill="none" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M12 84 V20 H88 V84" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M22 28 V84 M34 28 V84 M46 28 V84 M58 28 V84 M70 28 V84 M80 28 V84 M16 36 H84 M16 50 H84 M16 64 H84 M16 78 H84" stroke="#bfc6d8" stroke-width="1.6"/><path d="M4 90 H96" ${ln} stroke="#4fbf5a" stroke-width="6"/>`),
  envelope: () => svg(`<rect x="8" y="22" width="84" height="58" rx="6" fill="#fff" ${ln}/><path d="M8 26 L50 58 L92 26" fill="none" ${ln}/><path d="M50 44 C44 36 34 42 40 50 L50 58 L60 50 C66 42 56 36 50 44 Z" fill="#ff4d6d" ${ln} stroke-width="2"/>`),
  mailbox: () => svg(`<path d="M44 52 V94" ${ln} stroke-width="8" stroke="#8a5a33"/><path d="M20 56 V34 Q20 16 40 16 H68 Q84 16 84 34 V56 Z" fill="#3f7fe0" ${ln}/><path d="M20 34 Q20 16 40 16 Q58 16 58 34 V56 H20 Z" fill="#2f5fbf" ${ln} stroke-width="3"/><path d="M72 30 V10 H86 V18 H76" fill="#ff4d4d" ${ln} stroke-width="3"/>`),
  soap: () => food(`<circle cx="22" cy="20" r="8" fill="#dff3ff" ${ln} stroke-width="2.4"/><circle cx="38" cy="12" r="5" fill="#dff3ff" ${ln} stroke-width="2.4"/><circle cx="76" cy="18" r="7" fill="#dff3ff" ${ln} stroke-width="2.4"/><rect x="12" y="34" width="76" height="50" rx="20" fill="#8fe0cf" ${ln}/>`, 58),
  bathtub: () => svg(`<path d="M16 50 V20 Q16 10 26 10 Q34 10 34 18" fill="none" ${ln}/><circle cx="34" cy="24" r="5" fill="#c9d3e6" ${ln} stroke-width="2.4"/><circle cx="40" cy="44" r="9" fill="#dff3ff" ${ln} stroke-width="2.4"/><circle cx="56" cy="40" r="11" fill="#dff3ff" ${ln} stroke-width="2.4"/><circle cx="72" cy="46" r="8" fill="#dff3ff" ${ln} stroke-width="2.4"/><path d="M6 50 H94 V58 Q94 82 70 82 H30 Q6 82 6 58 Z" fill="#fff" ${ln}/><path d="M26 82 L22 92 M74 82 L78 92" ${ln}/>`),
  railway: () => svg(`<path d="M34 6 L14 94 M66 6 L86 94" stroke="#8f9cc2" stroke-width="5" stroke-linecap="round"/>` + [14, 30, 48, 68, 88].map((y, i) => `<path d="M${32 - i * 4} ${y} H${68 + i * 4}" stroke="#8a5a33" stroke-width="${5 + i}" stroke-linecap="round"/>`).join('') + `<path d="M34 6 L14 94 M66 6 L86 94" stroke="#8f9cc2" stroke-width="5" stroke-linecap="round"/>`),
  wave: () => svg(`<path d="M4 90 V60 Q16 48 30 52 Q26 30 44 18 Q66 8 82 24 Q90 32 88 42 Q80 30 66 34 Q56 40 62 54 Q74 58 84 54 Q92 58 96 62 V90 Z" fill="#3f9fe0" ${ln}/><path d="M66 34 Q56 40 62 54" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M8 74 Q20 68 32 74 T56 74 T80 74" stroke="#9fd2ff" stroke-width="3.4" fill="none" stroke-linecap="round"/>`),
  fire: () => food(`<path d="M50 4 C60 22 82 34 82 60 C82 82 66 94 50 94 C34 94 18 82 18 60 C18 46 26 38 32 30 C34 42 40 46 44 46 C40 30 44 16 50 4 Z" fill="#ff6b2e" ${ln}/><path d="M50 40 C58 52 68 60 66 74 C64 86 56 90 50 90 C44 90 36 86 34 74 C32 62 44 54 50 40 Z" fill="#ffd84d"/>`, 70, 50, true),
  bone: () => svg(`<path d="M24 34 L66 76" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><circle cx="20" cy="22" r="11" fill="#fff6e3" ${ln}/><circle cx="12" cy="38" r="11" fill="#fff6e3" ${ln}/><circle cx="62" cy="88" r="11" fill="#fff6e3" ${ln}/><circle cx="78" cy="80" r="11" fill="#fff6e3" ${ln}/><path d="M24 34 L66 76" stroke="#fff6e3" stroke-width="13" stroke-linecap="round"/>`),
  note: () => svg(`<path d="M36 74 V18 L84 8 V62" fill="none" ${ln} stroke-width="6"/><path d="M36 18 L84 8 V20 L36 30 Z" fill="${INK}"/><ellipse cx="26" cy="76" rx="13" ry="10" transform="rotate(-20 26 76)" fill="#7a5cff" ${ln}/><ellipse cx="74" cy="64" rx="13" ry="10" transform="rotate(-20 74 64)" fill="#7a5cff" ${ln}/>`),
  eye: () => svg(`<path d="M6 50 Q50 6 94 50 Q50 94 6 50 Z" fill="#fff" ${ln}/><circle cx="50" cy="50" r="18" fill="#5fa8e8" ${ln} stroke-width="3"/><circle cx="50" cy="50" r="9" fill="${INK}"/><circle cx="56" cy="44" r="4" fill="#fff"/>`),
  glasses: () => svg(`<circle cx="28" cy="54" r="18" fill="#dff3ff" ${ln}/><circle cx="72" cy="54" r="18" fill="#dff3ff" ${ln}/><path d="M46 52 Q50 46 54 52" fill="none" ${ln}/><path d="M10 50 L4 34 M90 50 L96 34" ${ln}/><path d="M18 46 L24 42 M62 46 L68 42" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  sunflower: () => food(Array.from({ length: 12 }, (_, i) => `<ellipse cx="50" cy="20" rx="8" ry="15" transform="rotate(${i * 30} 50 44)" fill="#ffd84d" ${ln} stroke-width="3"/>`).join('') + `<circle cx="50" cy="44" r="17" fill="#8a5a33" ${ln}/><path d="M50 72 V98" stroke="#3fb85a" stroke-width="5"/>`, 44, 50, true),
  prince: () => person({ skin: '#f2c29a', hair: BANGS, front: '#ffd25c',
    top: `<path d="M28 30 L30 10 L40 20 L50 6 L60 20 L70 10 L72 30 Z" fill="#ffd25c" ${ln} stroke-width="3"/><circle cx="50" cy="22" r="3.6" fill="#ff4d6d"/>` }),
  palette: () => svg(`<path d="M50 8 C24 8 6 28 8 52 C10 76 30 92 52 92 C62 92 64 84 60 78 C56 72 60 66 68 66 H78 C88 66 94 58 92 46 C88 22 72 8 50 8 Z" fill="#f2d3a6" ${ln}/><circle cx="30" cy="38" r="7" fill="#ff4d4d" ${ln} stroke-width="2"/><circle cx="50" cy="26" r="7" fill="#ffd25c" ${ln} stroke-width="2"/><circle cx="72" cy="34" r="7" fill="#3f7fe0" ${ln} stroke-width="2"/><circle cx="28" cy="62" r="7" fill="#4fbf5a" ${ln} stroke-width="2"/><circle cx="44" cy="74" r="5" fill="#fffaf0" ${ln} stroke-width="2"/>`),
  brush: () => svg(`<path d="M80 12 L44 56" stroke="#b8763d" stroke-width="10" stroke-linecap="round"/><path d="M80 12 L44 56" ${thin}/><rect x="38" y="50" width="14" height="10" transform="rotate(40 45 55)" fill="#c9d3e6" ${ln} stroke-width="3"/><path d="M38 58 Q22 62 18 86 Q34 88 44 70 Z" fill="#ff5a6e" ${ln} stroke-width="3"/>`),
  bird: () => svg(`<path d="M18 52 L4 44 L8 58 Z" fill="#3f9fe0" ${ln} stroke-width="3"/><ellipse cx="48" cy="56" rx="32" ry="26" fill="#5fb8f5" ${ln}/><path d="M30 56 Q44 44 60 58 Q48 70 30 56 Z" fill="#3f9fe0" ${ln} stroke-width="3"/><path d="M78 46 L94 50 L78 56 Z" fill="#ffb02e" ${ln} stroke-width="3"/><circle cx="68" cy="46" r="4" fill="${INK}"/><circle cx="69.5" cy="44.5" r="1.4" fill="#fff"/><path d="M42 82 V92 M54 82 V92" ${ln} stroke-width="3"/>`),
  tropfish: () => svg(`<path d="M72 50 L94 34 L94 66 Z" fill="#ffd25c" ${ln}/><path d="M10 50 Q30 14 60 22 Q80 30 78 50 Q80 70 60 78 Q30 86 10 50 Z" fill="#3fa9f5" ${ln}/><path d="M36 20 Q40 50 36 82 M56 22 Q60 50 56 78" stroke="#ffd25c" stroke-width="7"/><path d="M10 50 Q30 14 60 22 Q80 30 78 50 Q80 70 60 78 Q30 86 10 50 Z" fill="none" ${ln}/><circle cx="24" cy="46" r="4" fill="${INK}"/><circle cx="25.4" cy="44.6" r="1.4" fill="#fff"/>`),
  blowfish: () => food(Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7; return `<path d="M${(50 + Math.cos(a) * 32).toFixed(1)} ${(50 + Math.sin(a) * 32).toFixed(1)} L${(50 + Math.cos(a) * 42).toFixed(1)} ${(50 + Math.sin(a) * 42).toFixed(1)}" ${ln} stroke-width="3"/>`; }).join('') + `<circle cx="50" cy="50" r="33" fill="#ffd25c" ${ln}/><path d="M24 64 Q50 84 76 64 Q50 92 24 64 Z" fill="#fff3c9"/>`, 46),
  shootingstar: () => svg(`<path d="M12 84 L52 44 M20 92 L56 56 M6 74 L44 38" stroke="#ffd25c" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M68 8 L74 26 L92 28 L78 40 L82 58 L68 48 L54 58 L58 40 L44 28 L62 26 Z" fill="#ffe14d" ${ln}/>`),
  sleeping: () => svg(`<rect x="6" y="54" width="88" height="22" rx="6" fill="#7a9cff" ${ln}/><path d="M6 76 V90 M94 76 V90" ${ln}/><circle cx="26" cy="46" r="14" fill="#f2c29a" ${ln}/><path d="M18 46 Q22 49 26 46 M28 46 Q32 49 36 46" ${thin} stroke-width="2"/><path d="M12 40 Q16 28 30 30 Q38 32 40 40 Q30 34 12 40 Z" fill="#5a3a22"/><path d="M40 54 Q60 40 92 54" fill="#9fb6ff" ${ln} stroke-width="3"/><text x="58" y="30" font-size="18" font-weight="700" fill="#7a5cff" font-family="sans-serif">z</text><text x="72" y="18" font-size="13" font-weight="700" fill="#7a5cff" font-family="sans-serif">z</text>`),
  nightsky: () => svg(`<rect x="6" y="6" width="88" height="88" rx="18" fill="#2b2e6b" ${ln}/><path d="M10 70 Q40 40 90 34" stroke="#b9a8ff" stroke-width="14" stroke-linecap="round" opacity=".5"/>` + [[24, 24], [70, 20], [46, 60], [80, 70], [20, 82], [60, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`).join('') + `<path d="M72 74 Q60 72 62 84 Q66 90 74 86 Q66 84 72 74 Z" fill="#ffe27a"/>`),
  rooster: () => svg(`<path d="M78 40 Q98 30 94 56 Q90 70 80 66 Q96 54 84 44 Z" fill="#3fb85a" ${ln} stroke-width="3"/><path d="M80 50 Q96 56 88 74 Q82 66 76 66 Z" fill="#7a5cff" ${ln} stroke-width="3"/>`
    + `<path d="M36 22 Q32 4 44 6 Q46 -2 54 4 Q62 0 62 10 Q70 12 62 22 Z" fill="#ff4d4d" ${ln} stroke-width="3"/><circle cx="50" cy="52" r="32" fill="#ff9a3c" ${ln}/>` + eyes(46, 12) + cheeks(58, 22)
    + `<path d="M42 54 L50 48 L58 54 L50 62 Z" fill="#ffd25c" ${ln} stroke-width="3"/><path d="M46 62 Q50 76 54 62 Z" fill="#ff4d4d" ${ln} stroke-width="2.4"/>`),
  sunglasses: () => svg(`<path d="M6 40 H94" ${ln} stroke-width="5"/><path d="M10 40 H44 Q44 66 28 66 Q10 66 10 40 Z" fill="#2b2b38" ${ln}/><path d="M56 40 H90 Q90 66 74 66 Q56 66 56 40 Z" fill="#2b2b38" ${ln}/><path d="M16 46 L24 46 M62 46 L70 46" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`),
  beach: () => svg(`<path d="M4 82 Q50 70 96 82 V96 H4 Z" fill="#ffe29a" ${ln}/><path d="M50 30 L58 84" ${ln} stroke-width="4"/><path d="M14 40 Q24 10 56 12 Q86 16 90 46 Q78 38 66 44 Q56 34 44 42 Q30 34 14 40 Z" fill="#ff5a6e" ${ln}/><path d="M56 12 Q50 30 44 42 M56 12 Q64 30 66 44" stroke="#fff" stroke-width="3" fill="none"/>`),
  sunface: () => svg(Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(50 + Math.cos(a) * 32).toFixed(1)} ${(50 + Math.sin(a) * 32).toFixed(1)} L${(50 + Math.cos(a) * 46).toFixed(1)} ${(50 + Math.sin(a) * 46).toFixed(1)}" stroke="#ff9a2e" stroke-width="7" stroke-linecap="round"/>`; }).join('')
    + `<circle cx="50" cy="50" r="28" fill="#ffc83d" ${ln}/><path d="M28 44 H72" ${ln} stroke-width="3"/><path d="M30 44 H48 Q48 56 39 56 Q30 56 30 44 Z M52 44 H70 Q70 56 61 56 Q52 56 52 44 Z" fill="#2b2b38"/><path d="M40 64 Q50 72 60 64" ${thin} stroke-width="3"/>`),
  cheese: () => food(`<path d="M8 74 L8 46 L82 22 L92 46 L92 74 Z" fill="#ffd25c" ${ln}/><path d="M8 46 H92" ${ln} stroke-width="3"/><circle cx="26" cy="60" r="5" fill="#f0b82e"/><circle cx="70" cy="64" r="6" fill="#f0b82e"/><circle cx="52" cy="38" r="3.6" fill="#f0b82e"/>`, 58),
  bamboo: () => svg(`<path d="M36 96 V6 M64 96 V20" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M36 96 V6 M64 96 V20" stroke="#6fd37a" stroke-width="8" stroke-linecap="round"/><path d="M29 34 H43 M29 66 H43 M57 46 H71 M57 76 H71" ${ln} stroke-width="3"/><path d="M36 34 Q20 24 12 30 Q24 38 36 34 Z M64 46 Q82 36 90 44 Q78 50 64 46 Z" fill="#4fbf5a" ${ln} stroke-width="2.4"/>`),
  squirrel: () => svg(`<path d="M60 84 Q96 84 92 46 Q90 18 70 20 Q58 22 64 36 Q80 40 76 60 Q72 74 58 74 Z" fill="#c8733a" ${ln}/><ellipse cx="44" cy="72" rx="20" ry="18" fill="#d98a4a" ${ln}/><circle cx="36" cy="40" r="20" fill="#d98a4a" ${ln}/><path d="M24 26 L22 12 L32 22 Z M44 24 L48 10 L52 24 Z" fill="#d98a4a" ${ln} stroke-width="3"/><ellipse cx="44" cy="76" rx="10" ry="10" fill="#fff0dc"/>`
    + `<ellipse cx="30" cy="40" rx="3.4" ry="4.2" fill="${INK}"/><ellipse cx="44" cy="40" rx="3.4" ry="4.2" fill="${INK}"/><circle cx="37" cy="48" r="2.4" fill="${INK}"/><ellipse cx="24" cy="50" rx="4" ry="2.4" fill="${BLUSH}" opacity=".6"/><ellipse cx="50" cy="50" rx="4" ry="2.4" fill="${BLUSH}" opacity=".6"/>`),
  chestnut: () => food(`<path d="M50 16 C70 16 88 40 86 62 C84 82 66 92 50 92 C34 92 16 82 14 62 C12 40 30 16 50 16 Z" fill="#9a5b33" ${ln}/><path d="M16 70 Q50 82 84 70 Q80 90 50 92 Q20 90 16 70 Z" fill="#e8c49c"/><path d="M50 16 C70 16 88 40 86 62 C84 82 66 92 50 92 C34 92 16 82 14 62 C12 40 30 16 50 16 Z" fill="none" ${ln}/><path d="M50 16 L50 8" ${ln}/>`, 52),
  palm: () => svg(`<path d="M50 40 Q44 70 52 96" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M50 40 Q44 70 52 96" fill="none" stroke="#b07a4a" stroke-width="7" stroke-linecap="round"/>`
    + [-150, -110, -70, -30, 10].map(r => `<ellipse cx="72" cy="40" rx="22" ry="8" transform="rotate(${r} 50 40)" fill="#4fbf5a" ${ln} stroke-width="3"/>`).join('')
    + `<circle cx="45" cy="46" r="5.5" fill="#8a5a33" ${ln} stroke-width="2.4"/><circle cx="56" cy="47" r="5.5" fill="#8a5a33" ${ln} stroke-width="2.4"/>`),
  snowflake: () => svg([0, 60, 120].map(r => `<g transform="rotate(${r} 50 50)"><path d="M50 6 V94 M50 18 L40 10 M50 18 L60 10 M50 82 L40 90 M50 82 L60 90" stroke="${INK}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M50 6 V94 M50 18 L40 10 M50 18 L60 10 M50 82 L40 90 M50 82 L60 90" stroke="#9fe0ff" stroke-width="4" stroke-linecap="round" fill="none"/></g>`).join('') + `<circle cx="50" cy="50" r="8" fill="#dff6ff" ${ln} stroke-width="3"/>`),
  camel2: () => svg(`<path d="M24 60 V90 M36 60 V90 M64 60 V90 M76 60 V90" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M24 60 V90 M36 60 V90 M64 60 V90 M76 60 V90" stroke="#a8703f" stroke-width="5" stroke-linecap="round"/><path d="M10 56 Q12 32 26 34 Q28 8 42 16 Q48 22 50 30 Q54 8 68 16 Q78 24 80 40 Q82 52 80 60 L18 60 Q10 62 10 56 Z" fill="#a8703f" ${ln}/><path d="M78 44 Q88 32 90 20 Q98 18 96 28 Q94 36 88 36" fill="#a8703f" ${ln} stroke-width="3"/><circle cx="91" cy="24" r="1.8" fill="${INK}"/>`),
  desert: () => svg(`<circle cx="76" cy="22" r="11" fill="#ffd84d" ${ln} stroke-width="3"/><path d="M4 70 Q30 52 54 66 Q76 54 96 64 V94 H4 Z" fill="#f2c27a" ${ln}/><path d="M30 64 V30 Q30 24 36 24 Q42 24 42 30 V64 M30 46 H22 V38 M42 40 H50 V32" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 64 V30 Q30 24 36 24 Q42 24 42 30 V64 M30 46 H22 V38 M42 40 H50 V32" fill="none" stroke="#4fbf5a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`),
  goat: () => face({ c: '#f4efe6', ear: 'floppy', earC: '#e3dccd', head: 'tall',
    top: `<path d="M38 26 Q30 8 18 10 Q30 16 34 28 Z M62 26 Q70 8 82 10 Q70 16 66 28 Z" fill="#c9b08a" ${ln} stroke-width="3"/>`,
    features: eyes(46, 12) + cheeks(56, 22) + `<ellipse cx="50" cy="68" rx="10" ry="6" fill="#ffc2cf"/><path d="M44 76 Q50 80 56 76" ${thin}/><path d="M46 84 Q50 98 54 84 Z" fill="#e3dccd" ${ln} stroke-width="2.4"/>` }),
  camel: () => svg(`<path d="M10 56 Q12 34 30 34 Q38 14 54 20 Q66 26 70 40 Q80 40 80 52 L80 60 L18 60 Q10 62 10 56 Z" fill="#e3b06b" ${ln}/><path d="M24 60 V90 M36 60 V90 M60 60 V90 M72 60 V90" stroke="#e3b06b" stroke-width="7" stroke-linecap="round"/><path d="M76 46 Q88 32 90 20 Q98 18 96 28 Q94 36 88 36" fill="#e3b06b" ${ln} stroke-width="3"/><circle cx="91" cy="24" r="1.8" fill="${INK}"/>`),
  spider: () => svg([[-1, 28], [-1, 40], [-1, 52], [-1, 64], [1, 28], [1, 40], [1, 52], [1, 64]].map(([d, y]) => `<path d="M50 ${y + 4} Q${50 + d * 30} ${y - 10} ${50 + d * 44} ${y + 14}" fill="none" ${ln}/>`).join('') + `<path d="M50 4 V26" ${thin}/><circle cx="50" cy="52" r="22" fill="#5a4f63" ${ln}/>` + eyes(48, 9) + cheeks(58, 14) + smile(58)),
  flipflop: () => svg(`<path d="M50 6 C70 6 78 30 74 56 C70 82 62 94 50 94 C38 94 30 82 26 56 C22 30 30 6 50 6 Z" fill="#5fd0c0" ${ln}/><path d="M50 30 L32 48 M50 30 L68 48" stroke="#ff7ac0" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="30" r="4.5" fill="#ff7ac0" ${ln} stroke-width="2"/>`),
  hikingboot: () => svg(`<path d="M24 12 H58 L60 54 L80 60 Q94 64 92 80 H20 Z" fill="#8a5a33" ${ln}/><path d="M18 80 H94 V88 Q94 92 88 92 H18 Z" fill="#3a3f55" ${ln}/><path d="M40 20 L54 24 M40 30 L54 34 M40 40 L54 44" stroke="#ffd25c" stroke-width="3" stroke-linecap="round"/><path d="M24 12 H58 V20 H24 Z" fill="#ff5a4d" ${ln} stroke-width="3"/>`),
  rainumbrella: () => svg(`<path d="M18 16 L14 26 M86 14 L82 24 M30 6 L26 16 M74 4 L70 14" stroke="#4f8fe0" stroke-width="4" stroke-linecap="round"/><path d="M50 50 V82 Q50 92 40 90 Q34 88 34 82" fill="none" ${ln}/><path d="M6 56 Q8 22 50 20 Q92 22 94 56 Q84 48 72 56 Q62 48 50 56 Q38 48 28 56 Q16 48 6 56 Z" fill="#ff5a6e" ${ln}/><path d="M50 20 Q38 38 28 56 M50 20 Q62 38 72 56" stroke="#d93a52" stroke-width="3" fill="none"/>`),
  snowman: () => food(`<circle cx="50" cy="72" r="24" fill="#fff" ${ln}/><circle cx="50" cy="38" r="18" fill="#fff" ${ln}/><path d="M34 26 H66 L62 22 V8 H38 V22 Z" fill="#33364a" ${ln} stroke-width="3"/><path d="M50 40 L64 44 L50 46 Z" fill="#ff8a2e"/><path d="M32 54 Q50 62 68 54" stroke="#ff4d4d" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="70" r="2.6" fill="${INK}"/><circle cx="50" cy="80" r="2.6" fill="${INK}"/>`, 34, 50, true),
  sled: () => svg(`<path d="M10 60 H82 Q94 60 94 48" fill="none" ${ln} stroke-width="6"/><path d="M10 60 H82 Q94 60 94 48" fill="none" stroke="#ff4d4d" stroke-width="2.4"/><path d="M24 60 V48 M66 60 V48" ${ln}/><rect x="14" y="34" width="66" height="14" rx="4" fill="#c8823f" ${ln}/><path d="M28 34 V48 M42 34 V48 M56 34 V48" stroke="#a8651f" stroke-width="2.4"/>`),

  /* ---- set 8: the rest of the shop ---- */
  bow: () => svg(`<path d="M50 50 L14 28 Q6 50 14 72 Z M50 50 L86 28 Q94 50 86 72 Z" fill="#ff7ac0" ${ln}/><path d="M44 54 L34 88 L44 82 L50 92 L52 56 Z M56 54 L66 88 L56 82" fill="#ff7ac0" ${ln} stroke-width="3"/><circle cx="50" cy="50" r="9" fill="#ff4d9a" ${ln}/>`),
  helmet: () => svg(`<path d="M10 70 Q10 20 50 18 Q90 20 90 70 Z" fill="#fff" ${ln}/><path d="M44 30 H56 V40 H66 V52 H56 V62 H44 V52 H34 V40 H44 Z" fill="#ff4d4d" ${ln} stroke-width="2.4"/><path d="M4 70 H96 V78 H4 Z" fill="#e3e7f2" ${ln}/>`),
  goggles: () => svg(`<path d="M4 50 H96" stroke="#3a3f55" stroke-width="8"/><rect x="12" y="32" width="34" height="34" rx="14" fill="#9fe0ff" ${ln}/><rect x="54" y="32" width="34" height="34" rx="14" fill="#9fe0ff" ${ln}/><path d="M46 48 H54" ${ln}/><path d="M20 42 L28 38 M62 42 L70 38" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`),
  headphones: () => svg(`<path d="M18 62 V48 Q18 14 50 14 Q82 14 82 48 V62" fill="none" ${ln} stroke-width="8"/><path d="M18 62 V48 Q18 14 50 14 Q82 14 82 48 V62" fill="none" stroke="#7a5cff" stroke-width="4"/><rect x="8" y="52" width="22" height="34" rx="9" fill="#7a5cff" ${ln}/><rect x="70" y="52" width="22" height="34" rx="9" fill="#7a5cff" ${ln}/>`),
  feather: () => svg(`<path d="M24 90 Q34 60 58 30 Q72 12 88 10 Q90 30 74 50 Q52 76 24 90 Z" fill="#5fd0c0" ${ln}/><path d="M24 90 L76 22" ${thin} stroke-width="3"/><path d="M50 52 L40 46 M60 40 L52 32 M44 64 L56 66 M56 50 L68 52" stroke="#2fa79a" stroke-width="2.4" stroke-linecap="round"/>`),
  gradcap: () => svg(`<path d="M28 46 V66 Q50 78 72 66 V46" fill="#33364a" ${ln}/><path d="M4 38 L50 18 L96 38 L50 58 Z" fill="#33364a" ${ln}/><path d="M50 38 L82 46 V72" fill="none" stroke="#ffd25c" stroke-width="3.4" stroke-linecap="round"/><path d="M78 72 L82 88 L86 72 Z" fill="#ffd25c" ${ln} stroke-width="2"/>`),
  skate: () => svg(`<path d="M8 50 Q8 40 18 40 H82 Q92 40 92 50 Q92 56 84 56 H16 Q8 56 8 50 Z" fill="#ff8a3d" ${ln}/><path d="M24 46 L34 46 M46 46 L56 46 M68 46 L76 46" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` + wheel(24, 68, 9) + wheel(76, 68, 9)),
  horse2: () => svg(`<path d="M24 58 L20 90 M34 60 L34 90 M62 60 L64 90 M72 58 L78 88" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M24 58 L20 90 M34 60 L34 90 M62 60 L64 90 M72 58 L78 88" stroke="#b07a4a" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M14 54 Q6 56 4 70" fill="none" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/><ellipse cx="46" cy="52" rx="34" ry="15" fill="#b07a4a" ${ln}/><path d="M70 46 L80 18 Q84 8 94 14 L98 26 Q96 32 88 30 L82 50 Z" fill="#b07a4a" ${ln}/><path d="M80 18 Q72 26 72 42" fill="none" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/><circle cx="88" cy="18" r="2" fill="${INK}"/>`),
  motorbike: () => ride(`<path d="M30 64 L46 44 H66 L76 64" fill="none" ${ln} stroke-width="5"/><path d="M36 46 Q40 34 58 34 L70 34 Q74 40 70 46 Z" fill="#ff4d4d" ${ln}/><path d="M70 34 L76 24 H84" fill="none" ${ln}/><rect x="40" y="28" width="16" height="7" rx="3.5" fill="#3a3f55" ${ln} stroke-width="2.4"/>`, wheel(24, 68, 14) + wheel(80, 68, 14), 54, 41),
  racecar: () => ride(`<path d="M4 64 L8 52 L30 48 L40 36 L64 36 L72 48 L92 50 L96 64 Z" fill="#ff4d4d" ${ln}/><path d="M42 40 L52 40 L52 48 L36 48 Z" fill="#bfe6ff" ${ln} stroke-width="3"/><path d="M4 50 L4 38 L16 38 L16 48" fill="#ff4d4d" ${ln} stroke-width="3"/><circle cx="62" cy="54" r="6" fill="#fff" ${ln} stroke-width="2.4"/><text x="62" y="58" text-anchor="middle" font-size="9" font-weight="700" fill="${INK}" font-family="sans-serif">1</text>`, wheel(24, 68, 11) + wheel(78, 68, 11), 80, 46),
  parachute: () => svg(`<path d="M8 40 Q10 6 50 6 Q90 6 92 40 Q80 34 70 40 Q60 34 50 40 Q40 34 30 40 Q20 34 8 40 Z" fill="#ff5a4d" ${ln}/><path d="M30 40 Q36 10 50 6 Q64 10 70 40" fill="#ffd25c" ${ln} stroke-width="3"/><path d="M8 40 L44 74 M30 40 L46 72 M70 40 L54 72 M92 40 L56 74" ${thin} stroke-width="1.8"/><rect x="40" y="70" width="20" height="22" rx="5" fill="#4f8fe0" ${ln} stroke-width="3"/>`),
  ufo: () => ride(`<path d="M36 74 L28 92 M64 74 L72 92" ${ln}/><ellipse cx="50" cy="38" rx="20" ry="18" fill="#bfe6ff" ${ln}/><ellipse cx="50" cy="56" rx="44" ry="16" fill="#8fe07a" ${ln}/><circle cx="24" cy="58" r="4" fill="#ffd25c" ${ln} stroke-width="2"/><circle cx="50" cy="64" r="4" fill="#ffd25c" ${ln} stroke-width="2"/><circle cx="76" cy="58" r="4" fill="#ffd25c" ${ln} stroke-width="2"/>`, '', 50, 38),
  lolly: () => svg(`<path d="M50 56 V96" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M50 56 V96" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="38" r="32" fill="#ff9ccf" ${ln}/><path d="M50 38 m0 -24 a24 24 0 1 1 -1 0 M50 38 m0 -14 a14 14 0 1 0 1 0" fill="none" stroke="#fff" stroke-width="5"/><circle cx="50" cy="38" r="32" fill="none" ${ln}/>`),
  teddy: () => face({ c: '#c98a52', ear: 'round', earIn: '#f1c59b', head: 'round',
    features: muzzle('#f1d3ae', 66, 14, 10) + eyes(52, 11) + cheeks(62, 20) + nose(62, INK, 5) + smile(69) + `<path d="M72 30 L78 34 M74 26 L80 28" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` }),
  yoyo: () => svg(`<path d="M50 4 V30" ${thin} stroke-width="2.4"/><circle cx="50" cy="60" r="34" fill="#4f8fe0" ${ln}/><circle cx="50" cy="60" r="20" fill="#ffd25c" ${ln} stroke-width="3"/><circle cx="50" cy="60" r="6" fill="#fff" ${ln} stroke-width="2.4"/>`),
  dice: () => svg(`<rect x="14" y="14" width="72" height="72" rx="16" fill="#fff" ${ln}/>` + [[32, 32], [68, 32], [50, 50], [32, 68], [68, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${INK}"/>`).join('')),
  puzzle: () => svg(`<path d="M14 30 H38 Q34 14 50 14 Q66 14 62 30 H86 V54 Q70 50 70 64 Q70 78 86 74 V90 H14 V66 Q30 70 30 56 Q30 42 14 46 Z" fill="#5fd16b" ${ln}/>`),
  magnet: () => svg(`<path d="M18 16 V52 Q18 86 50 86 Q82 86 82 52 V16 H60 V52 Q60 64 50 64 Q40 64 40 52 V16 Z" fill="#ff4d4d" ${ln}/><path d="M18 16 H40 V30 H18 Z M60 16 H82 V30 H60 Z" fill="#dfe6f2" ${ln} stroke-width="3"/>`),
  target: () => svg(`<circle cx="50" cy="50" r="42" fill="#ff4d4d" ${ln}/><circle cx="50" cy="50" r="30" fill="#fff" ${ln} stroke-width="3"/><circle cx="50" cy="50" r="18" fill="#ff4d4d" ${ln} stroke-width="3"/><circle cx="50" cy="50" r="7" fill="#fff" ${ln} stroke-width="2.4"/>`),
  telescope: () => svg(`<path d="M40 60 L26 92 M50 62 L50 92 M60 60 L74 92" ${ln}/><path d="M14 58 L76 24 L84 38 L22 72 Z" fill="#4f8fe0" ${ln}/><path d="M76 24 L84 38 L94 32 L86 18 Z" fill="#33364a" ${ln} stroke-width="3"/><path d="M14 58 L22 72 L12 78 L6 64 Z" fill="#ffd25c" ${ln} stroke-width="3"/>`),
  sword: () => svg(`<path d="M50 4 L58 16 V64 H42 V16 Z" fill="#dfe6f2" ${ln}/><path d="M50 10 V62" stroke="#fff" stroke-width="2.4"/><rect x="26" y="62" width="48" height="10" rx="5" fill="#ffd25c" ${ln}/><rect x="44" y="72" width="12" height="16" fill="#8a5a33" ${ln} stroke-width="3"/><circle cx="50" cy="92" r="5" fill="#ffd25c" ${ln} stroke-width="2.4"/>`),
  wand: () => svg(`<path d="M20 86 L60 46" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M20 86 L60 46" stroke="#33364a" stroke-width="6" stroke-linecap="round"/><path d="M22 84 L30 76" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M70 10 L75 26 L92 28 L78 38 L82 54 L70 44 L56 52 L62 38 L50 28 L66 26 Z" fill="#ffd25c" ${ln} stroke-width="3"/><path d="M30 20 L32 26 L38 28 L32 30 L30 36 L28 30 L22 28 L28 26 Z" fill="#ff9ccf"/>`),
  crystal: () => svg(`<path d="M30 76 L22 92 H78 L70 76 Z" fill="#8a5a33" ${ln}/><circle cx="50" cy="46" r="34" fill="#c69cff" ${ln}/><path d="M30 30 Q40 20 52 22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="58" cy="52" r="6" fill="#fff" opacity=".4"/>`),
  trophy: () => svg(`<path d="M24 20 H8 Q8 46 28 48 M76 20 H92 Q92 46 72 48" fill="none" ${ln} stroke-width="5"/><path d="M24 12 H76 V36 Q76 62 50 62 Q24 62 24 36 Z" fill="#ffc83d" ${ln}/><rect x="44" y="62" width="12" height="14" fill="#ffc83d" ${ln} stroke-width="3"/><rect x="28" y="76" width="44" height="14" rx="3" fill="#8a5a33" ${ln}/><path d="M50 22 L53 30 L61 30 L55 35 L57 43 L50 38 L43 43 L45 35 L39 30 L47 30 Z" fill="#fff6c9"/>`),
  sparkle: () => svg(`<path d="M50 6 Q54 40 90 46 Q54 52 50 90 Q46 52 10 46 Q46 40 50 6 Z" fill="#ffe14d" ${ln}/><path d="M80 8 Q82 20 92 22 Q82 24 80 34 Q78 24 68 22 Q78 20 80 8 Z M20 66 Q22 76 30 78 Q22 80 20 90 Q18 80 10 78 Q18 76 20 66 Z" fill="#ffe14d" ${ln} stroke-width="3"/>`),
  hearts: () => svg(`<path d="M40 86 C8 64 4 40 18 30 C28 24 38 28 40 38 C42 28 52 24 62 30 C76 40 72 64 40 86 Z" fill="#ff4d9a" ${ln}/><path d="M74 44 C60 34 58 22 64 18 C68 16 72 18 74 22 C76 18 80 16 84 18 C90 22 88 34 74 44 Z" fill="#ff9ccf" ${ln} stroke-width="3"/>`),
  drops: () => svg(`<path d="M40 14 C52 34 70 50 70 66 C70 82 56 92 40 92 C24 92 10 82 10 66 C10 50 28 34 40 14 Z" fill="#5fb8f5" ${ln}/><path d="M76 8 C82 18 92 26 92 36 C92 44 86 50 76 50 C66 50 60 44 60 36 C60 26 70 18 76 8 Z" fill="#9fd2ff" ${ln} stroke-width="3"/><path d="M22 62 Q22 74 32 80" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  bolt: () => svg(`<path d="M58 4 L18 56 H46 L36 96 L82 40 H54 Z" fill="#ffd84d" ${ln}/>`),
  confetti: () => svg(`<path d="M14 92 L34 30 L72 68 Z" fill="#ff7ac0" ${ln}/><path d="M24 62 L42 78 M30 46 L56 72" stroke="#ffd25c" stroke-width="4"/>` + [[56, 16, '#ffd25c'], [76, 22, '#5fd16b'], [86, 44, '#4f8fe0'], [66, 38, '#ff4d4d'], [48, 8, '#7a5cff'], [88, 8, '#ff9a3c']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="7" height="11" rx="2" transform="rotate(25 ${x} ${y})" fill="${c}" ${ln} stroke-width="2"/>`).join('')),
  gems: () => svg(`<path d="M14 38 L30 16 H70 L86 38 L50 88 Z" fill="#5fd0f5" ${ln}/><path d="M14 38 H86 M30 16 L40 38 L50 16 L60 38 L70 16 M40 38 L50 88 L60 38" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M26 32 L34 22" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`),
  plant: () => svg(`<path d="M50 56 Q34 30 14 32 Q22 52 50 58 Z M50 56 Q66 26 88 26 Q80 50 50 58 Z M50 56 Q46 30 52 8 Q62 32 50 58 Z" fill="#4fbf5a" ${ln} stroke-width="3"/><path d="M24 56 H76 L70 92 H30 Z" fill="#ff8a3d" ${ln}/><path d="M22 56 H78 V64 H22 Z" fill="#ff9a3c" ${ln} stroke-width="3"/>`),
  lamp: () => svg(`<path d="M50 50 V84" ${ln} stroke-width="6"/><path d="M30 90 Q50 80 70 90 Z" fill="#33364a" ${ln}/><path d="M28 52 L36 14 H64 L72 52 Z" fill="#ffd25c" ${ln}/><path d="M36 14 H64" ${ln}/><circle cx="50" cy="56" r="6" fill="#fff6c9" ${ln} stroke-width="2.4"/>`),
  cactus: () => svg(`<path d="M40 76 V22 Q40 12 50 12 Q60 12 60 22 V76 M40 52 H28 Q22 52 22 44 V32 M60 44 H72 Q78 44 78 36 V26" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 76 V22 Q40 12 50 12 Q60 12 60 22 V76 M40 52 H28 Q22 52 22 44 V32 M60 44 H72 Q78 44 78 36 V26" fill="none" stroke="#4fbf5a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 70 H72 L66 94 H34 Z" fill="#ff8a3d" ${ln}/><circle cx="50" cy="8" r="5" fill="#ff7ac0" ${ln} stroke-width="2.4"/>`),
  clock: () => svg(`<circle cx="50" cy="52" r="38" fill="#fff6e3" ${ln}/><circle cx="50" cy="52" r="30" fill="#fff" ${ln} stroke-width="3"/><path d="M50 52 V32 M50 52 L64 60" ${ln}/><circle cx="50" cy="52" r="3" fill="${INK}"/><path d="M18 20 L28 12 M82 20 L72 12" ${ln} stroke-width="6"/>`),
  picture: () => svg(`<rect x="10" y="16" width="80" height="68" rx="4" fill="#c8823f" ${ln}/><rect x="20" y="26" width="60" height="48" fill="#bfe6ff" ${ln} stroke-width="3"/><path d="M20 74 L38 50 L52 64 L62 54 L80 74 Z" fill="#4fbf5a"/><circle cx="66" cy="38" r="6" fill="#ffd84d"/><rect x="20" y="26" width="60" height="48" fill="none" ${ln} stroke-width="3"/>`),
  globe: () => svg(`<path d="M50 84 V94 M32 94 H68" ${ln} stroke-width="5"/><path d="M14 46 A36 36 0 0 0 86 46" fill="none" ${ln}/><circle cx="50" cy="44" r="30" fill="#4f8fe0" ${ln}/><path d="M34 26 Q46 24 46 34 Q40 40 44 48 Q36 52 30 44 Q24 34 34 26 Z M58 40 Q68 36 72 46 Q66 60 56 58 Q50 50 58 40 Z" fill="#5fd16b"/><circle cx="50" cy="44" r="30" fill="none" ${ln}/>`),
  sofa: () => svg(`<rect x="18" y="26" width="64" height="34" rx="10" fill="#ff7a8a" ${ln}/><rect x="6" y="44" width="20" height="36" rx="8" fill="#ff7a8a" ${ln}/><rect x="74" y="44" width="20" height="36" rx="8" fill="#ff7a8a" ${ln}/><rect x="22" y="54" width="56" height="20" rx="6" fill="#ff9ca8" ${ln}/><path d="M14 80 V90 M86 80 V90" ${ln}/>`),
  tv: () => svg(`<path d="M36 6 L50 20 L64 6" fill="none" ${ln}/><rect x="8" y="20" width="84" height="62" rx="10" fill="#33364a" ${ln}/><rect x="16" y="28" width="56" height="46" rx="6" fill="#8fd3ff"/><circle cx="82" cy="40" r="4" fill="#ffd25c"/><circle cx="82" cy="54" r="4" fill="#ff7a8a"/><path d="M26 64 L38 48 L50 60 L58 52 L66 64 Z" fill="#5fd16b"/><path d="M28 86 L24 94 M72 86 L76 94" ${ln}/>`),
  xmas: () => svg(`<rect x="42" y="78" width="16" height="16" fill="#8a5a33" ${ln}/><path d="M50 10 L78 46 H64 L86 78 H14 L36 46 H22 Z" fill="#3fb85a" ${ln}/><path d="M50 2 L53 9 L60 9 L54 13 L56 20 L50 16 L44 20 L46 13 L40 9 L47 9 Z" fill="#ffd25c" stroke="${INK}" stroke-width="2"/>` + [[40, 40, '#ff4d4d'], [60, 56, '#4f8fe0'], [32, 68, '#ffd25c'], [68, 72, '#ff4d4d'], [50, 64, '#ff9ccf']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}" ${ln} stroke-width="2"/>`).join('')),
  menorah: () => svg(`<path d="M50 34 V84 M30 90 H70" ${ln} stroke-width="6"/>` + [12, 22, 32, 42].map(r => `<path d="M${50 - r} 34 V44 Q${50 - r} ${54 + r / 2} 50 ${54 + r / 2} Q${50 + r} ${54 + r / 2} ${50 + r} 44 V34" fill="none" stroke="${INK}" stroke-width="7"/><path d="M${50 - r} 34 V44 Q${50 - r} ${54 + r / 2} 50 ${54 + r / 2} Q${50 + r} ${54 + r / 2} ${50 + r} 44 V34" fill="none" stroke="#ffc83d" stroke-width="3"/>`).join('')
    + [8, 18, 28, 38, 50, 62, 72, 82, 92].map(x => `<path d="M${x} ${x === 50 ? 14 : 22} Q${x + 4} ${x === 50 ? 20 : 28} ${x} ${x === 50 ? 26 : 32} Q${x - 4} ${x === 50 ? 20 : 28} ${x} ${x === 50 ? 14 : 22} Z" fill="#ff9a2e"/>`).join('') + `<path d="M50 26 V34" ${ln} stroke-width="6"/>`),
  tent: () => svg(`<path d="M50 8 L92 86 H8 Z" fill="#ff8a3d" ${ln}/><path d="M50 8 L36 86 H64 Z" fill="#ffd25c" ${ln} stroke-width="3"/><path d="M50 40 L42 86 H58 Z" fill="#33364a"/><path d="M50 8 L50 2 L60 5 L50 8" fill="#ff4d4d" stroke="${INK}" stroke-width="2"/><path d="M4 90 H96" ${ln}/>`),
  wheel: () => svg(`<path d="M50 46 L30 92 M50 46 L70 92 M22 92 H78" ${ln} stroke-width="5"/><circle cx="50" cy="46" r="36" fill="none" ${ln} stroke-width="5"/><circle cx="50" cy="46" r="36" fill="none" stroke="#ff7ac0" stroke-width="2"/>` + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, x = 50 + Math.cos(a) * 36, y = 46 + Math.sin(a) * 36; return `<path d="M50 46 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${INK}" stroke-width="2"/><rect x="${(x - 6).toFixed(1)}" y="${(y - 3).toFixed(1)}" width="12" height="10" rx="3" fill="${['#ff4d4d', '#ffd25c', '#4f8fe0', '#5fd16b'][i % 4]}" ${ln} stroke-width="2.4"/>`; }).join('') + `<circle cx="50" cy="46" r="5" fill="#ffd25c" ${ln} stroke-width="2.4"/>`),
  carousel: () => svg(`<path d="M8 34 L50 8 L92 34 Z" fill="#ff7ac0" ${ln}/><path d="M8 34 Q18 42 29 34 Q40 42 50 34 Q60 42 71 34 Q82 42 92 34" fill="#ffd25c" ${ln} stroke-width="3"/><path d="M26 40 V84 M50 40 V84 M74 40 V84" ${ln} stroke-width="4"/><path d="M8 84 H92 V92 H8 Z" fill="#c69cff" ${ln}/><path d="M18 64 Q26 54 34 62 L32 70 H20 Z M66 58 Q74 48 82 56 L80 64 H68 Z" fill="#fff" ${ln} stroke-width="2.4"/>`),
  fountain: () => svg(`<path d="M50 20 Q30 24 22 52 M50 20 Q70 24 78 52 M50 30 Q38 34 34 50 M50 30 Q62 34 66 50" stroke="#5fb8f5" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 50 V20" ${ln} stroke-width="5"/><ellipse cx="50" cy="52" rx="22" ry="6" fill="#9fd2ff" ${ln} stroke-width="3"/><path d="M44 56 V74 H56 V56" fill="#dfe6f2" ${ln} stroke-width="3"/><path d="M8 74 H92 V82 Q92 92 80 92 H20 Q8 92 8 82 Z" fill="#dfe6f2" ${ln}/><path d="M14 78 H86" stroke="#5fb8f5" stroke-width="4"/>`),
  palace: () => svg(`<path d="M8 40 Q50 22 92 40 L84 46 H16 Z M14 62 Q50 46 86 62 L80 68 H20 Z" fill="#ff5a4d" ${ln}/><path d="M40 22 L50 6 L60 22 Z" fill="#ff5a4d" ${ln} stroke-width="3"/><rect x="34" y="22" width="32" height="18" fill="#fff6e3" ${ln} stroke-width="3"/><rect x="22" y="46" width="56" height="16" fill="#fff6e3" ${ln} stroke-width="3"/><rect x="26" y="68" width="48" height="24" fill="#fff6e3" ${ln}/><path d="M44 92 V78 Q50 72 56 78 V92 Z" fill="#8a5a33" ${ln} stroke-width="2.4"/>`),
  daisy: () => food(Array.from({ length: 10 }, (_, i) => `<ellipse cx="50" cy="20" rx="8" ry="16" transform="rotate(${i * 36} 50 46)" fill="#fff" ${ln} stroke-width="3"/>`).join('') + `<circle cx="50" cy="46" r="14" fill="#ffd84d" ${ln}/>`, 46, 50, true),
  pine: () => svg(`<rect x="44" y="80" width="12" height="16" fill="#8a5a33" ${ln}/><path d="M50 4 L72 34 H62 L82 60 H66 L88 84 H12 L34 60 H18 L38 34 H28 Z" fill="#2f9a4c" ${ln}/>`),
  city: () => svg(`<rect x="8" y="40" width="24" height="52" fill="#8f9cc2" ${ln}/><rect x="36" y="14" width="28" height="78" fill="#a7b0c8" ${ln}/><rect x="68" y="32" width="24" height="60" fill="#7d8ab0" ${ln}/>` + [[14, 48], [22, 48], [14, 60], [22, 60], [14, 72], [22, 72], [42, 22], [54, 22], [42, 36], [54, 36], [42, 50], [54, 50], [42, 64], [54, 64], [74, 40], [82, 40], [74, 54], [82, 54], [74, 68], [82, 68]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="7" fill="#ffe27a"/>`).join('')),
  volcano: () => svg(`<path d="M42 30 Q34 14 40 6 M56 30 Q64 16 60 8 M50 28 Q50 14 52 4" stroke="#ff8a3d" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4 92 L36 30 H64 L96 92 Z" fill="#8a5a5a" ${ln}/><path d="M36 30 H64 L60 38 Q56 50 52 44 Q48 58 44 44 Q40 50 38 40 Z" fill="#ff5a2e" ${ln} stroke-width="3"/>`),

  /* ---- set 9: interface icons ---- */
  coin: () => svg(`<circle cx="50" cy="50" r="40" fill="#ffc83d" ${ln}/><circle cx="50" cy="50" r="29" fill="#ffd84d" stroke="#e8a91a" stroke-width="4"/><path d="M50 34 L55 45 L67 46 L58 54 L61 66 L50 60 L39 66 L42 54 L33 46 L45 45 Z" fill="#fff3b0" stroke="#e8a91a" stroke-width="2.4" stroke-linejoin="round"/>`),
  bag: () => svg(`<path d="M34 34 V26 Q34 12 50 12 Q66 12 66 26 V34" fill="none" ${ln} stroke-width="5"/><path d="M14 32 H86 L80 90 H20 Z" fill="#ff7ac0" ${ln}/><path d="M34 46 Q50 60 66 46" fill="none" ${thin} stroke-width="3"/>`),
  album: () => svg(`<rect x="16" y="8" width="68" height="84" rx="8" fill="#ffc83d" ${ln}/><path d="M28 8 V92" ${ln} stroke-width="3"/><path d="M58 26 L62 36 L72 37 L64 44 L67 54 L58 48 L49 54 L52 44 L44 37 L54 36 Z" fill="#ff7ac0" ${ln} stroke-width="2.4"/><rect x="40" y="64" width="34" height="12" rx="4" fill="#fff" ${ln} stroke-width="2.4"/>`),
  speaker: () => svg(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#4f8fe0" ${ln}/><path d="M64 34 Q74 50 64 66 M74 24 Q90 50 74 76" fill="none" ${ln} stroke-width="5"/>`),
  mute: () => svg(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#a7b0c8" ${ln}/><path d="M64 36 L88 64 M88 36 L64 64" ${ln} stroke-width="6" stroke="#ff4d4d"/>`),
  lock: () => svg(`<path d="M30 46 V32 Q30 12 50 12 Q70 12 70 32 V46" fill="none" ${ln} stroke-width="7"/><path d="M30 46 V32 Q30 12 50 12 Q70 12 70 32 V46" fill="none" stroke="#c9d3e6" stroke-width="3"/><rect x="18" y="44" width="64" height="46" rx="10" fill="#ffc83d" ${ln}/><circle cx="50" cy="62" r="6" fill="${INK}"/><path d="M50 64 V76" ${ln} stroke-width="5"/>`),
  unlock: () => svg(`<path d="M30 46 V32 Q30 12 50 12 Q70 12 70 28" fill="none" ${ln} stroke-width="7"/><path d="M30 46 V32 Q30 12 50 12 Q70 12 70 28" fill="none" stroke="#c9d3e6" stroke-width="3"/><rect x="18" y="44" width="64" height="46" rx="10" fill="#5fd16b" ${ln}/><circle cx="50" cy="62" r="6" fill="${INK}"/><path d="M50 64 V76" ${ln} stroke-width="5"/>`),
  map: () => svg(`<path d="M8 20 L36 10 L64 20 L92 10 V80 L64 90 L36 80 L8 90 Z" fill="#fff3c9" ${ln}/><path d="M36 10 V80 M64 20 V90" ${thin} stroke-width="2.4"/><path d="M18 64 Q30 40 46 52 Q60 64 74 36" fill="none" stroke="#ff4d4d" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round"/><path d="M72 28 L82 38 M82 28 L72 38" stroke="#ff4d4d" stroke-width="5" stroke-linecap="round"/>`),
  retry: () => svg(`<path d="M78 40 A30 30 0 1 0 80 62" fill="none" ${ln} stroke-width="11"/><path d="M78 40 A30 30 0 1 0 80 62" fill="none" stroke="#5fd16b" stroke-width="6"/><path d="M66 38 L90 44 L88 18 Z" fill="#5fd16b" ${ln} stroke-width="3"/>`),
  alarm: () => svg(`<path d="M18 20 L30 10 M82 20 L70 10" ${ln} stroke-width="7"/><circle cx="50" cy="54" r="36" fill="#ff5a4d" ${ln}/><circle cx="50" cy="54" r="27" fill="#fff" ${ln} stroke-width="3"/><path d="M50 54 V36 M50 54 L62 62" ${ln}/><path d="M26 90 L32 82 M74 90 L68 82" ${ln} stroke-width="5"/>`),
  island: () => svg(`<path d="M4 80 Q24 72 40 80 T76 80 T100 80 V96 H4 Z" fill="#5fb8f5"/><ellipse cx="50" cy="78" rx="36" ry="10" fill="#ffe29a" ${ln}/><path d="M50 74 Q46 50 52 34" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M50 74 Q46 50 52 34" fill="none" stroke="#b07a4a" stroke-width="5" stroke-linecap="round"/>` + [-150, -110, -70, -30].map(r => `<ellipse cx="70" cy="34" rx="18" ry="7" transform="rotate(${r} 52 34)" fill="#4fbf5a" ${ln} stroke-width="3"/>`).join('')),
  scale: () => svg(`<path d="M50 12 V84 M30 90 H70" ${ln} stroke-width="6"/><path d="M14 30 H86" ${ln} stroke-width="5"/><path d="M14 30 L4 58 H26 Z M86 30 L76 58 H96 Z" fill="none" ${thin}/><path d="M2 58 Q14 72 28 58 Z M74 58 Q86 72 98 58 Z" fill="#ffc83d" ${ln} stroke-width="3"/><circle cx="50" cy="12" r="5" fill="#ffc83d" ${ln} stroke-width="2.4"/>`),
  eyes2: () => svg(`<ellipse cx="30" cy="50" rx="20" ry="28" fill="#fff" ${ln}/><ellipse cx="70" cy="50" rx="20" ry="28" fill="#fff" ${ln}/><circle cx="36" cy="56" r="9" fill="${INK}"/><circle cx="76" cy="56" r="9" fill="${INK}"/><circle cx="39" cy="52" r="3" fill="#fff"/><circle cx="79" cy="52" r="3" fill="#fff"/>`),
  ruler: () => svg(`<rect x="6" y="34" width="88" height="32" rx="5" fill="#ffd25c" ${ln}/>` + [16, 26, 36, 46, 56, 66, 76, 86].map((x, i) => `<path d="M${x} 34 V${i % 2 ? 44 : 50}" stroke="${INK}" stroke-width="2.4"/>`).join('')),
  setsquare: () => svg(`<path d="M12 88 V12 L88 88 Z" fill="#8fd3ff" ${ln}/><path d="M26 74 V46 L54 74 Z" fill="#fffaf0" ${ln} stroke-width="3"/><path d="M12 24 H20 M12 36 H18 M12 48 H20 M12 60 H18 M12 72 H20" stroke="${INK}" stroke-width="2.4"/>`),
  cards: () => svg(`<rect x="10" y="22" width="44" height="62" rx="7" transform="rotate(-12 32 53)" fill="#7a5cff" ${ln}/><rect x="44" y="16" width="44" height="62" rx="7" transform="rotate(10 66 47)" fill="#fff" ${ln}/><path d="M66 36 C60 30 52 36 56 44 L66 54 L76 44 C80 36 72 30 66 36 Z" fill="#ff4d6d" transform="rotate(10 66 47)"/>`),
  peek: () => face({ c: '#9a5b33', ear: 'side', earIn: '#f0c59b',
    marks: `<path d="M50 40 C40 30 22 38 26 54 C28 66 34 82 50 84 C66 82 72 66 74 54 C78 38 60 30 50 40 Z" fill="#f3cfa4"/>`,
    features: `<path d="M42 70 Q50 76 58 70" ${thin}/>` + `<path d="M20 60 Q22 40 40 42 Q48 46 46 58 Q40 64 20 60 Z M80 60 Q78 40 60 42 Q52 46 54 58 Q60 64 80 60 Z" fill="#9a5b33" ${ln} stroke-width="3"/>` }),
  basket: () => svg(`<path d="M24 46 Q24 12 50 12 Q76 12 76 46" fill="none" ${ln} stroke-width="7"/><path d="M24 46 Q24 12 50 12 Q76 12 76 46" fill="none" stroke="#c8823f" stroke-width="3"/><path d="M8 44 H92 L82 90 H18 Z" fill="#e3a65a" ${ln}/><path d="M14 58 H86 M17 72 H83 M34 44 L36 90 M50 44 V90 M66 44 L64 90" stroke="#b5762e" stroke-width="3"/>`),
  nope: () => svg(`<circle cx="50" cy="50" r="38" fill="#fff" stroke="${INK}" stroke-width="14"/><circle cx="50" cy="50" r="38" fill="none" stroke="#ff4d4d" stroke-width="8"/><path d="M24 24 L76 76" stroke="${INK}" stroke-width="14"/><path d="M24 24 L76 76" stroke="#ff4d4d" stroke-width="8"/>`),
  link: () => svg(`<rect x="8" y="34" width="50" height="32" rx="16" fill="none" stroke="${INK}" stroke-width="13"/><rect x="8" y="34" width="50" height="32" rx="16" fill="none" stroke="#5fd16b" stroke-width="7"/><rect x="42" y="34" width="50" height="32" rx="16" fill="none" stroke="${INK}" stroke-width="13"/><rect x="42" y="34" width="50" height="32" rx="16" fill="none" stroke="#4f8fe0" stroke-width="7"/><path d="M52 34 A16 16 0 0 0 52 66" fill="none" stroke="#5fd16b" stroke-width="7"/>`),
  plate: () => svg(`<path d="M10 20 V44 M18 20 V44 M26 20 V44 M10 44 Q18 52 26 44 M18 50 V86" ${ln} stroke-width="4"/><circle cx="58" cy="54" r="30" fill="#fff" ${ln}/><circle cx="58" cy="54" r="19" fill="none" stroke="#c9d3e6" stroke-width="3"/><path d="M92 20 Q100 40 92 52 V86" fill="none" ${ln} stroke-width="5"/>`),
  home2: () => svg(`<path d="M8 48 L50 12 L92 48" fill="none" ${ln} stroke-width="7"/><path d="M18 44 V90 H82 V44 L50 18 Z" fill="#5fd16b" ${ln}/><rect x="40" y="58" width="20" height="32" rx="4" fill="#fff3c9" ${ln} stroke-width="3"/><path d="M8 48 L50 12 L92 48" fill="none" stroke="#ff5a4d" stroke-width="4" stroke-linecap="round"/>`),
  leg: () => svg(`<path d="M40 8 H60 L58 62 Q58 72 66 76 L86 82 Q94 86 90 92 H44 Q38 92 38 84 Z" fill="#f2c29a" ${ln}/><path d="M38 70 H58" stroke="#ff7ac0" stroke-width="8"/><path d="M40 8 H60 L58 62 Q58 72 66 76 L86 82 Q94 86 90 92 H44 Q38 92 38 84 Z" fill="none" ${ln}/>`),
  suncloud: () => svg(`<circle cx="34" cy="34" r="18" fill="#ffd84d" ${ln}/><path d="M30 86 L26 96 M50 86 L46 96 M70 86 L66 96" stroke="#4f8fe0" stroke-width="4" stroke-linecap="round"/><path d="M26 82 Q12 80 14 66 Q16 54 30 56 Q32 40 50 40 Q66 40 70 54 Q88 52 88 68 Q88 82 74 82 Z" fill="#e3e7f2" ${ln}/>`),
  ear: () => svg(`<path d="M30 60 Q22 14 56 10 Q84 10 82 40 Q80 56 64 62 Q56 66 56 78 Q54 92 40 90 Q30 88 30 76" fill="#f2c29a" ${ln}/><path d="M42 46 Q42 26 58 26 Q70 28 68 40 Q66 50 56 50" fill="none" ${thin} stroke-width="3.4"/>`),
  magnifier: () => svg(`<path d="M62 62 L90 90" ${ln} stroke-width="13"/><path d="M62 62 L90 90" stroke="#8a5a33" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="40" r="28" fill="#cfeeff" ${ln} stroke-width="6"/><path d="M26 30 Q30 20 42 18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`),
  paws: () => svg([[30, 62, -15], [68, 34, 15]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y + 8}" rx="13" ry="11" fill="#9a5b33" ${ln} stroke-width="3"/><circle cx="${x - 13}" cy="${y - 6}" r="5" fill="#9a5b33" ${ln} stroke-width="2.4"/><circle cx="${x - 4}" cy="${y - 12}" r="5" fill="#9a5b33" ${ln} stroke-width="2.4"/><circle cx="${x + 6}" cy="${y - 12}" r="5" fill="#9a5b33" ${ln} stroke-width="2.4"/><circle cx="${x + 14}" cy="${y - 5}" r="5" fill="#9a5b33" ${ln} stroke-width="2.4"/></g>`).join('')),
  triangle: () => svg(`<path d="M50 10 L92 86 H8 Z" fill="#ff5a4d" ${ln}/>`),
  square: () => svg(`<rect x="14" y="14" width="72" height="72" rx="8" fill="#ff5a4d" ${ln}/>`),
  diamond: () => svg(`<path d="M50 6 L90 50 L50 94 L10 50 Z" fill="#4f8fe0" ${ln}/>`),
  b123: () => badge('123', '#4f8fe0', 32), bplus: () => badge('+', '#5fd16b', 60), bminus: () => badge('−', '#ff7a8a', 60), b10: () => badge('10', '#ffb02e'),
  b20: () => badge('20', '#7a5cff'), bAa: () => badge('Aa', '#5fd0c0'), bA: () => badge('A', '#ff7ac0', 52), bq: () => badge('?', '#ffb02e', 56),
  bZ: () => badge('…z', '#4f8fe0', 34), babc: () => badge('abc', '#5fd16b', 32), bABC: () => badge('ABC', '#7a5cff', 30), btimes: () => badge('×', '#ff5a4d', 60),
  b100: () => badge('100', '#ffb02e', 32), bskip: () => badge('2·4', '#5fd0c0', 30), bcheck: () => badge('✓', '#5fd16b', 56), bpen: () => badge('✎', '#ff7ac0', 50),
  bfast: () => badge('▸▸', '#4f8fe0', 40), bsame: () => badge('AA', '#c69cff', 36), bmid: () => badge('↔', '#ffb02e', 52), btime: () => badge('3:00', '#7a5cff', 24),
  bhalf: () => badge('½', '#ff7a8a', 48),

  /* ---- set 10: the last stickers ---- */
  shell: () => svg(`<path d="M50 88 L14 46 Q12 14 50 10 Q88 14 86 46 Z" fill="#ffc2cf" ${ln}/><path d="M50 88 L26 22 M50 88 L42 12 M50 88 L58 12 M50 88 L74 22" stroke="#ff8fa3" stroke-width="3" fill="none"/><path d="M38 84 Q50 96 62 84 Z" fill="#ffc2cf" ${ln} stroke-width="3"/>`),
  anchor: () => svg(`<circle cx="50" cy="16" r="9" fill="none" ${ln} stroke-width="6"/><path d="M50 26 V88 M32 40 H68 M14 60 Q16 88 50 88 Q84 88 86 60" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M50 26 V88 M32 40 H68 M14 60 Q16 88 50 88 Q84 88 86 60" fill="none" stroke="#8f9cc2" stroke-width="5" stroke-linecap="round"/><path d="M6 66 L14 54 L22 66 M78 66 L86 54 L94 66" fill="none" ${ln}/>`),
  bluewhale: () => svg(`<path d="M80 50 L96 34 L94 58 Z" fill="#3f6fd8" ${ln}/><path d="M6 56 Q8 30 40 28 Q72 26 84 52 Q78 74 46 76 Q10 76 6 56 Z" fill="#3f6fd8" ${ln}/><path d="M10 60 Q40 74 80 58 Q70 74 44 76 Q16 74 10 60 Z" fill="#9fd2ff"/><path d="M6 56 Q8 30 40 28 Q72 26 84 52 Q78 74 46 76 Q10 76 6 56 Z" fill="none" ${ln}/><ellipse cx="24" cy="48" rx="3.6" ry="4.4" fill="${INK}"/><circle cx="25.4" cy="46.4" r="1.4" fill="#fff"/><path d="M30 18 Q34 6 40 10 M30 18 Q26 6 20 10" stroke="#9fd2ff" stroke-width="3.4" fill="none" stroke-linecap="round"/>`),
  seal: () => face({ c: '#8f9cc2', head: 'round',
    features: muzzle('#c3c9d6', 66, 16, 11) + eyes(50, 13) + cheeks(60, 24) + nose(61, INK, 5) + smile(68) + whiskers(66) }),
  planet: () => svg(`<ellipse cx="50" cy="52" rx="46" ry="13" transform="rotate(-18 50 52)" fill="none" ${ln} stroke-width="7"/><ellipse cx="50" cy="52" rx="46" ry="13" transform="rotate(-18 50 52)" fill="none" stroke="#ffd25c" stroke-width="3"/><circle cx="50" cy="50" r="28" fill="#ff9a5a" ${ln}/><path d="M24 44 Q50 36 76 44 M26 60 Q50 54 74 60" stroke="#e8763a" stroke-width="4" fill="none"/><path d="M8 66 A46 13 -18 0 0 92 38" fill="none" ${ln} stroke-width="7"/><path d="M8 66 A46 13 -18 0 0 92 38" fill="none" stroke="#ffd25c" stroke-width="3"/>`),
  comet: () => svg(`<path d="M66 34 L10 90 M58 26 L8 66 M74 42 L34 92" stroke="#ff9a2e" stroke-width="8" stroke-linecap="round" opacity=".8"/><circle cx="70" cy="30" r="20" fill="#ffd84d" ${ln}/><circle cx="64" cy="26" r="4" fill="#ffb02e"/><circle cx="76" cy="36" r="3" fill="#ffb02e"/>`),
  satellite: () => svg(`<rect x="4" y="38" width="28" height="22" fill="#4f8fe0" ${ln} stroke-width="3" transform="rotate(-30 18 49)"/><rect x="68" y="38" width="28" height="22" fill="#4f8fe0" ${ln} stroke-width="3" transform="rotate(-30 82 49)"/><path d="M30 46 H70" ${ln} stroke-width="4" transform="rotate(-30 50 50)"/><rect x="38" y="36" width="24" height="28" rx="5" fill="#dfe6f2" ${ln} transform="rotate(-30 50 50)"/><path d="M60 26 Q66 14 78 12" fill="none" ${thin} stroke-width="3"/><circle cx="80" cy="12" r="4" fill="#ff4d4d" ${ln} stroke-width="2"/>`),
  bowarrow: () => svg(`<path d="M24 8 Q74 26 24 92" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M24 8 Q74 26 24 92" fill="none" stroke="#b8763d" stroke-width="5" stroke-linecap="round"/><path d="M24 8 L24 92" stroke="${INK}" stroke-width="2"/><path d="M10 50 H86" ${ln} stroke-width="4"/><path d="M86 50 L74 42 V58 Z" fill="#c9d3e6" ${ln} stroke-width="2.4"/><path d="M10 50 L4 42 M10 50 L4 58 M16 50 L10 42 M16 50 L10 58" stroke="#ff4d4d" stroke-width="3" stroke-linecap="round"/>`),
  sauropod: () => svg(`<path d="M24 64 V88 M38 66 V88 M60 66 V88 M74 64 V88" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M24 64 V88 M38 66 V88 M60 66 V88 M74 64 V88" stroke="#6fcf9a" stroke-width="5" stroke-linecap="round"/><path d="M8 72 Q20 72 26 60 Q36 40 58 42 Q70 44 74 34 L80 14 Q84 6 92 10 Q96 16 90 20 L86 40 Q80 70 54 70 Z" fill="#6fcf9a" ${ln}/><circle cx="88" cy="13" r="2" fill="${INK}"/><circle cx="44" cy="52" r="3.4" fill="#3fa46a"/><circle cx="58" cy="56" r="3" fill="#3fa46a"/>`),
  herb: () => svg(`<path d="M50 94 Q48 50 54 10" fill="none" ${ln} stroke-width="5" stroke="#2f9a4c"/>` + [[50, 76, -1], [52, 58, 1], [52, 40, -1], [54, 24, 1]].map(([x, y, d]) => `<path d="M${x} ${y} Q${x + d * 30} ${y - 22} ${x + d * 40} ${y - 6} Q${x + d * 22} ${y + 8} ${x} ${y} Z" fill="#5fd16b" ${ln} stroke-width="3"/>`).join('')),
  meat: () => food(`<path d="M66 64 L86 84" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M66 64 L86 84" stroke="#fff6e3" stroke-width="8" stroke-linecap="round"/><circle cx="90" cy="80" r="7" fill="#fff6e3" ${ln} stroke-width="3"/><circle cx="82" cy="90" r="7" fill="#fff6e3" ${ln} stroke-width="3"/><path d="M40 10 C66 8 82 26 76 50 C72 68 56 74 40 72 C20 70 8 56 12 38 C14 22 26 12 40 10 Z" fill="#c8682a" ${ln}/><path d="M24 34 Q34 26 48 30" stroke="#e8955a" stroke-width="4" fill="none" stroke-linecap="round"/>`, 50, 42, true),
  watch: () => svg(`<rect x="34" y="4" width="32" height="92" rx="8" fill="#4f8fe0" ${ln}/><circle cx="50" cy="50" r="24" fill="#fff" ${ln}/><path d="M50 50 V36 M50 50 L60 56" ${ln} stroke-width="3.4"/><circle cx="50" cy="50" r="2.6" fill="${INK}"/>`),
  hourglass: () => svg(`<rect x="18" y="6" width="64" height="10" rx="4" fill="#b8763d" ${ln} stroke-width="3"/><rect x="18" y="84" width="64" height="10" rx="4" fill="#b8763d" ${ln} stroke-width="3"/><path d="M26 16 H74 Q74 40 54 50 Q74 60 74 84 H26 Q26 60 46 50 Q26 40 26 16 Z" fill="#dff3ff" ${ln}/><path d="M36 28 H64 Q60 40 50 46 Q40 40 36 28 Z M30 82 Q36 66 50 64 Q64 66 70 82 Z" fill="#ffd25c"/><path d="M50 50 V64" stroke="#ffd25c" stroke-width="2.4"/>`),
  bell: () => svg(`<path d="M50 6 V14" ${ln}/><path d="M20 74 Q24 66 24 46 Q24 18 50 16 Q76 18 76 46 Q76 66 80 74 Z" fill="#ffc83d" ${ln}/><path d="M12 74 H88" ${ln} stroke-width="6"/><circle cx="50" cy="84" r="8" fill="#ffc83d" ${ln} stroke-width="3"/><path d="M36 30 Q32 40 34 52" stroke="#fff3b0" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  calendar: () => svg(`<rect x="10" y="16" width="80" height="76" rx="10" fill="#fff" ${ln}/><path d="M10 26 Q10 16 20 16 H80 Q90 16 90 26 V38 H10 Z" fill="#ff5a4d" ${ln}/><path d="M30 8 V24 M70 8 V24" ${ln} stroke-width="6"/><text x="50" y="80" text-anchor="middle" font-size="34" font-weight="800" fill="${INK}" font-family="Fredoka, sans-serif">7</text>`),
  calendar2: () => svg(`<rect x="10" y="16" width="80" height="76" rx="10" fill="#fff" ${ln}/><path d="M10 26 Q10 16 20 16 H80 Q90 16 90 26 V38 H10 Z" fill="#4f8fe0" ${ln}/><path d="M30 8 V24 M70 8 V24" ${ln} stroke-width="6"/>` + [[24, 50], [40, 50], [56, 50], [72, 50], [24, 66], [40, 66], [56, 66], [72, 66], [24, 80], [40, 80]].map(([x, y], i) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" fill="${i === 6 ? '#ff5a4d' : '#c9d3e6'}"/>`).join('')),
  moonface: () => svg(`<path d="M40 8 C66 10 84 32 82 56 C80 78 62 94 40 92 C58 84 68 68 66 50 C64 30 54 16 40 8 Z" fill="#ffe27a" ${ln}/><path d="M58 44 Q62 40 66 44" ${thin} stroke-width="2.4"/><path d="M60 58 Q64 62 68 58" ${thin} stroke-width="2.4"/><text x="16" y="34" font-size="16" font-weight="700" fill="#7a5cff" font-family="sans-serif">z</text><text x="26" y="20" font-size="11" font-weight="700" fill="#7a5cff" font-family="sans-serif">z</text>`),
  clock12: () => svg(`<circle cx="50" cy="50" r="40" fill="#fff" ${ln}/><path d="M50 50 V20 M50 50 V30" ${ln} stroke-width="5"/>` + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(50 + Math.sin(a) * 32).toFixed(1)}" cy="${(50 - Math.cos(a) * 32).toFixed(1)}" r="${i % 3 ? 1.6 : 3}" fill="${INK}"/>`; }).join('') + `<circle cx="50" cy="50" r="4" fill="#ff5a4d"/>`),
  sunset: () => svg(`<rect x="6" y="6" width="88" height="88" rx="18" fill="#ffb48a" ${ln}/><circle cx="50" cy="62" r="20" fill="#ffd84d"/><path d="M6 62 H94 V76 Q94 94 76 94 H24 Q6 94 6 76 Z" fill="#7a5cff"/><path d="M14 62 V40 H26 V62 M32 62 V30 H46 V62 M56 62 V44 H66 V62 M72 62 V34 H86 V62" fill="#5a4f8c"/><rect x="6" y="6" width="88" height="88" rx="18" fill="none" ${ln}/>`),
  bcard: () => badge('?', '#9b85ff', 56),
  /* pet care */
  petbowl: () => svg(`<circle cx="30" cy="42" r="9" fill="#c98a4b" ${ln}/><circle cx="48" cy="34" r="10" fill="#dba05f" ${ln}/><circle cx="68" cy="41" r="9" fill="#c98a4b" ${ln}/><path d="M12 48 H88 L80 82 Q79 86 75 86 H25 Q21 86 20 82 Z" fill="#6ec6ff" ${ln}/><path d="M50 76 C38 68 39 59 45 59 Q49 59 50 63 Q51 59 55 59 C61 59 62 68 50 76 Z" fill="#fff"/>`),
  fruitbowl: () => svg(`<circle cx="32" cy="40" r="13" fill="#ff6b5e" ${ln}/><path d="M32 27 Q33 20 39 18" ${thin}/><circle cx="66" cy="42" r="12" fill="#ff9b2f" ${ln}/><path d="M42 48 Q40 18 60 12 Q58 34 62 48 Z" fill="#ffd84d" ${ln}/><path d="M12 48 H88 Q84 84 50 86 Q16 84 12 48 Z" fill="#3ccf91" ${ln}/><path d="M25 60 Q30 73 42 77" stroke="#b6f2d6" stroke-width="4" stroke-linecap="round" fill="none"/>`),
  petcake: () => svg(`<path d="M18 52 H82 V80 Q82 88 74 88 H26 Q18 88 18 80 Z" fill="#dba05f" ${ln}/><path d="M18 52 Q18 36 34 36 H66 Q82 36 82 52 Q82 62 74 62 Q68 62 66 56 Q62 66 54 66 Q46 66 44 57 Q40 62 33 62 Q18 62 18 52 Z" fill="#ff9ccf" ${ln}/><path d="M39 27 H61" stroke="${INK}" stroke-width="17"/><circle cx="38" cy="22" r="7" fill="#fff6e3" ${ln}/><circle cx="38" cy="32" r="7" fill="#fff6e3" ${ln}/><circle cx="62" cy="22" r="7" fill="#fff6e3" ${ln}/><circle cx="62" cy="32" r="7" fill="#fff6e3" ${ln}/><path d="M39 27 H61" stroke="#fff6e3" stroke-width="10"/><circle cx="32" cy="76" r="3" fill="#fff6e3"/><circle cx="50" cy="78" r="3" fill="#fff6e3"/><circle cx="68" cy="75" r="3" fill="#fff6e3"/>`),
  yarn: () => svg(`<path d="M70 76 Q84 92 94 78" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M70 76 Q84 92 94 78" fill="none" stroke="#9b85ff" stroke-width="3.5" stroke-linecap="round"/><circle cx="46" cy="50" r="36" fill="#9b85ff" ${ln}/><path d="M16 38 Q46 30 76 62 M12 54 Q40 46 62 80 M26 22 Q62 24 82 48 M38 15 Q20 44 32 82 M58 17 Q44 32 42 46" fill="none" stroke="#6a4fe0" stroke-width="3.5" stroke-linecap="round"/>`),
  bathduck: () => svg(`<path d="M12 52 Q20 58 32 56 Q48 50 62 56 Q80 58 90 46 Q94 86 54 88 Q12 88 12 52 Z" fill="#ffd84d" ${ln}/><circle cx="36" cy="36" r="22" fill="#ffd84d" ${ln}/><path d="M18 36 Q4 34 4 42 Q8 50 22 46 Z" fill="#ff9a3c" ${ln}/><ellipse cx="33" cy="31" rx="3.6" ry="4.6" fill="${INK}"/><circle cx="34.2" cy="29.4" r="1.4" fill="#fff"/><path d="M50 68 Q64 82 78 64" ${thin}/>`),
  petbed: () => svg(`<ellipse cx="50" cy="62" rx="44" ry="26" fill="#ff8fa3" ${ln}/><ellipse cx="50" cy="55" rx="30" ry="14" fill="#fff3e3" ${ln}/><path d="M22 66 Q50 84 78 66" fill="none" ${ln}/><path d="M50 62 C40 56 41 48 46 48 Q49 48 50 51 Q51 48 54 48 C59 48 60 56 50 62 Z" fill="#ff6b5e"/>`),
  warning: () => svg(`<path d="M50 8 L94 86 H6 Z" fill="#ffd25c" ${ln} stroke-linejoin="round"/><path d="M50 34 V60" ${ln} stroke-width="8"/><circle cx="50" cy="73" r="5" fill="${INK}"/>`),
  lockkey: () => svg(`<path d="M24 46 V34 Q24 16 42 16 Q60 16 60 34 V46" fill="none" ${ln} stroke-width="7"/><path d="M24 46 V34 Q24 16 42 16 Q60 16 60 34 V46" fill="none" stroke="#c9d3e6" stroke-width="3"/><rect x="12" y="44" width="60" height="44" rx="10" fill="#ffc83d" ${ln}/><circle cx="42" cy="62" r="5" fill="${INK}"/><path d="M42 64 V74" ${ln} stroke-width="4"/><circle cx="80" cy="30" r="10" fill="#c9a14a" ${ln} stroke-width="3"/><path d="M80 40 V74 M80 60 H88 M80 68 H86" ${ln} stroke-width="4"/>`),
};

/** Shop ids that use a drawing; the key is the category, the value maps item id to drawing name. */
const MAP = {
  hero: { fox: 'fox', frog: 'frog', monkey: 'monkey', panda: 'panda', koala: 'koala', tiger: 'tiger', lion: 'lion', unicorn: 'unicorn',
    wolf: 'wolf', bear: 'bear', rhino: 'rhino', hippo: 'hippo', leopard: 'leopard', gorilla: 'gorilla', ghost: 'ghost',
    robot: 'robot', alien: 'alien', trex: 'trex', dragon: 'dragon', shark: 'shark', croc: 'croc', eagle: 'eagle', mammoth: 'mammoth',
    cowboy: 'cowboy', chef: 'chef', pilot: 'pilot', firefighter: 'firefighter', astronaut: 'astronaut', ninja: 'ninja', elf: 'elf',
    mermaid: 'mermaid', super: 'super', genie: 'genie', wizard: 'wizard', fairy: 'fairy' },
  ride: { skate: 'skate', horse: 'horse2', motorbike: 'motorbike', racecar: 'racecar', parachute: 'parachute', ufo: 'ufo', sled: 'sled', camel: 'camel', scooter: 'kickscooter', bike: 'bike', tractor: 'tractor', boat: 'boat', firetruck: 'firetruck', train: 'train',
    heli: 'helicopter', rocket: 'rocket' },
  hat: { bow: 'bow', helmet: 'helmet', goggles: 'goggles', phones: 'headphones', feather: 'feather', grad: 'gradcap', cap: 'cap', sunhat: 'sunhat', tophat: 'tophat', crown: 'crown', mushroom: 'mushroom', pumpkin: 'pumpkin', star: 'glowstar', shades: 'sunglasses' },
  toy: { lolly: 'lolly', teddy: 'teddy', yoyo: 'yoyo', dice: 'dice', puzzle: 'puzzle', magnet: 'magnet', target: 'target', telescope: 'telescope',
    sword: 'sword', wand: 'wand', crystal: 'crystal', trophy: 'trophy', paint: 'palette', shield: 'shield', balloon: 'balloon', kite: 'kite', ball: 'soccer', hoop: 'basketball', drum: 'drum', trumpet: 'trumpet', guitar: 'guitar' },
  fx: { sparkle: 'sparkle', hearts: 'hearts', drops: 'drops', bolt: 'bolt', confetti: 'confetti', gems: 'gems', fire: 'fire', snow: 'snowflake', notes: 'note', clover: 'clover', stars: 'star' },
  decor: { plant: 'plant', lamp: 'lamp', cactus: 'cactus', clock: 'clock', picture: 'picture', globe: 'globe', sofa: 'sofa', tv: 'tv',
    xmas: 'xmas', menorah: 'menorah', tent: 'tent', wheel: 'wheel', carousel: 'carousel', fountain: 'fountain', palace: 'palace', gift: 'gift', bed: 'bed', castle: 'castle', snowman: 'snowman', books: 'book' },
  scene: { meadow: 'daisy', forest: 'pine', candy: 'lolly', city: 'city', volcano: 'volcano' },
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
  '☀️': 'sun', '🌙': 'moon', '⭐': 'star', '🌈': 'rainbow', '❤️': 'heart', '🏠': 'house', '🚪': 'door', '🔑': 'key', '🌳': 'tree',
  '📖': 'book', '🥚': 'egg', '☂️': 'umbrella', '🎁': 'gift', '🍕': 'pizza', '🪁': 'kite', '🚐': 'van', '🧃': 'juice', '🥜': 'peanut',
  '🧊': 'ice', '🍯': 'honey', '🌸': 'flower', '🌹': 'rose', '👑': 'crown', '🎈': 'balloon', '📱': 'phone', '🍦': 'icecream', '🥛': 'milk',
  '⛰️': 'mountain', '🕯️': 'candle', '🎂': 'cake', '👃': 'nose', '🦶': 'foot', '💍': 'ring', '🛏️': 'bed',
  '🐴': 'horse', '🦓': 'zebra', '🐮': 'cow', '🐑': 'sheep', '🦒': 'giraffe', '🐘': 'elephant', '🦆': 'duck', '🐔': 'hen', '🐬': 'dolphin',
  '🐟': 'fish', '🐜': 'ant',
  '👕': 'tshirt', '👖': 'jeans', '👗': 'dress', '🧦': 'sock', '👟': 'sneaker', '🧢': 'cap', '🧤': 'gloves', '🧣': 'scarf', '👔': 'shirt',
  '🧥': 'coat', '👚': 'blouse', '👒': 'sunhat', '🎩': 'tophat', '👠': 'heels', '👢': 'boots',
  '🐒': 'monkey2', '🦎': 'lizard', '🌺': 'hibiscus', '🍄': 'mushroom', '🗝️': 'oldkey', '🛡️': 'shield', '🧙': 'wizard', '🏰': 'castle',
  '⚔️': 'swords', '🧪': 'potion', '🎃': 'pumpkin', '🌟': 'glowstar', '🍀': 'clover', '🍩': 'donut', '🌧️': 'raincloud', '✏️': 'pencil',
  '📓': 'notebook', '🥄': 'spoon', '🥣': 'bowl', '🥅': 'goal', '✉️': 'envelope', '📮': 'mailbox', '🧼': 'soap', '🛁': 'bathtub',
  '🛤️': 'railway', '🌊': 'wave', '🔥': 'fire', '🦴': 'bone', '🎵': 'note', '👁️': 'eye', '👓': 'glasses', '🌻': 'sunflower', '🤴': 'prince',
  '🎨': 'palette', '🖌️': 'brush', '🐦': 'bird', '🐠': 'tropfish', '🐡': 'blowfish', '🦑': 'squid', '🌠': 'shootingstar', '🛌': 'sleeping',
  '🌌': 'nightsky', '🐓': 'rooster', '🕶️': 'sunglasses', '🏖️': 'beach', '🌞': 'sunface', '🧀': 'cheese', '🎋': 'bamboo', '🐿️': 'squirrel',
  '🌰': 'chestnut', '🌴': 'palm', '❄️': 'snowflake', '🐫': 'camel2', '🏜️': 'desert', '🐐': 'goat', '🐪': 'camel', '🕷️': 'spider',
  '🩴': 'flipflop', '🥾': 'hikingboot', '☔': 'rainumbrella', '⛄': 'snowman', '🛷': 'sled', '🐄': 'cow2',
  '🪙': 'coin', '🛍️': 'bag', '📒': 'album', '🔊': 'speaker', '🔇': 'mute', '🔒': 'lock', '🔓': 'unlock', '🗺️': 'map', '🔁': 'retry',
  '⏰': 'alarm', '🏝️': 'island', '🌐': 'globe', '🎓': 'gradcap', '🔭': 'telescope', '🛸': 'ufo', '💎': 'gems', '🕰️': 'clock', '🌋': 'volcano',
  '🎲': 'dice', '🧩': 'puzzle', '🧝': 'elf', '⚖️': 'scale', '👀': 'eyes2', '📏': 'ruler', '📐': 'setsquare', '🃏': 'cards', '🙈': 'peek',
  '🧺': 'basket', '🚫': 'nope', '🤝': 'link', '🍽️': 'plate', '🏡': 'home2', '🦵': 'leg', '🌦️': 'suncloud', '👂': 'ear', '🔎': 'magnifier',
  '🐾': 'paws', '🔺': 'triangle', '🟥': 'square', '🔷': 'diamond', '🔢': 'b123', '➕': 'bplus', '➖': 'bminus', '🔟': 'b10', '🧮': 'b20',
  '🔡': 'bAa', '🅰️': 'bA', '❓': 'bq', '🔚': 'bZ', '🏷️': 'babc', '🔤': 'bABC', '✖️': 'btimes', '💯': 'b100', '⏭️': 'bskip', '✅': 'bcheck',
  '✍️': 'bpen', '⏩': 'bfast', '👯': 'bsame', '↔️': 'bmid', '🕒': 'btime',
  '🖼️': 'picture', '🐚': 'shell', '⚓': 'anchor', '🐋': 'bluewhale', '🦭': 'seal', '🪐': 'planet', '☄️': 'comet', '🛰️': 'satellite',
  '🏹': 'bowarrow', '🦕': 'sauropod', '🌿': 'herb', '🍖': 'meat', '⌚': 'watch', '⏳': 'hourglass', '🔔': 'bell', '📅': 'calendar',
  '🗓️': 'calendar2', '🌜': 'moonface', '🕛': 'clock12', '🌇': 'sunset', '❔': 'bcard',
  '⚠️': 'warning', '🔐': 'lockkey',
  '🥕': 'carrot', '🥦': 'broccoli', '🌽': 'corn', '🍆': 'eggplant', '🥒': 'cucumber', '🧅': 'onion', '🥔': 'potato', '🧄': 'garlic',
};
const EMOJI_RE = new RegExp(Object.keys(EMOJI).sort((a, b) => b.length - a.length).join('|'), 'gu');
/** Swap every emoji that has a drawing for its SVG; everything else in the markup stays as it is. */
const artify = html => String(html).replace(EMOJI_RE, m => DRAW[EMOJI[m]]());

/** SVG markup for a shop item, or null when it still uses its emoji. */
function artFor(cat, id, emoji) {
  const name = (MAP[cat] && MAP[cat][id]) || (emoji && EMOJI[emoji]);
  return name && DRAW[name] ? DRAW[name]() : null;
}
/** The item's picture: its own drawing, or the drawing for its emoji, otherwise the emoji itself. */
const pic = (cat, it) => artFor(cat, it[0], it[1]) || it[1];

/** What a pet wears as it grows: a scarf, then a star medal, then golden sparkles. Stage 0 is the plain pet. */
function petPic(it, stage = 0) {
  const art = pic('pet', it);
  if (!stage || !art.endsWith('</svg>')) return art;
  const spark = (x, y, r) => { const k = r * 0.32;
    return `<path d="M${x} ${y - r} L${x + k} ${y - k} L${x + r} ${y} L${x + k} ${y + k} L${x} ${y + r} L${x - k} ${y + k} L${x - r} ${y} L${x - k} ${y - k} Z" fill="#ffd84d" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`; };
  const scarf = `<path d="M20 80 Q50 98 80 80 L83 90 Q50 110 17 90 Z" fill="#ff6b5e" ${ln}/>`
    + (stage < 2 ? `<path d="M66 96 L62 112 L74 108 L80 113 L78 91 Z" fill="#ff6b5e" ${ln}/>` : '');
  const medal = `<circle cx="50" cy="101" r="12" fill="#ffc83d" ${ln}/><path d="M50 93 L52.4 98.3 L58 99 L53.9 102.9 L55 108.5 L50 105.7 L45 108.5 L46.1 102.9 L42 99 L47.6 98.3 Z" fill="#fff"/>`;
  const extra = scarf + (stage > 1 ? medal : '') + (stage > 2 ? spark(6, 24, 13) + spark(95, 30, 11) + spark(84, 6, 8) : '');
  return art.slice(0, -6) + extra + '</svg>';
}

export { petPic, DRAW, EMOJI, MAP, artFor, artify, pic };
