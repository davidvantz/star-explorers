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
};

/** Shop ids that use a drawing; the key is the category, the value maps item id to drawing name. */
const MAP = {
  hero: { fox: 'fox', frog: 'frog', monkey: 'monkey', panda: 'panda', koala: 'koala', tiger: 'tiger', lion: 'lion', unicorn: 'unicorn',
    wolf: 'wolf', bear: 'bear', rhino: 'rhino', hippo: 'hippo', leopard: 'leopard', gorilla: 'gorilla', ghost: 'ghost',
    robot: 'robot', alien: 'alien', trex: 'trex', dragon: 'dragon' },
  pet: { chick: 'chick', puppy: 'puppy', kitten: 'kitten', mouse: 'mouse', hamster: 'hamster', bunny: 'bunny', pig: 'pig',
    penguin: 'penguin', owl: 'owl' },
};

/** SVG markup for a shop item, or null when it still uses its emoji. */
function artFor(cat, id) {
  const name = MAP[cat] && MAP[cat][id];
  return name && DRAW[name] ? DRAW[name]() : null;
}
/** The item's picture: its drawing if it has one, otherwise its emoji. */
const pic = (cat, it) => artFor(cat, it[0]) || it[1];

export { DRAW, MAP, artFor, pic };
