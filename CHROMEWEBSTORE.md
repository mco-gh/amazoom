# Chrome Web Store Listing — Starweight

> Last Updated: 2026-12-08

Everything to paste into the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).
Fields are in the order the dashboard asks for them.

## Package

Upload `dist/starweight.zip`, built by `scripts/package.sh` (manifest, `src/` and
`icons/` only). It's the same file as the latest GitHub release.

## Store Listing tab

**Extension Name** (from the manifest): Starweight

**Short Description** (from the manifest, 127 of 132 characters):

```
Re-ranks Amazon search results by how well-reviewed each product really is, weighing star ratings by how many people gave them.
```

**Detailed Description** (plain text; the store ignores markdown):

```
Starweight re-ranks Amazon search results so the products buyers really like come first.

Sort Amazon by average customer review and the top fills up with products that have three or four ratings, all five stars. Starweight weighs every product's stars by how many people gave them, so a 4.7 from three thousand buyers beats a 5.0 from three, and a lukewarm best-seller doesn't win on volume alone. The best product is often several pages deep; Starweight brings it to the top.

FEATURES
• Best reviewed: results sorted by Starweight's score, which balances the star rating against the number of ratings.
• A badge on every product with its rank, score and ratings, and how far it moved from Amazon's order (for example "Amazon #12 ▲9").
• Most ratings and Amazon's order: switch sorts with one click.
• Finds what you asked for: search for a particular book or product by name and Amazon's exact match stays at the top, marked "Best match".
• Hide sponsored: clear out the ads with one switch.
• Scan more pages: pulls in the next few pages of results, one at a time, so the best product can come from page 5.

HOW TO USE
1. Search on amazon.com or amazon.co.uk as usual.
2. The Starweight bar appears above the results, already sorted by best reviewed.
3. Click a sort, hide sponsored listings, or press "Scan 4 more pages" to look deeper.

HOW THE SCORE WORKS
Every product starts as if it already had 25 ratings of 3.5 stars, and its real ratings pull the score toward its true average. A handful of ratings barely moves it; thousands settle it.

PRIVACY
Starweight collects nothing. It has no servers, accounts, analytics, ads or affiliate links. It reads the search page you're looking at, in your own browser, and saves only your sort choice and the sponsored switch on your computer. Privacy policy: https://mco.dev/starweight/privacy.html

PERMISSIONS
• Amazon search pages: Starweight runs only on amazon.com and amazon.co.uk search results pages, to read and re-order the results.
• Storage: remembers your sort choice and the sponsored switch.

Starweight is an independent project, not affiliated with, endorsed by or sponsored by Amazon.

Try the live demo, or report a problem: https://mco.dev/starweight/
```

**Category**: Shopping

**Language**: English

**Graphic assets** (all in `store-assets/`, regenerate with the commands in its README section below):

| Asset | Dimensions | Status | File |
|-------|-----------|--------|------|
| Store icon | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Screenshot 1 | 1280×800 | ✅ Ready | `store-assets/screenshot-1.jpg` |
| Screenshot 2 | 1280×800 | ✅ Ready | `store-assets/screenshot-2.jpg` |
| Small promo tile | 440×280 | ✅ Ready | `store-assets/promo-tile-440x280.jpg` |
| Marquee promo tile | 1400×560 | Not made (optional, only used if Google features it) | |

Screenshot notes: both show the real extension UI (toolbar and badges) running on the
landing page's example results, which are made-up products, labeled as examples. A
screenshot of Starweight on a real Amazon search would also work well as a third.

**Official URL**: none (needs a verified domain; optional)

**Homepage URL**: https://mco.dev/starweight/

**Support URL**: https://github.com/mco-gh/starweight/issues

**Mature content**: No

## Privacy tab

**Single purpose**:

```
Re-orders Amazon search results by a review score that weighs each product's star rating by its number of ratings.
```

**Permission justifications**:

| Permission | Type | Justification to paste |
|------------|------|------------------------|
| `storage` | permissions | Saves two settings on the user's computer: the chosen sort order (best reviewed, most ratings or Amazon's order) and whether sponsored listings are hidden, so they persist between searches. Nothing else is stored. |
| `https://www.amazon.com/s*`, `https://www.amazon.co.uk/s*` | host permissions (content script matches) | The extension's only function is to read and re-order the product results on Amazon search results pages. It runs on those pages only, not on product pages, checkout or any other site. When the user presses "Scan more pages", it loads the next pages of the same search from the same Amazon site. |

**Remote code**: No, I am not using remote code. (All JavaScript is in the package.)

**Data usage**: check **none** of the data types. Starweight reads the star ratings,
rating counts, titles and sponsored labels on the Amazon search page in order to
re-order them, but that happens only in the browser and nothing is collected,
stored (beyond the two settings above) or transmitted.

Certifications (check all three):
- [x] I do not sell or transfer user data to third parties, outside of the approved use cases
- [x] I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- [x] I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL**: https://mco.dev/starweight/privacy.html

## Distribution tab

**Payments**: Free of charge

**Visibility**: Public

**Regions**: All regions (it only does anything on amazon.com and amazon.co.uk pages)

## Account (one-time, in the dashboard's Account page)

- **Publisher name**: Marc Cohen
- **Contact email**: your developer account email, verified in the dashboard (shown on the listing)
- One-time $5 registration fee

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 0.5.2 | 2026-12-11 | Fix: "Best match" missed titles when Amazon put a label right before them | Draft |
| 0.5.1 | 2026-12-11 | Firefox support (no change in Chrome); supersedes 0.5.0 | Draft |
| 0.5.0 | 2026-12-10 | An exact match for the search (e.g. a book title) stays first, marked "Best match" | Draft |
| 0.4.0 | 2026-12-08 | First store submission: icons, homepage link | Published 2026-12-09 |
| 0.3.0 | 2026-12-08 | Renamed from AmaZoom to Starweight | GitHub release only |
| 0.2.0 | 2026-11-22 | amazon.co.uk support; Amazon rank and movement on badges | GitHub release only |

## Review Notes

### Things a reviewer might ask about

- **Amazon in the description**: Amazon is named only to say which site the extension
  works on, with a non-affiliation statement. The name, icon and graphics don't use
  Amazon's name, logo or colors.
- **Scan more pages**: makes ordinary page requests to the same Amazon search the user
  is viewing, one at a time with a pause, at most 4 per click, and stops if Amazon shows
  a robot check.

### Rejection History

None yet.

## Regenerating the assets

```bash
cd store-assets
node render.mjs "file://$PWD/icon.html?size=128&pad=16" 128 128 ../icons/icon-128.png
node render.mjs "file://$PWD/screenshot.html?h=…&p=…" 1280 800 screenshot-1.jpg shot-scan.js
node render.mjs "file://$PWD/tile.html" 440 280 promo-tile-440x280.jpg
```

(Icons 16, 32 and 48 use `size=16&pad=0`, `size=32&pad=0` and `size=48&pad=2`.
`render.mjs` uses Chrome Beta; set `CHROME` to use another browser binary.)
