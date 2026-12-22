/* Scale & Stack business kit. Everything runs in the reader's browser: nothing they type is sent anywhere. */
(() => {
'use strict';
const root = document.getElementById('kit');
if (!root) return;
const TOOL = root.dataset.tool, SITE = 'Made with Scale & Stack · scaleandstack.com', SITE_URL = 'https://www.scaleandstack.com';

/* ---------- small helpers ---------- */
const h = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k === 'class') n.className = v;
    else if (k in n && k !== 'list' && k !== 'style') n[k] = v;
    else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.flat(9).filter(x => x != null && x !== false));
  return n;
};
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('kit:' + k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('kit:' + k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem('kit:' + k); } catch {} }
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const num = v => { const n = parseFloat(String(v ?? '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
const DAY = 864e5, iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const today = () => iso(new Date());
const addDays = (s, n) => new Date(Date.parse(s + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10);
const okDate = s => /^\d{4}-\d\d-\d\d$/.test(s || '') && !isNaN(Date.parse(s));
const fmtDate = (s, o = { day: 'numeric', month: 'short', year: 'numeric' }) => okDate(s) ? new Date(s + 'T00:00:00Z').toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' }) : '';
const slug = s => String(s || '').normalize('NFKD').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50);
const region = (() => { try { return new Intl.Locale(navigator.language).region || ''; } catch { return ''; } })();
const HOME = { GB: 'GBP', US: 'USD', PK: 'PKR', IN: 'INR', CA: 'CAD', AU: 'AUD', NZ: 'NZD', AE: 'AED', SA: 'SAR', NG: 'NGN', PH: 'PHP', ZA: 'ZAR', BD: 'BDT', KE: 'KES', SG: 'SGD', MY: 'MYR', JP: 'JPY', IE: 'EUR', DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', PT: 'EUR', BE: 'EUR', AT: 'EUR', FI: 'EUR' };
const TAXNAME = { US: 'Sales tax', CA: 'GST', AU: 'GST', NZ: 'GST', IN: 'GST', SG: 'GST', PK: 'Sales tax', MY: 'SST' };
const TOP = ['USD', 'GBP', 'EUR', 'INR', 'PKR', 'CAD', 'AUD', 'NZD', 'AED', 'SAR', 'NGN', 'PHP', 'ZAR', 'KES', 'BDT', 'SGD', 'MYR', 'JPY'];
const CURS = [...new Set([...TOP, ...(Intl.supportedValuesOf ? Intl.supportedValuesOf('currency') : ['CHF', 'SEK', 'NOK', 'DKK', 'PLN', 'TRY', 'BRL', 'MXN', 'IDR', 'THB', 'VND', 'KRW', 'CNY', 'HKD', 'EGP', 'GHS', 'LKR'])])];
const decimals = c => { try { return new Intl.NumberFormat('en', { style: 'currency', currency: c }).resolvedOptions().maximumFractionDigits; } catch { return 2; } };
const round = (n, d = 2) => { const s = n < 0 ? -1 : 1; return s * Number(Math.round(Number(Math.abs(n).toFixed(9) + 'e' + d)) + 'e-' + d) || 0; };
const money = (n, c) => { try { return new Intl.NumberFormat('en', { style: 'currency', currency: c, currencyDisplay: 'narrowSymbol' }).format(n || 0).replace(/\u00a0/g, ' '); } catch { return c + ' ' + (n || 0).toFixed(2); } };
const symbol = c => money(0, c).replace(/[\d.,\s]/g, '');
const xlMoney = c => { const d = decimals(c), s = symbol(c).replace(/"/g, ''); return `"${s}${s.length > 1 && /[a-z]$/i.test(s) ? ' ' : ''}"#,##0${d ? '.' + '0'.repeat(d) : ''}`; };
const trimNum = n => String(+(+n).toFixed(3));
const loaded = {};
const load = src => loaded[src] ||= new Promise((ok, no) => { const s = h('script', { src }); s.onload = ok; s.onerror = () => { delete loaded[src]; no(new Error('Could not load ' + src)); }; document.head.append(s); });
const save = (blob, name) => { const u = URL.createObjectURL(blob), a = h('a', { href: u, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3e4); };
let toastT; const toast = (t, bad) => { let n = document.querySelector('.kit-toast'); if (!n) { n = h('div', { class: 'kit-toast', role: 'status' }); document.body.append(n); } n.textContent = t; n.classList.toggle('bad', !!bad); n.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => n.classList.remove('on'), 3200); };

/* ---------- business details, shared by all nine tools ---------- */
const cur0 = HOME[region] || 'USD';
const biz = Object.assign({ name: '', address: '', email: '', phone: '', taxId: '', logo: '', accent: '#E5461D', currency: cur0, taxName: TAXNAME[region] || 'VAT', paper: ['US', 'CA', 'PH'].includes(region) ? 'letter' : 'a4', pay: '', credit: true }, store.get('biz', {}));
const saveBiz = () => { if (!store.set('biz', biz)) toast('Your browser is not letting us save. Your work stays until you close this page.', true); };

/* ---------- form pieces ---------- */
const field = (label, input, hint, cls = '') => h('label', { class: 'kf ' + cls }, h('span', {}, label), input, hint && h('small', {}, hint));
const bind = (obj, key, props = {}, after = () => {}) => {
  const { tag = 'input', options, ...p } = props;
  const n = h(tag, p, ...(options || []).map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return h('option', { value: v }, t); }));
  if (p.type === 'checkbox') n.checked = !!obj[key]; else n.value = obj[key] ?? '';
  n.addEventListener(tag === 'select' || p.type === 'checkbox' || p.type === 'date' ? 'change' : 'input', () => { obj[key] = p.type === 'checkbox' ? n.checked : n.value; after(n); });
  return n;
};
const N = (extra = {}) => ({ type: 'number', inputMode: 'decimal', min: '0', step: 'any', ...extra });
const cap = (t, n) => h('label', { class: 'kl' }, h('small', {}, t), n);
const grow = n => { n.style.height = 'auto'; n.style.height = n.scrollHeight + 2 + 'px'; };
const btn = (label, onclick, cls = '', extra = {}) => h('button', { type: 'button', class: 'btn ' + cls, onclick, ...extra }, label);
const group = (title, ...kids) => h('fieldset', { class: 'kg' }, h('legend', {}, title), ...kids);
const fold = (title, open, ...kids) => h('details', { class: 'kg kfold', open }, h('summary', {}, title), ...kids);
const row = (...kids) => h('div', { class: 'krow' }, ...kids);

const readLogo = file => new Promise((ok, no) => {
  if (!file || !/^image\//.test(file.type)) return no(new Error('Choose a PNG or JPG picture.'));
  const im = new Image(), u = URL.createObjectURL(file);
  im.onload = () => { const s = Math.min(1, 480 / Math.max(im.width || 480, im.height || 480)), c = h('canvas'); c.width = Math.max(1, Math.round((im.width || 480) * s)); c.height = Math.max(1, Math.round((im.height || 480) * s)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok({ src: c.toDataURL('image/png'), w: c.width, h: c.height }); };
  im.onerror = () => { URL.revokeObjectURL(u); no(new Error('That picture could not be opened.')); };
  im.src = u;
});
function bizPanel(change, { taxId = true, pay = false } = {}) {
  const ch = () => { saveBiz(); change(); };
  const logoBox = h('div', { class: 'klogo' });
  const paintLogo = () => {
    const pick = h('input', { type: 'file', accept: 'image/*', class: 'sr', onchange: async e => { try { biz.logo = await readLogo(e.target.files[0]); paintLogo(); ch(); } catch (x) { toast(x.message, true); } } });
    logoBox.replaceChildren(biz.logo ? h('img', { src: biz.logo.src, alt: 'Your logo' }) : h('span', { class: 'kph' }, 'Logo'), h('span', { class: 'kbtns' }, h('label', { class: 'btn klabel' }, biz.logo ? 'Change logo' : 'Add your logo', pick), biz.logo && btn('Remove', () => { biz.logo = ''; paintLogo(); ch(); }, 'kq')));
  };
  paintLogo();
  return fold(['Your business', h('em', {}, 'Fill in once for all tools')], !biz.name,
    logoBox,
    row(field('Business name', bind(biz, 'name', { autocomplete: 'organization', placeholder: 'Your name or business' }, ch)), field('Email', bind(biz, 'email', { type: 'email', autocomplete: 'email' }, ch))),
    field('Address', bind(biz, 'address', { tag: 'textarea', rows: 2, autocomplete: 'street-address' }, ch)),
    row(field('Phone', bind(biz, 'phone', { type: 'tel', autocomplete: 'tel' }, ch)), taxId && field('Tax or company no.', bind(biz, 'taxId', { placeholder: 'If you have one' }, ch))),
    pay && field('How to pay you', bind(biz, 'pay', { tag: 'textarea', rows: 2, placeholder: 'Bank name, account details or a payment link' }, ch), 'Printed on your invoices. Saved on this device only.'),
    row(field('Currency', bind(biz, 'currency', { tag: 'select', options: CURS }, () => { ch(); }), null), field('Colour', bind(biz, 'accent', { type: 'color' }, ch)), field('Paper', bind(biz, 'paper', { tag: 'select', options: [['a4', 'A4'], ['letter', 'US Letter']] }, ch))),
    h('label', { class: 'kcheck' }, bind(biz, 'credit', { type: 'checkbox' }, ch), h('span', {}, 'Show the small "Made with Scale & Stack" line. It keeps these tools free.')));
}

/* ---------- one page model, drawn three ways: screen, PDF, Excel ---------- */
const NEVER = /[\u0590-\u08FF\u0900-\u0DFF\u0E00-\u0FFF\u1000-\u10FF\u1100-\u11FF\u1780-\u17FF\u2E80-\uD7AF\uF900-\uFAFF\uFB1D-\uFDFF\uFE70-\uFEFF]|[\u{1F000}-\u{1FFFF}]/u;
const lines = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean);
const bizLines = () => [...lines(biz.address), biz.email, biz.phone, biz.taxId && (/[a-z]{3}/i.test(biz.taxId) ? biz.taxId : 'Tax no. ' + biz.taxId)].filter(Boolean);

function sheet(m) {
  const t = h('table', {}, h('thead', {}, h('tr', {}, m.cols.map(c => h('th', { class: c.a || '', style: `width:${c.w}%` }, c.h)))),
    h('tbody', {}, m.rows.length ? m.rows.map(r => h('tr', { class: r.head ? 'sub' : '' }, r.map((v, i) => h('td', { class: m.cols[i].a || '' }, String(v ?? ''))))) : h('tr', {}, h('td', { colSpan: m.cols.length, class: 'none' }, m.empty || 'Your items will show here'))));
  return h('div', { class: 'sheet ' + (m.landscape ? 'wide' : biz.paper), style: `--ac:${biz.accent}`, dir: 'auto' },
    h('div', { class: 'sh-top' }, h('div', { class: 'sh-from', dir: 'auto' }, biz.logo && h('img', { src: biz.logo.src, alt: '' }), h('b', {}, biz.name || 'Your business name'), bizLines().map(l => h('span', {}, l))),
      h('div', { class: 'sh-title' }, h('strong', { dir: 'auto' }, m.title), h('dl', {}, m.meta.filter(x => x[1]).map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))))),
    m.parties?.length ? h('div', { class: 'sh-par' }, m.parties.map(p => h('div', { dir: 'auto' }, h('small', {}, p.h), lines(p.t).length ? lines(p.t).map((l, i) => h(i ? 'span' : 'b', {}, l)) : h('span', { class: 'none' }, p.ph || '')))) : null,
    t, m.totals?.length ? h('div', { class: 'sh-tot' }, m.totals.map(([k, v, b]) => h('div', { class: b ? 'big' : '' }, h('span', {}, k), h('span', {}, v)))) : null,
    (m.blocks || []).filter(b => b.t).map(b => h('div', { class: 'sh-blk', dir: 'auto' }, h('small', {}, b.h), lines(b.t).map(l => h('span', {}, l)))),
    biz.credit ? h('div', { class: 'sh-foot' }, SITE) : null);
}
const allText = m => [m.title, biz.name, ...bizLines(), ...(m.parties || []).map(p => p.t), ...m.rows.flat(), ...(m.blocks || []).map(b => b.t), ...m.cols.map(c => c.h), ...(m.totals || []).flat()].join(' ');
const b64 = buf => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
let fontData;
async function newPdf(opt) {
  await load('kit/jspdf.js');
  fontData ||= await Promise.all(['400', '700'].map(w => fetch(`kit/inter-${w}.ttf`).then(r => { if (!r.ok) throw new Error('font'); return r.arrayBuffer(); }).then(b64)));
  const d = new window.jspdf.jsPDF({ unit: 'mm', compress: true, ...opt });
  ['normal', 'bold'].forEach((s, i) => { d.addFileToVFS(`i${i}.ttf`, fontData[i]); d.addFont(`i${i}.ttf`, 'Inter', s); });
  d.setFont('Inter', 'normal'); d.setProperties({ creator: 'Scale & Stack' });
  return d;
}
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) || 0);
const onAccent = () => { const [r, g, b] = rgb(biz.accent); return r * .299 + g * .587 + b * .114 > 160 ? [17, 17, 16] : [255, 255, 255]; };
async function pdf(m) {
  const d = await newPdf({ format: biz.paper, orientation: m.landscape ? 'landscape' : 'portrait' });
  const W = d.internal.pageSize.getWidth(), H = d.internal.pageSize.getHeight(), M = 15, B = H - 16, ac = rgb(biz.accent);
  let y = M;
  const T = (t, x, yy, { s = 9.5, b, c = [46, 46, 51], a = 'left' } = {}) => { d.setFont('Inter', b ? 'bold' : 'normal'); d.setFontSize(s); d.setTextColor(...c); d.text(String(t), x, yy, { align: a }); };
  const wrap = (t, w, s = 9.5, b) => { d.setFont('Inter', b ? 'bold' : 'normal'); d.setFontSize(s); return d.splitTextToSize(String(t), w); };
  const grey = [107, 107, 114], ink = [11, 11, 12];
  let ly = y;
  if (biz.logo) { const k = Math.min(45 / biz.logo.w, 20 / biz.logo.h), lw = biz.logo.w * k, lh = biz.logo.h * k; d.addImage(biz.logo.src, 'PNG', M, y, lw, lh); ly += lh + 6.5; } else ly += 4;
  const half = (W - 2 * M) * .52;
  for (const l of wrap(biz.name || ' ', half, 12, true)) { T(l, M, ly, { s: 12, b: true, c: ink }); ly += 5.2; }
  for (const l of bizLines().flatMap(l => wrap(l, half, 9))) { T(l, M, ly, { s: 9, c: grey }); ly += 4.3; }
  let ry = y + 7;
  const tw = (W - 2 * M) * .44; let ts = 22; while (ts > 12 && wrap(m.title, tw, ts, true).length > 1) ts -= 1;
  for (const l of wrap(m.title, tw, ts, true)) { T(l, W - M, ry, { s: ts, b: true, c: ac, a: 'right' }); ry += ts * .42; }
  ry += 1;
  for (const [k, v] of m.meta.filter(x => x[1])) { d.setFont('Inter', 'bold'); d.setFontSize(9.5); const vw = Math.max(26, d.getTextWidth(String(v))); T(k, W - M - vw - 4, ry, { s: 9, c: grey, a: 'right' }); T(v, W - M, ry, { b: true, c: ink, a: 'right' }); ry += 5; }
  y = Math.max(ly, ry) + 6;
  if (m.parties?.length) {
    const pw = (W - 2 * M) / Math.max(2, m.parties.length); let my = y;
    m.parties.forEach((p, i) => { let py = y; const x = M + i * pw; T(p.h, x, py, { s: 8, c: grey }); py += 5; lines(p.t).forEach((l, j) => wrap(l, pw - 6, j ? 9 : 10, !j).forEach(q => { T(q, x, py, { s: j ? 9 : 10, b: !j, c: j ? [46, 46, 51] : ink }); py += 4.6; })); my = Math.max(my, py); });
    y = my + 5;
  }
  const cw = m.cols.map(c => c.w / 100 * (W - 2 * M)), cx = []; cw.reduce((x, w, i) => (cx[i] = x, x + w), M);
  const fs = m.small ? 8 : 9.2, lh = m.small ? 3.8 : 4.4, pad = 2;
  const at = i => m.cols[i].a === 'r' ? [cx[i] + cw[i] - pad, 'right'] : m.cols[i].a === 'c' ? [cx[i] + cw[i] / 2, 'center'] : [cx[i] + pad, 'left'];
  const thead = () => { const hs = m.cols.map((c, i) => wrap(c.h, cw[i] - 2 * pad, 8.2, true)), n = Math.max(...hs.map(x => x.length)), hh = n * 3.8 + 4; d.setFillColor(...ac); d.rect(M, y, W - 2 * M, hh, 'F'); hs.forEach((ls, i) => { const [x, a] = at(i); ls.forEach((l, k) => T(l, x, y + 4.9 + k * 3.8, { s: 8.2, b: true, c: onAccent(), a })); }); y += hh; };
  const page = () => { d.addPage(); y = M; };
  if (y > B - 25) page();
  thead();
  for (const r of m.rows) {
    const cells = r.map((v, i) => String(v ?? '').split('\n').flatMap(l => wrap(l, cw[i] - 2 * pad, fs, r.head)));
    let k = 0; const n = Math.max(...cells.map(c => c.length), 1);
    while (k < n) {
      let fit = Math.floor((B - y - 3.4) / lh); if (fit < Math.min(n - k, 3)) { page(); thead(); fit = Math.floor((B - y - 3.4) / lh); }
      const take = Math.min(fit, n - k), rh = take * lh + 3.4;
      if (r.head) { d.setFillColor(244, 244, 245); d.rect(M, y, W - 2 * M, rh, 'F'); }
      cells.forEach((c, i) => { const [x, a] = at(i); c.slice(k, k + take).forEach((l, j) => T(l, x, y + 4.6 + j * lh, { s: fs, a, b: r.head, c: ink })); });
      y += rh; k += take; d.setDrawColor(226, 226, 230); d.setLineWidth(.2); d.line(M, y, W - M, y);
    }
  }
  if (m.totals?.length) {
    const th = m.totals.reduce((a, t) => a + (t[2] ? 9 : 5.6), 6); if (y + th > B) page(); y += 6;
    for (const [k, v, b] of m.totals) {
      if (b) { d.setDrawColor(...ac); d.setLineWidth(.6); d.line(W - M - 78, y - 2.6, W - M, y - 2.6); y += 3; }
      T(k, W - M - 78, y, { s: b ? 11 : 9.5, b, c: b ? ink : grey }); T(v, W - M, y, { s: b ? 12.5 : 9.5, b: true, c: ink, a: 'right' }); y += b ? 6 : 5.6;
    }
  }
  for (const b of (m.blocks || []).filter(b => b.t)) {
    const ls = lines(b.t).flatMap(l => wrap(l, W - 2 * M, 9)); if (y + 12 > B) page(); y += 7; T(b.h, M, y, { s: 8, c: grey }); y += 5;
    for (const l of ls) { if (y > B) { page(); y += 4; } T(l, M, y, { s: 9 }); y += 4.5; }
  }
  const pages = d.getNumberOfPages();
  for (let i = 1; i <= pages; i++) { d.setPage(i); if (biz.credit) { T(SITE, M, H - 8, { s: 7.5, c: [140, 140, 146] }); d.link(M, H - 11, 62, 5, { url: SITE_URL + '/' + location.pathname.split('/').pop().replace('.html', '') }); } if (pages > 1) T(`Page ${i} of ${pages}`, W - M, H - 8, { s: 7.5, c: [140, 140, 146], a: 'right' }); }
  return d;
}
async function getPdf(m) {
  if (NEVER.test(allText(m))) { toast('Your text uses a script our PDF font does not cover, so choose "Save as PDF" in the print window.'); setTimeout(() => window.print(), 900); return; }
  save((await pdf(m)).output('blob'), m.file + '.pdf'); toast('PDF downloaded');
}
/* Excel: m.x = { cols:[{h,w,f}], rows:[[value | {f:'formula',v:cached}]], totals:[[label, value|{f,v}, bold]], col: total column } */
async function getXlsx(m) {
  await load('kit/exceljs.js');
  const wb = new window.ExcelJS.Workbook(), ws = wb.addWorksheet(m.x.name || 'Sheet1', { pageSetup: { paperSize: biz.paper === 'a4' ? 9 : 1, orientation: m.landscape ? 'landscape' : 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0 }, views: [{ showGridLines: false }] });
  wb.creator = biz.name || 'Scale & Stack';
  const F = { name: 'Arial', size: 10 }, argb = 'FF' + biz.accent.slice(1).toUpperCase(), n = m.x.cols.length;
  m.x.cols.forEach((c, i) => { ws.getColumn(i + 1).width = c.w || 14; });
  const cell = (r, c, v, font = {}, fmt) => { const k = ws.getCell(r, c); k.value = v && typeof v === 'object' && 'f' in v ? { formula: v.f, result: v.v } : v; k.font = { ...F, ...font }; if (fmt) k.numFmt = fmt; return k; };
  let r = 1;
  cell(r, 1, m.title, { size: 18, bold: true, color: { argb } }); r++;
  cell(r++, 1, biz.name, { bold: true, size: 12 });
  for (const l of bizLines()) cell(r++, 1, l, { color: { argb: 'FF6B6B72' } });
  r++;
  for (const p of m.parties || []) if (lines(p.t).length) { cell(r++, 1, p.h, { color: { argb: 'FF6B6B72' }, size: 9 }); lines(p.t).forEach((l, i) => cell(r++, 1, l, { bold: !i })); r++; }
  for (const [k, v] of m.meta.filter(x => x[1])) { cell(r, 1, k, { color: { argb: 'FF6B6B72' } }); cell(r, 2, v, { bold: true }).alignment = { horizontal: 'left' }; r++; }
  r++;
  const inputs = {}; for (const [key, label, val, fmt] of m.x.inputs || []) { cell(r, 1, label); cell(r, 2, val, { color: { argb: 'FF0000FF' } }, fmt).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF9DB' } }; inputs[key] = `$B$${r}`; r++; }
  if (m.x.inputs?.length) r++;
  const head = r, a = r + 1, b = r + Math.max(1, m.x.rows.length);
  const sub = (s, row) => s.replace(/\{(\w+)\}/g, (q, k) => k === 'r' ? row : k === 'a' ? a : k === 'b' ? b : k === 'h' ? head : inputs[k] ?? tot[k] ?? q);
  const tot = {}, fx = (v, row) => v && typeof v === 'object' && 'f' in v ? { f: sub(v.f, row), v: v.v } : v;
  m.x.cols.forEach((c, i) => { const k = cell(r, i + 1, c.h, { bold: true, color: { argb: onAccent()[0] > 100 ? 'FFFFFFFF' : 'FF111110' } }); k.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb } }; k.alignment = { horizontal: c.n ? 'right' : 'left', vertical: 'middle', wrapText: true }; });
  r++;
  for (const rw of m.x.rows) { rw.forEach((v, i) => { const k = cell(r, i + 1, fx(v, r), {}, m.x.cols[i].f); k.alignment = { horizontal: m.x.cols[i].n ? 'right' : 'left', vertical: 'top', wrapText: !m.x.cols[i].n }; k.border = { bottom: { style: 'thin', color: { argb: 'FFE2E2E6' } } }; }); r++; }
  r = b + 2;
  const tc = m.x.tc || n;
  for (const [k, v, bold, fmt, key] of m.x.totals || []) { cell(r, tc - 1, k, { bold: !!bold }).alignment = { horizontal: 'right' }; cell(r, tc, fx(v, r), { bold: true, size: bold ? 12 : 10 }, fmt || m.x.cols[tc - 1].f); if (key) tot[key] = ws.getCell(r, tc).address; r++; }
  r++;
  for (const q of (m.blocks || []).filter(q => q.t)) { cell(r++, 1, q.h, { color: { argb: 'FF6B6B72' }, size: 9 }); lines(q.t).forEach(l => cell(r++, 1, l)); r++; }
  if (biz.credit) { const k = cell(r, 1, { text: SITE, hyperlink: SITE_URL }, { size: 8, color: { argb: 'FF8C8C92' } }); k.value = { text: SITE, hyperlink: SITE_URL }; }
  save(new Blob([await wb.xlsx.writeBuffer()], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), m.file + '.xlsx'); toast('Excel file downloaded');
}
const busy = fn => async e => { const b = e.currentTarget, t = b.textContent; b.disabled = true; b.textContent = 'Working…'; try { await fn(); } catch (x) { console.error(x); toast('That did not work. Check your connection and try again.', true); } b.disabled = false; b.textContent = t; };

