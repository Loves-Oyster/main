// Drawings that stand in until you have photos. Nothing here needs editing.
const ring = (n, r, f) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283; return f(r * Math.cos(a), r * Math.sin(a), i); }).join('');
const at = (x, y, s, g, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g}</g>`;
const blob = (r, c, w = 1.5) => { let d = ''; for (let i = 0; i <= 60; i++) { const a = i / 60 * 6.283, q = r + Math.sin(a * 7) * w * .6 + Math.sin(a * 4 + 1) * w * .6; d += (i ? 'L' : 'M') + (q * Math.cos(a)).toFixed(1) + ' ' + (q * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${c}"/>`; };
const shade = '<ellipse cx="3" cy="7" rx="50" ry="49" fill="#2b1a2e" opacity=".13"/>';

const cookie = shade + blob(49, '#b9743a') + blob(45, '#d9974f') + '<path d="M-28 -24Q-8 -40 14 -34M-34 8Q-26 20 -14 26M12 10Q22 4 32 10M-6 -8Q0 -2 8 -4" fill="none" stroke="#b9743a" stroke-width="2.5" stroke-linecap="round"/>' +
  [[-20, -12, 9], [10, -20, 10], [27, -4, 7], [-4, 10, 10], [20, 22, 9], [-26, 16, 7], [-10, 33, 7], [-8, -35, 6], [35, 16, 5]].map(([x, y, r], i) => `<rect x="${x - r}" y="${y - r * .8}" width="${r * 2}" height="${r * 1.6}" rx="${r * .6}" transform="rotate(${i * 37} ${x} ${y})" fill="#43231d"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .22}" fill="#8b5a48"/>`).join('');
const oat = blob(48, '#a8683a') + blob(44, '#c98a50') + ring(9, 27, (x, y, i) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3" transform="rotate(${i * 50} ${x} ${y})" fill="#e8c08a"/>`) + ring(5, 11, (x, y, i) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="2.6" transform="rotate(${i * 70} ${x} ${y})" fill="#9a5c32"/>`);
const sandwich = shade + `<g transform="translate(5 12)">${blob(48, '#8f552e')}</g><g transform="translate(3 7)">${blob(50, '#fff8ea', 4)}</g>` + oat;
let sp = ''; for (let i = 0; i <= 130; i++) { const a = i / 130 * 6.283 * 2.6, r = 4 + i / 130 * 36; sp += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); }
const roll = shade + `<circle r="50" fill="#c98343"/><circle r="47" fill="#eab66f"/><path d="${sp}" fill="none" stroke="#8a4a26" stroke-width="7" stroke-linecap="round"/><path d="M-36 -20C-30 -42 6 -46 24 -34C44 -22 36 -4 42 8C46 22 34 20 30 30C26 40 16 30 6 34C-6 40 -10 24 -22 28C-36 32 -28 12 -38 6C-46 -2 -40 -10 -36 -20Z" fill="#fffaf0" opacity=".93"/><path d="${sp}" fill="none" stroke="#e5cfae" stroke-width="3" stroke-linecap="round" transform="scale(.72)"/><path d="M-22 -26Q-6 -36 10 -32" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const loaf = '<ellipse cx="4" cy="38" rx="82" ry="10" fill="#2b1a2e" opacity=".13"/><path d="M-78 -8C-84 -40 -52 -46 0 -46S84 -40 78 -8L70 36Q69 40 64 40H-64Q-69 40 -70 36Z" fill="#a9622c"/><path d="M-78 -10C-84 -42 -52 -48 0 -48S84 -42 78 -10C60 2 -60 2 -78 -10Z" fill="#c9803c"/><path d="M-54 -26C-30 -36 30 -36 56 -24C30 -16 -30 -16 -54 -26Z" fill="#f0c67e"/><path d="M-60 12H62M-62 25H60" stroke="#94521f" stroke-width="2" opacity=".5"/>';
const muffin = '<ellipse cx="2" cy="46" rx="36" ry="7" fill="#2b1a2e" opacity=".13"/><path d="M-36 -2H36L27 46H-27Z" fill="#fff"/><path d="M-24 0L-18 46M-10 0L-7 46M4 0V46M18 0L14 46M30 0L23 46" stroke="#d9d3dd" stroke-width="3"/><path d="M-46 2C-56 -22 -34 -48 0 -48S56 -22 46 2C40 14 -40 14 -46 2Z" fill="#d9974f"/><path d="M-34 -18C-24 -36 -6 -40 8 -38" fill="none" stroke="#f3cd8c" stroke-width="6" stroke-linecap="round"/>' + [[-22, -8], [4, -20], [26, -10], [-2, 0], [20, -30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#3f3d74"/><circle cx="${x - 2}" cy="${y - 2}" r="1.8" fill="#8f8ec4"/>`).join('');
const brownie = '<path d="M-44 -30H34L48 -16V38H-30L-44 24Z" fill="#2b1a2e" opacity=".13" transform="translate(3 6)"/><path d="M-44 -30H34V24H-44Z" fill="#6b3a2a"/><path d="M34 -30L48 -16V38L34 24Z" fill="#3a1c17"/><path d="M-44 24H34L48 38H-30Z" fill="#4a251d"/><path d="M-36 -18L-14 -10L-4 -22M-14 -10L-20 10L-36 14M-20 10L4 16L24 4M4 16V24M24 4L14 -12L26 -24" fill="none" stroke="#9a6148" stroke-width="2.5" stroke-linejoin="round"/>';
const rod = (c, z, dots) => `<rect x="-8" y="-76" width="16" height="152" rx="8" fill="#a9622c"/><rect x="-10" y="-80" width="20" height="112" rx="10" fill="${c}"/>` + Array.from({ length: 7 }, (_, i) => dots ? `<circle cx="${i % 2 * 9 - 4}" cy="${-66 + i * 14}" r="2.8" fill="${z}"/>` : `<path d="M-10 ${-64 + i * 14}L10 ${-70 + i * 14}" stroke="${z}" stroke-width="3.5"/>`).join('');
const box = '<path d="M-78 -40H78V62H-78Z" fill="#2b1a2e" opacity=".13" transform="translate(4 8)"/><rect x="-80" y="-46" width="160" height="106" rx="5" fill="#fff"/><rect x="-72" y="-38" width="144" height="90" fill="#f0e6ec"/><path d="M-22 -38V52M26 -38V52" stroke="#fff" stroke-width="5"/>' +
  at(-47, -14, .42, cookie) + at(-47, 27, .42, sandwich) + [-12, 2, 16].map((x, i) => at(x, 7, .5, rod(['#f4b9c4', '#fffaf0', '#8fc3cc'][i], ['#fff', '#b3263f', '#fff'][i], i === 1))).join('') + at(48, -15, .42, brownie) + at(48, 28, .42, brownie);

