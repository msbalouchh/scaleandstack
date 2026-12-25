// Scale & Stack static build: node build.mjs -> dist/
// Content: content/site.json, content/posts/*.md (JSON front matter, then "---", then Markdown).
import fs from 'node:fs';
import path from 'node:path';
import { KIT } from './content/kit.mjs';

const site = JSON.parse(fs.readFileSync('content/site.json', 'utf8'));
const OUT = 'dist';
const BUILD_DATE = process.env.BUILD_DATE || new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const secBy = Object.fromEntries(site.sections.map(s => [s.slug, s]));

// ---------- Markdown ----------
function inline(t) {
  const codes = [];
  return e(t)
    .replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, url) => {
      const ext = /^https?:/.test(url.replace(/&amp;/g, '&'));
      return `<a href="${url}"${ext ? ' rel="noopener" target="_blank"' : ''}>${txt}</a>`;
    })
    .replace(/\u0000(\d+)\u0000/g, (m, n) => `<code>${codes[n]}</code>`);
}
const slugify = t => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function markdown(src) {
  const lines = src.replace(/\r/g, '').split('\n');
  const out = [], toc = [];
  let i = 0, firstP = true, promptN = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{2,3}) (.+)/))) {
      const lvl = m[1].length, txt = inline(m[2]), id = slugify(m[2]);
      if (lvl === 2) toc.push({ id, txt: m[2] });
      out.push(`<h${lvl} class="h" id="${id}">${txt}</h${lvl}>`); i++; continue;
    }
    if (l.startsWith('```')) {
      const kind = l.slice(3).trim() || 'prompt', label = kind === 'formula' ? 'Formula' : 'Prompt';
      const body = []; i++;
      while (i < lines.length && !lines[i].startsWith('```')) body.push(lines[i++]);
      i++; promptN++;
      out.push(`<div class="prompt ${kind}"><span class="kk">${label}</span><pre id="prompt${promptN}">${e(body.join('\n'))}</pre><button type="button" class="btn copy" data-copy="#prompt${promptN}">Copy</button></div>`);
      continue;
    }
    if ((m = l.match(/^:::(\w+)\s*(.*)/))) {
      const kind = m[1], title = m[2], body = []; i++;
      while (i < lines.length && lines[i].trim() !== ':::') body.push(lines[i++]);
      i++;
      const inner = markdown(body.join('\n')).html;
      out.push(`<aside class="callout ${kind}">${title ? `<span class="k">${inline(title)}</span>` : ''}${inner}</aside>`);
      continue;
    }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = cells(rows[0]), body = rows.slice(2).map(cells);
      out.push(`<div class="tablewrap"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (l.startsWith('> ')) {
      const q = [];
      while (i < lines.length && lines[i].startsWith('> ')) q.push(lines[i++].slice(2));
      out.push(`<blockquote><p>${inline(q.join(' '))}</p></blockquote>`); continue;
    }
    if (/^- /.test(l)) {
      const items = [];
      while (i < lines.length && /^- /.test(lines[i])) items.push(lines[i++].slice(2));
      out.push(`<ul class="list">${items.map(x => `<li>${inline(x)}</li>`).join('')}</ul>`); continue;
    }
    if (/^\d+\. /.test(l)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ''));
      out.push(`<ol class="list">${items.map(x => `<li>${inline(x)}</li>`).join('')}</ol>`); continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |```|:::|\||> |- |\d+\. )/.test(lines[i])) para.push(lines[i++]);
    let html = inline(para.join(' '));
    if (firstP) { html = html.replace(/^([A-Za-z])/, '<span class="drop">$1</span>'); firstP = false; }
    out.push(`<p class="p">${html}</p>`);
  }
  return { html: out.join('\n'), toc };
}

// ---------- Posts ----------
const posts = fs.readdirSync('content/posts').filter(f => f.endsWith('.md')).map(f => {
  const raw = fs.readFileSync('content/posts/' + f, 'utf8');
  const cut = raw.indexOf('\n---\n');
  const meta = JSON.parse(raw.slice(0, cut));
  const body = raw.slice(cut + 5);
  const words = body.replace(/[#>*`|:\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  const { html, toc } = markdown(body);
  if (!secBy[meta.section]) throw new Error(`${f}: unknown section ${meta.section}`);
  for (const k of ['slug', 'title', 'description', 'section', 'date', 'image', 'imageAlt', 'imageCredit', 'sources']) if (!meta[k]) throw new Error(`${f}: missing ${k}`);
  if (meta.slug + '.md' !== f) throw new Error(`${f}: slug must match file name`);
  return { ...meta, html, toc, words, read: Math.max(3, Math.round(words / 220)) + ' min read', raw: body };
}).filter(p => p.date <= BUILD_DATE)
  .sort((a, b) => (b.date + (b.time || '')).localeCompare(a.date + (a.time || '')));
if (!posts.length) throw new Error('No live posts');
const bySlug = Object.fromEntries(posts.map(p => [p.slug, p]));

// internal link check
for (const p of posts) for (const m of p.raw.matchAll(/\]\(\/([a-z0-9-]+)\)/g)) {
  const t = m[1];
  if (!bySlug[t] && !secBy[t] && !['about', 'contact', 'editorial-policy', 'privacy', 'tools', 'business-kit', ...KIT.map(k => k.slug)].includes(t)) throw new Error(`${p.slug}: broken internal link /${t}`);
}

// ---------- helpers ----------
const href = slug => slug === '' ? '/' : '/' + slug;
// Internal links use clean addresses (/slug). vercel.json has cleanUrls, so a slug.html link would be redirected.
const fixLinks = html => html.replace(/href="([a-z0-9-]+)\.html(#[^"]*)?"/g, (m, s, h) => `href="${s === 'index' ? '/' : '/' + s}${h || ''}"`);
const img = (p, w, eager, cls = '') => {
  const u = p.image;
  return `<img class="${cls}" src="${u}?auto=format&fit=crop&w=${w}&q=70" srcset="${u}?auto=format&fit=crop&w=${Math.round(w / 2)}&q=70 ${Math.round(w / 2)}w, ${u}?auto=format&fit=crop&w=${w}&q=70 ${w}w, ${u}?auto=format&fit=crop&w=${w * 2}&q=60 ${w * 2}w" sizes="(max-width: 900px) 100vw, ${w}px" alt="${e(p.imageAlt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="${w}" height="${Math.round(w * 2 / 3)}">`;
};
const isNew = p => (new Date(BUILD_DATE) - new Date(p.date)) / 864e5 <= 2;
const newTag = p => isNew(p) ? '<b class="newtag">New</b>' : '';
const fmt = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const mark = (n, dark) => `<svg width="${n}" height="${n}" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="6" fill="${dark ? '#FBFAF7' : '#111110'}"/><rect x="12" y="40" width="22" height="9" fill="${dark ? '#111110' : '#FBFAF7'}"/><rect x="19" y="27.5" width="24" height="9" fill="${dark ? '#111110' : '#FBFAF7'}"/><rect x="26" y="15" width="26" height="9" fill="#C2340F"/></svg>`;
const wm = () => `<span class="wm">Scale<em>&amp;</em>Stack</span>`;
const svgSearch = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
const svgMenu = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
const svgX = c => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
const liveSections = site.sections.filter(s => posts.some(p => p.section === s.slug));
const AUTHOR = site.author;