/* ---------- saved documents ---------- */
const docs = () => store.get('docs', []);
const keep = rec => { const l = docs().filter(d => d.id !== rec.id); l.unshift(rec); return store.set('docs', l.slice(0, 200)); };
const nextNo = (tool, prefix) => { const n = docs().filter(d => d.tool === tool).map(d => parseInt((String(d.no).match(/(\d+)\D*$/) || [])[1]) || 0); return prefix + String(Math.max(0, ...n) + 1).padStart(3, '0'); };
const NAMES = { invoice: 'Invoice', quote: 'Quote', receipt: 'Receipt', po: 'Purchase order', timesheet: 'Timesheet', rota: 'Schedule', prices: 'Price list', labels: 'Labels', qr: 'QR code' };
const PAGES = { invoice: 'invoice-generator', quote: 'quote-generator', receipt: 'receipt-maker', po: 'purchase-order-generator', timesheet: 'timesheet-calculator', rota: 'work-schedule-maker', prices: 'price-list-maker', labels: 'barcode-label-maker', qr: 'qr-code-generator' };
const open = (tool, data) => { store.set('draft:' + tool, data); location.href = PAGES[tool] + '.html'; };
function savedPanel(tool, reopen) {
  const box = h('details', { class: 'kg kfold ksaved' });
  const paint = () => {
    const l = docs(), mine = l.filter(d => d.tool === tool);
    box.replaceChildren(h('summary', {}, 'Saved on this device', h('em', {}, mine.length ? `${mine.length} saved` : 'Nothing saved yet')),
      mine.length ? h('ul', {}, mine.slice(0, 30).map(d => h('li', {}, h('span', {}, h('b', {}, d.no || NAMES[d.tool]), h('small', {}, [d.to, d.sum, fmtDate(d.date)].filter(Boolean).join(' · '))), h('span', { class: 'kbtns' }, btn('Open', () => reopen(structuredClone(d.data), d.id), 'kq'), btn('Copy', () => { const c = structuredClone(d.data); delete c.no; reopen(c, null); }, 'kq'), btn('Delete', () => { if (confirm(`Delete ${d.no || 'this'}? This cannot be undone.`)) { store.set('docs', docs().filter(x => x.id !== d.id)); paint(); } }, 'kq'))))) : h('p', { class: 'khint' }, 'Press Save and it appears here next time you visit.'),
      h('p', { class: 'khint' }, 'Clearing your browser deletes these. Keep a backup file to move them to another phone or computer.'),
      h('span', { class: 'kbtns' }, btn('Download a backup', () => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('kit:')) o[k] = localStorage.getItem(k); } save(new Blob([JSON.stringify({ app: 'scale-and-stack-kit', v: 1, data: o })], { type: 'application/json' }), `scale-and-stack-backup-${today()}.json`); }, 'kq'),
        h('label', { class: 'btn klabel kq' }, 'Restore a backup', h('input', { type: 'file', accept: '.json,application/json', class: 'sr', onchange: async e => { try { const j = JSON.parse(await e.target.files[0].text()); if (j.app !== 'scale-and-stack-kit') throw 0; if (!confirm('Replace what is saved in this browser with the backup?')) return; Object.entries(j.data).forEach(([k, v]) => { if (k.startsWith('kit:') && typeof v === 'string') { JSON.parse(v); localStorage.setItem(k, v); } }); location.reload(); } catch { toast('That is not a backup file from this kit.', true); } } }))));
  };
  paint(); box.paint = paint; return box;
}

