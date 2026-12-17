// Scale & Stack static build: node build.mjs -> dist/
import fs from 'node:fs'; import path from 'node:path';
const R = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const site = R('content/site.json'), S = R('content/stories.json');
const posts = fs.readdirSync('content/posts').filter(f => f.endsWith('.json')).map(f => R('content/posts/' + f));
const OUT = 'dist'; fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LEAD = posts[0];
const art = 'ai-toolkit-for-every-job.html'; // until more articles exist, previews link here
const secHref = s => s === 'ai-at-work' ? 'ai-at-work.html' : 'index.html#sec-' + s;
const svgSearch = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
const svgMenu = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
const svgX = c => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
const heroArt = (w, h) => `<svg width="100%" height="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#2A2926"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#g)"/><circle cx="${w * .75}" cy="${h * .45}" r="${h * .33}" fill="none" stroke="#C2340F" stroke-width="3"/><circle cx="${w * .75}" cy="${h * .45}" r="${h * .21}" fill="#C2340F"/><path d="M60 ${h - 60}h260M60 ${h - 100}h180M60 ${h - 140}h220" stroke="#FBFAF7" stroke-width="10" stroke-linecap="round"/></svg>`;
const mark = (n, dark) => `<svg width="${n}" height="${n}" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="6" fill="${dark ? '#FBFAF7' : '#111110'}"/><rect x="12" y="40" width="22" height="9" fill="${dark ? '#111110' : '#FBFAF7'}"/><rect x="19" y="27.5" width="24" height="9" fill="${dark ? '#111110' : '#FBFAF7'}"/><rect x="26" y="15" width="26" height="9" fill="#C2340F"/></svg>`;
const wm = () => `<span class="wm">Scale<em>&amp;</em>Stack</span>`;
const tile = (bg, fg, mark) => `<span class="pic"><span class="tile" style="background:${bg}"><span style="color:${fg}">${e(mark)}</span></span></span>`;

function head(title, desc, canonical) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}">${site.prelaunch ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${site.url}/${canonical}"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="website"><meta name="theme-color" content="#111110">
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="preload" href="fonts/newsreader-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="fonts/inter-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css"></head><body id="top">`;
}
const overlays = () => `
<div class="search" id="search" role="dialog" aria-modal="true" aria-label="Search ${e(site.name)}"><div class="box">
<div style="display:flex;justify-content:space-between;align-items:center"><span class="k">Search</span><button type="button" class="iconbtn" data-close-search aria-label="Close search">${svgX('#111110')}</button></div>
<label for="q" class="sr">Search articles</label><input id="q" type="search" placeholder="Try excel, adsense, scam, startup…" autocomplete="off">
<span class="meta" id="resultLabel" role="status">Popular right now</span><div class="res" id="results"></div></div></div>
<div class="drawer" id="drawer"><div class="panel" role="dialog" aria-modal="true" aria-label="Menu">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span class="brand">${mark(26, true)}${wm()}</span><button type="button" class="iconbtn" data-close-menu aria-label="Close menu">${svgX('#FBFAF7')}</button></div>
<a href="#" data-open-search>Search<span aria-hidden="true">→</span></a>
${site.sections.map(s => `<a href="${secHref(s.slug)}">${e(s.name)}<span aria-hidden="true">→</span></a>`).join('')}</div></div>`;
const bar = active => `<header class="bar"><div class="wrap">
<button type="button" class="iconbtn menu-btn" data-open-menu aria-label="Open menu">${svgMenu}</button>
<a href="index.html" class="brand" aria-label="${e(site.name)} home">${mark(30)}${wm()}</a>
<nav aria-label="Sections"><a href="index.html">Home</a>${site.sections.slice(0, 8).map(s => `<a href="${secHref(s.slug)}"${s.slug === active ? ' class="on" aria-current="page"' : ''}>${e(s.short)}</a>`).join('')}</nav>
<span style="display:flex;gap:6px;align-items:center"><button type="button" class="iconbtn" data-open-search aria-label="Search">${svgSearch}</button><a href="index.html#newsletter" class="btn btn-dark" style="min-height:38px;font-size:12px">Get the newsletter</a></span>
</div></header>`;
const footer = () => `<footer><div class="wrap fgrid">
<div><span class="brand">${mark(34, true)}${wm()}</span><span style="font:400 14px/1.5 var(--sans)">Independent guides, tested tools and honest numbers. Every article shows when it was last checked.</span></div>
<div><span class="k">Work smarter</span>${site.sections.slice(0, 4).concat(site.sections[8]).map(s => `<a href="${secHref(s.slug)}">${e(s.name)}</a>`).join('')}</div>
<div><span class="k">Grow</span>${[4, 5, 6, 7, 9].map(i => site.sections[i]).map(s => `<a href="${secHref(s.slug)}">${e(s.name)}</a>`).join('')}</div>
<div><span class="k">About</span><a href="#">About us</a><a href="#">Editorial policy</a><a href="#">How we test</a><a href="#">Advertise</a><a href="brand.html">Logo &amp; brand</a><a href="#">Contact</a></div>
</div><div class="wrap fbase"><span>© ${new Date().getFullYear()} ${e(site.name)}. Some links earn us a commission; it never changes what we recommend.</span><a href="#top">Back to top ↑</a></div></footer>
${overlays()}<script src="main.js" defer></script></body></html>`;
const newsletter = () => `<section class="news" id="newsletter" style="scroll-margin-top:60px"><div style="display:flex;flex-direction:column;gap:10px"><span class="k">The newsletter</span><h2 class="h" style="font-size:44px;line-height:1">The Stack, every Friday</h2><p class="dek">One email: the AI tools that changed, the fixes people needed, and one growth idea worth trying. Free.</p></div>
<div><form data-news novalidate><label for="em" class="sr">Email address</label><input id="em" type="email" placeholder="you@example.com" autocomplete="email"><button type="submit" class="btn btn-red">Subscribe</button></form><p class="hint">One email a week. Unsubscribe in one click.</p></div></section>`;

