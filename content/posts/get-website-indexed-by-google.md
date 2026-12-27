{
 "slug": "get-website-indexed-by-google",
 "section": "marketing",
 "kicker": "Real numbers",
 "quick": true,
 "title": "How to get a new website indexed by Google, step by step",
 "seoTitle": "How to get your website indexed by Google",
 "description": "How to get a new website indexed by Google, using this site's real Search Console numbers: 9 of 54 addresses indexed after 8 days.",
 "standfirst": "We followed these steps on this website. Eight days after launch, Google had indexed 9 of the 54 addresses it knew about. Here is the full report, what each line means and what we are doing next.",
 "date": "2026-12-17",
 "time": "07:50",
 "takeaways": [
  "Submitting a sitemap is not enough. Google read ours, visited many pages and still left most of them out.",
  "Some 'not indexed' lines are normal: redirects, and pages you hide on purpose.",
  "\"Crawled\" means Google read the page and has not added it. \"Discovered\" means it knows the address but has not visited yet.",
  "Fix blockers first, then improve your weakest pages and earn a few real links. Asking again and again does not speed it up."
 ],
 "faq": [
  {
   "q": "How long does Google take to index a new website?",
   "a": "Google says crawling can take from a few days to a few weeks, and it doesn't promise to index any page. On this site, Google visited within two days of launch, but after eight days it had indexed 9 of 54 known addresses."
  },
  {
   "q": "Do I have to pay Google to be indexed?",
   "a": "No. Inclusion in Google Search is free. Be wary of anyone selling guaranteed indexing or paid links, which can break Google's spam policies."
  },
  {
   "q": "How many URLs can I submit with the URL Inspection tool?",
   "a": "Google sets daily limits on inspection and indexing requests but does not ask you to use it for every page. For many pages, submit a sitemap instead."
  },
  {
   "q": "Why does a site: search not show all my pages?",
   "a": "Google says the site: operator does not necessarily return every indexed URL. Use the Page indexing report in Search Console for a fuller picture."
  },
  {
   "q": "Should every page on my site be indexed?",
   "a": "No. Google says not to expect every URL to be indexed. Redirects, duplicates and pages you hide on purpose should stay out. Check that your important pages are in."
  }
 ],
 "sources": [
  {
   "name": "Google Search Central: Get on Google",
   "url": "https://developers.google.com/search/docs/fundamentals/get-on-google"
  },
  {
   "name": "Google Search Central: Ask Google to recrawl your URLs",
   "url": "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl"
  },
  {
   "name": "Search Console Help: URL Inspection tool",
   "url": "https://support.google.com/webmasters/answer/9012289"
  },
  {
   "name": "Search Console Help: Page indexing report",
   "url": "https://support.google.com/webmasters/answer/7440203?hl=en"
  }
 ],
 "updated": "2026-12-27",
 "checked": "2026-12-27"
}
---
To get a new website indexed by Google, make sure nothing blocks it, add it to Search Console, submit a sitemap and request indexing for your most important pages. Then expect to wait. Google says crawling can take from a few days to a few weeks, and it doesn't promise to index any page.

We did all of this for the site you are reading. Most pages were still not in Google after a week, so here are the real numbers.

## What happened when we launched this site?

Scale & Stack went live on 17 December 2026. This is our own Page indexing report, with data up to 25 December.

:::diagram index-report
Our Search Console report for scaleandstack.com, data to 25 December 2026. Bars are drawn to scale.
:::

| Date | What happened |
|---|---|
| 17 December | The site went live |
| 18 December | We submitted the sitemap. Google started visiting pages |
| 19 December | Google visited most of the pages it has read so far |
| 20 December | Google last read our sitemap, which then listed 45 pages |
| 25 December | 9 addresses indexed out of 54 known |
| 27 December | Four newer pages we checked were still unknown to Google |

Even the 9 are not all articles. They are the homepage, one section page, five articles and two spreadsheet files.

