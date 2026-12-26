# Scale & Stack

Magazine site: AI, tools and growth for people who work, build and earn online.

- Build: `node build.mjs` writes `dist/` (zero dependencies). Vercel runs the same command (`vercel.json`).
- Content: `content/site.json` (name, sections), `content/posts/*.md` (articles).
- Theme: `static/styles.css`, cover icons: `icons.mjs`, share pictures: `tools/make_covers.py`, behaviour: `static/main.js`.
- `prelaunch: true` in `site.json` keeps the site out of Google (noindex + robots block). Set it to false at launch.