/* ---------- page layout ---------- */
function mount(form, side, bar) { root.replaceChildren(h('div', { class: 'kit-form' }, form), h('div', { class: 'kit-side', id: 'preview' }, h('div', { class: 'kit-stick' }, side))); root.classList.add('ready'); { const t = document.querySelector('.kitnav .on'); if (t) t.parentNode.scrollLeft = t.offsetLeft - 60; }; if (bar) root.after(bar); }
const mobileBar = (label = 'See it and download') => { const v = h('b', {}); const n = h('div', { class: 'kit-bar' }, v, h('a', { href: '#preview', class: 'btn' }, label)); n.set = t => { v.textContent = t; }; new IntersectionObserver(([e]) => n.classList.toggle('off', e.isIntersecting), { threshold: .05 }).observe(document.getElementById('kit')); return n; };

/* paste rows from Excel or Google Sheets */
const pasteRows = (t, map) => String(t).split(/\r?\n/).filter(l => l.trim()).map(l => map(l.includes('\t') ? l.split('\t') : l.split(/\s*;\s*|,(?=\S)|,\s+/)));

/* ---------- invoice, quote, receipt, purchase order, packing slip ---------- */
const DOC = {
  invoice: { prefix: 'INV-', titles: ['Invoice', 'Tax invoice', 'Proforma invoice', 'Commercial invoice', 'Credit note'], to: 'Bill to', toPh: 'Customer name\nAddress\nEmail', date: 'Issue date', date2: 'Due date', plus: 14, total: 'Total', pay: true, paid: 'Already paid', notes: 'Notes', notesPh: 'Thank you for your business.' },
  quote: { prefix: 'QUO-', titles: ['Quote', 'Quotation', 'Estimate', 'Proposal'], to: 'Prepared for', toPh: 'Customer name\nAddress\nEmail', date: 'Date', date2: 'Valid until', plus: 30, total: 'Quote total', notes: 'Terms', notesPh: 'What is included, what is not, and the deposit you need to start.' },
  receipt: { prefix: 'REC-', titles: ['Receipt', 'Payment receipt', 'Rent receipt', 'Deposit receipt', 'Donation receipt'], to: 'Received from', toPh: 'Customer name', date: 'Payment date', total: 'Amount received', method: true, notes: 'Notes', notesPh: 'What the payment was for' },
  po: { prefix: 'PO-', titles: ['Purchase order', 'Packing slip', 'Delivery note'], to: 'Supplier', toPh: 'Supplier name\nAddress', ship: 'Deliver to', date: 'Order date', date2: 'Needed by', plus: 14, total: 'Order total', notes: 'Instructions', notesPh: 'Delivery times, contact person, how to send the invoice' }
};
const line0 = () => ({ d: '', q: '1', p: '', t: '' });
function docCalc(s) {
  const D = decimals(biz.currency), L = s.items.filter(i => i.d.trim() || num(i.p)).map(i => ({ ...i, q: num(i.q), p: num(i.p), t: s.taxOn ? num(i.t === '' ? s.tax : i.t) : 0 }));
  L.forEach(i => { i.amt = round(i.q * i.p, D); });
  const sub = round(L.reduce((a, i) => a + i.amt, 0), D), dv = num(s.disc), disc = Math.min(sub > 0 ? sub : 0, round(s.discType === '%' ? sub * Math.min(100, dv) / 100 : dv, D));
  const rates = [...new Set(L.map(i => i.t))].filter(Boolean).sort((a, b) => b - a), k = sub ? 1 - disc / sub : 1;
  const taxes = rates.map(r => { const base = L.filter(i => i.t === r).reduce((a, i) => a + i.amt, 0) * k; return { r, v: round(s.incl ? base * r / (100 + r) : base * r / 100, D) }; });
  const tax = round(taxes.reduce((a, t) => a + t.v, 0), D), total = round(sub - disc + (s.incl ? 0 : tax), D), paid = round(num(s.paid), D);
  return { L, D, sub, disc, taxes, tax, total, paid, due: round(total - paid, D) };
}
function docTool(tool) {
  const C = DOC[tool];
  const blank = () => ({ title: C.titles[0], to: '', ship: '', date: today(), date2: C.plus ? addDays(today(), C.plus) : '', no: nextNo(tool, C.prefix), ref: '', items: [line0()], taxOn: false, tax: '', incl: false, disc: '', discType: '%', paid: '', method: 'Bank transfer', notes: '' });
  let s = Object.assign(blank(), store.get('draft:' + tool, {})), id = store.get('draftid:' + tool, null);
  if (!Array.isArray(s.items) || !s.items.length) s.items = [line0()];
  const form = h('div'), view = h('div', { class: 'kit-view' }), bar = mobileBar(); let saved;
  const isSlip = () => ['Packing slip', 'Delivery note'].includes(s.title);
  function model() {
    const c = docCalc(s), $ = n => money(n, biz.currency), slip = isSlip(), tcol = s.taxOn && !slip, tn = biz.taxName || 'Tax', mf = xlMoney(biz.currency), D = c.D;
    const cols = slip ? [{ h: 'Item', w: 78 }, { h: 'Quantity', w: 22, a: 'r' }] : tcol ? [{ h: 'Description', w: 42 }, { h: 'Qty', w: 11, a: 'r' }, { h: 'Price', w: 17, a: 'r' }, { h: tn, w: 13, a: 'r' }, { h: 'Amount', w: 17, a: 'r' }] : [{ h: 'Description', w: 50 }, { h: 'Qty', w: 12, a: 'r' }, { h: 'Price', w: 19, a: 'r' }, { h: 'Amount', w: 19, a: 'r' }];
    const rows = c.L.map(i => slip ? [i.d, trimNum(i.q)] : tcol ? [i.d, trimNum(i.q), $(i.p), trimNum(i.t) + '%', $(i.amt)] : [i.d, trimNum(i.q), $(i.p), $(i.amt)]);
    const tot = [], X = tcol ? 'E' : 'D', xt = [];
    if (!slip) {
      const many = c.disc || c.taxes.length;
      if (many) tot.push([s.incl && c.taxes.length ? `Subtotal (${tn} included)` : 'Subtotal', $(c.sub)]);
      if (c.disc) tot.push([s.discType === '%' ? `Discount (${trimNum(num(s.disc))}%)` : 'Discount', '−' + $(c.disc)]);
      c.taxes.forEach(t => tot.push([`${s.incl ? 'Includes ' : ''}${tn} ${trimNum(t.r)}%`, $(t.v)]));
      const part = tool === 'invoice' && c.paid;
      tot.push([C.total, $(c.total), !part]);
      if (part) tot.push([C.paid, '−' + $(c.paid)], ['Amount due', $(c.due), true]);
      xt.push(['Subtotal', { f: `SUM(${X}{a}:${X}{b})`, v: c.sub }, 0, mf, 'sub'], ['Discount', c.disc ? (s.discType === '%' ? { f: `MIN(MAX({sub},0),ROUND({sub}*${Math.min(100, num(s.disc))}/100,${D}))`, v: c.disc } : c.disc) : 0, 0, mf, 'disc']);
      c.taxes.forEach((t, i) => { const base = `SUMIF(D{a}:D{b},${t.r / 100},E{a}:E{b})*(1-IF({sub}=0,0,{disc}/{sub}))`; xt.push([`${s.incl ? 'Includes ' : ''}${tn} ${trimNum(t.r)}%`, { f: `ROUND(${base}*${t.r}/${s.incl ? 100 + t.r : 100},${D})`, v: t.v }, 0, mf, 't' + i]); });
      xt.push([C.total, { f: '{sub}-{disc}' + (s.incl ? '' : c.taxes.map((t, i) => `+{t${i}}`).join('')), v: c.total }, !part, mf, 'total']);
      if (part) xt.push([C.paid, c.paid, 0, mf, 'paid'], ['Amount due', { f: '{total}-{paid}', v: c.due }, 1, mf]);
    }
    const ttl = s.title || C.titles[0];
    return { c, title: ttl.toUpperCase(), file: slug(`${ttl}-${s.no}`) || 'document', cols, rows, totals: tot,
      meta: [[slip ? 'Order' : 'Number', s.no], [slip ? 'Date' : C.date, fmtDate(s.date)], [C.date2, slip ? '' : fmtDate(s.date2)], ['Reference', s.ref], ['Paid by', C.method ? s.method : '']],
      parties: slip ? [{ h: 'Deliver to', t: s.ship || s.to, ph: 'Delivery address' }, ...(s.ship && s.to ? [{ h: 'Supplier', t: s.to }] : [])] : [{ h: C.to, t: s.to, ph: 'Name and address' }, ...(C.ship && s.ship ? [{ h: C.ship, t: s.ship }] : [])],
      blocks: [{ h: 'How to pay', t: C.pay && !isSlip() ? biz.pay : '' }, { h: C.notes, t: s.notes }],
      x: { name: ttl.slice(0, 30), tc: slip ? 2 : tcol ? 5 : 4, totals: xt,
        cols: slip ? [{ h: 'Item', w: 52 }, { h: 'Quantity', w: 16, n: 1 }] : [{ h: 'Description', w: 46 }, { h: 'Qty', w: 14, n: 1 }, { h: 'Price', w: 18, n: 1, f: mf }, ...(tcol ? [{ h: tn, w: 20, n: 1, f: '0.###%' }] : []), { h: 'Amount', w: 18, n: 1, f: mf }],
        rows: c.L.map(i => slip ? [i.d, i.q] : [i.d, i.q, i.p, ...(tcol ? [i.t / 100] : []), { f: `ROUND(B{r}*C{r},${D})`, v: i.amt }]) } };
  }
  let m;
  const upd = () => { m = model(); view.replaceChildren(sheet(m)); store.set('draft:' + tool, s); bar.set(isSlip() ? `${m.rows.length} items` : `${tool === 'invoice' && m.c.paid ? 'Due' : 'Total'} ${money(tool === 'invoice' ? m.c.due : m.c.total, biz.currency)}`); form.querySelectorAll('[data-amt]').forEach((n, i) => { const it = s.items[i]; n.textContent = it ? money(round(num(it.q) * num(it.p), m.c.D), biz.currency) : ''; }); };
  const itemsBox = h('div', { class: 'kitems' });
  function paintItems(focus) {
    const slip = isSlip();
    itemsBox.classList.toggle('slip', slip); itemsBox.classList.toggle('tax', s.taxOn && !slip);
    itemsBox.replaceChildren(h('div', { class: 'kih', 'aria-hidden': 'true' }, h('span', {}, 'Description'), h('span', {}, 'Qty'), !slip && h('span', {}, 'Price'), s.taxOn && !slip && h('span', {}, (biz.taxName || 'Tax') + ' %'), !slip && h('span', { class: 'r' }, 'Amount'), h('span')),
      ...s.items.map((it, i) => h('div', { class: 'kit-item' }, bind(it, 'd', { tag: 'textarea', rows: 1, placeholder: i ? 'Next item' : tool === 'po' ? 'What you are ordering' : 'What you did or sold', 'aria-label': `Item ${i + 1} description` }, n => { grow(n); upd(); }), cap('Qty', bind(it, 'q', N({ min: null, 'aria-label': `Item ${i + 1} quantity` }), upd)), !slip && cap('Price', bind(it, 'p', N({ min: null, placeholder: '0.00', 'aria-label': `Item ${i + 1} price` }), upd)), s.taxOn && !slip && cap('Tax %', bind(it, 't', N({ placeholder: s.tax || '0', 'aria-label': `Item ${i + 1} tax percent` }), upd)), !slip && h('span', { class: 'kamt', 'data-amt': '' }), h('button', { type: 'button', class: 'kx', 'aria-label': `Remove item ${i + 1}`, onclick: () => { s.items.splice(i, 1); if (!s.items.length) s.items.push(line0()); paintItems(); upd(); } }, '×'))));
    requestAnimationFrame(() => itemsBox.querySelectorAll('textarea').forEach(n => { if (n.value) grow(n); }));
    if (focus) itemsBox.querySelector('.kit-item:last-child textarea').focus();
  }
  function reopen(data, newId) { s = Object.assign(blank(), data); if (!data.no) { s.no = nextNo(tool, C.prefix); s.date = today(); if (C.plus) s.date2 = addDays(today(), C.plus); } id = newId; store.set('draftid:' + tool, id); paint(); upd(); scrollTo({ top: root.offsetTop - 90, behavior: 'smooth' }); }
  const doSave = () => { id ||= uid(); store.set('draftid:' + tool, id); const c = docCalc(s); if (keep({ id, tool, no: s.no, to: lines(s.to)[0] || '', sum: isSlip() ? s.title : money(c.total, biz.currency), date: s.date, data: structuredClone(s) })) { saved.paint(); toast(`${s.no || 'Document'} saved on this device`); } else toast('Your browser is full or blocking storage, so this was not saved.', true); };
  function paint() {
    saved = savedPanel(tool, reopen);
    const taxBits = h('div'), paintTax = () => taxBits.replaceChildren(s.taxOn ? row(field('Tax name', bind(biz, 'taxName', { placeholder: 'VAT, GST, Sales tax' }, () => { saveBiz(); upd(); })), field('Usual rate (%)', bind(s, 'tax', N({ placeholder: '20' }), () => { itemsBox.querySelectorAll('[aria-label$="tax percent"]').forEach(n => { n.placeholder = s.tax || '0'; }); upd(); }), 'Change it on any single item above'), h('label', { class: 'kcheck' }, bind(s, 'incl', { type: 'checkbox' }, upd), h('span', {}, 'My prices already include tax'))) : '');
    paintTax(); paintItems();
    const titleSel = bind(s, 'title', { list: 'ktitles' }, () => { paintItems(); priced.hidden = isSlip(); upd(); });
    const priced = h('div', { hidden: isSlip() }, h('label', { class: 'kcheck' }, bind(s, 'taxOn', { type: 'checkbox' }, () => { paintTax(); paintItems(); upd(); }), h('span', {}, 'Add tax')), taxBits,
      row(field('Discount', h('span', { class: 'kjoin' }, bind(s, 'disc', N({ placeholder: '0' }), upd), bind(s, 'discType', { tag: 'select', options: [['%', '%'], ['x', biz.currency]], 'aria-label': 'Discount type' }, upd))), tool === 'invoice' && field('Already paid', bind(s, 'paid', N({ placeholder: '0.00' }), upd), 'A deposit, for example')));
    form.replaceChildren(bizPanel(() => upd(), { pay: C.pay }),
      group('Details', h('datalist', { id: 'ktitles' }, C.titles.map(t => h('option', { value: t }))),
        row(tool === 'po' ? field('Document', bind(s, 'title', { tag: 'select', options: C.titles }, () => { paintItems(); priced.hidden = isSlip(); upd(); })) : field('Heading', titleSel, 'Type your own or pick one'), field('Number', bind(s, 'no', {}, upd)), field('Your reference', bind(s, 'ref', { placeholder: 'Optional' }, upd))),
        row(field(C.date, bind(s, 'date', { type: 'date' }, upd)), C.date2 && field(C.date2, bind(s, 'date2', { type: 'date' }, upd)), C.method && field('Paid by', bind(s, 'method', { tag: 'select', options: ['Bank transfer', 'Cash', 'Card', 'Mobile money', 'PayPal', 'Cheque', 'Other'] }, upd))),
        row(field(C.to, bind(s, 'to', { tag: 'textarea', rows: 3, placeholder: C.toPh }, upd)), C.ship && field(C.ship, bind(s, 'ship', { tag: 'textarea', rows: 3, placeholder: 'Delivery address' }, upd)))),
      group('Items', itemsBox, h('span', { class: 'kbtns' }, btn('Add item', () => { s.items.push(line0()); paintItems(true); upd(); }), btn('Paste from Excel', () => pasteBox(itemsBox, 'Copy the description, quantity and price columns in Excel or Google Sheets, then paste here.', t => { const add = pasteRows(t, c => ({ d: c[0] || '', q: trimNum(num(c[1]) || 1), p: c[2] ? String(num(c[2].replace(/[^\d.,-]/g, ''))) : '', t: '' })); s.items = s.items.filter(i => i.d || i.p).concat(add); paintItems(); upd(); toast(`${add.length} items added`); }), 'kq')), priced),
      group(C.notes, field(tool === 'invoice' ? 'Anything else to say?' : C.notes, bind(s, 'notes', { tag: 'textarea', rows: 2, placeholder: C.notesPh }, upd))),
      h('span', { class: 'kbtns kend' }, btn('Save', doSave, 'btn-dark'), btn('Start a new one', () => { if ((s.to || s.items.some(i => i.d)) && !confirm('Clear this page and start again? Press Save first if you want to keep it.')) return; id = null; store.del('draftid:' + tool); s = blank(); paint(); upd(); })), saved);
  }
  const chain = { quote: ['Turn into an invoice', () => open2('invoice', { to: s.to, items: s.items, taxOn: s.taxOn, tax: s.tax, incl: s.incl, disc: s.disc, discType: s.discType, ref: s.no })], invoice: ['Make the receipt', () => open2('receipt', { to: s.to, items: s.items, taxOn: s.taxOn, tax: s.tax, incl: s.incl, disc: s.disc, discType: s.discType, ref: s.no })], po: ['Make the packing slip', () => { s.title = isSlip() ? 'Purchase order' : 'Packing slip'; paint(); upd(); toast(isSlip() ? 'Prices are hidden on the packing slip' : 'Back to the purchase order'); }] }[tool];
  const open2 = (t, data) => { doSave(); store.del('draftid:' + t); open(t, data); };
  paint();
  mount(form, [h('div', { class: 'kit-act' }, btn('Download PDF', busy(() => getPdf(m)), 'btn-red'), btn('Excel', busy(() => getXlsx(m))), btn('Print', () => window.print())), view, chain && h('p', { class: 'knext' }, h('span', {}, 'Next step'), btn(chain[0], chain[1], 'kq'))], bar);
  upd();
}
function pasteBox(after, hint, done) {
  document.querySelector('.kpaste')?.remove();
  const t = h('textarea', { rows: 5, 'aria-label': hint });
  const b = h('div', { class: 'kpaste' }, h('p', { class: 'khint' }, hint), t, h('span', { class: 'kbtns' }, btn('Add these', () => { if (t.value.trim()) done(t.value); b.remove(); }, 'btn-dark'), btn('Cancel', () => b.remove(), 'kq')));
  after.after(b); t.focus();
}

