# JioTransit website

The website for JioTransit, the Singapore bus and MRT app: live bus timings,
MRT routes, and an alert before your stop.

**Live site:** https://jiotransit.com/

- [Home](https://jiotransit.com/)
- [Download](https://jiotransit.com/beta/): App Store and Google Play badges. It keeps the
  `/beta/` address because old links, QR codes and tinyurl.com/jiobeta point there.
- [Support](https://jiotransit.com/support/)
- [Privacy policy](https://jiotransit.com/privacy/)

The address is `jiotransit.com` (the `CNAME` file; its DNS is on Cloudflare).
GitHub sends the old address, https://shengxue97.github.io/jiotransit-web/ and
every page under it, on to it. Never delete `CNAME`: links, store listings and
QR codes use both addresses.

`app-ads.txt` says who may sell the app's ads. AdMob reads it at the domain
both stores name as the developer's website, so it stays at the top here.

Static pages served by GitHub Pages from `main`; pushing to `main` publishes
the site. One stylesheet (`assets/site.css`), a small script
(`assets/nav.js`) for instant page switches, and `assets/campaign.js` for
campaign tags.

## Found by search engines and AI assistants

- `robots.txt` lets every crawler in and names the ones that matter; `sitemap.xml`
  lists the pages; `llms.txt` sums the app up for AI assistants. A new page goes into
  the last two, and into every page's footer.
- Each page's facts are in its head as JSON-LD (schema.org). Questions there are the
  ones on the page, word for word. State only what the app does: no ratings, no
  "best", nothing the store listings don't say.
- In Cloudflare, AI Crawl Control blocks no crawler.

## What a shared link looks like

Each page has its own title, line and 1200 × 630 picture (`assets/share-*.jpg`) for
Telegram, WhatsApp, Facebook, X, iMessage and the like, in the Open Graph and Twitter
tags of its head. Apps keep an old picture for days: give a changed one a new name.
`assets/getoff.jpg` was the picture before; links shared then still show it.

## Campaign tags on the store badges

Every page loads `assets/campaign.js`, which rewrites the App Store and
Google Play badges so the stores count each install under the campaign that
brought the visitor (the app repo's `marketing/campaigns/README.md`):

- A campaign's smart link (`https://jiotransit-api.xuecoding.workers.dev/go/<token>`)
  sends computers here as `?c=<token>`; phones go straight to their store.
  The token is kept for the rest of the visit (sessionStorage), because
  `nav.js` drops the query string when it switches pages.
- A visitor who came any other way (search, a shared link) is tagged with
  the website's own campaign, **C0005 `c0005_ot_website`**.
- Badges keep their plain store links in the HTML; only the script adds the
  tags. A new badge needs nothing extra, as long as its link starts with
  `https://apps.apple.com/sg/app/jiotransit-sg-bus-mrt/id6819054000` or
  `https://play.google.com/store/apps/details?id=com.nimshade.jiotransit`.
- The tag format must match the app repo's `marketing/campaigns/new_campaign.py`
  and `backend/src/campaigns/campaignLink.ts` (channel codes, `pt=129559414`,
  `utm_medium=social`).