// Danishes: one pastry, seven fillings.
const pastry = shade + blob(51, '#b8732f', 1.2) + blob(48, '#dc9c4c', 1.2) + ring(9, 0, (x, y, i) => `<path d="M31 -4Q44 -8 45 -22" fill="none" stroke="#b8732f" stroke-width="3" stroke-linecap="round" transform="rotate(${i * 40})"/><path d="M35 3Q44 1 47 -7" fill="none" stroke="#f3c983" stroke-width="3.5" stroke-linecap="round" transform="rotate(${i * 40})"/>`) ;
const icing = '<path d="M-44 -14L-24 -34L-34 2L4 -44L-26 24L26 -40L-12 38L40 -24L8 42L44 4" fill="none" stroke="#fffaf0" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>';
const danish = (pool, top, iced = 1) => pastry + (iced ? icing : '') + `<circle r="36" fill="#b8732f"/><circle r="33.500" fill="${pool}"/>` + at(0, 0, 1.12, top);
const berry = '<path d="M0 13C-15 3 -13 -11 0 -9C13 -11 15 3 0 13Z" fill="#e0344a"/><path d="M0 8C-7 2 -6 -5 0 -5C6 -5 7 2 0 8Z" fill="#f9b7b4"/><path d="M-9 -2v2M9 -2v2M-6 5v2M6 5v2" stroke="#ffe39a" stroke-width="1.6" stroke-linecap="round"/>';
const blue = '<circle r="8.5" fill="#3b4687"/><circle r="8.5" fill="#2a2f63" cx="1" cy="1.5" opacity=".35"/><path d="M0 -4L1.4 -1.4L4 -1L2 1L2.5 4L0 2.5L-2.5 4L-2 1L-4 -1L-1.4 -1.4Z" fill="#20244f"/><circle cx="-3.6" cy="-4" r="1.8" fill="#a5b0e6"/>';
const cherryBall = '<circle r="9.5" fill="#9c1230"/><circle r="7.5" cx="-.8" cy="-.8" fill="#c71f3f"/><path d="M-5 -3Q-3.5 -6 0 -6" fill="none" stroke="#ffc2cb" stroke-width="2.2" stroke-linecap="round"/>';
const coin = '<circle r="11" fill="#e6bd4c"/><circle r="9.4" fill="#fff0b8"/><circle r="4" fill="#f7dd8a"/><path d="M0 -3v2M2.6 1.5l-1.6 -.9M-2.6 1.5l1.6 -.9" stroke="#8a6326" stroke-width="1.5" stroke-linecap="round"/>';
const wedge = (skin, flesh, hi) => `<path d="M-21 6C-17 -16 17 -16 21 6C10 11 -10 11 -21 6Z" fill="${skin}"/><path d="M-19 6.500C-14 -9 14 -9 19 6.500C10 10 -10 10 -19 6.500Z" fill="${flesh}"/><path d="M-10 3Q0 -2 10 3" fill="none" stroke="${hi}" stroke-width="2" stroke-linecap="round"/>`;
const fan = w => [-15, 0, 15].map((y, i) => at(0, y, [.95, 1.15, .95][i], w, -14)).join('');
const specks = c => [[-16, -12], [6, -20], [18, -6], [-8, 2], [10, 9], [-18, 12], [0, 20], [20, 14], [-4, -12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="${c}"/>`).join('');
let puree = ''; for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.283 * 2.4, r = 3 + i / 90 * 21; puree += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); }
const danishes = {
  strawberry: danish('#b51f38', at(0, -15, 1, berry) + at(-15, 7, 1, berry, -30) + at(15, 7, 1, berry, 30)),
  'sweet-potato': danish('#d2621c', `<path d="${puree}" fill="none" stroke="#f08a35" stroke-width="7.500" stroke-linecap="round"/><path d="${puree}" fill="none" stroke="#ffb368" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>` + specks('#7a3512'), 0),
  peach: danish('#e88a2e', fan(wedge('#d9542f', '#ffb84d', '#ffe0a0'))),
  blueberry: danish('#4a2f6e', ring(7, 19, (x, y, i) => at(x, y, 1, blue, i * 40)) + at(0, 0, 1.15, blue)),
  banana: danish('#ffedb0', at(0, -13, 1.1, coin) + at(-13, 9, 1.1, coin, 90) + at(13, 9, 1.1, coin, 200) + '<path d="M-26 -8Q-20 -20 -12 -24" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>', 0),
  cherry: danish('#7d0f28', ring(6, 18, (x, y, i) => at(x, y, 1, cherryBall)) + at(0, 0, 1, cherryBall)),
  apple: danish('#c98a3a', fan(wedge('#b3263f', '#fbe9b4', '#e3c67c')) + specks('#8a4a1c')),
};
const lemon = '<circle r="17" fill="#f2b91d"/><circle r="14.500" fill="#fff8dc"/>' + ring(8, 0, (x, y, i) => `<path d="M0 -2.500L4 -11.500Q0 -14 -4 -11.500Z" fill="#fbd64a" transform="rotate(${i * 45})"/>`);
const cupcake = '<ellipse cx="2" cy="60" rx="38" ry="7" fill="#2b1a2e" opacity=".13"/>' + at(20, -52, .9, lemon, 12) +
  '<path d="M-37 12H37L27 60H-27Z" fill="#fff"/><path d="M-28 12L-20 60M-14 12L-10 60M0 12V60M14 12L10 60M28 12L20 60" stroke="#f2cf5b" stroke-width="4"/><path d="M-40 14Q0 24 40 14L38 4H-38Z" fill="#e2a94f"/>' +
  '<path d="M-44 8C-54 -10 -36 -18 -30 -18C-40 -32 -20 -38 -16 -38C-20 -54 -2 -56 4 -66C12 -56 22 -50 16 -38C34 -36 38 -24 30 -18C48 -16 52 0 44 8C22 18 -22 18 -44 8Z" fill="#ffe680"/><path d="M-36 -2C-14 8 18 6 40 -8M-24 -22C-8 -14 14 -16 28 -26M-12 -42C-4 -38 8 -40 14 -46" fill="none" stroke="#f2c640" stroke-width="4" stroke-linecap="round"/><path d="M-38 -8Q-36 -14 -29 -14M-22 -30Q-19 -34 -13 -34" fill="none" stroke="#fffbe0" stroke-width="4" stroke-linecap="round"/>';
const whole = '<path d="M0 24C-24 8 -22 -14 0 -11C22 -14 24 8 0 24Z" fill="#d92b45"/><path d="M-12 -4Q-9 -8 -4 -7" stroke="#ff9aa5" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-10 4v3M0 0v3M10 4v3M-5 12v3M5 12v3" stroke="#ffe39a" stroke-width="2" stroke-linecap="round"/><path d="M0 -9L-15 -11L-7 -16L-8 -24L0 -17L8 -24L7 -16L15 -11Z" fill="#3f7d58"/>';
// Crumbs are scattered by a fixed formula so the drawing never changes.
const crumbs = Array.from({ length: 150 }, (_, i) => { const x = -57 + (i * 47 % 115), y = -14 + (i * 31 % 71), dip = 9 * Math.sqrt(1 - (x / 60) ** 2); return `<rect x="${x - 3}" y="${(y + dip - 5).toFixed(1)}" width="7" height="5.500" rx="1.800" transform="rotate(${i * 53 % 180} ${x} ${(y + dip).toFixed(1)})" fill="${['#e8586f', '#fff4e4', '#f59aa8', '#f3cf95'][i % 4]}"/>`; }).join('');
const topCrumbs = Array.from({ length: 46 }, (_, i) => { const a = i * 2.4, r = Math.sqrt((i + 1) / 46); return `<rect x="${(54 * r * Math.cos(a) - 3).toFixed(1)}" y="${(-16 + 15 * r * Math.sin(a) - 2).toFixed(1)}" width="6.500" height="4.500" rx="1.600" transform="rotate(${i * 40 % 60 - 30} ${(54 * r * Math.cos(a)).toFixed(1)} ${(-16 + 15 * r * Math.sin(a)).toFixed(1)})" fill="${['#f59aa8', '#fff4e4', '#e8586f', '#f3cf95'][i % 4]}"/>`; }).join('');
const crunch = '<ellipse cy="66" rx="84" ry="14" fill="#2b1a2e" opacity=".13"/><ellipse cy="60" rx="82" ry="14" fill="#fff"/><ellipse cy="58" rx="70" ry="10" fill="#e6edf0"/><path d="M-60 -16V50A60 14 0 0 0 60 50V-16Z" fill="#f28b9b"/>' + crumbs + '<ellipse cy="-16" rx="60" ry="18" fill="#fbc3ca"/>' + topCrumbs +
  '<path d="M-28 -18C-32 -30 -20 -34 -16 -33C-18 -44 0 -48 2 -52C10 -46 20 -42 16 -33C24 -34 32 -28 28 -18C14 -10 -14 -10 -28 -18Z" fill="#fffaf0"/><path d="M-20 -24Q0 -16 22 -26" fill="none" stroke="#eadccb" stroke-width="3" stroke-linecap="round"/>' + at(0, -62, 1.050, whole);
const face = '<path d="M-36 38V-6C-50 -12 -46 -42 0 -42S50 -12 36 -6V38Q36 42 32 42H-32Q-36 42 -36 38Z" fill="#94521f"/><path d="M-31 37V-8C-42 -13 -38 -36 0 -36S42 -13 31 -8V37Z" fill="#edc27c"/>' + [[-18, -18], [6, -24], [20, -10], [-8, -4], [12, 8], [-20, 10], [-4, 20], [20, 25], [-16, 29], [2, -12]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${2 + i % 3}" ry="1.700" transform="rotate(${i * 50} ${x} ${y})" fill="#a8703a"/>`).join('');
const bread = '<rect x="-94" y="46" width="188" height="13" rx="6" fill="#8f552e"/><rect x="-94" y="46" width="188" height="5" rx="2.500" fill="#b27a48"/>' +
  '<path d="M-86 46V-4C-98 -12 -92 -46 -48 -46H30C64 -46 72 -12 60 -4V46Z" fill="#94521f"/><path d="M-90 -8C-94 -22 -84 -46 -48 -46H30C58 -46 68 -24 63 -10C30 -18 -50 -18 -90 -8Z" fill="#bd7431"/><path d="M-70 -30Q-60 -39 -40 -39H2" fill="none" stroke="#e5a75c" stroke-width="5" stroke-linecap="round"/>' + at(24, 4, 1, face) + at(60, 8, .92, face, 7) + at(-62, 36, 1, coin) + at(-42, 38, .9, coin, 60);

export const treats = { danishes, cupcake, bread, crunch, cookie, sandwich, roll, loaf, muffin, brownie, box, rod };
const three = d => at(62, 62, .98, d) + at(144, 84, .98, d, 70) + at(76, 148, .98, d, 200);
const scenes = {
  ...Object.fromEntries(Object.entries(danishes).map(([k, d]) => ['danish-' + k, three(d)])),
  cupcake: at(52, 86, .84, cupcake) + at(150, 86, .84, cupcake) + at(100, 122, 1.080, cupcake),
  'crunch-cake': at(100, 116, 1.120, crunch),
  bread: at(100, 100, 1.030, bread),
  cookie: at(62, 70, 1.05, cookie) + at(150, 88, .95, cookie, 80) + at(92, 154, 1.1, cookie, 200),
  sandwich: at(64, 66, 1, sandwich, 20) + at(148, 104, 1.05, sandwich, 90) + at(68, 156, .92, sandwich, 160),
  roll: `<rect x="8" y="8" width="184" height="184" rx="22" fill="#fff"/><rect x="16" y="16" width="168" height="168" rx="15" fill="#dfe6ea"/>` + [[59, 59], [141, 59], [59, 141], [141, 141]].map(([x, y], i) => at(x, y, .84, roll, i * 85)).join(''),
  loaf: `<rect x="10" y="132" width="180" height="16" rx="8" fill="#8f552e"/>` + at(100, 94, 1, loaf),
  muffin: at(56, 78, .92, muffin) + at(146, 74, .92, muffin) + at(100, 140, 1.08, muffin),
  brownie: at(58, 62, .84, brownie) + at(144, 72, .84, brownie) + at(66, 142, .84, brownie) + at(150, 150, .84, brownie),
  pretzel: [['#f4b9c4', '#fff'], ['#fffaf0', '#2f7f8c', 1], ['#2f7f8c', '#fff'], ['#f3c74f', '#b3263f', 1], ['#43231d', '#f4b9c4']].map(([a, b, d], i) => at(34 + i * 33, 100, 1.05, rod(a, b, d), i * 3 - 6)).join(''),
  box: at(100, 96, 1.06, box),
};
export const art = (kind, label) => `<svg viewBox="0 0 200 200" role="img" aria-label="Drawing of ${label}">${scenes[kind] || scenes.cookie}</svg>`;

const bow = '<path d="M0 0C-26 -22 -40 -8 -34 6S-10 12 0 0C26 -22 40 -8 34 6S10 12 0 0L-16 44L-4 38L0 6L4 38L16 44Z" fill="#b3263f"/><circle r="6" fill="#8c1a30"/>';
const fern = '<path d="M-26 0H26L18 56H-18Z" fill="#f3c74f"/><rect x="-30" y="-6" width="60" height="12" rx="3" fill="#dba92c"/>' + [-70, -48, -26, 0, 26, 48, 70].map((a, i) => `<path d="M0 0C-16 -34 -10 -70 0 ${-88 - i % 2 * 14}C10 -70 16 -34 0 0Z" transform="rotate(${a * .85})" fill="${i % 2 ? '#3f7d58' : '#2f6446'}"/>`).join('');
// The scalloped frame around the baker's photo.
const edge = (w, h, r) => { const p = []; for (let x = r; x < w; x += r * 2) p.push([x, r], [x, h - r]); for (let y = r * 3; y < h - r * 2; y += r * 2) p.push([r, y], [w - r, y]); return p; };
export const frame = () => { const dots = edge(400, 480, 20); return `<svg viewBox="0 0 400 480" aria-hidden="true"><g fill="#f7d774">${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="21.500"/>`).join('')}<rect x="20" y="20" width="360" height="440"/></g><g fill="#fff">${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}<rect x="34" y="34" width="332" height="412" rx="6"/></g></svg><svg class="bow" viewBox="-46 -26 92 74" aria-hidden="true">${bow}</svg>`; };
export const porch = () => `<svg viewBox="0 0 760 560" role="img" aria-label="A front porch with a red door and a white bakery cart full of danishes, cupcakes and banana bread">
<path d="M322 0V54" stroke="#2b1a2e" stroke-width="4"/><path d="M296 84Q322 26 348 84Z" fill="#2b1a2e"/><circle cx="322" cy="92" r="15" fill="#fff3c4"/><circle cx="322" cy="92" r="56" fill="#fff3c4" opacity=".28"/>
<g><rect x="40" y="86" width="228" height="394" fill="#fff"/><rect x="62" y="108" width="184" height="372" fill="#b3263f"/>
<rect x="82" y="128" width="144" height="136" fill="#8c1a30"/><g fill="#fbe7a6"><rect x="88" y="134" width="63" height="59"/><rect x="157" y="134" width="63" height="59"/><rect x="88" y="199" width="63" height="59"/><rect x="157" y="199" width="63" height="59"/></g><path d="M88 134H104L92 193H88ZM220 134H204L216 193H220Z" fill="#fff" opacity=".7"/>
<g fill="none" stroke="#8c1a30" stroke-width="5"><rect x="84" y="290" width="60" height="164"/><rect x="164" y="290" width="60" height="164"/></g><circle cx="232" cy="302" r="8" fill="#f3c74f"/><rect x="226" y="316" width="12" height="26" rx="4" fill="#f3c74f"/></g>
<path d="M44 492H264L284 518H24Z" fill="#7a5a3c"/><path d="M52 498H256L268 512H38Z" fill="none" stroke="#c9a77c" stroke-width="2.5"/>
<g transform="translate(330 432)">${fern}</g>
<g transform="translate(392 0)">
<ellipse cx="166" cy="524" rx="176" ry="10" fill="#2b1a2e" opacity=".22"/>
<path d="M22 180V300M310 180V300" stroke="#fff" stroke-width="9"/>
<path d="M-6 184L22 126H310L338 184Z" fill="#fff"/>${[0, 2, 4, 6].map(i => `<path d="M${22 + i * 41.1} 126H${22 + (i + 1) * 41.1}L${-6 + (i + 1) * 49.1} 184H${-6 + i * 49.1}Z" fill="#f3c74f"/>`).join('')}
${Array.from({ length: 7 }, (_, i) => `<path d="M${-6 + i * 49.1} 183h49.2v8a24.6 19 0 0 1 -49.2 0Z" fill="${i % 2 ? '#fff' : '#f3c74f'}"/>`).join('')}
<rect x="22" y="292" width="288" height="9" fill="#d8e6e8"/>
${at(56, 267, .5, danishes.strawberry)}${at(106, 267, .5, danishes.blueberry)}${at(81, 230, .5, danishes.peach)}${at(172, 266, .44, bread)}${at(238, 263, .47, cupcake)}${at(284, 263, .47, cupcake)}
<rect x="10" y="300" width="312" height="172" rx="6" fill="#fff"/><rect x="10" y="300" width="312" height="14" fill="#e4eef0"/>
<rect x="34" y="336" width="180" height="112" rx="4" fill="#2b1a2e"/><g font-family="'Young Serif',Georgia,serif" fill="#fff" text-anchor="middle"><text x="124" y="378" font-size="29">Fresh today</text><text x="124" y="408" font-size="17" fill="#f3c74f">Help yourself</text></g><path d="M80 424H168" stroke="#fff" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>
<rect x="238" y="336" width="60" height="82" rx="4" fill="#b3263f"/><rect x="250" y="350" width="36" height="5" rx="2.5" fill="#4f0d1a"/><rect x="250" y="368" width="36" height="36" fill="#fff"/><path d="M254 372h10v10h-10zM272 372h10v10h-10zM254 390h10v10h-10zM268 386h5v5h-5zM276 392h6v8h-6zM268 396h5v4h-5z" fill="#2b1a2e"/>
<g transform="translate(322 316)">${bow}</g>
<g fill="none" stroke="#2b1a2e"><circle cx="66" cy="488" r="33" stroke-width="7"/><circle cx="266" cy="488" r="33" stroke-width="7"/><path d="M66 455V521M33 488H99M43 465L89 511M89 465L43 511M266 455V521M233 488H299M243 465L289 511M289 465L243 511" stroke-width="2.5"/></g><circle cx="66" cy="488" r="7" fill="#f3c74f"/><circle cx="266" cy="488" r="7" fill="#f3c74f"/>
</g></svg>`;
