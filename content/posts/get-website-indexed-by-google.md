{
 "slug": "get-website-indexed-by-google",
 "section": "marketing",
 "kicker": "SEO",
 "quick": true,
 "title": "How to get a new website indexed by Google, step by step",
 "seoTitle": "How to get your website indexed by Google",
 "description": "How to get a new website indexed by Google: check with a site: search, set up Search Console, submit a sitemap, request indexing and fix the usual blockers.",
 "standfirst": "What Google says actually helps a new site get found, in the order to do it, and the mistakes that keep pages out.",
 "date": "2026-12-17",
 "time": "07:50",
 "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
 "imageAlt": "Laptop showing charts on a glass-top table",
 "imageCredit": "https://unsplash.com/photos/laptop-computer-on-glass-top-table-hpjSkU2UYSU",
 "takeaways": [
  "Google usually finds sites on its own, but a sitemap in Search Console speeds up discovery.",
  "Use the URL Inspection tool for a few important pages; it has daily limits.",
  "Crawling can take from a few days to a few weeks, and a request never guarantees indexing.",
  "Check for noindex tags, robots.txt blocks and login walls before anything else."
 ],
 "faq": [
  {"q": "How long does Google take to index a new website?", "a": "Google says crawling can take from a few days to a few weeks, and that it can take a few weeks to notice a brand new site. Requesting indexing does not guarantee a page will be included."},
  {"q": "Do I have to pay Google to be indexed?", "a": "No. Inclusion in Google Search is free. Be wary of anyone selling guaranteed indexing or paid links, which can break Google's spam policies."},
  {"q": "How many URLs can I submit with the URL Inspection tool?", "a": "Google sets daily limits on inspection and indexing requests but does not ask you to use it for every page. For many pages, submit a sitemap instead."},
  {"q": "Why does a site: search not show all my pages?", "a": "Google says the site: operator does not necessarily return every indexed URL. Use the Page indexing report in Search Console for a fuller picture."}
 ],
 "sources": [
  {"name": "Google Search Central: Get on Google", "url": "https://developers.google.com/search/docs/fundamentals/get-on-google"},
  {"name": "Google Search Central: Ask Google to recrawl your URLs", "url": "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl"},
  {"name": "Search Console Help: URL Inspection tool", "url": "https://support.google.com/webmasters/answer/9012289"}
 ]
}
---
To get a new website indexed by Google, add it to Google Search Console, submit an XML sitemap, and use the URL Inspection tool to request indexing for your most important pages. Then make sure nothing blocks Google, such as a noindex tag, a robots.txt rule or a login page. Google says a new site can take a few weeks to be noticed, and that requesting a crawl never guarantees a page will appear in results.

## Step 1: check whether you are already indexed

Search Google for `site:yourdomain.com`. If pages appear, Google already knows about your site. Google notes this search does not necessarily show every indexed page, so if you see only some, that is not a problem by itself.

## Step 2: make sure nothing is blocking Google

Most "Google won't index my site" problems come from one of these. Check them before you do anything else.

| Blocker | How to check | Fix |
|---|---|---|
| noindex tag | View the page source and search for "noindex" | Remove the tag from pages you want in Google |
| robots.txt block | Open yourdomain.com/robots.txt | Remove any `Disallow: /` that covers your pages |
| Login or password page | Open the site in a private window | Make public pages load without signing in |
| Content only in images or video | Check that your main text is real text | Add written text to every important page |
| No links pointing in | Search for your brand name | Get listed where your audience already looks |

:::warning Pre-launch settings left on
Many site builders have a "hide from search engines" switch for sites still being built. It is easy to forget to turn it off at launch, and it quietly keeps the whole site out of Google.
:::

## Step 3: add your site to Search Console

Google Search Console is free. Add your site as a property and verify that you own it, usually with a DNS record at your domain provider or a file or tag on the site. A domain property covers every version of your site, including www and non-www, so choose that if you can.

## Step 4: submit a sitemap

A sitemap is a file listing the pages you want Google to know about, usually at yourdomain.com/sitemap.xml. Most website platforms create one automatically. Google describes sitemaps as an important way to discover URLs, especially after launching a new site.

1. In Search Console, open **Sitemaps**.
2. Enter your sitemap address and click **Submit**.
3. Check back after a few days to see how many pages were discovered.

Google's help also recommends including accurate last-modified dates in your sitemap, so it can tell which pages have changed.

## Step 5: request indexing for key pages

For your homepage and a handful of important pages, use the URL Inspection tool:

1. Paste the full page address into the search bar at the top of Search Console.
2. If it says the URL is not on Google, click **Request indexing**.
3. Google runs a quick check and, if the page passes, adds it to its crawl queue.

Google sets daily limits on these requests, and asking again for the same page does not make it faster. Use the tool for a few pages, and rely on your sitemap for the rest.

## Step 6: wait, and keep publishing

Google's documentation says crawling can take anywhere from a few days to a few weeks. While you wait:

- Publish useful, original pages that answer real questions.
- Link your new pages to each other so Google can follow the trail.
- Get mentioned where your audience already is, such as industry directories, partners or local listings. Google warns against paying for links.

## Reading the results in Search Console

The URL Inspection tool shows one of two main messages. "URL is on Google" means the page is eligible to appear in results, though Google notes this is not a promise that it will rank. "URL is not on Google" means it cannot appear yet, and the Page indexing section explains why.

The **Page indexing** report shows every page Google has found and the reason any are not indexed. "Discovered, currently not indexed" and "Crawled, currently not indexed" are common for new sites and often clear up with time and more links.

## Quick checklist

- Site loads in a private window with no login
- No noindex tag on pages you want found
- robots.txt does not block those pages
- Search Console property added and verified
- Sitemap submitted
- Homepage and key pages requested in URL Inspection
- At least a few genuine links pointing to the site

Once your pages are indexed, the next question is whether they are good enough to earn money. Our guide to [AdSense approval requirements](/adsense-approval-requirements) covers what Google looks for.