/* ---------- timesheet ---------- */
const mins = t => { const m = /^(\d{1,2}):(\d\d)/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; };
const span = (a, b, br) => { const x = mins(a), y = mins(b); if (x == null || y == null || x === y) return 0; return Math.max(0, (y > x ? y - x : y + 1440 - x) - num(br)); };
const hm = m => `${Math.floor(m / 60)}h ${String(Math.round(m % 60)).padStart(2, '0')}m`;
const monday = s => addDays(s, -((new Date(s + 'T00:00:00Z').getUTCDay() + 6) % 7));
function timesheetTool() {
  const tool = 'timesheet', day0 = d => ({ d, a: '', b: '', br: '', n: '' });
  const blank = () => { const w = monday(today()); return { who: '', client: '', no: nextNo(tool, 'TS-'), rate: '', ot: '', otx: '1.5', days: Array.from({ length: 7 }, (_, i) => day0(addDays(w, i))), notes: '' }; };
  let s = Object.assign(blank(), store.get('draft:' + tool, {})), id = store.get('draftid:' + tool, null), m, saved;
  const form = h('div'), view = h('div', { class: 'kit-view' }), bar = mobileBar(), box = h('div', { class: 'kdays' });
  const calc = () => { const L = s.days.map(x => ({ ...x, m: span(x.a, x.b, x.br) })), wk = {}; L.forEach(x => { if (okDate(x.d)) wk[monday(x.d)] = (wk[monday(x.d)] || 0) + x.m; }); const tot = L.reduce((a, x) => a + x.m, 0), lim = num(s.ot) * 60, o = lim ? Object.values(wk).reduce((a, x) => a + Math.max(0, x - lim), 0) : 0, D = decimals(biz.currency), r = num(s.rate); const p1 = round((tot - o) / 60 * r, D), p2 = round(o / 60 * r * num(s.otx || 1), D); return { L, tot, o, p1, p2, pay: round(p1 + p2, D), D, r }; };
  function model() {
    const c = calc(), $ = n => money(n, biz.currency), used = c.L.filter(x => x.m || x.n), ds = used.map(x => x.d).filter(okDate).sort(), mf = xlMoney(biz.currency), t = x => { const v = mins(x); return v == null ? null : v / 1440; };
    const range = ds.length ? (ds[0] === ds.at(-1) ? fmtDate(ds[0]) : `${fmtDate(ds[0])} to ${fmtDate(ds.at(-1))}`) : '';
    return { c, range, title: 'TIMESHEET', file: slug(`Timesheet-${s.who || s.no}-${ds[0] || ''}`), meta: [['Number', s.no], ['Period', range], ['Client', s.client]], parties: [{ h: 'Worked by', t: s.who, ph: 'Name' }], empty: 'Add a start and finish time',
      cols: [{ h: 'Date', w: 23 }, { h: 'Start', w: 11, a: 'c' }, { h: 'Finish', w: 11, a: 'c' }, { h: 'Break', w: 12, a: 'c' }, { h: 'Work done', w: 28 }, { h: 'Hours', w: 15, a: 'r' }],
      rows: used.map(x => [fmtDate(x.d, { weekday: 'short', day: 'numeric', month: 'short' }), x.a, x.b, num(x.br) ? num(x.br) + ' min' : '', x.n, hm(x.m)]),
      totals: [['Total hours', `${hm(c.tot)} (${(c.tot / 60).toFixed(2)})`, !c.r], ...(c.r ? [...(c.o ? [[`Normal ${((c.tot - c.o) / 60).toFixed(2)} × ${$(c.r)}`, $(c.p1)], [`Overtime ${(c.o / 60).toFixed(2)} × ${$(round(c.r * num(s.otx || 1), c.D))}`, $(c.p2)]] : [['Hourly rate', $(c.r)]]), ['Total pay', $(c.pay), true]] : [])],
      blocks: [{ h: 'Notes', t: s.notes }],
      x: { name: 'Timesheet', tc: 6, inputs: c.r ? [['rate', 'Hourly rate', c.r, mf], ...(c.o ? [['otx', 'Overtime multiplier', num(s.otx || 1), '0.00'], ['oth', 'Overtime hours', round(c.o / 60, 4), '0.00']] : [])] : [], cols: [{ h: 'Date', w: 22, f: 'ddd d mmm yyyy' }, { h: 'Start', w: 14, n: 1, f: 'hh:mm' }, { h: 'Finish', w: 14, n: 1, f: 'hh:mm' }, { h: 'Break (minutes)', w: 16, n: 1 }, { h: 'Work done', w: 34 }, { h: 'Hours', w: 14, n: 1, f: '0.00' }],
        rows: used.map(x => [okDate(x.d) ? new Date(x.d + 'T00:00:00Z') : '', t(x.a), t(x.b), num(x.br), x.n, { f: 'IF(OR(B{r}="",C{r}="",B{r}=C{r}),0,MAX(0,MOD(C{r}-B{r},1)*24-D{r}/60))', v: x.m / 60 }]),
        totals: [['Total hours', { f: 'SUM(F{a}:F{b})', v: c.tot / 60 }, !c.r, '0.00', 'h'], ...(c.r ? [['Total pay', c.o ? { f: `ROUND(({h}-{oth})*{rate},${c.D})+ROUND({oth}*{rate}*{otx},${c.D})`, v: c.pay } : { f: `ROUND({h}*{rate},${c.D})`, v: c.pay }, 1, mf]] : [])] } };
  }
  const upd = () => { m = model(); view.replaceChildren(sheet(m)); store.set('draft:' + tool, s); bar.set(hm(m.c.tot) + (m.c.r ? ` · ${money(m.c.pay, biz.currency)}` : '')); box.querySelectorAll('[data-h]').forEach((n, i) => { n.textContent = m.c.L[i]?.m ? hm(m.c.L[i].m) : '–'; }); };
  const paintDays = () => box.replaceChildren(h('div', { class: 'kih', 'aria-hidden': 'true' }, ['Date', 'Start', 'Finish', 'Break (min)', 'Work done', 'Hours', ''].map(x => h('span', {}, x))), ...s.days.map((x, i) => { const lab = fmtDate(x.d, { weekday: 'long', day: 'numeric', month: 'long' }) || `Row ${i + 1}`; return h('div', { class: 'kday' }, bind(x, 'd', { type: 'date', 'aria-label': `Date, row ${i + 1}` }, () => { paintDays(); upd(); }), cap('Start', bind(x, 'a', { type: 'time', 'aria-label': `${lab} start` }, upd)), cap('Finish', bind(x, 'b', { type: 'time', 'aria-label': `${lab} finish` }, upd)), cap('Break (min)', bind(x, 'br', N({ placeholder: '0', 'aria-label': `${lab} break in minutes` }), upd)), bind(x, 'n', { placeholder: fmtDate(x.d, { weekday: 'long' }), 'aria-label': `${lab} work done` }, upd), h('span', { class: 'kamt', 'data-h': '' }), h('button', { type: 'button', class: 'kx', 'aria-label': `Remove ${lab}`, onclick: () => { s.days.splice(i, 1); if (!s.days.length) s.days.push(day0(today())); paintDays(); upd(); } }, '×')); }));
  const reopen = (d, nid) => { s = Object.assign(blank(), d); if (!d.no) { s.no = nextNo(tool, 'TS-'); s.days = s.days.map((x, i) => ({ ...x, d: okDate(x.d) ? addDays(x.d, 7) : x.d })); } id = nid; store.set('draftid:' + tool, id); paint(); upd(); };
  const doSave = () => { id ||= uid(); store.set('draftid:' + tool, id); if (keep({ id, tool, no: s.no, to: s.who || s.client, sum: hm(m.c.tot), date: m.c.L.find(x => x.m)?.d || today(), data: structuredClone(s) })) { saved.paint(); toast(`${s.no} saved on this device`); } else toast('Your browser is blocking storage, so this was not saved.', true); };
  function paint() {
    saved = savedPanel(tool, reopen); paintDays();
    form.replaceChildren(bizPanel(upd), group('Details', row(field('Who worked?', bind(s, 'who', { placeholder: 'Name' }, upd)), field('Client or project', bind(s, 'client', { placeholder: 'Optional' }, upd)), field('Number', bind(s, 'no', {}, upd))), row(field('Hourly rate', bind(s, 'rate', N({ placeholder: 'Optional' }), upd)), field('Overtime after (h)', bind(s, 'ot', N({ placeholder: 'Optional' }), upd)), field('Overtime pays', bind(s, 'otx', { tag: 'select', options: [['1.25', '1.25 × rate'], ['1.5', '1.5 × rate'], ['2', '2 × rate'], ['1', 'Normal rate']] }, upd)))),
      group('Hours', box, h('span', { class: 'kbtns' }, btn('Add a day', () => { const l = s.days.at(-1)?.d; s.days.push(day0(okDate(l) ? addDays(l, 1) : today())); paintDays(); upd(); }), btn('Copy the first day to Mon–Fri', () => { const f = s.days.find(x => x.a && x.b); if (!f) return toast('Fill in one day first.', true); s.days.forEach(x => { const w = okDate(x.d) ? new Date(x.d + 'T00:00:00Z').getUTCDay() : 0; if (w > 0 && w < 6) Object.assign(x, { a: f.a, b: f.b, br: f.br }); }); paintDays(); upd(); }, 'kq'), btn('Next week', () => { s.days = Array.from({ length: 7 }, (_, i) => day0(addDays(monday(okDate(s.days[0]?.d) ? s.days[0].d : today()), 7 + i))); id = null; store.del('draftid:' + tool); s.no = nextNo(tool, 'TS-'); paint(); upd(); }, 'kq')), h('p', { class: 'khint' }, 'Finishing after midnight works too: enter 22:00 to 06:00.')),
      group('Notes', field('Notes', bind(s, 'notes', { tag: 'textarea', rows: 2 }, upd))), h('span', { class: 'kbtns kend' }, btn('Save', doSave, 'btn-dark'), btn('Start a new one', () => { if (s.days.some(x => x.a) && !confirm('Clear this page and start again? Press Save first if you want to keep it.')) return; id = null; store.del('draftid:' + tool); s = blank(); paint(); upd(); })), saved);
  }
  paint();
  mount(form, [h('div', { class: 'kit-act' }, btn('Download PDF', busy(() => getPdf(m)), 'btn-red'), btn('Excel', busy(() => getXlsx(m))), btn('Print', () => window.print())), view, h('p', { class: 'knext' }, h('span', {}, 'Next step'), btn('Turn into an invoice', () => { if (!m.c.tot || !m.c.r) return toast('Add your hours and an hourly rate first.', true); doSave(); const T = (x, l, p) => ({ d: `${l}, ${m.range}`, q: String(round(x / 60, 4)), p: String(p), t: '' }); store.del('draftid:invoice'); open('invoice', { to: s.client, ref: s.no, items: [T(m.c.tot - m.c.o, m.c.o ? 'Normal hours' : 'Hours worked', m.c.r), ...(m.c.o ? [T(m.c.o, 'Overtime', round(m.c.r * num(s.otx || 1), 4))] : [])] }); }, 'kq'))], bar);
  upd();
}