// HOME
const tick = S.ticker.map(h => `<a href="${art}">${e(h)}</a>`).join('');
const topList = (arr, name, hidden) => `<div data-list="${name}"${hidden ? ' hidden' : ''} class="toplist">${arr.map((t, i) => `<a class="card" href="${art}"><span class="n">${i + 1}</span><span class="t"><span class="k">${e(t[0])}</span><span class="h">${e(t[1])}</span></span></a>`).join('')}</div>`;
const blocks = site.sections.filter(s => S.blocks[s.slug]).map(s => { const [a, b, c] = S.blocks[s.slug]; return `
<section class="block" id="sec-${s.slug}"><div class="sechead"><h2 class="h">${e(s.name)}</h2><span style="display:flex;gap:18px;align-items:baseline;flex-wrap:wrap"><span class="meta">${e(s.sub)}</span><a href="${secHref(s.slug)}" style="font:600 13px/1 var(--sans);color:var(--red)">See all <span class="arr" aria-hidden="true">→</span></a></span></div>
<div class="three"><a class="card" href="${art}">${tile(s.bg, s.fg, s.mark)}<span class="k">${e(a[0])}</span><span class="h">${e(a[1])}</span><span class="meta">${e(a[3])}</span></a>
${[b, c].map(x => `<a class="card sub" href="${art}"><span class="k">${e(x[0])}</span><span class="h">${e(x[1])}</span><span class="dek" style="font-size:15px">${e(x[2])}</span><span class="meta">${e(x[3])}</span></a>`).join('')}</div></section>`; }).join('');
const home = head(`${site.name}: ${site.tagline}`, 'Independent guides to AI tools for work, Excel and Sheets, quick tech fixes, marketing, earning online, business growth, startups, security and e-commerce.', '') + `
<div class="util"><div class="wrap"><span class="meta" data-clock>${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' })}</span><nav><a href="#" class="meta">About</a><a href="#" class="meta">Editorial policy</a><a href="#newsletter" class="btn btn-dark" style="min-height:34px;font-size:12px">Get the newsletter</a></nav></div></div>
<header class="wrap mast"><a href="index.html" aria-label="${e(site.name)} home"><h1 style="margin:0">${wm()}</h1></a><p class="brandline"><i></i>Est. 2026 · Independent · Tested<i></i></p><p class="tag">${e(site.tagline)}</p><hr></header>
<nav class="secnav" aria-label="Sections"><div class="wrap"><button type="button" class="iconbtn menu-btn" data-open-menu aria-label="Open menu">${svgMenu}</button>${site.sections.map(s => `<a href="${secHref(s.slug)}">${e(s.short)}</a>`).join('')}<button type="button" class="iconbtn" data-open-search aria-label="Search">${svgSearch}</button></div></nav>
<div class="wrap"><div class="ticker-row"><span class="k live"><span class="dot" aria-hidden="true"></span>Just in</span><div class="tickwrap"><div class="ticker">${tick}<span aria-hidden="true" style="display:contents">${tick}</span></div></div></div></div>
<main class="wrap">
<section class="lead"><article class="card"><a href="${art}" class="pic hero-art" aria-label="Read the lead story">${heroArt(800, 450)}<span class="mark">AI</span></a>
<span class="k">${e(LEAD.kicker)}</span><h2 class="h" style="font-size:clamp(32px,4vw,52px);line-height:1.04;letter-spacing:-.02em"><a href="${art}">${e(LEAD.title)}</a></h2><p class="dek" style="font-size:18px">${e(LEAD.standfirst)}</p><span class="meta">By MS Balouch · ${e(LEAD.read)} · Updated 17 Dec 2026</span></article>
<aside class="top"><div class="sechead"><h2 class="h" style="font-size:24px">Top stories</h2><span class="tabs"><button type="button" class="btn on" data-tab="most" aria-pressed="true">Most read</button><button type="button" class="btn" data-tab="new" aria-pressed="false">Latest</button></span></div>
${topList(S.top, 'most')}${topList(S.latest, 'new', true)}</aside></section>
<section class="fix" id="sec-fix-it" aria-label="Fix it now"><div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:12px;margin-bottom:22px"><h2 class="h" style="font-size:34px">Fix it now</h2><a href="${art}" style="font:600 13px/1 var(--sans);color:var(--peach)">All quick fixes <span class="arr" aria-hidden="true">→</span></a></div>
<div class="fixgrid">${S.fixes.map(f => `<a href="${art}"><span class="kk">${e(f[0])}</span><span class="tt">${e(f[1])}</span><span class="mm">${e(f[2])} <span class="arr" aria-hidden="true">→</span></span></a>`).join('')}</div></section>
${blocks}
${newsletter()}
</main>` + footer();
fs.writeFileSync(path.join(OUT, 'index.html'), home);

