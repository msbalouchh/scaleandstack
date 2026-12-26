// 3D drawings, made in code at build time (no image files, nothing to load).
// Everything is built from boxes, cylinders and flat art laid on their faces, seen from one fixed angle.
// scene(section, iconName) = the topic's drawing plus a floating tile with the post's own icon. hero() = the homepage scene.
import { ICONS } from './icons.mjs';
const C = .866, S = .5, n = v => Math.round(v * 10) / 10;
const P = (x, y, z) => [(x - y) * C, (x + y) * S - z];
const pt = a => a.map(p => p.map(n).join(',')).join(' ');
const mix = (h, t, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k) + parseInt(t.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const lit = h => mix(h, '#ffffff', .3), dim = h => mix(h, '#14204a', .27);
const poly = (a, f) => `<polygon points="${pt(a)}" fill="${f}" stroke="${f}"/>`;
const on = (m, e, f, art) => `<g transform="matrix(${m} ${n(e)} ${n(f)})">${art}</g>`;
// box: x goes right-down, y goes left-down, z goes up. art = {top, left, right}: drawings in that face's own flat coordinates
function box(x, y, z, w, d, h, c, art = {}) {
  const X = x + w, Y = y + d, Z = z + h;
  let s = poly([P(x, Y, z), P(X, Y, z), P(X, Y, Z), P(x, Y, Z)], c) + poly([P(X, Y, z), P(X, y, z), P(X, y, Z), P(X, Y, Z)], dim(c)) + poly([P(x, y, Z), P(X, y, Z), P(X, Y, Z), P(x, Y, Z)], lit(c));
  if (art.left) s += on('.866 .5 0 1', ...P(x, Y, Z), art.left);
  if (art.right) s += on('.866 -.5 0 1', ...P(X, Y, Z), art.right);
  if (art.top) s += on('.866 .5 -.866 .5', ...P(x, y, Z), art.top);
  return s;
}
function cyl(x, y, z, r, h, c, top = '') {
  const [a, b] = P(x, y, z), rx = n(r * 1.225), ry = n(r * .707), l = n(a - rx), q = n(a + rx), lo = n(b), hi = n(b - h);
  return `<path d="M${l} ${hi}V${lo}A${rx} ${ry} 0 0 0 ${q} ${lo}V${hi}z" fill="${c}"/><path d="M${n(a + rx * .25)} ${n(hi + ry * .9)}V${n(lo + ry * .97)}A${rx} ${ry} 0 0 0 ${q} ${lo}V${hi}z" fill="${dim(c)}"/><ellipse cx="${n(a)}" cy="${hi}" rx="${rx}" ry="${ry}" fill="${lit(c)}"/>${top ? on('.866 .5 -.866 .5', a, b - h, top) : ''}`;
}
const shadow = (x, y, w, d) => `<polygon class="sh" points="${pt([P(x, y, 0), P(x + w, y, 0), P(x + w, y + d, 0), P(x, y + d, 0)])}"/>`;
const g = (cls, s, delay = 0) => `<g class="${cls}"${delay ? ` style="animation-delay:${delay}s"` : ''}>${s}</g>`;
const L = (d, c, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const R = (x, y, w, h, c, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const ico = (name, x, y, size, c) => `<g transform="translate(${x} ${y}) scale(${size / 48})" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${ICONS[name].replace(/<path class="fi"[^>]*>/g, '')}</g>`;
const W = '#F4F6FA', INK = '#14171F', OR = '#EE6A3B', YE = '#F7B93E', TE = '#2FB893', BL = '#3E86DE', PU = '#8A7BE8', PK = '#E77A9C';

const laptop = (x, y, z, c, scr, art) => box(x, y, z, 96, 66, 6, c, { top: R(10, 12, 76, 28, dim(c), 3) + [0, 1, 2].map(r => [0, 1, 2, 3, 4, 5, 6, 7].map(k => R(13 + k * 9, 15 + r * 8, 7, 6, lit(lit(c)), 1)).join('')).join('') + R(36, 46, 24, 14, dim(c), 2) }) + box(x, y - 1, z + 6, 96, 5, 62, c, { left: R(5, 5, 86, 51, scr, 3) + art });
const robot = (x, y, z, c, eye) => box(x + 6, y + 6, z, 14, 20, 12, dim(c)) + box(x + 34, y + 6, z, 14, 20, 12, dim(c)) + box(x, y, z + 12, 54, 34, 42, c, { left: R(11, 9, 32, 20, dim(c), 4) + g('blink', R(16, 14, 8, 8, YE, 4) + R(28, 14, 8, 8, OR, 4)) }) + g('nod', box(x + 5, y - 1, z + 57, 44, 36, 32, c, { left: R(5, 6, 34, 20, INK, 6) + g('blink', R(11, 12, 7, 8, eye, 3) + R(26, 12, 7, 8, eye, 3)) }) + (() => { const [a, b] = P(x + 27, y + 17, z + 89); return `<path d="M${n(a)} ${n(b)}v-14" stroke="${dim(c)}" stroke-width="4" stroke-linecap="round"/><circle cx="${n(a)}" cy="${n(b - 19)}" r="6" fill="${OR}"/>`; })());
const parcel = (x, y, z, s, h, c) => box(x, y, z, s, s, h, c, { top: R(s / 2 - 6, 0, 12, s, lit(lit(c)), 0), left: R(s / 2 - 6, 0, 12, h * .38, mix(c, '#ffffff', .22), 0) + R(s - 20, h - 14, 14, 8, W, 1) });
const coins = (x, y, z, k, c = YE) => Array.from({ length: k }, (_, i) => cyl(x, y, z + i * 9, 21, 7.5, i % 2 ? mix(c, '#ffffff', .12) : c)).join('');

const SCENES = {
  'ai-at-work': { floor: '#1B5A9A', tile: YE, art: () => shadow(-52, -20, 118, 84) + laptop(-44, -30, 8, '#DCE6F3', '#0A2E55', g('blink', `<path d="M48 12l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="${YE}"/>`) + L('M12 14h16M12 23h11', '#5FA5EE', 3)) },
  'ai-tech': { floor: '#93C2EC', tile: OR, art: () => shadow(-34, -18, 74, 56) + robot(-30, -20, 8, '#F4F6FA', '#5BE3BE') },
  'sheets-excel': { floor: '#6FCBAF', tile: OR, art: () => shadow(-52, -46, 112, 104) + box(-50, -44, 8, 100, 90, 10, W, { top: R(0, 0, 100, 18, '#1F8A6B', 2) + L('M0 36h100M0 54h100M0 72h100M25 18v72M50 18v72M75 18v72', '#B8D9CE', 1.6) }) + g('grow', box(-22, -23, 18, 19, 14, 30, TE), .1) + g('grow', box(3, -23, 18, 19, 14, 56, TE), .25) + g('grow', box(28, -23, 18, 19, 14, 40, OR), .4) + g('grow', box(-22, 13, 18, 19, 14, 16, YE), .5) + g('grow', box(3, 13, 18, 19, 14, 24, YE), .6) },
  'fix-it': { floor: '#EBA791', tile: BL, art: () => shadow(-50, -28, 112, 70) + box(-46, -28, 8, 96, 56, 40, '#D94F2B', { left: ico('wrench', 28, 2, 38, W) }) + g('lift', box(-50, -31, 50, 104, 62, 12, '#F07A55', { left: R(42, 2, 20, 8, YE, 2) }) + box(-22, -4, 62, 8, 8, 16, '#7A2B16') + box(22, -4, 62, 8, 8, 16, '#7A2B16') + box(-22, -4, 78, 52, 8, 8, '#93351C')) },
  marketing: { floor: '#EBA3BB', tile: TE, art: () => shadow(-54, -10, 116, 40) + box(-52, -6, 8, 104, 10, 84, W, { left: R(0, 0, 104, 13, '#C23C68', 2) + R(5, 4, 5, 5, W, 3) + R(13, 4, 5, 5, W, 3) + R(12, 22, 80, 15, '#FFFFFF', 7) + `<rect x="12" y="22" width="80" height="15" rx="7" fill="none" stroke="#C23C68" stroke-width="2.5"/>` + L('M20 29.5h26', '#C23C68', 3) + R(12, 46, 52, 6, '#C23C68') + R(12, 56, 76, 4, '#C9CEDA') + R(12, 66, 40, 6, '#C23C68') + R(12, 76, 66, 4, '#C9CEDA') }) + g('grow', box(-30, 30, 8, 18, 18, 18, YE), .1) + g('grow', box(-4, 30, 8, 18, 18, 32, OR), .25) + g('grow', box(22, 30, 8, 18, 18, 48, '#C23C68'), .4) },
  'earn-online': { floor: '#EBAE4E', tile: BL, art: () => shadow(-40, -34, 88, 80) + coins(-18, -18, 8, 9, '#E8932A') + coins(28, -14, 8, 5, '#F2C14E') + coins(-10, 30, 8, 3, '#F2C14E') + g('drop', cyl(-18, -18, 96, 21, 7.5, '#F7C85C', `<circle r="13" fill="none" stroke="#B9701A" stroke-width="3"/>`)) + g('drop', cyl(-10, 30, 40, 21, 7.5, '#F7C85C', `<circle r="13" fill="none" stroke="#B9701A" stroke-width="3"/>`), .3) },
  business: { floor: '#17725E', tile: YE, art: () => shadow(-50, -14, 112, 40) + g('grow', box(-48, -12, 8, 26, 28, 26, '#3FC79F'), .1) + g('grow', box(-15, -12, 8, 26, 28, 52, '#3FC79F'), .25) + g('grow', box(18, -12, 8, 26, 28, 82, OR, { left: L('M13 30V12M6 18l7-7 7 7', W, 4) }) + (() => { const [a, b] = P(31, 2, 90); return `<path d="M${n(a)} ${n(b)}v-34" stroke="${W}" stroke-width="3.5" stroke-linecap="round"/><path class="wave" d="M${n(a)} ${n(b - 34)}l22 7-22 8z" fill="${YE}"/>`; })(), .4) },
  startups: { floor: '#A9CC7B', tile: PU, art: () => shadow(-36, -36, 80, 80) + box(-32, -32, 8, 64, 64, 10, '#5C8A2B') + g('lift', `<g transform="translate(0 -22)"><path class="flame" d="M-9 14h18c0 14-6 18-9 26-3-8-9-12-9-26z" fill="${YE}"/><path d="M-17-8l-15 22 1 10 16-10zM17-8l15 22-1 10-16-10z" fill="#C2491F"/><path d="M0-92c18 18 22 48 16 104h-32c-6-56-2-86 16-104z" fill="${W}"/><path d="M0-92c18 18 22 48 16 104H3c3-46 3-80-3-104z" fill="#CDD5E2"/><path d="M0-92c9 9 14.500 21 17 36h-34c2.500-15 8-27 17-36z" fill="${OR}"/><circle cy="-32" r="10" fill="#1B3A06"/><circle cx="-1" cy="-33" r="6.500" fill="#8FD0F5"/><path d="M-11 12h22v6h-22z" fill="#5B6474"/></g>`) },
  security: { floor: '#ADA6EE', tile: OR, art: () => shadow(-42, -20, 96, 56) + g('lift', on('.866 .5 0 1', ...P(-38, 0, 72), `<path d="M18 8V-14a20 20 0 0 1 40 0V8" fill="none" stroke="#6E7690" stroke-width="15"/><path d="M15 8V-14a23 23 0 0 1 40-15" fill="none" stroke="#C9CFDF" stroke-width="7"/>`)) + box(-38, -18, 8, 76, 38, 62, '#5546C4', { left: `<circle cx="38" cy="26" r="9" fill="${YE}"/><path d="M34 28h8l3 19H31z" fill="${YE}"/>` }) },
  ecommerce: { floor: '#7C3459', tile: TE, art: () => shadow(-48, -40, 108, 92) + parcel(-44, -38, 8, 54, 46, '#DB9A55') + parcel(8, 0, 8, 42, 34, '#EFB876') + parcel(-46, 20, 8, 34, 26, '#C98443') + g('drop', parcel(-34, -28, 57, 36, 28, '#F2C48A'), .2) },
};
// a floating tile that carries the post's own icon
const badge = (name, c) => g('hover3d', box(56, -34, 44, 48, 9, 48, c, { left: ico(name, 6, 5, 36, c === YE ? INK : '#FFFFFF') }));
const floor = c => box(-76, -76, 0, 152, 152, 8, c);
const svg = (vb, cls, body) => `<svg class="scene ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false" stroke-width="1.2" stroke-linejoin="round">${body}</svg>`;
export const scene = (section, iconName) => { const s = SCENES[section]; return svg('-140 -126 280 226', '', floor(s.floor) + s.art() + (iconName ? badge(iconName, s.tile) : '')); };

export function hero() {
  // "Scale & Stack": blocks in the topic colours drop into a growing stack, with the things the site helps with around it
  const block = (o, z, w, h, c, name, ink, k) => g('fall', box(o, o, z, w, w, h, c, { left: ico(name, w / 2 - 12, h / 2 - 12, 24, ink) }), k);
  const W1 = '#FFFFFF', ring = `<circle r="15" fill="none" stroke="#B9701A" stroke-width="3"/>`;
  return svg('-250 -250 500 402', 'herosc',
    box(-140, -140, -12, 280, 280, 12, '#C3D7F0')
    + g('fall', [0, 1, 2, 3, 4].map(i => cyl(92, -84, i * 10, 24, 9, i % 2 ? YE : '#E8932A')).join(''), .5) + g('drop', cyl(92, -84, 60, 24, 9, '#F7C85C', ring))
    + shadow(-60, -60, 122, 122)
    + block(-60, 0, 104, 32, '#0B5545', 'chart', W1, .05) + block(-53, 32, 90, 30, '#2FB893', 'sheet', '#04342C', .2) + block(-46, 62, 76, 30, YE, 'coins', '#412402', .35) + block(-39, 92, 62, 30, OR, 'wrench', W1, .5)
    + g('fall', g('float', robot(-34, -24, 122, '#F4F6FA', '#5BE3BE'), .4), .7)
    + shadow(-122, 58, 74, 66) + g('fall', parcel(-118, 60, 0, 52, 42, '#DB9A55'), .4) + g('fall', g('float', parcel(-110, 68, 43, 36, 28, '#F2C48A'), .8), .75)
    + shadow(-24, 76, 92, 34) + g('grow', box(-20, 80, 0, 20, 20, 18, '#3E86DE'), .9) + g('grow', box(6, 80, 0, 20, 20, 32, '#3E86DE'), 1) + g('grow', box(32, 80, 0, 20, 20, 50, PK), 1.1)
    + shadow(72, 14, 70, 44) + g('fall', on('.866 .5 0 1', ...P(76, 34, 46), `<path d="M12 6V-8a14 14 0 0 1 28 0V6" fill="none" stroke="#8A93AC" stroke-width="10"/>`) + box(76, 18, 0, 52, 32, 46, '#5546C4', { left: `<circle cx="26" cy="19" r="7" fill="${YE}"/><path d="M23 20h6l2 14H21z" fill="${YE}"/>` }), .6));
}