/* ---------- staff schedule ---------- */
const shift = t => { const s = String(t || '').trim(); const p = /^(\d{1,2})(?:[:.]?(\d\d))?\s*(am|pm)?\s*(?:-|–|to)\s*(\d{1,2})(?:[:.]?(\d\d))?\s*(am|pm)?$/i.exec(s); if (!p) return null; const f = (H, M, ap) => { let x = +H; if (ap) { if (x > 12) return NaN; x = x % 12 + (/pm/i.test(ap) ? 12 : 0); } return x > 24 || +(M || 0) > 59 ? NaN : x * 60 + +(M || 0); }; let a = f(p[1], p[2], p[3]), b = f(p[4], p[5], p[6]); if (isNaN(a) || isNaN(b)) return null; if (!p[3] && !p[6] && +p[4] < 12 && b <= a && +p[1] <= 12 && !/:|\./.test(s)) b += 720; return { a, b, m: b > a ? b - a : b + 1440 - a }; };
function rotaTool() {
  const tool = 'rota', man = n => ({ n, r: '', c: Array(7).fill('') });
  const blank = () => ({ name: '', week: monday(today()), br: '30', brAfter: '6', staff: [man(''), man(''), man('')], notes: '', quick: ['09:00-17:00', '07:00-15:00', '14:00-22:00', 'Off', 'Holiday'] });
  let s = Object.assign(blank(), store.get('draft:' + tool, {})), id = store.get('draftid:' + tool, null), m, saved, brush = null;
  const form = h('div'), view = h('div', { class: 'kit-view' }), bar = mobileBar(), grid = h('div', { class: 'krota' }), chips = h('div', { class: 'kchips' });
  const dn = i => fmtDate(addDays(s.week, i), { weekday: 'short', day: 'numeric', month: 'short' });
  const work = t => { const x = shift(t); return x ? Math.max(0, x.m - (x.m > num(s.brAfter) * 60 && num(s.br) ? num(s.br) : 0)) : 0; };
  const calc = () => { const P = s.staff.filter(p => p.n.trim() || p.c.some(Boolean)).map(p => ({ ...p, m: p.c.reduce((a, t) => a + work(t), 0) })); const D = decimals(biz.currency); P.forEach(p => { p.cost = round(p.m / 60 * num(p.r), D); }); return { P, D, tot: P.reduce((a, p) => a + p.m, 0), cost: round(P.reduce((a, p) => a + p.cost, 0), D), on: Array.from({ length: 7 }, (_, i) => P.filter(p => shift(p.c[i])).length) }; };
  function model() {
    const c = calc(), H = x => (x / 60).toFixed(2).replace(/\.?0+$/, '') || '0', mf = xlMoney(biz.currency);
    return { c, landscape: true, small: true, title: 'WORK SCHEDULE', file: slug(['Schedule', s.name, s.week].filter(Boolean).join('-')), meta: [['Week', `${fmtDate(s.week)} to ${fmtDate(addDays(s.week, 6))}`], ['Team', s.name]], empty: 'Add your team and their shifts',
      cols: [{ h: 'Name', w: 16 }, ...Array.from({ length: 7 }, (_, i) => ({ h: dn(i), w: 11, a: 'c' })), { h: 'Hours', w: 7, a: 'r' }],
      rows: [...c.P.map(p => [p.n || 'Unnamed', ...p.c, H(p.m)]), ...(c.P.length ? [Object.assign(['People working', ...c.on.map(String), H(c.tot)], { head: true })] : [])], totals: [], blocks: [{ h: 'Notes', t: s.notes }],
      x: { name: 'Schedule', cols: [{ h: 'Name', w: 24 }, ...Array.from({ length: 7 }, (_, i) => ({ h: dn(i), w: 15 })), { h: 'Hours', w: 10, n: 1, f: '0.00' }, ...(c.cost ? [{ h: 'Hourly rate', w: 13, n: 1, f: mf }, { h: 'Cost', w: 14, n: 1, f: mf }] : [])], rows: c.P.map(p => [p.n, ...p.c, round(p.m / 60, 4), ...(c.cost ? [num(p.r), { f: `ROUND(I{r}*J{r},${c.D})`, v: p.cost }] : [])]), tc: c.cost ? 11 : 9, totals: [['Total hours', { f: 'SUM(I{a}:I{b})', v: c.tot / 60 }, 1, '0.00'], ...(c.cost ? [['Total cost', { f: 'SUM(K{a}:K{b})', v: c.cost }, 1, mf]] : [])] } };
  }
  const sumLine = h('p', { class: 'ksum' });
  const upd = () => { m = model(); view.replaceChildren(sheet(m)); store.set('draft:' + tool, s); const t = `${(m.c.tot / 60).toFixed(1)} hours`; bar.set(t); sumLine.textContent = `${t} in total${m.c.cost ? `, costing ${money(m.c.cost, biz.currency)} in wages (only you see this)` : ''}`; grid.querySelectorAll('[data-h]').forEach((n, i) => { const p = s.staff[i]; n.textContent = p ? hm(p.c.reduce((a, x) => a + work(x), 0)) : ''; }); grid.querySelectorAll('.kcell').forEach(n => { const v = n.value.trim(); n.classList.toggle('w', !!shift(v)); n.classList.toggle('o', !!v && !shift(v)); }); };
  const paintChips = () => chips.replaceChildren(h('span', { class: 'khint' }, brush ? `Now tap the days for "${brush}"` : 'Tap a shift, then tap the days'), ...s.quick.map(q => h('button', { type: 'button', class: 'chip' + (brush === q ? ' on' : ''), 'aria-pressed': brush === q, onclick: () => { brush = brush === q ? null : q; paintChips(); } }, q)), h('button', { type: 'button', class: 'chip', onclick: () => { const v = prompt('Type a shift, such as 10:00-18:30'); if (v && v.trim()) { s.quick = [...new Set([...s.quick, v.trim()])].slice(-9); brush = v.trim(); paintChips(); upd(); } } }, '+ New shift'), ...(brush ? [h('button', { type: 'button', class: 'chip', onclick: () => { brush = null; paintChips(); } }, 'Done')] : []));
  const paintGrid = f => { grid.replaceChildren(h('div', { class: 'krr kih' }, h('span', {}, 'Name'), Array.from({ length: 7 }, (_, i) => h('span', {}, dn(i))), h('span', {}, 'Hours'), h('span', {}, 'Pay an hour'), h('span')), ...s.staff.map((p, i) => h('div', { class: 'krr' }, bind(p, 'n', { placeholder: `Person ${i + 1}`, 'aria-label': `Person ${i + 1} name`, class: 'kname' }, upd), p.c.map((_, d) => h('label', { class: 'kc' }, h('small', {}, dn(d)), bind(p.c, d, { class: 'kcell', placeholder: '–', 'aria-label': `${p.n || `Person ${i + 1}`}, ${dn(d)}`, onpointerdown: e => { if (brush) { e.preventDefault(); const n = e.currentTarget; n.value = p.c[d] = p.c[d] === brush ? '' : brush; upd(); } } }, upd))), h('span', { class: 'kamt', 'data-h': '' }), cap('Pay an hour', bind(p, 'r', N({ placeholder: 'Optional', 'aria-label': `${p.n || `Person ${i + 1}`} hourly pay` }), upd)), h('button', { type: 'button', class: 'kx', 'aria-label': `Remove ${p.n || `person ${i + 1}`}`, onclick: () => { if (p.c.some(Boolean) && !confirm(`Remove ${p.n || 'this person'} from the schedule?`)) return; s.staff.splice(i, 1); if (!s.staff.length) s.staff.push(man('')); paintGrid(); upd(); } }, '×')))); if (f) grid.querySelector('.krr:last-child .kname').focus(); };
  const reopen = (d, nid) => { s = Object.assign(blank(), d); id = nid; store.set('draftid:' + tool, id); paint(); upd(); };
  const doSave = () => { id ||= uid(); store.set('draftid:' + tool, id); if (keep({ id, tool, no: `Week of ${fmtDate(s.week)}`, to: s.name, sum: `${(m.c.tot / 60).toFixed(1)} hours`, date: s.week, data: structuredClone(s) })) { saved.paint(); toast('Schedule saved on this device'); } else toast('Your browser is blocking storage, so this was not saved.', true); };
  function paint() {
    saved = savedPanel(tool, reopen); paintChips(); paintGrid();
    form.replaceChildren(group('Shifts', row(field('Week starting', bind(s, 'week', { type: 'date' }, n => { if (!okDate(s.week)) s.week = n.value = monday(today()); paintGrid(); upd(); })), field('Team or location', bind(s, 'name', { placeholder: 'Optional' }, upd)), field('Unpaid break (minutes)', bind(s, 'br', N(), upd)), field('If shift is over (h)', bind(s, 'brAfter', N(), upd))), chips, grid, h('span', { class: 'kbtns' }, btn('Add a person', () => { s.staff.push(man('')); paintGrid(true); upd(); }), btn('Copy to next week', () => { doSave(); s.week = addDays(s.week, 7); id = null; store.del('draftid:' + tool); paint(); upd(); toast(`Copied to the week of ${fmtDate(s.week)}`); }, 'kq'), btn('Clear the shifts', () => { if (confirm('Clear every shift? The names stay.')) { s.staff.forEach(p => { p.c = Array(7).fill(''); }); paintGrid(); upd(); } }, 'kq')), sumLine),
      group('Notes', field('Notes for the team', bind(s, 'notes', { tag: 'textarea', rows: 2 }, upd))), bizPanel(upd, { taxId: false }), h('span', { class: 'kbtns kend' }, btn('Save', doSave, 'btn-dark')), saved);
  }
  paint(); root.classList.add('stack');
  const text = () => m.c.P.map(p => `${p.n || 'Unnamed'}\n${p.c.map((c, i) => c && `${dn(i)}: ${c}`).filter(Boolean).join('\n') || 'No shifts'}`).join('\n\n');
  mount(form, [h('div', { class: 'kit-act' }, btn('Download PDF', busy(() => getPdf(m)), 'btn-red'), btn('Excel', busy(() => getXlsx(m))), btn('Copy as a message', async () => { try { await navigator.clipboard.writeText(`Schedule, week of ${fmtDate(s.week)}\n\n${text()}${s.notes ? '\n\n' + s.notes : ''}`); toast('Copied. Paste it into WhatsApp or email.'); } catch { toast('Your browser blocked copying.', true); } }), btn('Print', () => window.print())), view], bar);
  upd();
}