**What we learned:** a sitemap gets you noticed. It doesn't get you in. Google came quickly, looked around, and then slowed down.

## What does each status mean?

| Status in Search Console | Plain meaning | Our pages | What to do |
|---|---|---|---|
| Crawled, currently not indexed | Google read it and hasn't added it | 26 | Improve the page, link to it, wait |
| Discovered, currently not indexed | Google knows the address but hasn't visited | 13 | Link to it from strong pages, wait |
| Page with redirect | The address sends people to another one | 5 | Nothing, if the redirect is right |
| Excluded by 'noindex' tag | You told Google to stay out | 1 | Nothing, if you meant it |

Our 5 redirects were things like the address without "www". The noindex page is one that shows our logo. Both are correct, so we left them alone. **Don't try to get this report to zero.** Google itself says not to expect every URL to be indexed.

Two of the 26 "crawled" lines show how to read the list with care. One was our RSS feed, which nobody needs to find in Google. Another was our guide comparing [XLOOKUP and VLOOKUP](/xlookup-vs-vlookup). That one matters to us, so it gets the work.

## Step 1: check that nothing blocks Google

Do this before anything else.

| Blocker | How to check | Fix |
|---|---|---|
| noindex tag | View the page source and search for "noindex" | Remove it from pages you want in Google |
| robots.txt | Open yourdomain.com/robots.txt | Remove a `Disallow: /` that covers your pages |
| Login page | Open the site in a private window | Let public pages load without signing in |
| Error page | Use URL Inspection, then **Test live URL** | Fix the error, then test again |

:::warning Pre-launch settings left on
Many site builders have a "hide from search engines" switch. We used one before launch too. Check it on the day you go live, because it hides the whole site without any warning.
:::

## Step 2: add your site to Search Console

It is free. Choose a **domain property** if you can, because it covers every version of your address, with and without www. You prove that you own the site with a record at your domain provider.

## Step 3: submit your sitemap

1. Find it. It is usually at yourdomain.com/sitemap.xml.
2. In Search Console, open **Sitemaps**, enter the address and click **Submit**.
3. Come back in a few days and look at two things: **Last read** and **Discovered pages**.

If "Last read" is older than your newest pages, Google hasn't seen the new list yet. Ours was a week behind.

## Step 4: request indexing for your best pages

1. Paste the full address into the search bar at the top of Search Console.
2. Click **Test live URL** to check that Google can open it.
3. Click **Request indexing**.

There is a quota, so choose the pages that matter most. Google says asking several times for the same page doesn't make it any faster.

## Step 5: what if Google read the page and left it out?

Google doesn't tell you why. So we read all 18 of our articles on the list and asked three questions about each one:

| Question | If the answer is no |
|---|---|
| Does it have something other sites don't, such as a test, a file, real numbers or a worked example? | Add it, or join the page to a better one |
| Do other pages on the site link to it, in the text? | Add two or three links where they help the reader |
| Would the reader still need to search again afterwards? | Answer what is missing |

Four of our guides failed the first question. **This page was one of them.** The first version explained the steps correctly, but so do many other sites. That is why it now has our own numbers.

We can't promise this will work. We will update this page with the next report, whatever it shows.

## Step 6: earn a few real links

On 27 December, Search Console showed **no links** to us from other websites. That is normal for a new site, and it is worth fixing. Start with places that already know you: your other websites, your social profiles, suppliers, partners and local groups. Google warns against paying for links.

## Your weekly 10-minute check

1. Open **Pages** and write down three numbers: indexed, crawled and discovered.
2. Open the "crawled" list. Is there a page there that matters to you? Work on that one.
3. Open **Sitemaps** and check the "Last read" date.
4. Request indexing for pages you have really improved.

Once your pages are in, the next question may be whether they can earn money. See what Google checks in our guide to [AdSense approval](/adsense-approval-requirements).