function head({ title, desc, canonical, image, type = 'website', schema = [], hero }) {
  const url = `${site.url}/${canonical}`;
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}">${site.prelaunch ? '\n<meta name="robots" content="noindex,nofollow">' : '\n<meta name="robots" content="index,follow,max-image-preview:large">'}
<link rel="canonical" href="${url}"><meta property="og:site_name" content="${e(site.name)}"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="${type}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${image || posts[0].image}?auto=format&fit=crop&w=1200&h=630&q=70"><meta name="twitter:card" content="summary_large_image">
<meta name="msvalidate.01" content="D9CB40E837AEFCDFA792D2C12A683DAE"><meta name="theme-color" content="#111110"><link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="alternate" type="application/rss+xml" title="${e(site.name)}" href="rss.xml">
<link rel="preload" href="fonts/newsreader-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="fonts/inter-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">${hero ? `<link rel="preload" as="image" href="${hero}?auto=format&fit=crop&w=1400&q=70" imagesrcset="${hero}?auto=format&fit=crop&w=700&q=70 700w, ${hero}?auto=format&fit=crop&w=1400&q=70 1400w, ${hero}?auto=format&fit=crop&w=2800&q=60 2800w" imagesizes="(max-width: 900px) 100vw, 1400px" fetchpriority="high">` : ''}<link rel="stylesheet" href="styles.css">
${site.adsense ? `<script>(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1</script><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsense}" crossorigin="anonymous"></script>` : ''}
${schema.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('')}
</head><body id="top">`;
}
const overlays = () => `
<div class="search" id="search" role="dialog" aria-modal="true" aria-label="Search ${e(site.name)}"><div class="box">
<div style="display:flex;justify-content:space-between;align-items:center"><span class="k">Search</span><button type="button" class="iconbtn" data-close-search aria-label="Close search">${svgX('#111110')}</button></div>
<label for="q" class="sr">Search articles</label><input id="q" type="search" placeholder="Try excel, adsense, security…" autocomplete="off">
<span class="meta" id="resultLabel" role="status">Latest articles</span><div class="res" id="results"></div></div></div>
<div class="drawer" id="drawer"><div class="panel" role="dialog" aria-modal="true" aria-label="Menu">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span class="brand">${mark(26, true)}${wm()}</span><button type="button" class="iconbtn" data-close-menu aria-label="Close menu">${svgX('#FBFAF7')}</button></div>
<a href="#" data-open-search>Search<span aria-hidden="true">→</span></a><a href="index.html">Home<span aria-hidden="true">→</span></a><a href="latest.html">Latest<span aria-hidden="true">→</span></a><a href="tools.html">Free tools<span aria-hidden="true">→</span></a>
${liveSections.map(s => `<a href="${href(s.slug)}">${e(s.name)}<span aria-hidden="true">→</span></a>`).join('')}</div></div>`;
const bar = active => `<header class="bar"><div class="wrap">
<button type="button" class="iconbtn menu-btn" data-open-menu aria-label="Open menu">${svgMenu}</button>
<a href="index.html" class="brand" aria-label="${e(site.name)} home">${mark(30)}${wm()}</a>
<nav aria-label="Sections"><a href="latest.html"${active === 'latest' ? ' class="on" aria-current="page"' : ''} class="latestlink">Latest</a>${liveSections.slice(0, 5).map(s => `<a href="${href(s.slug)}"${s.slug === active ? ' class="on" aria-current="page"' : ''}>${e(s.short)}</a>`).join('')}<details class="moremenu"><summary${liveSections.slice(5).some(s => s.slug === active) ? ' class="on"' : ''}>More</summary><div class="mm">${liveSections.slice(5).map(s => `<a href="${href(s.slug)}"${s.slug === active ? ' aria-current="page"' : ''}>${e(s.name)}</a>`).join('')}</div></details><a href="tools.html" class="toolslink${active === 'tools' ? ' on' : ''}"${active === 'tools' ? ' aria-current="page"' : ''}>Free tools</a></nav>
<button type="button" class="iconbtn" data-open-search aria-label="Search">${svgSearch}</button>
</div></header>`;
const footer = () => {
  const half = Math.ceil(liveSections.length / 2);
  return `<footer><div class="wrap fgrid">
<div><span class="brand">${mark(34, true)}${wm()}</span><span style="font:400 14px/1.5 var(--sans)">${e(site.about)}</span></div>
<div><span class="k">Sections</span>${liveSections.slice(0, half).map(s => `<a href="${href(s.slug)}">${e(s.name)}</a>`).join('')}</div>
<div><span class="k">More</span>${liveSections.slice(half).map(s => `<a href="${href(s.slug)}">${e(s.name)}</a>`).join('')}</div>
<div><span class="k">About</span><a href="about.html">About us</a><a href="editorial-policy.html">Editorial policy and how we test</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy policy</a><a href="cookies.html">Cookie policy</a><a href="cookies.html" data-cookie-settings>Cookie settings</a><a href="rss.xml">RSS feed</a><a href="brand.html">Logo and brand</a></div>
</div><div class="wrap fbase"><span>© ${BUILD_DATE.slice(0, 4)} ${e(site.name)}. General information only, not professional advice. We may earn from ads and some links; it never changes what we recommend.</span><a href="#top">Back to top ↑</a></div></footer>
${overlays()}<script src="main.js" defer></script><script src="cookies.js" defer data-mode="${site.adsense ? 'choice' : 'notice'}" data-policy="cookies.html" data-bg="var(--paper)" data-ink="var(--ink)" data-line="var(--line)"></script><script defer src="/_vercel/insights/script.js"></script></body></html>`;
};
const write = (name, html) => fs.writeFileSync(path.join(OUT, name), html);
const kicker = p => `${secBy[p.section].short}${p.kicker ? ' · ' + p.kicker : ''}`;
const card = (p, { big, imgW = 600, dek = true, imgShow = true } = {}) => `<a class="card ${big ? 'big' : ''}" href="${href(p.slug)}">${imgShow ? `<span class="pic ph">${img(p, imgW)}</span>` : ''}<span class="k">${e(kicker(p))}</span><span class="h">${e(p.title)}</span>${dek ? `<span class="dek">${e(p.description)}</span>` : ''}<span class="meta">${newTag(p)}${fmt(p.date)} · ${p.read}</span></a>`;

// ---------- output ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
fs.cpSync('static', OUT, { recursive: true });

// HOME
{
  const lead = posts.find(p => p.lead) || posts[0];
  const rest = posts.filter(p => p !== lead);
  const latest = rest.slice(0, 5);
  const fresh = rest.slice(0, 3);
  const quick = posts.filter(p => p.quick && p !== lead).concat(posts.filter(p => !p.quick && p.section === 'fix-it' && p !== lead)).filter(p => !fresh.includes(p)).slice(0, 5);
  const multi = [], single = [];
  for (const s of liveSections) {
    const ps = posts.filter(p => p.section === s.slug && p !== lead);
    if (ps.length >= 2) multi.push([s, ps]); else if (ps.length === 1) single.push([s, ps[0]]);
  }
  const blocks = multi.map(([s, ps]) => `<section class="block" id="sec-${s.slug}"><div class="sechead"><h2 class="h"><a href="${href(s.slug)}">${e(s.name)}</a></h2><span style="display:flex;gap:18px;align-items:baseline;flex-wrap:wrap"><span class="meta">${e(s.sub)}</span><a href="${href(s.slug)}" class="more">See all <span class="arr" aria-hidden="true">→</span></a></span></div>