/* ---------- price list ---------- */
function pricesTool() {
  const tool = 'prices', it0 = () => ({ n: '', d: '', c: '', m: '', p: '' });
  const blank = () => ({ title: 'Price list', from: today(), how: 'margin', def: '40', fee: '', fix: '', end: '0', tax: '', items: [it0(), it0(), it0()], notes: '' });
  let s = Object.assign(blank(), store.get('draft:' + tool, {})), id = store.get('draftid:' + tool, null), m, saved, view2 = 'list';
  const form = h('div'), view = h('div', { class: 'kit-view' }), bar = mobileBar(), box = h('div', { class: 'kprices' });
  const tidy = (x, D) => { if (s.end === '0' || !(x > 0)) return round(x, D); const e = num(s.end); if (e === 1) return Math.ceil(round(x, 6)); let v = Math.floor(x) + e; if (v < x - 1e-9) v += 1; return round(v, D); };
  const calc = () => { const D = decimals(biz.currency), fee = Math.min(95, num(s.fee)) / 100, fx = num(s.fix), tx = num(s.tax) / 100;
    return { D, L: s.items.map(i => { const c = num(i.c), t = num(i.m === '' ? s.def : i.m) / 100, own = i.p !== '' && num(i.p) > 0; let p = 0, bad = false; if (own) p = num(i.p); else if (c || fx) { if (s.how === 'margin') { const den = 1 - fee * (1 + tx) - t; bad = den <= 0; p = bad ? 0 : (c + fx) / den * (1 + tx); } else { const den = 1 - fee * (1 + tx); bad = den <= 0; p = bad ? 0 : (c * (1 + t) + fx) / den * (1 + tx); } p = tidy(p, D); } const net = p / (1 + tx), prof = p ? net - c - fx - p * fee : 0; return { ...i, c, p: round(p, D), bad, own, prof: round(prof, D), mar: net ? prof / net * 100 : 0 }; }) }; };
  function model() {
    const c = calc(), $ = n => money(n, biz.currency), L = c.L.filter(i => i.n.trim() || i.p), priv = view2 === 'mine', mf = xlMoney(biz.currency);
    const cols = priv ? [{ h: 'Item', w: 34 }, { h: 'Cost', w: 16, a: 'r' }, { h: 'Price', w: 16, a: 'r' }, { h: 'Profit each', w: 18, a: 'r' }, { h: 'Margin', w: 16, a: 'r' }] : [{ h: 'Item', w: 34 }, { h: 'Description', w: 44 }, { h: num(s.tax) ? `Price inc. ${biz.taxName || 'tax'}` : 'Price', w: 22, a: 'r' }];
    return { c, title: (s.title || 'Price list').toUpperCase(), file: slug(`${s.title || 'Price list'}-${s.from}${priv ? '-private' : ''}`), meta: [['Prices from', fmtDate(s.from)]], cols, rows: L.map(i => priv ? [i.n, $(i.c), $(i.p), $(i.prof), i.mar.toFixed(1) + '%'] : [i.n, i.d, i.p ? $(i.p) : 'Ask us']), totals: [], blocks: [{ h: priv ? 'For your eyes only' : 'Good to know', t: priv ? 'This page shows your costs and profit. Send customers the other one.' : s.notes }],
      x: { name: 'Prices', tc: 7, inputs: [['fee', 'Selling fee (share of price)', num(s.fee) / 100, '0.0%'], ['fix', 'Fixed cost each sale', num(s.fix), mf], ['tax', `${biz.taxName || 'Tax'} rate`, num(s.tax) / 100, '0.0%']], cols: [{ h: 'Item', w: 30 }, { h: 'Description', w: 34 }, { h: 'Cost', w: 13, n: 1, f: mf }, { h: 'Price', w: 13, n: 1, f: mf }, { h: 'Fees', w: 13, n: 1, f: mf }, { h: 'Profit each', w: 14, n: 1, f: mf }, { h: 'Margin', w: 12, n: 1, f: '0.0%' }],
        rows: L.map(i => { const fees = i.p * num(s.fee) / 100 + num(s.fix); return [i.n, i.d, i.c, i.p, { f: 'D{r}*{fee}+{fix}', v: fees }, { f: 'IF(D{r}=0,0,D{r}/(1+{tax})-C{r}-E{r})', v: i.p ? i.p / (1 + num(s.tax) / 100) - i.c - fees : 0 }, { f: 'IF(D{r}=0,0,F{r}/(D{r}/(1+{tax})))', v: i.mar / 100 }]; }), totals: [] } };
  }
  const upd = () => { m = model(); view.replaceChildren(sheet(m)); store.set('draft:' + tool, s); const n = m.c.L.filter(i => i.p).length; bar.set(`${n} ${n === 1 ? 'price' : 'prices'}`); box.querySelectorAll('[data-r]').forEach((q, i) => { const r = m.c.L[i]; if (!r) return; q.className = 'kres' + (r.bad || r.prof < 0 ? ' bad' : ''); q.textContent = r.bad ? 'That margin is not possible with these fees' : r.p ? `${r.own ? 'Your price' : 'Charge'} ${money(r.p, biz.currency)} · ${r.prof < 0 ? 'lose' : 'keep'} ${money(Math.abs(r.prof), biz.currency)} · ${r.mar.toFixed(1)}% margin` : ''; }); };
  const paintItems = f => { const mk = s.how === 'margin' ? 'Margin' : 'Markup'; box.replaceChildren(...s.items.map((i, k) => h('div', { class: 'kprice' }, h('div', { class: 'krow' }, field('Item', bind(i, 'n', { placeholder: k ? 'Next item' : 'Large candle' }, upd), null, 'w2'), field('Cost to you', bind(i, 'c', N({ placeholder: '0.00' }), upd)), field(`${mk} %`, bind(i, 'm', N({ placeholder: s.def || '0' }), upd)), field('Or set the price', bind(i, 'p', N({ placeholder: 'Auto' }), upd)), h('button', { type: 'button', class: 'kx', 'aria-label': `Remove item ${k + 1}`, onclick: () => { s.items.splice(k, 1); if (!s.items.length) s.items.push(it0()); paintItems(); upd(); } }, '×')), bind(i, 'd', { placeholder: 'Description for customers (optional)', 'aria-label': `Item ${k + 1} description` }, upd), h('span', { 'data-r': '', class: 'kres' })))); if (f) box.querySelector('.kprice:last-child input').focus(); };
  const reopen = (d, nid) => { s = Object.assign(blank(), d); id = nid; store.set('draftid:' + tool, id); paint(); upd(); };
  const doSave = () => { id ||= uid(); store.set('draftid:' + tool, id); if (keep({ id, tool, no: s.title, to: '', sum: `${m.rows.length} items`, date: s.from, data: structuredClone(s) })) { saved.paint(); toast('Price list saved on this device'); } else toast('Your browser is blocking storage, so this was not saved.', true); };
  function paint() {
    saved = savedPanel(tool, reopen); paintItems();
    form.replaceChildren(group('How you price', row(field('Work from', bind(s, 'how', { tag: 'select', options: [['margin', 'Margin (profit as a share of the price)'], ['markup', 'Markup (added on top of cost)']] }, () => { paintItems(); upd(); }), null, 'w2'), field('Usual % for every item', bind(s, 'def', N(), () => { box.querySelectorAll('.krow label:nth-of-type(3) input').forEach(n => { n.placeholder = s.def || '0'; }); upd(); }))), row(field('Selling fee (% of price)', bind(s, 'fee', N({ placeholder: '0' }), upd), 'Card, marketplace or app fees'), field('Fixed cost each sale', bind(s, 'fix', N({ placeholder: '0.00' }), upd), 'Packaging or a per-sale fee'), field('Tax in the price (%)', bind(s, 'tax', N({ placeholder: '0' }), upd), 'Leave empty if you do not charge tax'), field('Round prices to', bind(s, 'end', { tag: 'select', options: [['0', 'Do not round'], ['0.99', '…99'], ['0.95', '…95'], ['0.5', '…50'], ['1', 'Whole number']] }, upd)))),
      group('Items', box, h('span', { class: 'kbtns' }, btn('Add item', () => { s.items.push(it0()); paintItems(true); upd(); }), btn('Paste from Excel', () => pasteBox(box, 'Copy the item name and cost columns in Excel or Google Sheets, then paste here.', t => { const a = pasteRows(t, c => ({ ...it0(), n: c[0] || '', c: c[1] ? String(num(c[1].replace(/[^\d.,-]/g, ''))) : '' })); s.items = s.items.filter(i => i.n || i.c).concat(a); paintItems(); upd(); toast(`${a.length} items added`); }), 'kq'))),
      group('The list customers see', row(field('Heading', bind(s, 'title', {}, upd)), field('Prices from', bind(s, 'from', { type: 'date' }, upd))), field('Good to know', bind(s, 'notes', { tag: 'textarea', rows: 2, placeholder: 'Delivery, minimum order, how to buy' }, upd))), bizPanel(upd), h('span', { class: 'kbtns kend' }, btn('Save', doSave, 'btn-dark'), btn('Start a new one', () => { if (s.items.some(i => i.n) && !confirm('Clear this page and start again? Press Save first if you want to keep it.')) return; id = null; store.del('draftid:' + tool); s = blank(); paint(); upd(); })), saved);
  }
  paint();
  const tabs = h('div', { class: 'ktabs', role: 'group', 'aria-label': 'Choose a view' }), pt = () => tabs.replaceChildren(...[['list', 'For customers'], ['mine', 'For you: costs and profit']].map(([k, t]) => h('button', { type: 'button', class: view2 === k ? 'on' : '', 'aria-pressed': view2 === k, onclick: () => { view2 = k; pt(); upd(); } }, t))); pt();
  mount(form, [tabs, h('div', { class: 'kit-act' }, btn('Download PDF', busy(() => getPdf(m)), 'btn-red'), btn('Excel with formulas', busy(() => getXlsx(m))), btn('Print', () => window.print())), view, h('p', { class: 'knext' }, h('span', {}, 'The Excel file shows your costs, so keep it private.'))], bar);
  upd();
}

