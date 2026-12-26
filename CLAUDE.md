# Scale & Stack (scaleandstack.com) – team rules

Worldwide magazine: AI, tools and growth for people who work, build and earn online. Owner and editor: MS Balouch.
Repo msbalouchh/scaleandstack. Vercel project "scaleandstack" in team busal-project; every push to main redeploys.
Live address: https://www.scaleandstack.com (apex redirects to www). Never use vercel.app addresses in content.

## Sections (slug: scope)
- ai-at-work: AI tools and workflows by job (teachers, agents, shop owners, accountants, recruiters, freelancers, marketers...). Set "job" in front matter to the job name when a post is for one job.
- ai-tech: new AI and tech tools and changes, explained plainly.
- sheets-excel: formulas, how-tos, templates for Excel and Google Sheets.
- fix-it: step-by-step fixes for app, software, phone and website problems (set "quick": true).
- marketing: SEO, social, email, ads, tools.
- earn-online: AdSense and ad networks, affiliates, YouTube, freelancing, creator income.
- business: ideas, customers, pricing, growth.
- startups: validation, funding, risks.
- security: scams, passwords, 2SV, account safety, small-business security.
- ecommerce: shops, marketplaces, payments, product pages.

## Publishing (owner decision 17 Dec 2026)
- Publish straight to main, dated TODAY (Europe/London) with a time that has already passed.
- NO upper limit. At least 3 new posts a day across the 3 daily runs, plus every verified news item
  (new AI tool releases and changes, pricing/plan changes, platform rule changes for Google, AdSense, YouTube,
  Meta, TikTok, Shopify, Etsy, Amazon sellers, Microsoft/Google updates, major security alerts and scams).
- Rotate sections so every section grows; news first, then demand topics, then content/topics.md.
- Update existing posts when facts change: edit the facts, set "updated": "YYYY-MM-DD" and "checked".

## Writing a post
File: content/posts/<slug>.md. The file starts with a JSON object (front matter), then a line `---`, then Markdown.
Required JSON keys: slug (= file name), section, title, description (120–160 chars), date, time,
sources [{name,url}]. Recommended: seoTitle (≤ 60 chars), kicker, standfirst, takeaways (3–4), faq (3–5 {q,a}),
quick (true for short how-to fixes), lead (true only for the one homepage lead story), updated, checked.
Markdown supports: ## / ### headings, paragraphs, - and 1. lists, tables (| a | b |), > quote, ```prompt and ```formula
code boxes (with a Copy button), :::tip Title / :::warning Title / :::info Title ... ::: callouts,
**bold**, *italic*, `code`, [links](url). Internal links use /slug and must point to live posts (the build fails otherwise).
- Answer the main question in the first paragraph (40–60 words), then go deeper. 900–1,800 words.
- Phrase 1–2 H2s as the questions people search. At least one table where useful. Link 2–4 related live posts.
- Worldwide audience: plain international English, no UK-only framing. Where rules differ by country, say which
  country (UK, US, EU, India, Pakistan, etc.) and link that country's official source.
- Not legal, tax or financial advice; point readers to the official source or a professional.

## Facts (0% tolerance)
Every price, plan, limit, version, rule and date is verified today on the official source (the software maker's
own docs/help/pricing page, government or regulator sites) and listed in sources. Unverifiable = leave it out or
describe it in general terms. Never invent statistics, quotes, ratings or test results. Formulas are tested in code
where possible.

## Theme and covers (owner chose "Colour by topic", 26 Dec 2026)
- No photos. Every post card and article top is a coloured cover made by the build: topic colour + title + drawn icon. This is why nothing can show as broken. Don't bring photos back.
- Topic colours are set once in static/styles.css (`.t-<section slug>`; the same two colours are in content/site.json). Keep text contrast at 4.5:1 or more.
- The icon is chosen from the title in icons.mjs. To pick one by hand add "icon": "<name>" to the front matter; look at the names in icons.mjs.
- 3D drawings are made in code in art3d.mjs: one scene per topic (SCENES), a floating tile with the post's own icon, and hero() for the homepage. No image or video files.
- Motion: article and topic drawings move for about 4 seconds when the page opens, then stop. Only the homepage scene keeps moving, and it must keep its Pause button. Everything stops for people who turn motion off on their device. Don't add motion next to text that people are reading.
- image, imageAlt and imageCredit are not used any more. New posts don't need them.
- Tables with three or more columns turn into small cards on phones by themselves. Keep column names short.
- After adding a post or changing a title, make the share picture: `node build.mjs && python3 tools/make_covers.py && node build.mjs`, and commit static/og/<slug>.png. For a changed title, delete the old picture first. A post without one shares the general picture.

## Build, push, verify
1. `node build.mjs` must pass (it fails on missing fields, bad sections or broken internal links).
2. git add -A; commit as user.name "msbalouchh", user.email "msbalouchh@users.noreply.github.com"; git pull --rebase;
   push to main. Never force-push.
3. Wait about 1–2 minutes, then WebFetch https://www.scaleandstack.com/<slug> for every new/updated post and confirm it
   loads with the new content (the Vercel connector may not see this project; use it only if it does).
4. IndexNow: if OpenSEO has a Scale & Stack project, submit new/changed URLs with submit_indexnow_urls.
5. Log in msbalouchh/blog-ops/ops-log.md with blog name "Scale & Stack".

## Site settings (content/site.json)
prelaunch: true adds noindex and blocks robots; keep false once live. adsense: set the ca-pub id only when the owner
gives it. email: empty until the owner gives a contact address (then add it to the About and Privacy pages).

## Business kit (added 22 Dec 2026)
- Nine generators plus the /business-kit hub. Page text: content/kit.mjs. Behaviour: static/kit/kit.js (one file, one shared page model drawn as screen, PDF and Excel). Styles: static/kit/kit.css. Libraries are self-hosted in static/kit with LICENSES.txt.
- Owner rules: always free, no watermark, only the small "Made with Scale & Stack" line. No pay stub generator and no copies of shop receipts (fraud risk).
- Everything stays in the reader's browser (localStorage keys start with "kit:"). Never send it anywhere without the owner's approval and a privacy page update.

## Cookies (added 25 Dec 2026)
- `static/cookies.js` is the cookie popup, the same file on all six blogs. The cookie policy page is `content/pages/cookies.md`.
- No optional cookies are used today, so the popup is a short notice. When the AdSense client id is set in the site settings, the build switches it to Accept / Reject and holds back every ad request until the reader accepts.
- Before setting that id, or adding any other tracker, embed or cookie: update the cookie policy and privacy pages first, and use a consent tool certified by Google for personalised ads in the UK, EEA and Switzerland (AdSense > Privacy & messaging). Never run two consent popups at once.

## Diagrams and practice files (added 26 Dec 2026)
- In a post: `:::diagram name`, then the caption, then `:::`. Drawings live in diagrams.mjs as HTML with real text, so they fit phones and screen readers. The build stops on an unknown name.
- Bars and ranges must be drawn to scale. Drawn app windows must say "drawing, not a screenshot" in the caption. Made-up examples must say so.
- tools/make_workbooks.py makes the XLOOKUP, first customers and idea validation files. After running it, recalculate the last two so previews show numbers.
- update-chrome-critical-flaw-december-2026 is now the lasting "how to update Chrome" guide. When Google releases a new stable version, update its version table, takeaways and dates. Keep the address.
- Use ```text for messages and templates people send to each other, ```prompt for AI prompts, ```formula for formulas.
