# Starweight

A browser extension that re-ranks Amazon search results by how well-reviewed
each product really is, with a home page at https://mco.dev/starweight/.
It's a 2026 revival of
[AmaZoom (2010)](https://mco.dev/a-better-way-to-search-amazon.com/).

Amazon's "sort by average customer review" puts a product with three 5-star
ratings above one with thousands of 4.7s. Starweight scores every product with
a Bayesian average instead: each product starts as if it had 25 ratings of
3.5★, and real ratings pull it toward its true average. A few perfect ratings
barely move the score. Thousands of strong ratings do.

## What it does

On an amazon.com or amazon.co.uk search results page it adds:

- **A toolbar** with three sorts: Best reviewed (the Starweight score), Most
  ratings, and Amazon's order. It also has a **Hide sponsored** switch.
- **A badge on every product** showing its Starweight rank and score, its stars
  and rating count, and where Amazon had ranked it, with how far Starweight moved
  it (for example "Amazon #12 ▲9"). Hover a badge to see which results page it
  came from.
- **Scan 4 more pages**, which loads the next result pages one at a time, with
  a pause between them, and merges them in. The best product is often several
  pages deep. Scanning stops if Amazon shows a robot check.

Everything runs in your own browser, on the page you asked for. The extension
has no servers, analytics, or affiliate links. Your sort choice is saved locally.

## Install

Get it from the [Chrome Web Store](https://chromewebstore.google.com/detail/starweight/mmmadkbihgnhpnfcoalnlbfcnpdamnid)
(works in Chrome, Edge, Brave and other Chromium browsers). There's a live demo
and manual install steps at https://mco.dev/starweight/.

From a checkout: open `chrome://extensions`, turn on **Developer mode**, click
**Load unpacked** and choose this folder. Then search on https://www.amazon.com
or https://www.amazon.co.uk.

## Develop

- `src/score.js` contains the scoring and parsing helpers. It has no DOM code
  and is tested in node.
- `src/parse.js` reads product cards from Amazon's markup, with fallbacks for
  older and newer layouts.
- `src/content.js` builds the toolbar and badges, re-orders the cards, and
  scans more pages.
- `test/fixture.html` is a mock results page with both markup styles. Serve
  the folder over http and open it to see the UI without Amazon.
- `index.html` and `site/` are the landing page, served at mco.dev/starweight/
  (this repo is a submodule of mco.dev). Its demo (`site/demo.js`) builds
  made-up results and runs the real `src/` code on them.

## Release

1. Bump `version` in `manifest.json`.
2. Run `scripts/package.sh` to build `dist/starweight.zip` (Chrome) and
   `dist/starweight-firefox.zip` (Firefox: the same files plus its add-on ID and
   data declaration, which Chrome would flag as unknown manifest keys).
3. Make a GitHub release with both attached. The landing page's download button
   always points at the latest release's `starweight.zip`:

   ```bash
   gh release create v0.5.1 dist/starweight.zip dist/starweight-firefox.zip --title "Starweight 0.5.1" --notes "..."
   ```

4. Upload `starweight.zip` to the Chrome Web Store (`CHROMEWEBSTORE.md`) and
   `starweight-firefox.zip` to Firefox Add-ons (`FIREFOX.md`).

```bash
node --test test/*.mjs
```

Supported: amazon.com and amazon.co.uk. Both use English labels and
comma-separated numbers. Adding another English-language Amazon site such as
amazon.ca or amazon.com.au is just a line in `manifest.json`. Sites in other
languages need their "out of 5 stars", "ratings" and "Sponsored" wording
added to `src/parse.js`.

## Chrome Web Store

`CHROMEWEBSTORE.md` has every listing field ready to paste: descriptions,
single purpose, permission justifications, privacy answers and version
history. The icon, screenshots and promo tile are in `icons/` and
`store-assets/`, rendered from HTML by `store-assets/render.mjs`. The privacy
policy is `privacy.html`, served at https://mco.dev/starweight/privacy.html.

## License

Code by Marc Cohen is licensed under the [Apache License 2.0](LICENSE). If you
redistribute it or build on it, keep the [NOTICE](NOTICE) file with your copy, as the
license requires. I'd also appreciate a credit in your README and on any website or app
you make from it, such as: *Based on [Starweight](https://github.com/mco-gh/starweight) by Marc Cohen.*
Third-party code and data keep their own licenses, as noted above and in `vendor/`.
