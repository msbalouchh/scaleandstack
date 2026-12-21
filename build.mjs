// Scale & Stack static build: node build.mjs -> dist/
// Content: content/site.json, content/posts/*.md (JSON front matter, then "---", then Markdown).
import fs from 'node:fs';
import path from 'node:path';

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
  if (!bySlug[t] && !secBy[t] && !['about', 'editorial-policy', 'privacy'].includes(t)) throw new Error(`${p.slug}: broken internal link /${t}`);
}

// ---------- helpers ----------
const href = slug => slug === '' ? 'index.html' : slug + '.html';
const fixLinks = html => html.replace(/href="\/([a-z0-9-]+)"/g, (m, s) => `href="${href(s)}"`);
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

function head({ title, desc, canonical, image, type = 'website', schema = [] }) {
  const url = `${site.url}/${canonical}`;
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}">${site.prelaunch ? '\n<meta name="robots" content="noindex,nofollow">' : '\n<meta name="robots" content="index,follow,max-image-preview:large">'}
<link rel="canonical" href="${url}"><meta property="og:site_name" content="${e(site.name)}"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="${type}"><meta property="og:url" content="${url}">
${image ? `<meta property="og:image" content="${image}?auto=format&fit=crop&w=1200&h=630&q=70"><meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}
<meta name="theme-color" content="#111110"><link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="alternate" type="application/rss+xml" title="${e(site.name)}" href="rss.xml">
<link rel="preload" href="fonts/newsreader-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="fonts/inter-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com"><link rel="stylesheet" href="styles.css">
${site.adsense ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsense}" crossorigin="anonymous"></script>` : ''}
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
<a href="#" data-open-search>Search<span aria-hidden="true">→</span></a><a href="index.html">Home<span aria-hidden="true">→</span></a>
${liveSections.map(s => `<a href="${href(s.slug)}">${e(s.name)}<span aria-hidden="true">→</span></a>`).join('')}</div></div>`;
const bar = active => `<header class="bar"><div class="wrap">
<button type="button" class="iconbtn menu-btn" data-open-menu aria-label="Open menu">${svgMenu}</button>
<a href="index.html" class="brand" aria-label="${e(site.name)} home">${mark(30)}${wm()}</a>
<nav aria-label="Sections"><a href="latest.html"${active === 'latest' ? ' class="on" aria-current="page"' : ''} class="latestlink">Latest</a>${liveSections.slice(0, 6).map(s => `<a href="${href(s.slug)}"${s.slug === active ? ' class="on" aria-current="page"' : ''}>${e(s.short)}</a>`).join('')}</nav>
<button type="button" class="iconbtn" data-open-search aria-label="Search">${svgSearch}</button>
</div></header>`;
const footer = () => {
  const half = Math.ceil(liveSections.length / 2);
  return `<footer><div class="wrap fgrid">
<div><span class="brand">${mark(34, true)}${wm()}</span><span style="font:400 14px/1.5 var(--sans)">${e(site.about)}</span></div>
<div><span class="k">Sections</span>${liveSections.slice(0, half).map(s => `<a href="${href(s.slug)}">${e(s.name)}</a>`).join('')}</div>
<div><span class="k">More</span>${liveSections.slice(half).map(s => `<a href="${href(s.slug)}">${e(s.name)}</a>`).join('')}</div>
<div><span class="k">About</span><a href="about.html">About us</a><a href="editorial-policy.html">Editorial policy and how we test</a><a href="privacy.html">Privacy and cookies</a><a href="rss.xml">RSS feed</a><a href="brand.html">Logo and brand</a></div>
</div><div class="wrap fbase"><span>© ${BUILD_DATE.slice(0, 4)} ${e(site.name)}. General information only, not professional advice. We may earn from ads and some links; it never changes what we recommend.</span><a href="#top">Back to top ↑</a></div></footer>
${overlays()}<script src="main.js" defer></script></body></html>`;
};
const write = (name, html) => fs.writeFileSync(path.join(OUT, name), html);
const kicker = p => `${secBy[p.section].name}${p.kicker ? ' · ' + p.kicker : ''}`;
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
  const quick = posts.filter(p => p.quick && p !== lead).slice(0, 4);
  const tick = posts.slice(0, 8).map(p => `<a href="${href(p.slug)}"><b>${fmt(p.date)}</b>${e(p.title)}</a>`).join('');
  const multi = [], single = [];
  for (const s of liveSections) {
    const ps = posts.filter(p => p.section === s.slug && p !== lead);
    if (ps.length >= 2) multi.push([s, ps]); else if (ps.length === 1) single.push([s, ps[0]]);
  }
  const blocks = multi.map(([s, ps]) => `<section class="block" id="sec-${s.slug}"><div class="sechead"><h2 class="h"><a href="${href(s.slug)}">${e(s.name)}</a></h2><span style="display:flex;gap:18px;align-items:baseline;flex-wrap:wrap"><span class="meta">${e(s.sub)}</span><a href="${href(s.slug)}" class="more">See all <span class="arr" aria-hidden="true">→</span></a></span></div>