// ARTICLE
for (const p of posts) {
  const sec = site.sections.find(s => s.slug === p.section);
  const html = head(`${p.title} | ${site.name}`, p.description, p.slug) + `<div class="progress" aria-hidden="true"></div>${bar(p.section)}
<div class="wrap"><nav class="crumbs meta" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="${secHref(sec.slug)}">${e(sec.name)}</a></nav>
<div class="ahead"><span class="k">${e(p.kicker)}</span><h1 class="h">${e(p.title)}</h1><p class="standfirst">${e(p.standfirst)}</p>
<div class="byline"><span class="avatar" aria-hidden="true">MS</span><span style="display:flex;flex-direction:column;gap:3px"><span style="font:600 14px/1 var(--sans)">By MS Balouch</span><span class="meta">Founder and editor</span></span><span class="meta" style="margin-left:auto">Updated 17 Dec 2026 · ${e(p.read)}</span><span class="badge">Tested and checked</span></div>
<div class="tools"><button type="button" class="btn" data-save aria-pressed="false"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="none"/></svg><span>Save</span></button><button type="button" class="btn" data-share>Share</button><span style="flex:1"></span><span class="meta">Text size</span><button type="button" class="btn" data-size="-1" aria-label="Smaller text">A−</button><button type="button" class="btn" data-size="1" aria-label="Larger text" style="font-size:16px">A+</button></div></div>
<figure class="figure">${heroArt(1050, 400)}</figure>
<div class="acols"><article class="body">
<div class="takeaways"><span class="k" style="color:var(--ink)">Key takeaways</span><ul>${p.takeaways.map(t => `<li>${e(t)}</li>`).join('')}</ul></div>
${p.body}
<h2 class="h" id="faq">Frequently asked questions</h2><div class="faq">${p.faq.map((f, i) => `<details${i ? '' : ' open'}><summary>${e(f[0])}</summary><p>${e(f[1])}</p></details>`).join('')}</div>
<div class="vote"><span>Was this guide useful?</span><button type="button" class="btn" data-vote="yes">Yes</button><button type="button" class="btn" data-vote="no">Not really</button></div>
<div class="sources"><strong style="color:var(--ink)">Sources:</strong> ${e(p.sources)} <a href="#">How we test</a>.</div>
<div class="author"><span class="avatar" aria-hidden="true">MS</span><div style="display:flex;flex-direction:column;gap:6px"><span style="font:700 16px/1 var(--sans)">MS Balouch</span><span style="font:400 15px/1.55 var(--sans);color:var(--body)">Founder of Scale &amp; Stack and of ROVIK, a UK digital technology and growth agency.</span></div></div>
</article>
<aside class="side"><nav aria-label="In this guide"><span class="k" style="color:var(--ink)">In this guide</span><a href="#jobs">What AI does well in each job</a><a href="#prompt">A prompt you can copy today</a><a href="#faq">Frequently asked questions</a><a href="#top">Back to top ↑</a></nav>
<a href="#" class="tpl"><span class="kk">Free template</span><span class="tt">AI tool tracker: what you pay, what you use</span><span style="font:600 13px/1 var(--sans)">Copy to Google Sheets →</span></a>
<div class="ad">Advertisement</div>
<div class="rn"><span class="k" style="color:var(--ink)">Read next</span>${S.blocks['ai-at-work'].map(x => `<a href="ai-at-work.html">${e(x[1])}</a>`).join('')}</div></aside></div>
${newsletter()}</div>` + footer();
  fs.writeFileSync(path.join(OUT, p.slug + '.html'), html);
}