/* ---------- barcode labels ---------- */
const LAY = { a4x24: ['A4 sheet, 24 labels (70 × 37 mm)', 'a4', 3, 8, 70, 37, 0, .5, 0, 0], a4x21: ['A4 sheet, 21 labels (63.5 × 38.1 mm)', 'a4', 3, 7, 63.5, 38.1, 7.21, 15.15, 2.54, 0], a4x65: ['A4 sheet, 65 small labels (38.1 × 21.2 mm)', 'a4', 5, 13, 38.1, 21.2, 4.75, 10.7, 2.5, 0], l30: ['US Letter sheet, 30 labels (2⅝ × 1 in)', 'letter', 3, 10, 66.675, 25.4, 4.7625, 12.7, 3.175, 0], l10: ['US Letter sheet, 10 labels (4 × 2 in)', 'letter', 2, 5, 101.6, 50.8, 3.96, 12.7, 4.77, 0], r50: ['Label printer roll, 50 × 30 mm', [50, 30], 1, 1, 50, 30, 0, 0, 0, 0], r40: ['Label printer roll, 40 × 20 mm', [40, 20], 1, 1, 40, 20, 0, 0, 0, 0] };
const check10 = d => { let t = 0; [...d].reverse().forEach((c, i) => { t += +c * (i % 2 ? 1 : 3); }); return (10 - t % 10) % 10; };
const TYPES = { CODE128: 'Your own codes (Code 128)', EAN13: 'Shop barcode, 13 digits (EAN-13)', UPC: 'Shop barcode, 12 digits (UPC-A)', EAN8: 'Small shop barcode, 8 digits (EAN-8)', ITF14: 'Shipping box, 14 digits (ITF-14)', CODE39: 'Code 39' };
function normCode(type, raw) {
  const v = String(raw || '').trim(); if (!v) return { empty: true };
  if (/^\d(\.\d+)?E\+?\d+$/i.test(v) && /[.+]/.test(v)) return { err: 'Excel shortened this number. In Excel, format the column as Number with 0 decimal places, then copy it again.' };
  const len = { EAN13: 13, UPC: 12, EAN8: 8, ITF14: 14 }[type];
  if (len) { const d = v.replace(/[\s-]/g, ''); if (!/^\d+$/.test(d)) return { err: `Use numbers only for this type` }; if (d.length === len - 1 && +d.at(-1) === check10('0' + d.slice(0, -1))) return { v: d + check10(d), note: `Check this one. If your code is 0${d}, Excel removed the first 0, so type it back in. If not, we added check digit ${check10(d)}.`, warn: true }; if (d.length === len - 1) return { v: d + check10(d), note: `Check digit ${check10(d)} added` }; if (d.length !== len) return { err: `Needs ${len} digits (or ${len - 1} and we add the last one). You have ${d.length}.` }; return +d.at(-1) === check10(d.slice(0, -1)) ? { v: d } : { err: `The last digit should be ${check10(d.slice(0, -1))}. Check the number.` }; }
  if (type === 'CODE39') { const u = v.toUpperCase(); return /^[0-9A-Z\-. $/+%]+$/.test(u) ? { v: u } : { err: 'Code 39 allows A to Z, 0 to 9, space and - . $ / + %' }; }
  return /^[\x20-\x7e]+$/.test(v) ? (v.length > 40 ? { err: 'Too long to scan well. Use 40 characters or fewer.' } : { v }) : { err: 'Use plain letters, numbers and symbols' };
}
const bars = (type, v) => { const o = {}; window.JsBarcode(o, v, { format: type, flat: true }); return o.encodings.map(x => x.data).join(''); };
function labelsTool() {
  const tool = 'labels', it0 = () => ({ c: '', n: '', p: '', q: '1' });
  const blank = () => ({ type: 'CODE128', lay: biz.paper === 'letter' ? 'l30' : 'a4x24', start: '1', showName: true, showPrice: true, showBiz: false, items: [it0()] });
  let s = Object.assign(blank(), store.get('draft:' + tool, {})), id = store.get('draftid:' + tool, null), saved, L = [], pg = 0;
  const form = h('div'), view = h('div', { class: 'kit-view klabels' }), bar = mobileBar(), box = h('div', { class: 'kitems lab' }), info = h('p', { class: 'khint' });
  const calc = () => { L = s.items.map(i => ({ ...i, k: normCode(s.type, i.c), q: Math.max(0, Math.min(2000, Math.floor(num(i.q)))) })); return L.filter(i => i.k.v).flatMap(i => Array(i.q).fill(i)); };
  const price = i => num(i.p) ? money(num(i.p), biz.currency) : '';
  const fit = (t, w, f) => { let x = String(t); if (f(x) <= w) return x; while (x.length > 1 && f(x + '…') > w) x = x.slice(0, -1); return x + '…'; };
  /* draws one label through a tiny adapter, so the screen and the PDF are the same */
  function draw(g, i, x, y, w, hh) {
    const pad = w > 60 ? 5 : Math.min(3, w * .05), small = hh < 23, iw = w - 2 * pad; let ty = y + pad * .7, fs = small ? 6 : 8.5; const mm = .3528;
    const top = [s.showBiz && biz.name, s.showName && i.n].filter(Boolean), pr = s.showPrice ? price(i) : '';
    top.forEach((t, k) => { const last = k === top.length - 1 && pr, pw = last ? g.width(pr, fs, true) + 2 : 0; ty += fs * mm; g.text(fit(t, iw - pw, q => g.width(q, fs, k === top.length - 1)), last ? x + pad : x + w / 2, ty, fs, k === top.length - 1, last ? 'left' : 'center'); if (last) g.text(pr, x + w - pad, ty, fs, true, 'right'); ty += .7; });
    if (!top.length && pr) { ty += fs * mm; g.text(pr, x + w / 2, ty, fs, true, 'center'); ty += .7; }
    const data = i.bits, quiet = s.type === 'CODE128' || s.type === 'CODE39' || s.type === 'ITF14' ? 10 : 11, n = data.length + 2 * quiet, mod = Math.min(iw / n, .5), bw = data.length * mod, bx = x + (w - bw) / 2, cs = small ? 6 : 8, by = ty + .8, bh = y + hh - pad * .7 - cs * mm - 1 - by;
    let k = 0; while (k < data.length) { if (data[k] === '1') { let e = k; while (data[e] === '1') e++; g.rect(bx + k * mod, by, (e - k) * mod, bh); k = e; } else k++; }
    g.text(i.k.v, x + w / 2, by + bh + cs * mm + .5, cs, false, 'center'); return mod;
  }
  const upd = () => {
    store.set('draft:' + tool, s); const all = calc(), [, paper, cx, cy, lw, lh, ml, mt, gx, gy] = LAY[s.lay], per = cx * cy, skip = Math.min(per - 1, Math.max(0, Math.floor(num(s.start)) - 1)), W = Array.isArray(paper) ? paper[0] : paper === 'a4' ? 210 : 215.9, H = Array.isArray(paper) ? paper[1] : paper === 'a4' ? 297 : 279.4, pages = Math.max(1, Math.ceil((all.length + (all.length ? skip : 0)) / per)); pg = Math.min(pg, pages - 1);
    box.querySelectorAll('[data-e]').forEach((n, i) => { const k = L[i]?.k || {}; n.textContent = k.err || k.note || ''; n.className = 'kres' + (k.err || k.warn ? ' bad' : ''); });
    bar.set(`${all.length} ${all.length === 1 ? 'label' : 'labels'}`);
    load('kit/barcode.js').then(() => {
      const cache = {}; all.forEach(i => { i.bits = cache[i.k.v] ||= bars(s.type, i.k.v); });
      const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `Page ${pg + 1} of ${pages} of your labels`);
      const add = (t, a, txt) => { const n = document.createElementNS(ns, t); for (const k in a) n.setAttribute(k, a[k]); if (txt != null) n.textContent = txt; svg.append(n); return n; }, cv = h('canvas').getContext('2d');
      const g = { rect: (x, y, w, hh) => add('rect', { x, y, width: w, height: hh, fill: '#000' }), text: (t, x, y, f, b, a) => add('text', { x, y, 'font-size': f * .3528, 'font-weight': b ? 700 : 400, 'font-family': 'Inter,Arial,sans-serif', 'text-anchor': { left: 'start', center: 'middle', right: 'end' }[a], fill: '#000' }, t), width: (t, f, b) => { cv.font = `${b ? 700 : 400} 100px Inter,Arial`; return cv.measureText(t).width / 100 * f * .3528; } };
      let mod = 1; for (let k = 0; k < per; k++) { const x = ml + (k % cx) * (lw + gx), y = mt + Math.floor(k / cx) * (lh + gy), i = all[pg * per + k - skip]; if (per > 1) add('rect', { x, y, width: lw, height: lh, fill: 'none', stroke: '#d5d5da', 'stroke-width': .2, 'stroke-dasharray': '1 1' }); if (i && pg * per + k >= skip) mod = Math.min(mod, draw(g, i, x, y, lw, lh)); }
      view.replaceChildren(h('div', { class: 'paper' }, svg), pages > 1 ? h('div', { class: 'kpages' }, btn('‹', () => { pg--; upd(); }, 'kq', { disabled: !pg, 'aria-label': 'Previous page' }), h('span', {}, `Page ${pg + 1} of ${pages}`), btn('›', () => { pg++; upd(); }, 'kq', { disabled: pg >= pages - 1, 'aria-label': 'Next page' })) : '');
      info.textContent = !all.length ? 'Type a code to see your label.' : mod < (per > 1 ? .19 : .25) ? 'These bars will be very thin. Use a shorter code or a bigger label, and test one with your scanner.' : 'Print at 100% or "Actual size", not "Fit to page". Test one label with your scanner first.'; info.classList.toggle('bad', !!all.length && mod < (per > 1 ? .19 : .25));
    }).catch(() => { info.textContent = 'The barcode part could not load. Check your connection.'; });
  };
  async function out() {
    const all = calc(); if (!all.length) return toast('Add at least one valid code first.', true); if (NEVER.test(all.map(i => i.n).join('') + biz.name)) return toast('Label names need Latin, Greek or Cyrillic letters for now.', true);
    await load('kit/barcode.js'); const cache = {}; all.forEach(i => { i.bits = cache[i.k.v] ||= bars(s.type, i.k.v); });
    const [, paper, cx, cy, lw, lh, ml, mt, gx, gy] = LAY[s.lay], per = cx * cy, skip = Math.min(per - 1, Math.max(0, Math.floor(num(s.start)) - 1)), roll = Array.isArray(paper), o = { format: paper, orientation: roll ? 'landscape' : 'portrait' }, d = await newPdf(o);
    const g = { rect: (x, y, w, hh) => d.rect(x, y, w, hh, 'F'), width: (t, f, b) => { d.setFont('Inter', b ? 'bold' : 'normal'); d.setFontSize(f); return d.getTextWidth(t); }, text: (t, x, y, f, b, a) => { d.setFont('Inter', b ? 'bold' : 'normal'); d.setFontSize(f); d.text(t, x, y, { align: a }); } };
    d.setFillColor(0, 0, 0); all.forEach((i, n) => { const k = (n + skip) % per; if (n && !k) d.addPage(paper, o.orientation); draw(g, i, ml + (k % cx) * (lw + gx), mt + Math.floor(k / cx) * (lh + gy), lw, lh); });
    save(d.output('blob'), `barcode-labels-${today()}.pdf`); toast(`${all.length} labels downloaded`);
  }
  async function one() {
    const i = calc()[0]; if (!i) return toast('Add a valid code first.', true); await load('kit/barcode.js'); const c = h('canvas'); window.JsBarcode(c, i.k.v, { format: s.type, width: 4, height: 160, margin: 40, fontSize: 36, font: 'Arial' }); c.toBlob(b => save(b, `barcode-${slug(i.k.v)}.png`)); toast('Picture downloaded');
  }
  const paintItems = f => { box.replaceChildren(h('div', { class: 'kih', 'aria-hidden': 'true' }, ['Code', 'Product name', 'Price', 'Labels', ''].map(x => h('span', {}, x))), ...s.items.map((i, k) => h('div', { class: 'kit-item' }, bind(i, 'c', { placeholder: k ? 'Next code' : s.type === 'CODE128' ? 'SKU-001' : 'Digits', 'aria-label': `Code ${k + 1}`, inputMode: /128|39/.test(s.type) ? 'text' : 'numeric' }, upd), bind(i, 'n', { placeholder: 'Optional', 'aria-label': `Product name ${k + 1}` }, upd), cap('Price', bind(i, 'p', N({ placeholder: '0.00', 'aria-label': `Price ${k + 1}` }), upd)), cap('Labels', bind(i, 'q', N({ step: '1', 'aria-label': `How many labels ${k + 1}` }), upd)), h('button', { type: 'button', class: 'kx', 'aria-label': `Remove row ${k + 1}`, onclick: () => { s.items.splice(k, 1); if (!s.items.length) s.items.push(it0()); paintItems(); upd(); } }, '×'), h('span', { 'data-e': '', class: 'kres' })))); if (f) box.querySelector('.kit-item:last-child input').focus(); };
  const reopen = (d, nid) => { s = Object.assign(blank(), d); id = nid; store.set('draftid:' + tool, id); paint(); upd(); };
  const doSave = () => { id ||= uid(); store.set('draftid:' + tool, id); const a = calc(); if (keep({ id, tool, no: s.items[0].n || s.items[0].c || 'Labels', to: '', sum: `${a.length} labels`, date: today(), data: structuredClone(s) })) { saved.paint(); toast('Labels saved on this device'); } else toast('Your browser is blocking storage, so this was not saved.', true); };
  function paint() {
    saved = savedPanel(tool, reopen); paintItems(); const gs = h('p', { class: 'khint', hidden: !/EAN|UPC|ITF/.test(s.type) }, 'Selling through shops or marketplaces? The number has to be yours. Get it from ', h('a', { href: 'https://www.gs1.org/standards/get-barcodes', target: '_blank', rel: 'noopener' }, 'GS1'), '. We draw the barcode, but we cannot issue numbers.');
    const ck = (k, t) => h('label', { class: 'kcheck' }, bind(s, k, { type: 'checkbox' }, upd), h('span', {}, t));
    form.replaceChildren(group('Barcode', row(field('Type', bind(s, 'type', { tag: 'select', options: Object.entries(TYPES) }, () => { gs.hidden = !/EAN|UPC|ITF/.test(s.type); paintItems(); upd(); })), field('Currency', bind(biz, 'currency', { tag: 'select', options: CURS }, () => { saveBiz(); upd(); }))), gs), group('Products', box, h('span', { class: 'kbtns' }, btn('Add product', () => { s.items.push(it0()); paintItems(true); upd(); }), btn('Paste from Excel', () => pasteBox(box, 'Copy the code, name, price and quantity columns in Excel or Google Sheets, then paste here.', t => { const a = pasteRows(t, c => ({ c: c[0] || '', n: c[1] || '', p: c[2] ? String(num(c[2].replace(/[^\d.,-]/g, ''))) : '', q: String(num(c[3]) || 1) })).filter((i, k) => k || !/^(product |item )?(code|sku|barcode|upc|ean|gtin|codes|skus)( number| no\.?)?$/i.test(i.c.trim())); s.items = s.items.filter(i => i.c).concat(a); paintItems(); upd(); toast(`${a.length} products added`); }), 'kq'))),
      group('Labels', row(field('Label sheet', bind(s, 'lay', { tag: 'select', options: Object.entries(LAY).map(([k, v]) => [k, v[0]]) }, upd), null, 'w2'), field('Start at label number', bind(s, 'start', N({ min: '1', step: '1' }), upd), 'For a part-used sheet')), ck('showName', 'Show the product name'), ck('showPrice', 'Show the price'), ck('showBiz', 'Show my business name'), s.showBiz !== null && field('Business name', bind(biz, 'name', {}, () => { saveBiz(); upd(); }))), h('span', { class: 'kbtns kend' }, btn('Save', doSave, 'btn-dark')), saved);
  }
  paint();
  mount(form, [h('div', { class: 'kit-act' }, btn('Download labels (PDF)', busy(out), 'btn-red'), btn('One barcode as a picture', busy(one))), info, view], bar);
  upd();
}