<div class="three">${card(ps[0])}${ps.slice(1, 3).map(p => card(p, { imgShow: false }).replace('class="card ', 'class="card sub ')).join('')}</div></section>`).join('')
  + (single.length ? `<section class="block"><div class="sechead"><h2 class="h">Across the magazine</h2><span class="meta">One essential guide from each section</span></div>
<div class="secgrid">${single.map(([s, p]) => `<div class="secitem"><a href="${href(s.slug)}" class="secname">${e(s.name)} <span class="arr" aria-hidden="true">→</span></a>${card(p)}</div>`).join('')}</div></section>` : '');
  const html = head({ title: site.homeTitle || `${site.name}: ${site.tagline}`, desc: site.homeDescription || site.description, canonical: '', schema: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url + '/', description: site.description }, { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url + '/', logo: site.url + '/logo-mark.svg' }] }) + `
<div class="util"><div class="wrap"><span class="meta" data-clock>${new Date(BUILD_DATE + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span><nav><a href="about.html" class="meta">About</a><a href="editorial-policy.html" class="meta">How we test</a></nav></div></div>
<header class="wrap mast"><a href="index.html" aria-label="${e(site.name)} home"><h1 style="margin:0;display:flex;align-items:center;gap:14px">${mark(46)}${wm()}</h1></a><p class="brandline"><i></i>Est. 2026 · Independent · Tested<i></i></p><p class="tag">${e(site.tagline)}</p><hr></header>
<nav class="secnav" aria-label="Sections"><div class="wrap"><button type="button" class="iconbtn menu-btn" data-open-menu aria-label="Open menu">${svgMenu}</button><a href="latest.html" class="latestlink">Latest</a>${liveSections.map(s => `<a href="${href(s.slug)}">${e(s.short)}</a>`).join('')}<a href="tools.html" class="toolslink">Free tools</a><button type="button" class="iconbtn" data-open-search aria-label="Search">${svgSearch}</button></div></nav>
<main class="wrap">
<section class="lead"><article class="card"><a href="${href(lead.slug)}" class="pic hero-art" tabindex="-1" aria-hidden="true">${img(lead, 1200, true)}</a>
<span class="k">${e(kicker(lead))}</span><h2 class="h" style="font-size:clamp(32px,4vw,52px);line-height:1.04;letter-spacing:-.02em"><a href="${href(lead.slug)}">${e(lead.title)}</a></h2><p class="dek" style="font-size:18px">${e(lead.standfirst || lead.description)}</p><span class="meta">By ${e(AUTHOR.name)} · ${lead.read} · ${fmt(lead.updated || lead.date)}</span>
<div class="justin"><span class="k">Just published</span><div class="jgrid">${rest.slice(0, 3).map(p => card(p, { dek: false, imgW: 400 })).join('')}</div></div></article>
<aside class="top"><div class="toolbox"><a class="toolpromo" href="ai-prompts.html"><span class="k">Free tool</span><span class="h">AI prompt library</span><span class="dek">Copy-ready prompts for your job. Paste into ChatGPT, Claude, Gemini or Copilot.</span><span class="more">Browse prompts <span class="arr" aria-hidden="true">→</span></span></a>
<div class="toollinks"><a href="business-kit.html">Business kit: 9 free generators</a><a href="invoice-generator.html">Invoice generator</a><a href="excel-formula-finder.html">Excel formula finder</a><a href="templates.html">Free templates</a><a href="freelance-rate-calculator.html">Freelance rate calculator</a></div></div>
<div class="sechead"><h2 class="h" style="font-size:22px">Quick fixes</h2><a class="more" href="fix-it.html">All fixes <span class="arr" aria-hidden="true">→</span></a></div>
<div class="toplist">${quick.map((p, i) => `<a class="card" href="${href(p.slug)}"><span class="n">${i + 1}</span><span class="t"><span class="k">${e(secBy[p.section].short)}</span><span class="h">${e(p.title)}</span><span class="meta">${p.read}</span></span></a>`).join('')}</div></aside></section>
<section class="block latestblock" id="latest"><div class="sechead"><h2 class="h"><a href="latest.html">More new posts</a></h2><span style="display:flex;gap:18px;align-items:baseline;flex-wrap:wrap"><span class="meta">New guides every day, newest first</span><a href="latest.html" class="more">See all <span class="arr" aria-hidden="true">→</span></a></span></div>
<div class="grid4">${rest.slice(3, 11).map(p => card(p, { dek: false })).join('')}</div></section>

${blocks}
</main>` + footer();
  write('index.html', fixLinks(html));
}

// ARTICLES
// "Read next": guides this post links to come first, then guides that link back, then shared topic words and category.
// Ties go to the guide shown least often so far, so older guides get links too.
const relShown = {};
const relWords = (p) => new Set(`${p.title} ${p.kicker || ""}`.toLowerCase().match(/[a-z]{4,}/g) || []);
const REL_STOP = new Set(["cost", "costs", "your", "what", "with", "from", "does", "much", "guide", "2026", "2027", "that", "this", "need", "explained", "electric", "best"]);
const relLinks = (a, b) => a.raw.includes(`](/${b.slug})`);
function relatedTo(p, all) {
  const w = relWords(p);
  const top = all.filter((x) => x.slug !== p.slug).map((x) => {
    let shared = 0;
    for (const k of relWords(x)) if (w.has(k) && !REL_STOP.has(k)) shared++;
    return { x, s: (relLinks(p, x) ? 5 : 0) + (relLinks(x, p) ? 3 : 0) + Math.min(shared, 4) + (x.section === p.section ? 2 : 0) - Math.min(relShown[x.slug] || 0, 6) * 0.5 };
  }).sort((a, b) => b.s - a.s).slice(0, 3).map((o) => o.x);
  for (const x of top) relShown[x.slug] = (relShown[x.slug] || 0) + 1;
  return top;
}

for (const p of posts) {
  const sec = secBy[p.section];
  const related = relatedTo(p, posts);
  const url = `${site.url}/${p.slug}`;
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.description, image: [p.image + '?auto=format&fit=crop&w=1200&q=70'], datePublished: p.date, dateModified: p.updated || p.date, author: { '@type': 'Person', name: AUTHOR.name, url: site.url + '/about' }, publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: site.url + '/logo-mark.svg' } }, mainEntityOfPage: url },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site.url + '/' }, { '@type': 'ListItem', position: 2, name: sec.name, item: `${site.url}/${sec.slug}` }, { '@type': 'ListItem', position: 3, name: p.title, item: url }] }
  ];
  if (p.faq?.length) schema.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  const t = p.seoTitle || p.title;
  // Google shows about 60 characters, so long titles go without the site name
  const html = head({ title: (t + ' | ' + site.name).length <= 62 ? `${t} | ${site.name}` : t, desc: p.description, canonical: p.slug, image: p.image, type: 'article', schema, hero: p.image }) + `<div class="progress" aria-hidden="true"></div>${bar(p.section)}
<div class="wrap"><nav class="crumbs meta" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="${href(sec.slug)}">${e(sec.name)}</a></nav>
<div class="ahead"><span class="k">${e(kicker(p))}</span><h1 class="h">${e(p.title)}</h1><p class="standfirst">${e(p.standfirst || p.description)}</p>
<div class="byline"><span class="avatar" aria-hidden="true">${e(AUTHOR.initials)}</span><span style="display:flex;flex-direction:column;gap:3px"><a href="about.html" style="font:600 14px/1 var(--sans)">By ${e(AUTHOR.name)}</a><span class="meta">${e(AUTHOR.role)}</span></span><span class="meta" style="margin-left:auto">${p.updated ? 'Updated' : 'Published'} ${fmt(p.updated || p.date)} · ${p.read}</span><span class="badge">Checked against official sources</span></div>
<div class="tools"><button type="button" class="btn" data-save aria-pressed="false"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="none"/></svg><span>Save</span></button><button type="button" class="btn" data-share>Share</button>${(() => { const m = p.raw.match(/\(\/?files\/([\w.-]+\.xlsx)\)/); return m ? `<a class="btn dlmain" href="files/${m[1]}" download>Download the .xlsx (free)</a>` : ''; })()}</div></div>
<figure class="figure">${img(p, 1400, true)}<figcaption class="meta">Photo: <a href="${e(p.imageCredit)}" rel="noopener" target="_blank">Unsplash</a></figcaption></figure>
<div class="acols"><article class="body">
${p.takeaways?.length ? `<div class="takeaways"><span class="k" style="color:var(--ink)">Key takeaways</span><ul>${p.takeaways.map(t => `<li>${inline(t)}</li>`).join('')}</ul></div>` : ''}
${p.html}
${p.faq?.length ? `<h2 class="h" id="faq">Frequently asked questions</h2><div class="faq">${p.faq.map((f, i) => `<details${i ? '' : ' open'}><summary>${e(f.q)}</summary><p>${inline(f.a)}</p></details>`).join('')}</div>` : ''}
<div class="vote"><span>Was this guide useful?</span><button type="button" class="btn" data-vote="yes">Yes</button><button type="button" class="btn" data-vote="no">Not really</button><a class="btn" href="https://www.google.com/preferences/favorites?q=scaleandstack.com" target="_blank" rel="noopener">Add to favorites on Google</a></div>
<div class="sources"><strong style="color:var(--ink)">Sources</strong> (checked ${fmt(p.checked || p.updated || p.date)}): ${p.sources.map(s => `<a href="${e(s.url)}" rel="noopener" target="_blank">${e(s.name)}</a>`).join(' · ')}. <a href="editorial-policy.html">How we check facts</a>.</div>
<div class="author"><span class="avatar" aria-hidden="true">${e(AUTHOR.initials)}</span><div style="display:flex;flex-direction:column;gap:6px"><span style="font:700 16px/1 var(--sans)">${e(AUTHOR.name)}</span><span style="font:400 15px/1.55 var(--sans);color:var(--body)">${e(AUTHOR.bio)}</span></div></div>
</article>
<aside class="side">${p.toc.length > 1 ? `<nav aria-label="In this guide"><span class="k" style="color:var(--ink)">In this guide</span>${p.toc.map(t => `<a href="#${t.id}">${inline(t.txt)}</a>`).join('')}${p.faq?.length ? '<a href="#faq">Frequently asked questions</a>' : ''}</nav>` : ''}
<div class="rn"><span class="k" style="color:var(--ink)">Read next</span>${related.map(r => `<a href="${href(r.slug)}" class="rncard"><span class="pic ph">${img(r, 300)}</span><span>${e(r.title)}</span></a>`).join('')}</div></aside></div></div>` + footer();
  write(p.slug + '.html', fixLinks(html));
}

// SECTIONS
for (const s of liveSections) {
  const ps = posts.filter(p => p.section === s.slug);
  const [feat, ...more] = ps;
  const jobs = s.slug === 'ai-at-work' ? [...new Set(ps.map(p => p.job).filter(Boolean))] : [];
  const others = posts.filter(p => p.section !== s.slug).slice(0, 4);
  const html = head({ title: s.seoTitle || `${s.name} | ${site.name}`, desc: s.seoDescription || s.dek, canonical: s.slug, image: feat.image, schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: s.name, description: s.dek, url: `${site.url}/${s.slug}` }] }) + bar(s.slug) + `
<section class="shero"><div class="wrap"><div style="display:flex;flex-direction:column;gap:16px"><span class="k" style="color:var(--peach)">Section</span><h1>${e(s.name)}</h1><p>${e(s.dek)}</p></div>
${jobs.length > 1 ? `<div style="display:flex;flex-direction:column;gap:12px"><span class="k" style="color:#B9B5AC">Find guides for your job</span><div class="chips"><button type="button" class="chip on" data-job="all" aria-pressed="true">All jobs</button>${jobs.map(j => `<button type="button" class="chip" data-job="${e(j)}" aria-pressed="false">${e(j)}</button>`).join('')}</div></div>` : `<span class="meta" style="color:#B9B5AC">${ps.length} ${ps.length === 1 ? 'guide' : 'guides'} · updated ${fmt(ps[0].updated || ps[0].date)}</span>`}</div></section>
<main class="wrap" style="padding-top:48px">
${s.guide ? `<div class="sguide">${s.guide.map(g => `<p>${g}</p>`).join('')}</div>` : ''}
<a class="card wide" href="${href(feat.slug)}"><span class="pic ph">${img(feat, 800, true)}</span><span class="txt"><span class="k">${e(feat.kicker || 'Latest')}</span><span class="h">${e(feat.title)}</span><span class="dek">${e(feat.description)}</span><span class="meta">${feat.read} · ${fmt(feat.updated || feat.date)}</span></span></a>
${more.length ? `<div class="sechead" style="margin-top:56px"><h2 class="h" style="font-size:34px" data-gridtitle data-default="More in ${e(s.name)}">More in ${e(s.name)}</h2><span class="meta" role="status" data-count></span></div>
<div class="grid4" data-grid>${more.map(p => card(p, { dek: false }).replace('class="card ', `data-job="${e(p.job || '')}" class="card `)).join('')}</div><div class="center"><button type="button" class="btn" data-more style="min-height:48px;padding:0 28px;font-weight:700">Load more guides</button></div>` : `<p class="dek" style="margin-top:28px">More ${e(s.name)} guides are on the way. New articles are added every day.</p>`}
<div class="sechead" style="margin-top:64px"><h2 class="h" style="font-size:28px">From other sections</h2></div>
<div class="grid4">${others.map(p => card(p, { dek: false })).join('')}</div>
</main>` + footer();
  write(s.slug + '.html', fixLinks(html));
}

// LATEST: every post, newest first, grouped by day
{
  const days = [];
  for (const p of posts) { const d = days.find(x => x.d === p.date); d ? d.ps.push(p) : days.push({ d: p.date, ps: [p] }); }
  const long = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const html = head({ title: `Latest posts | ${site.name}`, desc: `Every new ${site.name} guide, newest first: AI, Excel and Sheets, fixes, marketing, earning online, business and security. New posts every day.`, canonical: 'latest', schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Latest posts', url: `${site.url}/latest` }] }) + bar('latest') + `
<section class="shero"><div class="wrap"><div style="display:flex;flex-direction:column;gap:16px"><span class="k" style="color:var(--peach)">Newest first</span><h1>Latest posts</h1><p>Every guide we publish, with the newest at the top. New posts are added every day.</p></div><span class="meta" style="color:#B9B5AC">${posts.length} guides · last updated ${fmt(posts[0].date)}</span></div></section>
<main class="wrap" style="padding-top:40px">${days.map(x => `<section class="block dayblock"><div class="sechead"><h2 class="h" style="font-size:26px">${long(x.d)}</h2><span class="meta">${x.ps.length} ${x.ps.length === 1 ? 'post' : 'posts'}</span></div><div class="grid4">${x.ps.map(p => card(p, { dek: false })).join('')}</div></section>`).join('')}</main>` + footer();
  write('latest.html', fixLinks(html));
}

// STATIC PAGES
function page(slug, title, desc, bodyMd) {
  const { html } = markdown(bodyMd);
  write(slug + '.html', fixLinks(head({ title: `${title} | ${site.name}`, desc, canonical: slug }) + bar('') + `<main class="wrap" style="padding-top:48px"><div class="ahead"><h1 class="h">${e(title)}</h1></div><div class="acols" style="margin-top:28px"><article class="body page">${html.replace('<span class="drop">', '<span>')}</article></div></main>` + footer()));
}
for (const f of fs.readdirSync('content/pages')) {
  const raw = fs.readFileSync('content/pages/' + f, 'utf8');
  const cut = raw.indexOf('\n---\n');
  const m = JSON.parse(raw.slice(0, cut));
  page(f.replace('.md', ''), m.title, m.description, raw.slice(cut + 5));
}
write('404.html', fixLinks(head({ title: `Page not found | ${site.name}`, desc: 'Page not found', canonical: '404' }) + bar('') + `<main class="wrap" style="padding:80px 32px"><span class="k">Error 404</span><h1 class="h" style="font-size:56px;margin:12px 0">That page is not here.</h1><p class="dek">It may have moved. Try the search, or start from the <a href="/" style="color:var(--red);text-decoration:underline">homepage</a>.</p></main>` + footer()).replace(/(href|src)="(?!https?:|#|\/)([^"]+)"/g, '$1="/$2"'));

// FREE TOOLS
{
  const cal = bySlug['excel-calendar-2027'];
  const toolCards = [
    ['business-kit.html', '9 generators', 'Business kit', 'Invoices, quotes, receipts, timesheets, schedules, barcodes, QR codes and price lists. Your details are filled in once.'],
    ['ai-prompts.html', 'Library', 'AI prompt library', 'Ready-to-copy AI prompts sorted by job: teachers, shop owners, recruiters, freelancers and more.'],
    ['excel-formula-finder.html', 'Finder', 'Excel formula finder', 'Type what you want to do and get the formula, tested, with a plain explanation.'],
    ['templates.html', 'Downloads', 'Free templates', 'Invoice, budget, task tracker, 2027 calendar and more for Excel and Google Sheets.'],
    ['freelance-rate-calculator.html', 'Calculator', 'Freelance rate calculator', 'Turn the yearly income you want into an hourly rate, a day rate and a monthly retainer. Works in any currency.'],
  ];
  write('tools.html', fixLinks(head({ title: `Free tools | ${site.name}`, desc: 'Free calculators, templates and downloads from Scale & Stack. No sign-up.', canonical: 'tools' }) + bar('tools') + `<main class="wrap" style="padding-top:48px"><div class="ahead"><span class="k">No sign-up, free forever</span><h1 class="h">Free tools</h1><p class="standfirst">Calculators and templates that do the maths for you.</p></div>
<div class="toolgrid">${toolCards.map(([u, k, h, d]) => `<a class="card toolcard" href="${u}"><span class="k">${k}</span><span class="h">${e(h)}</span><span class="dek">${e(d)}</span><span class="more">Open <span class="arr" aria-hidden="true">→</span></span></a>`).join('')}</div></main>` + footer()));
  const curs = [['USD', '$'], ['GBP', '£'], ['EUR', '€'], ['INR', '₹'], ['PKR', 'Rs '], ['NGN', '₦'], ['CAD', 'CA$'], ['AUD', 'A$'], ['AED', 'AED '], ['PHP', '₱']];
  const field = (id, label, val, hint, extra = '') => `<label>${label}<input id="${id}" type="number" inputmode="decimal" min="0" value="${val}"${extra}>${hint ? `<small>${hint}</small>` : ''}</label>`;
  const faq = [
    ['How do I calculate my freelance hourly rate?', 'Add the income you want to keep to your yearly business costs, allow for tax, then divide by the hours you can actually bill in a year. Billable hours are usually far fewer than the hours you work, because admin, sales and time off are unpaid.'],
    ['What is a day rate?', 'A day rate is your hourly rate multiplied by the billable hours in one working day. Many clients prefer it because it is simpler to budget.'],
    ['Which tax rate should I enter?', 'Use your own estimate of the share of profit you pay in income tax and social contributions. Rules differ by country, so check your tax office or an accountant.'],
  ];
  const ldApp = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Freelance rate calculator', applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0' }, url: site.url + '/freelance-rate-calculator' };
  const ldFaq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  write('freelance-rate-calculator.html', fixLinks(head({ title: `Freelance rate calculator: hourly and day rate | ${site.name}`, desc: 'Free freelance rate calculator: turn the income you want into an hourly rate, day rate and monthly retainer, in any currency. No sign-up.', canonical: 'freelance-rate-calculator', schema: [ldApp, ldFaq] }) + bar('tools') + `<main class="wrap" style="padding-top:40px">
<nav class="crumbs meta" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="tools.html">Free tools</a></nav>
<div class="ahead"><span class="k">Free tool</span><h1 class="h">Freelance rate calculator</h1><p class="standfirst">Find the hourly and day rate you need to charge to earn the income you want, after costs, tax and time off.</p></div>
<div class="calc" id="calc"><div class="calc-in">
<label>Currency<select id="cur">${curs.map(([c]) => `<option>${c}</option>`).join('')}</select></label>
${field('inc', 'Income you want to keep each year <span class="cur">(USD)</span>', 40000, 'After tax and business costs')}
${field('cost', 'Business costs each year <span class="cur">(USD)</span>', 3000, 'Software, equipment, insurance, accountant, internet')}
${field('tax', 'Tax and social contributions (%)', 25, 'Your own estimate of the share of profit you pay', ' max="90" step="1"')}
${field('off', 'Weeks off each year', 6, 'Holidays, public holidays and sick days', ' max="51" step="1"')}
${field('hrs', 'Billable hours a week', 25, 'Hours you can actually charge for, not admin or sales', ' max="80" step="1"')}
${field('day', 'Hours in a working day', 7, 'Used for the day rate', ' max="24" step="0.5"')}
</div><div class="calc-out" aria-live="polite">
<span class="k">Charge at least</span><p class="big"><span id="o-h">0</span><small> an hour</small></p>
<dl class="res"><div><dt>Day rate</dt><dd id="o-d">0</dd></div><div><dt>Monthly revenue needed</dt><dd id="o-m">0</dd></div><div><dt>Yearly revenue needed</dt><dd id="o-y">0</dd></div><div><dt>Billable hours a year</dt><dd id="o-b">0</dd></div></dl>
<p class="meta" id="o-note"></p><div class="calc-more"><button type="button" class="btn" id="o-copy">Copy my rates</button><a href="${bySlug['how-to-raise-prices'] ? href('how-to-raise-prices') : 'tools.html'}">${bySlug['how-to-raise-prices'] ? 'Next: how to raise your prices' : 'More free tools'} <span class="arr" aria-hidden="true">→</span></a></div></div></div><div class="calc-sticky" aria-hidden="true"><span id="s-h"></span><span id="s-d"></span></div>
<div class="acols" style="margin-top:8px"><article class="body page">
<h2 class="h">How the calculator works</h2>
<p>It starts from the money you want to keep. Tax is worked out on profit, so it divides that figure by (1 minus your tax rate), adds your yearly costs to get the revenue you need, then divides by your billable hours: weeks worked × billable hours a week.</p>
<table><thead><tr><th>Step</th><th>Formula</th></tr></thead><tbody>
<tr><td>Profit before tax</td><td>Income you want ÷ (1 − tax rate)</td></tr>
<tr><td>Revenue needed</td><td>Profit before tax + business costs</td></tr>
<tr><td>Billable hours</td><td>(52 − weeks off) × billable hours a week</td></tr>
<tr><td>Hourly rate</td><td>Revenue needed ÷ billable hours</td></tr>
<tr><td>Day rate</td><td>Hourly rate × hours in a working day</td></tr>
</tbody></table>
<p>Most freelancers can bill far fewer hours than they work. If you are unsure, start with 20 to 25 billable hours a week and adjust once you have a few months of real numbers. This is a planning tool, not tax or financial advice.</p>
<h2 class="h" id="faq">Frequently asked questions</h2><div class="faq">${faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</div>
</article></div></main>
<script>{const C=${JSON.stringify(Object.fromEntries(curs))},$=i=>document.getElementById(i);
function run(){document.querySelectorAll('.cur').forEach(x=>x.textContent='('+$('cur').value+')');const s=C[$('cur').value],n=i=>Math.max(0,parseFloat($(i).value)||0),t=Math.min(n('tax'),90)/100,wk=Math.max(0,52-Math.min(n('off'),52)),bh=wk*n('hrs');
const f=x=>s+Math.round(x).toLocaleString('en-US');const prof=n('inc')/(1-t),rev=prof+n('cost');
if(!bh){$('o-h').textContent='–';['o-d','o-m','o-y'].forEach(i=>$(i).textContent='–');$('o-b').textContent='0';$('o-note').textContent='Add some billable hours and working weeks to see a rate.';return}
const h=rev/bh;$('o-h').textContent=s+(h<100?h.toFixed(2):Math.round(h).toLocaleString('en-US'));$('o-d').textContent=f(h*n('day'));$('o-m').textContent=f(rev/12);$('o-y').textContent=f(rev);$('o-b').textContent=Math.round(bh).toLocaleString('en-US');
$('s-h').textContent=$('o-h').textContent+'/hr';$('s-d').textContent=$('o-d').textContent+'/day';$('o-note').textContent='Based on '+wk+' working weeks and '+n('hrs')+' billable hours a week. Tax rules differ by country, so check yours.'}
document.querySelectorAll('#calc input,#calc select').forEach(x=>x.addEventListener('input',run));
$('o-copy').addEventListener('click',()=>{const t='Hourly: '+$('o-h').textContent+' | Day: '+$('o-d').textContent+' | Monthly revenue: '+$('o-m').textContent;try{navigator.clipboard.writeText(t)}catch(x){}$('o-copy').textContent='Copied';setTimeout(()=>$('o-copy').textContent='Copy my rates',1600)});run()}</script>` + footer()));
}

// PROMPT LIBRARY, FORMULA FINDER, TEMPLATES
{
  const toolHead = (slug, title, desc, kicker, h1, lead, schema = []) => head({ title: `${title} | ${site.name}`, desc, canonical: slug, schema }) + bar('tools') + `<main class="wrap">
<nav class="crumbs meta" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="tools.html">Free tools</a></nav>
<div class="ahead"><span class="k">${kicker}</span><h1 class="h">${h1}</h1><p class="standfirst">${lead}</p></div>`;
  const pickBlocks = (kind) => posts.flatMap(p => [...p.raw.matchAll(new RegExp('```' + kind + '\\n([\\s\\S]*?)\\n```', 'g'))].map(m => ({ text: m[1].trim(), post: p })));
  // prompts
  const lib = JSON.parse(fs.readFileSync('content/prompts.json', 'utf8'));
  const fromPosts = pickBlocks('prompt').map(({ text, post }) => ({ job: 'From our guides', title: post.title, prompt: text, tip: '', post }));
  const all = lib.concat(fromPosts);
  const jobs = [...new Set(all.map(x => x.job))];
  let pn = 0;
  const pcard = x => { pn++; return `<div class="pcard" data-job="${e(x.job)}" data-q="${e((x.job + ' ' + x.title + ' ' + x.prompt).toLowerCase())}"><span class="k">${e(x.job)}</span><h3 class="h">${e(x.title)}</h3><div class="prompt"><span class="kk">Prompt</span><pre id="lp${pn}">${e(x.prompt)}</pre><button type="button" class="btn copy" data-copy="#lp${pn}">Copy</button></div>${x.tip ? `<p class="meta">Tip: ${e(x.tip)}</p>` : ''}${x.post ? `<p class="meta">From <a href="${href(x.post.slug)}">${e(x.post.title)}</a></p>` : ''}</div>`; };
  write('ai-prompts.html', fixLinks(toolHead('ai-prompts', 'AI prompt library: copy-ready prompts by job', `${all.length} free, copy-ready AI prompts for teachers, shop owners, recruiters, freelancers, marketers and more. Works with ChatGPT, Claude, Gemini and Copilot.`, 'Free tool', 'AI prompt library', `${all.length} copy-ready prompts, sorted by job. Fill in the [brackets], paste into ChatGPT, Claude, Gemini or Copilot, and check the answer before you use it.`) + `
<div class="toolbar"><input id="pq" type="search" placeholder="Search prompts, e.g. invoice, lesson, CV" aria-label="Search prompts"></div><div class="chips" role="group" aria-label="Filter by job">${[['', `All (${all.length})`]].concat(jobs.map(j => [j, `${j} (${all.filter(x => x.job === j).length})`])).map(([v, t], i) => `<button type="button" class="chip${i ? '' : ' on'}" data-j="${e(v)}" aria-pressed="${i ? 'false' : 'true'}">${e(t)}</button>`).join('')}</div>
<p class="meta" id="pcount" aria-live="polite"></p><div class="pgroups">${jobs.map(j => `<section class="pgroup" data-job="${e(j)}"><h2 class="h">${e(j)}</h2><div class="pgrid">${all.filter(x => x.job === j).map(pcard).join('')}</div></section>`).join('')}</div>
<div class="callout info" style="margin:30px 0 70px;max-width:760px"><strong>Keep it safe.</strong> Don't paste passwords, card numbers or other people's private details into any AI tool, and check facts, figures and laws yourself before you use an answer.</div></main>
<script>{const q=document.getElementById('pq'),cs=[...document.querySelectorAll('.pcard')],n=document.getElementById('pcount');let j='';
function run(){const t=q.value.toLowerCase().trim();let k=0;cs.forEach(c=>{const ok=(!j||c.dataset.job===j)&&(!t||t.split(/\\s+/).every(w=>c.dataset.q.includes(w)));c.hidden=!ok;if(ok)k++});document.querySelectorAll('.pgroup').forEach(g=>{g.hidden=!g.querySelector('.pcard:not([hidden])')});n.textContent=k+' prompt'+(k===1?'':'s')}
document.querySelectorAll('.chips .chip').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.chips .chip').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');j=b.dataset.j;run()}));q.addEventListener('input',run);run()}</script>` + footer()));
  // formulas
  const fx = JSON.parse(fs.readFileSync('content/formulas.json', 'utf8'));
  const fxPosts = pickBlocks('formula').map(({ text, post }) => ({ task: post.title, keys: post.title.toLowerCase(), formula: text, explain: '', works: '', post }));
  let fn = 0;
  const fcard = x => { fn++; return `<div class="fxcard" data-q="${e((x.task + ' ' + x.keys + ' ' + x.formula + ' ' + (x.explain || '')).toLowerCase())}"><h3 class="h">${e(x.task)}</h3><div class="prompt formula"><span class="kk">Formula</span><pre id="fx${fn}">${e(x.formula)}</pre><button type="button" class="btn copy" data-copy="#fx${fn}">Copy</button></div>${x.explain ? `<p>${e(x.explain)}</p>` : ''}${x.works ? `<p class="meta">Works in ${e(x.works)}.</p>` : ''}${x.post ? `<p class="meta">From <a href="${href(x.post.slug)}">${e(x.post.title)}</a></p>` : ''}</div>`; };
  const sample = `<table class="sample"><thead><tr><th></th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>${[['Name', 'Region', 'Sales'], ['Ana', 'North', 120], ['Ben', 'South', 80], ['Chen', 'North', 200], ['Dara', 'East', 50], ['Eli', 'North', 90]].map((r, i) => `<tr><th>${i + 1}</th>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  write('excel-formula-finder.html', fixLinks(toolHead('excel-formula-finder', 'Excel formula finder: type what you want to do', `Free Excel and Google Sheets formula finder: ${fx.length} tested formulas for sums, lookups, counting, dates and text, each explained in plain English.`, 'Free tool', 'Excel formula finder', 'Type what you want to do, like "count cells", "lookup" or "days between dates", and copy the formula. The ' + fx.length + ' core formulas were tested on the sample data shown here; the rest come from our step-by-step guides.') + `
<div class="toolbar"><input id="fq" type="search" placeholder="What do you want to do? e.g. add up if, lookup, remove spaces" aria-label="Search formulas" autofocus></div>
<div class="fxlayout"><div><p class="meta" id="fcount" aria-live="polite"></p><div class="fxlist">${fx.map(fcard).join('')}${fxPosts.length ? `<h2 class="h fxsub">More formulas from our guides</h2>` : ''}${fxPosts.map(fcard).join('')}</div><p class="note" id="fnone" hidden>No match yet. Try a simpler word, like "count", "sum", "date" or "text".</p></div>
<aside class="fxside"><span class="k">Sample data used in the examples</span>${sample}<p class="meta">In Google Sheets, formulas are the same unless noted. Some European versions of Excel use ; instead of , between parts.</p><a class="toolpromo" href="templates.html" style="margin-top:18px"><span class="k">Free downloads</span><span class="h">Excel templates</span><span class="dek">Invoice, budget, task tracker and more.</span></a></aside></div></main>
<script>{const q=document.getElementById('fq'),cs=[...document.querySelectorAll('.fxcard')],n=document.getElementById('fcount'),no=document.getElementById('fnone');
function run(){const w=q.value.toLowerCase().trim().split(/\\s+/).filter(Boolean);let k=0;cs.forEach(c=>{const ok=!w.length||w.every(x=>c.dataset.q.includes(x));c.hidden=!ok;if(ok)k++});n.textContent=k+' formula'+(k===1?'':'s');no.hidden=k>0}
q.addEventListener('input',run);run()}</script>` + footer()));
  // templates
  const T = [
    ['invoice-template.xlsx', null, 'Invoice template', 'Add your details and items; it works out amounts, tax and the due date. Prints on one page.'],
    ['task-tracker.xlsx', null, 'Project and task tracker', 'Status and priority drop-downs, days left, late tasks in red and a live summary.'],
    ['budget-template.xlsx', 'budget-template', 'Monthly budget', 'Track income, bills and spending. Comes with a filled-in example.'],
    ['calendar-2027.xlsx', 'excel-calendar-2027', '2027 calendar and leave tracker', 'Pick your weekend, add holidays and leave, and it colours itself.'],
    ['price-rise-calculator.xlsx', 'how-to-raise-prices', 'Price rise calculator', 'See how a price rise changes profit and how many customers you could lose and still be ahead.'],
    ['countifs-examples.xlsx', 'countifs-excel', 'COUNTIFS practice workbook', 'Worked examples of COUNTIF and COUNTIFS to copy.'],
    ['amazon-fba-2027-calculator.xlsx', 'amazon-fba-fees-2027', 'Amazon FBA profit calculator', 'Estimate profit per unit after Amazon fees.'],
  ].filter(([f]) => fs.existsSync('static/files/' + f));
  write('templates.html', fixLinks(toolHead('templates', 'Free Excel and Google Sheets templates', 'Free Excel and Google Sheets templates: invoice, monthly budget, task tracker, 2027 calendar and more. No sign-up.', 'Free downloads', 'Free templates', 'Download, open in Excel or upload to Google Sheets. Yellow cells are for you to fill in; the rest works itself out.') + `
<div class="toolgrid">${T.map(([f, slug, h, d]) => `<div class="card toolcard"><span class="k">Excel · ${Math.max(1, Math.round(fs.statSync('static/files/' + f).size / 1024))} KB</span><span class="h">${e(h)}</span><span class="dek">${e(d)}</span><span style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;margin-top:auto"><a class="btn dl" href="files/${f}" download>Download</a>${slug && bySlug[slug] ? `<a class="more" href="${href(slug)}">How to use it <span class="arr" aria-hidden="true">→</span></a>` : ''}</span></div>`).join('')}</div>
<p class="meta" style="margin:-40px 0 70px">To use a template in Google Sheets: open Google Drive, choose New, then File upload, then open the file with Google Sheets.</p></main>` + footer()));
}

// BUSINESS KIT: hub page and nine generators (text in content/kit.mjs, behaviour in static/kit/kit.js)
{
  const css = '<link rel="stylesheet" href="kit/kit.css">';
  const nav = on => `<nav class="kitnav" aria-label="Business kit"><a href="business-kit.html"${on ? '' : ' class="on" aria-current="page"'}>All tools</a>${KIT.map(k => `<a href="${k.slug}.html"${k.slug === on ? ' class="on" aria-current="page"' : ''}>${e(k.nav)}</a>`).join('')}</nav>`;
  const ld = (name, slug, description) => ({ '@context': 'https://schema.org', '@type': 'WebApplication', name, description, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, url: `${site.url}/${slug}` });
  const crumbs = t => `<nav class="crumbs meta" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="tools.html">Free tools</a>${t ? '<span>/</span><a href="business-kit.html">Business kit</a>' : ''}</nav>`;
  const tb = t => t ? `<table><thead><tr>${t[0].map(c => `<th>${e(c)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map(c => `<td>${e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
  for (const k of KIT) {
    if (`${k.title} | ${site.name}`.length > 65 || k.desc.length < 120 || k.desc.length > 160) throw new Error(`kit ${k.slug}: title or description length`);
    const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: k.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
    const others = KIT.filter(o => o !== k).slice(0, 3);
    write(k.slug + '.html', fixLinks(head({ title: `${k.title} | ${site.name}`, desc: k.desc, canonical: k.slug, schema: [ld(k.name, k.slug, k.desc), faqLd] }).replace('</head>', css + '</head>') + bar('tools') + `<main class="wrap" style="padding-top:26px">
${nav(k.slug)}<div class="kithead"><h1 class="h">${e(k.name)}</h1><p>${e(k.lead)}</p><p class="meta">Free · No sign-up · Saved only on your device</p></div>
<div id="kit" data-tool="${k.tool}"><p>Loading the tool…</p><noscript><p>This tool needs JavaScript. Please switch it on in your browser.</p></noscript></div>
<div class="kitinfo"><article class="body page"><h2 class="h">${e(k.h2)}</h2>${k.table && !k.body[1] ? tb(k.table) : ''}${k.body.map(b => `<p>${e(b)}</p>`).join('')}${k.table && k.body[1] ? tb(k.table) : ''}${k.list ? `<ul class="list">${k.list.map(l => `<li>${e(l)}</li>`).join('')}</ul>` : ''}${k.guide && bySlug[k.guide[0]] ? `<p>${e(k.guide[1])} <a href="${k.guide[0]}.html">${e(k.guide[2])}</a>.</p>` : ''}${k.source ? `<p class="meta">Source: <a href="${k.source[1]}" target="_blank" rel="noopener">${e(k.source[0])}</a>. Checked ${fmt('2026-12-22')}.</p>` : ''}
<h2 class="h" id="faq">Questions people ask</h2><div class="faq">${k.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</div>
<p>These tools give general help, not legal, tax or accounting advice.</p></article></div>
<h2 class="kitsub">More from the kit</h2><div class="kithub">${others.map(o => `<a href="${o.slug}.html"><span class="h">${e(o.name)}</span><span class="dek">${e(o.card)}</span><span class="more">Open <span class="arr" aria-hidden="true">→</span></span></a>`).join('')}</div>
</main><script src="kit/kit.js" defer></script>` + footer()));
  }
  const by = Object.fromEntries(KIT.map(k => [k.tool, k]));
  const cardsOf = l => `<div class="kithub">${l.map(t => by[t]).map(o => `<a href="${o.slug}.html"><span class="h">${e(o.name)}</span><span class="dek">${e(o.card)}</span><span class="more">Open <span class="arr" aria-hidden="true">→</span></span></a>`).join('')}</div>`;
  const hubDesc = 'Nine free generators for small businesses: invoices, quotes, receipts, timesheets, staff schedules, barcodes, QR codes, purchase orders and price lists.';
  write('business-kit.html', fixLinks(head({ title: `Free business kit: 9 generators | ${site.name}`, desc: hubDesc, canonical: 'business-kit', schema: [ld('Scale & Stack business kit', 'business-kit', hubDesc)] }).replace('</head>', css + '</head>') + bar('tools') + `<main class="wrap" style="padding-top:26px">${nav('')}${crumbs()}
<div class="kithead"><h1 class="h">Your business paperwork, done</h1><p>Nine free generators that share one set of details. Add your name, logo and currency once, and every page you make already has them.</p><p class="meta">Free · No sign-up · Saved only on your device</p></div>
<h2 class="kitsub">Get paid</h2>${cardsOf(['quote', 'timesheet', 'invoice', 'receipt'])}
<h2 class="kitsub">Sell and stock</h2>${cardsOf(['prices', 'labels', 'qr', 'po'])}
<h2 class="kitsub">Run the team</h2>${cardsOf(['rota'])}
<div class="kitinfo" style="margin-top:10px"><article class="body page"><h2 class="h">How the kit fits together</h2><p>Quote the job, log the hours, send the invoice, then give a receipt. Each step can pass its details to the next one, so you do not type them twice.</p><p>Nothing you type is sent to us. It stays in your browser, on your device. If you clear your browser it is gone, so each tool has a "Download a backup" button.</p></article></div></main>` + footer()));
}

// SEARCH, SITEMAP, RSS, LLMS, ROBOTS
write('search.json', JSON.stringify(posts.map(p => ({ k: secBy[p.section].name, h: p.title, u: href(p.slug) })).concat([{ k: 'Free tools', h: 'Business kit: 9 free generators', u: 'business-kit.html' }], KIT.map(k => ({ k: 'Free tool', h: k.name, u: k.slug + '.html' })))));
const urls = ['', 'latest', 'tools', 'freelance-rate-calculator', 'ai-prompts', 'excel-formula-finder', 'templates', 'business-kit', ...KIT.map(k => k.slug)].concat(liveSections.map(s => s.slug), posts.map(p => p.slug), ['about', 'contact', 'editorial-policy', 'privacy']);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${site.url}/${u}</loc>${bySlug[u] ? `<lastmod>${bySlug[u].updated || bySlug[u].date}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
write('rss.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${e(site.name)}</title><link>${site.url}/</link><description>${e(site.description)}</description><language>en-gb</language>\n${posts.slice(0, 30).map(p => `<item><title>${e(p.title)}</title><link>${site.url}/${p.slug}</link><guid>${site.url}/${p.slug}</guid><pubDate>${new Date(p.date + 'T' + (p.time || '09:00') + ':00Z').toUTCString()}</pubDate><description>${e(p.description)}</description></item>`).join('\n')}\n</channel></rss>\n`);
write('llms.txt', `# ${site.name}\n\n> ${site.description}\n\nEditor: ${AUTHOR.name}. Every article lists its sources and the date they were checked. Full text: ${site.url}/llms-full.txt\n\n## Free tools\n\n${KIT.map(k => `- [${k.name}](${site.url}/${k.slug}): ${k.desc}`).join('\n')}\n\n${liveSections.map(s => `## ${s.name}\n\n${posts.filter(p => p.section === s.slug).map(p => `- [${p.title}](${site.url}/${p.slug}): ${p.description}`).join('\n')}`).join('\n\n')}\n`);
write('llms-full.txt', posts.map(p => `# ${p.title}\n\nURL: ${site.url}/${p.slug}\nUpdated: ${p.updated || p.date}\n\n${p.raw.trim()}\n\n${(p.faq || []).map(f => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}\n\nSources: ${p.sources.map(s => s.url).join(', ')}`).join('\n\n---\n\n'));
write('robots.txt', site.prelaunch ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`Built ${posts.length} posts, ${liveSections.length} sections (${BUILD_DATE})`);
