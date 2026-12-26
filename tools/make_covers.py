"""Makes the 1200x630 share pictures in static/og/ (what WhatsApp, Facebook and Google show).
Run after adding a post or changing a title:  node build.mjs && python3 tools/make_covers.py && node build.mjs
Only missing pictures are made. Add --all to remake every one. Needs Python Playwright and Google Chrome."""
import json, os, re, shutil, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); os.chdir(ROOT)
OUT = "static/og"; os.makedirs(OUT, exist_ok=True)
CSS = """<style>body{margin:0}.c{width:1200px;height:630px;box-sizing:border-box;padding:64px 70px;background:var(--bg);color:var(--fg);position:relative;display:flex;flex-direction:column;gap:22px}
.c .k{font:600 28px/1.2 var(--sans);color:var(--fg)}.c .h{font:800 70px/1.05 var(--display);letter-spacing:-.03em;max-width:1040px}
.c .scene{position:absolute;right:26px;bottom:8px;width:390px}.c .wm{margin-top:auto;font-size:38px;color:var(--fg)}.c .wm em{color:inherit}</style>"""
WM = '<span class="wm">Scale<em>&amp;</em>Stack</span>'
site = json.load(open("content/site.json")); names = {s["slug"]: s["name"] for s in site["sections"]}
jobs = [("default", "<div class='c' style='--bg:#0C447C;--fg:#fff'><span class='h' style='font-size:84px'>AI, tools and growth for people who work, build and earn online</span>" + WM + "</div>")]
for f in sorted(os.listdir("content/posts")):
    m = json.loads(open("content/posts/" + f).read().split("\n---\n")[0]); slug = m["slug"]
    if not os.path.exists(f"dist/{slug}.html"): continue
    art = re.search(r'<header class="acover.*?(<svg class="scene.*?</svg>)', open(f"dist/{slug}.html").read(), re.S)[1]
    t = m.get("coverTitle") or m["title"]
    t = t if len(t) <= 78 else m.get("seoTitle") or t
    jobs.append((slug, f"<div class='c t-{m['section']}'><span class='k'>{names[m['section']]}</span><span class='h'>{t.replace('&','&amp;').replace('<','&lt;')}</span>{WM}{art}</div>"))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=shutil.which("google-chrome") or None); g = b.new_page(viewport={"width": 1200, "height": 630}, reduced_motion="reduce"); n = 0
    for slug, html in jobs:
        out = f"{OUT}/{slug}.png"
        if os.path.exists(out) and "--all" not in sys.argv: continue
        tmp = "static/_cover.html"; open(tmp, "w").write("<!doctype html><meta charset=utf-8><link rel=stylesheet href=styles.css>" + CSS + html)
        g.goto("file://" + os.path.abspath(tmp)); g.evaluate("document.fonts.ready"); g.screenshot(path=out); n += 1
    b.close()
if os.path.exists("static/_cover.html"): os.remove("static/_cover.html")
print(n, "pictures made")