<div class="three">${card(ps[0])}${ps.slice(1, 3).map(p => card(p, { imgShow: false }).replace('class="card ', 'class="card sub ')).join('')}</div></section>`).join('')
  + (single.length ? `<section class="block"><div class="sechead"><h2 class="h">Across the magazine</h2><span class="meta">One essential guide from each section</span></div>
<div class="secgrid">${single.map(([s, p]) => `<div class="secitem"><a href="${href(s.slug)}" class="secname">${e(s.name)} <span class="arr" aria-hidden="true">→</span></a>${card(p)}</div>`).join('')}</div></section>` : '');
  const html = head({ title: `${site.name}: ${site.tagline}`, desc: site.description, canonical: '', schema: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url + '/', description: site.description }, { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url + '/', logo: site.url + '/logo-mark.svg' }] }) + `
<div class="util"><div class="wrap"><span class="meta" data-clock>${new Date(BUILD_DATE + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span><nav><a href="about.html" class="meta">About</a><a href="editorial-policy.html" class="meta">How we test</a></nav></div></div>
<header class="wrap mast"><a href="index.html" aria-label="${e(site.name)} home"><h1 style="margin:0">${wm()}</h1></a><p class="brandline"><i></i>Est. 2026 · Independent · Tested<i></i></p><p class="tag">${e(site.tagline)}</p><hr></header>
<nav class="secnav" aria-label="Sections"><div class="wrap"><button type="button" class="iconbtn menu-btn" data-open-menu aria-label="Open menu">${svgMenu}</button><a href="latest.html" class="latestlink">Latest</a>${liveSections.map(s => `<a href="${href(s.slug)}">${e(s.short)}</a>`).join('')}<button type="button" class="iconbtn" data-open-search aria-label="Search">${svgSearch}</button></div></nav>
<div class="wrap"><div class="ticker-row"><span class="k live"><span class="dot" aria-hidden="true"></span>Latest</span><div class="tickwrap"><div class="ticker">${tick}<span aria-hidden="true" style="display:contents">${tick}</span></div></div></div></div>
<main class="wrap">
<section class="lead"><article class="card"><a href="${href(lead.slug)}" class="pic hero-art" tabindex="-1" aria-hidden="true">${img(lead, 1200, true)}</a>
<span class="k">${e(kicker(lead))}</span><h2 class="h" style="font-size:clamp(32px,4vw,52px);line-height:1.04;letter-spacing:-.02em"><a href="${href(lead.slug)}">${e(lead.title)}</a></h2><p class="dek" style="font-size:18px">${e(lead.standfirst || lead.description)}</p><span class="meta">By ${e(AUTHOR.name)} · ${lead.read} · ${fmt(lead.updated || lead.date)}</span></article>
<aside class="top"><div class="sechead"><h2 class="h" style="font-size:24px">Latest</h2><span class="meta">${posts.length} guides</span></div>
<div class="toplist">${latest.map((p, i) => `<a class="card" href="${href(p.slug)}"><span class="n">${i + 1}</span><span class="t"><span class="k">${e(secBy[p.section].name)}</span><span class="h">${e(p.title)}</span><span class="meta">${newTag(p)}${fmt(p.date)}</span></span></a>`).join('')}</div><a class="more" href="latest.html" style="display:inline-block;margin-top:14px">All latest posts <span class="arr" aria-hidden="true">→</span></a></aside></section>
<section class="block latestblock" id="latest"><div class="sechead"><h2 class="h"><a href="latest.html">Latest posts</a></h2><span style="display:flex;gap:18px;align-items:baseline;flex-wrap:wrap"><span class="meta">New guides every day, newest first</span><a href="latest.html" class="more">See all <span class="arr" aria-hidden="true">→</span></a></span></div>
<div class="grid4">${posts.slice(0, 8).map(p => card(p, { dek: false })).join('')}</div></section>
${quick.length ? `<section class="fix" aria-label="Quick fixes"><div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:12px;margin-bottom:22px"><h2 class="h" style="font-size:34px">Fix it now</h2><span style="font:500 13px/1.4 var(--sans);color:#D8D4CB">Short, step-by-step answers</span></div>
<div class="fixgrid">${quick.map(p => `<a href="${href(p.slug)}"><span class="kk">${e(secBy[p.section].name)}</span><span class="tt">${e(p.title)}</span><span class="mm">${p.read} <span class="arr" aria-hidden="true">→</span></span></a>`).join('')}</div></section>` : ''}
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
  const html = head({ title: `${p.seoTitle || p.title} | ${site.name}`, desc: p.description, canonical: p.slug, image: p.image, type: 'article', schema }) + `<div class="progress" aria-hidden="true"></div>${bar(p.section)}
<div class="wrap"><nav class="crumbs meta" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="${href(sec.slug)}">${e(sec.name)}</a></nav>
<div class="ahead"><span class="k">${e(kicker(p))}</span><h1 class="h">${e(p.title)}</h1><p class="standfirst">${e(p.standfirst || p.description)}</p>
<div class="byline"><span class="avatar" aria-hidden="true">${e(AUTHOR.initials)}</span><span style="display:flex;flex-direction:column;gap:3px"><a href="about.html" style="font:600 14px/1 var(--sans)">By ${e(AUTHOR.name)}</a><span class="meta">${e(AUTHOR.role)}</span></span><span class="meta" style="margin-left:auto">${p.updated ? 'Updated' : 'Published'} ${fmt(p.updated || p.date)} · ${p.read}</span><span class="badge">Checked against official sources</span></div>
<div class="tools"><button type="button" class="btn" data-save aria-pressed="false"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="none"/></svg><span>Save</span></button><button type="button" class="btn" data-share>Share</button><span style="flex:1"></span><span class="meta">Text size</span><button type="button" class="btn" data-size="-1" aria-label="Smaller text">A−</button><button type="button" class="btn" data-size="1" aria-label="Larger text" style="font-size:16px">A+</button></div></div>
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
  const html = head({ title: `${s.name}: ${s.sub} | ${site.name}`, desc: s.dek, canonical: s.slug, image: feat.image, schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: s.name, description: s.dek, url: `${site.url}/${s.slug}` }] }) + bar(s.slug) + `
<section class="shero"><div class="wrap"><div style="display:flex;flex-direction:column;gap:16px"><span class="k" style="color:var(--peach)">Section</span><h1>${e(s.name)}</h1><p>${e(s.dek)}</p></div>
${jobs.length > 1 ? `<div style="display:flex;flex-direction:column;gap:12px"><span class="k" style="color:#B9B5AC">Find guides for your job</span><div class="chips"><button type="button" class="chip on" data-job="all" aria-pressed="true">All jobs</button>${jobs.map(j => `<button type="button" class="chip" data-job="${e(j)}" aria-pressed="false">${e(j)}</button>`).join('')}</div></div>` : `<span class="meta" style="color:#B9B5AC">${ps.length} ${ps.length === 1 ? 'guide' : 'guides'} · updated ${fmt(ps[0].updated || ps[0].date)}</span>`}</div></section>
<main class="wrap" style="padding-top:48px">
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
write('404.html', head({ title: `Page not found | ${site.name}`, desc: 'Page not found', canonical: '404' }) + bar('') + `<main class="wrap" style="padding:80px 32px"><span class="k">Error 404</span><h1 class="h" style="font-size:56px;margin:12px 0">That page is not here.</h1><p class="dek">It may have moved. Try the search, or start from the <a href="/" style="color:var(--red);text-decoration:underline">homepage</a>.</p></main>` + footer().replace(/(href|src)="(?!https?:|#|\/)([^"]+)"/g, '$1="/$2"'));

// SEARCH, SITEMAP, RSS, LLMS, ROBOTS
write('search.json', JSON.stringify(posts.map(p => ({ k: secBy[p.section].name, h: p.title, u: href(p.slug) }))));
const urls = ['', 'latest'].concat(liveSections.map(s => s.slug), posts.map(p => p.slug), ['about', 'editorial-policy', 'privacy']);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${site.url}/${u}</loc>${bySlug[u] ? `<lastmod>${bySlug[u].updated || bySlug[u].date}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
write('rss.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${e(site.name)}</title><link>${site.url}/</link><description>${e(site.description)}</description><language>en-gb</language>\n${posts.slice(0, 30).map(p => `<item><title>${e(p.title)}</title><link>${site.url}/${p.slug}</link><guid>${site.url}/${p.slug}</guid><pubDate>${new Date(p.date + 'T' + (p.time || '09:00') + ':00Z').toUTCString()}</pubDate><description>${e(p.description)}</description></item>`).join('\n')}\n</channel></rss>\n`);
write('llms.txt', `# ${site.name}\n\n> ${site.description}\n\nEditor: ${AUTHOR.name}. Every article lists its sources and the date they were checked. Full text: ${site.url}/llms-full.txt\n\n${liveSections.map(s => `## ${s.name}\n\n${posts.filter(p => p.section === s.slug).map(p => `- [${p.title}](${site.url}/${p.slug}): ${p.description}`).join('\n')}`).join('\n\n')}\n`);
write('llms-full.txt', posts.map(p => `# ${p.title}\n\nURL: ${site.url}/${p.slug}\nUpdated: ${p.updated || p.date}\n\n${p.raw.trim()}\n\n${(p.faq || []).map(f => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}\n\nSources: ${p.sources.map(s => s.url).join(', ')}`).join('\n\n---\n\n'));
write('robots.txt', site.prelaunch ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`Built ${posts.length} posts, ${liveSections.length} sections (${BUILD_DATE})`);