/* ---------- QR codes ---------- */
function qrTool() {
  const tool = 'qr', blank = () => ({ kind: 'link', url: '', text: '', ssid: '', pass: '', sec: 'WPA', hid: false, mail: '', subj: '', body: '', tel: '', wa: '', msg: '', first: '', last: '', org: '', job: '', vtel: '', vmail: '', web: '', fg: '#111110', bg: '#FFFFFF', logo: false, cap: '', ec: 'M' });
  let s = Object.assign(blank(), store.get('draft:' + tool, {})), id = null, saved;
  const form = h('div'), view = h('div', { class: 'kit-view kqr' }), bar = mobileBar(), warn = h('p', { class: 'khint', role: 'status' }), inner = h('div', { class: 'kin' });
  const esc = t => String(t || '').replace(/([\\;,:"])/g, '\\$1'), vesc = t => String(t || '').replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n'), dig = t => String(t || '').replace(/[^\d+]/g, '');
  const KINDS = { link: ['Website link', () => { const u = s.url.trim(); return u && (/^[a-z][a-z0-9+.-]*:/i.test(u) ? u : 'https://' + u); }, () => [field('Link', bind(s, 'url', { type: 'url', placeholder: 'yourshop.com/menu', inputMode: 'url' }, upd))]],
    wifi: ['Wi-Fi login', () => s.ssid && `WIFI:T:${s.sec};S:${esc(s.ssid)};${s.sec !== 'nopass' ? `P:${esc(s.pass)};` : ''}${s.hid ? 'H:true;' : ''};`, () => [row(field('Network name', bind(s, 'ssid', {}, upd)), field('Password', bind(s, 'pass', { autocomplete: 'off' }, upd)), field('Security', bind(s, 'sec', { tag: 'select', options: [['WPA', 'WPA, WPA2 or WPA3'], ['WEP', 'WEP (old)'], ['nopass', 'No password']] }, upd))), h('label', { class: 'kcheck' }, bind(s, 'hid', { type: 'checkbox' }, upd), h('span', {}, 'The network is hidden')), h('p', { class: 'khint' }, 'Anyone who scans this can join, so use a guest network.')]],
    vcard: ['Contact card', () => (s.first || s.last || s.org) && ['BEGIN:VCARD', 'VERSION:3.0', `N:${vesc(s.last)};${vesc(s.first)};;;`, `FN:${vesc([s.first, s.last].filter(Boolean).join(' ') || s.org)}`, s.org && `ORG:${vesc(s.org)}`, s.job && `TITLE:${vesc(s.job)}`, s.vtel && `TEL;TYPE=CELL:${dig(s.vtel)}`, s.vmail && `EMAIL:${s.vmail.trim()}`, s.web && `URL:${/^https?:/i.test(s.web) ? s.web.trim() : 'https://' + s.web.trim()}`, 'END:VCARD'].filter(Boolean).join('\r\n'), () => [row(field('First name', bind(s, 'first', {}, upd)), field('Last name', bind(s, 'last', {}, upd))), row(field('Business', bind(s, 'org', {}, upd)), field('Job title', bind(s, 'job', {}, upd))), row(field('Phone', bind(s, 'vtel', { type: 'tel' }, upd)), field('Email', bind(s, 'vmail', { type: 'email' }, upd)), field('Website', bind(s, 'web', {}, upd)))]],
    wa: ['WhatsApp message', () => dig(s.wa).replace(/\D/g, '').length > 6 && `https://wa.me/${dig(s.wa).replace(/\D/g, '')}${s.msg ? '?text=' + encodeURIComponent(s.msg) : ''}`, () => [field('Phone number with country code', bind(s, 'wa', { type: 'tel', placeholder: '+44 7700 900123' }, upd), 'Leave out the first 0 of the local number'), field('Ready-typed message', bind(s, 'msg', { tag: 'textarea', rows: 2, placeholder: 'Optional' }, upd))]],
    tel: ['Phone call', () => dig(s.tel) && 'tel:' + dig(s.tel), () => [field('Phone number', bind(s, 'tel', { type: 'tel', placeholder: '+1 555 010 0100' }, upd))]],
    mail: ['Email', () => s.mail && `mailto:${s.mail.trim()}${s.subj || s.body ? '?' + [s.subj && 'subject=' + encodeURIComponent(s.subj), s.body && 'body=' + encodeURIComponent(s.body)].filter(Boolean).join('&') : ''}`, () => [row(field('Email address', bind(s, 'mail', { type: 'email' }, upd)), field('Subject', bind(s, 'subj', { placeholder: 'Optional' }, upd))), field('Message', bind(s, 'body', { tag: 'textarea', rows: 2, placeholder: 'Optional' }, upd))]],
    text: ['Plain text', () => s.text, () => [field('Text', bind(s, 'text', { tag: 'textarea', rows: 3 }, upd))]] };
  const lum = c => { const [r, g, b] = rgb(c).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const make = async () => { await load('kit/qr.js'); const t = KINDS[s.kind][1](); if (!t) return null; const Q = window.qrcode; Q.stringToBytes = x => Array.from(new TextEncoder().encode(x)); const q = Q(0, s.logo && biz.logo ? 'H' : s.ec); q.addData(t); q.make(); return q; };
  const svgOf = q => { const n = q.getModuleCount(), Z = 4, S = n + 2 * Z; let p = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) { let e = c; while (e < n && q.isDark(r, e)) e++; p += `M${c + Z} ${r + Z}h${e - c}v1h-${e - c}z`; c = e; } let lg = ''; if (s.logo && biz.logo) { const k = n * .2, a = biz.logo.w / biz.logo.h, w = a >= 1 ? k : k * a, hh = a >= 1 ? k / a : k, o = S / 2; lg = `<rect x="${o - w / 2 - .6}" y="${o - hh / 2 - .6}" width="${w + 1.2}" height="${hh + 1.2}" fill="${s.bg}"/><image href="${biz.logo.src}" x="${o - w / 2}" y="${o - hh / 2}" width="${w}" height="${hh}"/>`; } return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" shape-rendering="crispEdges" role="img" aria-label="Your QR code"><rect width="${S}" height="${S}" fill="${s.bg}"/><path d="${p}" fill="${s.fg}"/>${lg}</svg>`; };
  const upd = async () => {
    store.set('draft:' + tool, s); let q = null, err = ''; try { q = await make(); } catch { err = 'That is too much text for one QR code. Make it shorter.'; }
    const a = lum(s.fg), b = lum(s.bg), con = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    warn.textContent = err || (a > b ? 'Many phones cannot read a light code on a dark background. Swap the colours.' : con < 4 ? 'These colours are too close. Choose a darker code or a lighter background.' : q ? 'This code never expires. It holds your details itself, so it does not depend on us.' : 'Fill in the box to see your QR code.'); warn.classList.toggle('bad', !!err || a > b || con < 4);
    view.replaceChildren(h('div', { class: 'qrcard' }, q ? new DOMParser().parseFromString(svgOf(q), 'image/svg+xml').documentElement : h('div', { class: 'qrph' }, 'QR'), s.cap && h('b', { dir: 'auto' }, s.cap))); bar.set(q ? 'Your code is ready' : 'QR code');
  };
  const png = size => new Promise(async (ok, no) => { try { const q = await make(); if (!q) return ok(null); const im = new Image(), S = q.getModuleCount() + 8; im.onload = () => { const px = Math.ceil(size / S) * S, c = h('canvas'); c.width = c.height = px; const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.drawImage(im, 0, 0, px, px); ok(c); }; im.onerror = no; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgOf(q).replace('<svg ', `<svg width="${S * 40}" height="${S * 40}" `)); } catch (e) { no(e); } });
  const need = x => { if (!x) toast('Fill in the details first.', true); return x; };
  const fname = () => 'qr-code-' + (slug(s.cap || s.kind).toLowerCase());
  const poster = async () => { const c = need(await png(1600)); if (!c) return; if (s.cap && NEVER.test(s.cap + biz.name)) return toast('For this script, download the PNG and add the text in your own design.', true); const d = await newPdf({ format: biz.paper }), W = d.internal.pageSize.getWidth(), H = d.internal.pageSize.getHeight(), z = 120, y = 55; if (biz.logo) { const k = Math.min(60 / biz.logo.w, 24 / biz.logo.h); d.addImage(biz.logo.src, 'PNG', (W - biz.logo.w * k) / 2, 20, biz.logo.w * k, biz.logo.h * k); } else if (biz.name) { d.setFont('Inter', 'bold'); d.setFontSize(20); d.text(biz.name, W / 2, 34, { align: 'center' }); } d.addImage(c.toDataURL('image/png'), 'PNG', (W - z) / 2, y, z, z, undefined, 'FAST'); d.setFont('Inter', 'bold'); d.setFontSize(30); d.setTextColor(17, 17, 16); d.splitTextToSize(s.cap || 'Scan me', W - 40).slice(0, 4).forEach((l, i) => d.text(l, W / 2, y + z + 20 + i * 13, { align: 'center' })); if (biz.credit) { d.setFont('Inter', 'normal'); d.setFontSize(8); d.setTextColor(140, 140, 146); d.text(SITE, W / 2, H - 10, { align: 'center' }); } save(d.output('blob'), fname() + '-poster.pdf'); toast('Poster downloaded'); };
  const reopen = (d, nid) => { s = Object.assign(blank(), d); id = nid; paint(); upd(); };
  const paintInner = () => inner.replaceChildren(...KINDS[s.kind][2]());
  function paint() {
    saved = savedPanel(tool, reopen); paintInner(); const lb = h('label', { class: 'kcheck', hidden: !biz.logo }, bind(s, 'logo', { type: 'checkbox' }, upd), h('span', {}, 'Put my logo in the middle'));
    form.replaceChildren(group('What should it do?', h('div', { class: 'kchips' }, Object.entries(KINDS).map(([k, v]) => h('button', { type: 'button', class: 'chip' + (s.kind === k ? ' on' : ''), 'aria-pressed': s.kind === k, onclick: () => { s.kind = k; paint(); upd(); } }, v[0]))), inner), group('How it looks', row(field('Text under the code', bind(s, 'cap', { placeholder: 'Scan for our menu', maxLength: 60 }, upd), null, 'w2'), field('Code colour', bind(s, 'fg', { type: 'color' }, upd)), field('Background', bind(s, 'bg', { type: 'color' }, upd))), lb), bizPanel(() => { lb.hidden = !biz.logo; upd(); }, { taxId: false }),
      h('span', { class: 'kbtns kend' }, btn('Save', () => { id ||= uid(); if (keep({ id, tool, no: s.cap || KINDS[s.kind][0], to: '', sum: KINDS[s.kind][0], date: today(), data: structuredClone(s) })) { saved.paint(); toast('QR code saved on this device'); } }, 'btn-dark')), saved);
  }
  paint();
  mount(form, [h('div', { class: 'kit-act' }, btn('Download PNG', busy(async () => { const c = need(await png(1500)); if (c) { c.toBlob(b => save(b, fname() + '.png')); toast('Picture downloaded'); } }), 'btn-red'), btn('SVG for printers', busy(async () => { const q = need(await make()); if (q) save(new Blob([svgOf(q)], { type: 'image/svg+xml' }), fname() + '.svg'); })), btn('Poster (PDF)', busy(poster))), warn, view], bar);
  upd();
}

({ timesheet: timesheetTool, rota: rotaTool, prices: pricesTool, labels: labelsTool, qr: qrTool }[TOOL] || (() => docTool(TOOL)))();
})();