// SECTION: AI at Work
{
  const s = site.sections[0];
  const jobs = [['all', 'All jobs'], ['teachers', 'Teachers'], ['agents', 'Estate agents'], ['shops', 'Shop owners'], ['accountants', 'Accountants'], ['recruiters', 'Recruiters'], ['freelancers', 'Freelancers'], ['marketers', 'Marketers']];
  const html = head(`${s.name}: AI tools and workflows by job | ${site.name}`, 'Which AI tools to use for your job, how to set them up and what to keep human. Guides for teachers, estate agents, shop owners, accountants, recruiters and more.', s.slug) + bar(s.slug) + `
<section class="shero"><div class="wrap"><div style="display:flex;flex-direction:column;gap:16px"><span class="k" style="color:var(--peach)">Section</span><h1>${e(s.name)}</h1><p>${e(s.dek)}</p></div>
<div style="display:flex;flex-direction:column;gap:12px"><span class="k" style="color:#B9B5AC">Find guides for your job</span><div class="chips">${jobs.map((j, i) => `<button type="button" class="chip${i ? '' : ' on'}" data-job="${j[0]}" aria-pressed="${!i}">${j[1]}</button>`).join('')}</div></div></div></section>
<main class="wrap" style="padding-top:48px">
<div class="sfeat"><a class="card" href="${art}"><span class="pic"><span class="tile" style="background:#C2340F;padding:22px"><span style="color:#FBFAF7;font-size:56px">Toolkit</span></span></span><span style="display:flex;flex-direction:column;gap:14px"><span class="k">The big guide</span><span class="h" style="font-size:38px;line-height:1.05">${e(LEAD.title)}</span><span class="meta">${e(LEAD.read)} · Updated 17 Dec 2026</span></span></a>
<div class="starthere"><span class="k" style="color:var(--ink);margin-bottom:6px">Start here</span>${['AI basics for busy people', 'Writing prompts that work', 'Keeping client data safe with AI', 'Free vs paid AI plans'].map(t => `<a href="${art}">${t}<span class="arr" aria-hidden="true">→</span></a>`).join('')}</div></div>
<div class="sechead" style="margin-top:56px"><h2 class="h" style="font-size:34px" data-gridtitle data-default="Latest in ${e(s.name)}">Latest in ${e(s.name)}</h2><span class="meta" role="status" data-count></span></div>
<div class="grid4" data-grid>${S.aiwork.map(x => `<a class="card" href="${art}" data-job="${x[0]}">${tile(x[4], x[5], x[6])}<span class="k">${e(x[1])}</span><span class="h">${e(x[2])}</span><span class="meta">${e(x[3])}</span></a>`).join('')}</div>
<div class="center"><button type="button" class="btn" data-more style="min-height:48px;padding:0 28px;font-weight:700">Load more guides</button></div>
${newsletter()}</main>` + footer();
  fs.writeFileSync(path.join(OUT, s.slug + '.html'), html);
}

// search index, static files, robots
const idx = [];
S.top.concat(S.latest).forEach(t => idx.push({ k: t[0], h: t[1], u: art }));
S.fixes.forEach(f => idx.push({ k: 'Fix It · ' + f[0], h: f[1], u: art }));
Object.entries(S.blocks).forEach(([k, arr]) => arr.forEach(x => idx.push({ k: site.sections.find(s => s.slug === k).name + ' · ' + x[0], h: x[1], u: art })));
const seen = new Set(); fs.writeFileSync(path.join(OUT, 'search.json'), JSON.stringify(idx.filter(r => !seen.has(r.h) && seen.add(r.h))));
fs.cpSync('static', OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'robots.txt'), site.prelaunch ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
console.log('Built', fs.readdirSync(OUT).join(', '));
