# Firefox Add-ons Listing — Starweight

> Last Updated: 2026-12-11

Everything to paste into [addons.mozilla.org](https://addons.mozilla.org/developers/)
(AMO), in the order the "Submit a New Add-on" flow asks for it. It's free: there's
no registration fee. Sign in with a Firefox account.

## 1. Distribution

**How to distribute this version**: On this site (a public listing on addons.mozilla.org).

## 2. Upload Version

Upload `dist/starweight-firefox.zip`, built by `scripts/package.sh`. It's the same
code as the Chrome ZIP plus Firefox's `browser_specific_settings`:

- add-on ID `starweight@mco.dev` (permanent: every future version must keep it)
- `data_collection_permissions: { required: ["none"] }`, Mozilla's required
  "collects no data" declaration. AMO reads it from the manifest, so there's no
  separate data form to fill in.
- minimum Firefox 140 (the first version that understands that declaration)
- no `gecko_android` key, so it isn't marked compatible with Firefox for Android

**Compatible platforms**: tick **Firefox** only, not **Firefox for Android**.
Amazon serves phones a different search page layout that Starweight hasn't been
tested on yet.

## 3. Source Code

**Do you need to submit source code?** No. Nothing is minified, bundled or
generated: the ZIP holds the same readable files as the repository.

## 4. Describe Add-on

**Name**: Starweight

**Add-on URL**: `starweight` (gives https://addons.mozilla.org/firefox/addon/starweight/)

**Summary** (127 of 250 characters):

```
Re-ranks Amazon search results by how well-reviewed each product really is, weighing star ratings by how many people gave them.
```

**Description** (AMO allows a little formatting: line breaks and simple lists render):

```
Starweight re-ranks Amazon search results so the products buyers really like come first.

Sort Amazon by average customer review and the top fills up with products that have three or four ratings, all five stars. Starweight weighs every product's stars by how many people gave them, so a 4.7 from three thousand buyers beats a 5.0 from three, and a lukewarm best-seller doesn't win on volume alone. The best product is often several pages deep; Starweight brings it to the top.

Features
• Best reviewed: results sorted by Starweight's score, which balances the star rating against the number of ratings.
• A badge on every product with its rank, score and ratings, and how far it moved from Amazon's order (for example "Amazon #12 ▲9").
• Most ratings and Amazon's order: switch sorts with one click.
• Finds what you asked for: search for a particular book or product by name and Amazon's exact match stays at the top, marked "Best match".
• Hide sponsored: clear out the ads with one switch.
• Scan more pages: pulls in the next few pages of results, one at a time, so the best product can come from page 5.

How to use
1. Search on amazon.com or amazon.co.uk as usual.
2. The Starweight bar appears above the results, already sorted by best reviewed.
3. Click a sort, hide sponsored listings, or press "Scan 4 more pages" to look deeper.

How the score works
Every product starts as if it already had 25 ratings of 3.5 stars, and its real ratings pull the score toward its true average. A handful of ratings barely moves it; thousands settle it.

Privacy
Starweight collects nothing. It has no servers, accounts, analytics, ads or affiliate links. It reads the search page you're looking at, in your own browser, and saves only your sort choice and the sponsored switch on your computer.

Starweight is an independent project, not affiliated with, endorsed by or sponsored by Amazon.
```

**This add-on is experimental**: leave unticked.

**Requires payment, non-free services or software**: leave unticked.

**Categories**: Shopping

**Tags**: amazon, shopping, reviews, ratings, search

**Support email**: leave blank (it would be shown publicly).

**Support website**: https://github.com/mco-gh/starweight/issues

**Homepage**: https://mco.dev/starweight/

**License**: your choice. The repository has no license file yet, so
**All Rights Reserved** matches it today. Pick **MIT** if you're happy for others
to reuse the code (then add a matching `LICENSE` file to the repo).

**Privacy policy**: tick "This add-on has a privacy policy" and paste:

```
Starweight collects nothing. It has no servers, no analytics, no accounts and no affiliate links, and it never sends anything anywhere. It reads the Amazon search page you're looking at, in your own browser, and when you ask it to scan more pages it loads them from Amazon just as if you'd clicked "Next". The only thing it saves is your choice of sort and the sponsored switch, on your own computer. Full policy: https://mco.dev/starweight/privacy.html
```

**Notes to reviewer**:

```
Starweight is a content script that runs only on amazon.com and amazon.co.uk search result pages (/s?...). It reads the product cards on the page, scores them, and re-orders them; it has no background script, no remote code and no network requests other than one: "Scan 4 more pages" fetches the next pages of the same Amazon search (same origin, ?page=N), one at a time with a 1.2 s pause, using content.fetch so the request is made as the page. The only permission is storage, for the sort choice and the hide-sponsored switch.

To test: install, then visit https://www.amazon.com/s?k=cordless+phone. A "Starweight" bar appears above the results and every product gets a badge. Source: https://github.com/mco-gh/starweight
```

## 5. After submitting: listing images

On the add-on's **Edit Product Page → Images**:
- **Icon**: taken from the manifest (`icons/icon-128.png`); nothing to upload.
- **Screenshots**: `store-assets/screenshot-1.jpg` and `store-assets/screenshot-2.jpg`
  (1280×800, the same as the Chrome listing). Captions:
  1. "The best-reviewed products first: today's #1 was #22 on Amazon"
  2. "Hide sponsored listings with one switch"

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 0.5.2 | 2026-12-11 | Fix: "Best match" missed titles when Amazon put a label right before them | Draft |
| 0.5.1 | 2026-12-11 | First Firefox submission; page scans use content.fetch in Firefox | Submitted 2026-12-11 |
