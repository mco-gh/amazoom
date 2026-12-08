// The landing page's live demo: made-up search results in the same shape as
// Amazon's, so the real extension code (src/*.js, loaded after this) can
// re-rank them. Pages 2 and 3 are served to "Scan more pages" by a fetch
// stand-in, and page 3 hides the best product, as real searches often do.
(() => {
  // [title, rating, ratings count, price, sponsored]
  const PAGES = {
    1: [
      ['Brightline DECT 6.0 Cordless Phone, 3 Handsets, Caller ID', 4.2, 64, 44.99, true],
      ['Corvo Big-Button Cordless Phone for Seniors, Loud Ringer', 3.9, 1480, 32.99, true],
      ['Pellam Slim Cordless Phone with Answering Machine', 5.0, 4, 39.99],
      ['Tamsin Expandable Cordless Phone System, 2 Handsets', 4.9, 18, 54.99],
      ['Halden Cordless Phone, Backlit Keypad, 50-Number Phonebook', 4.3, 21450, 29.99],
      ['Nordwave DECT Cordless Phone with Call Blocking, 2 Handsets', 4.6, 2140, 49.99],
      ['Kestrel Basic Cordless Phone, White', 3.8, 912, 19.99],
      ['Halden Plus Cordless Phone, Answering Machine, 3 Handsets', 4.4, 5310, 64.99],
      ['Orrin Cordless Phone with Bluetooth Cell Link (new)', null, null, 79.99],
      ['Tamsin Duo Cordless Phone, Speakerphone, Silver', 4.7, 233, 42.99],
      ['Kestrel Value Pack Cordless Phones, 4 Handsets', 4.1, 12800, 59.99],
      ['Pellam Retro Cordless Phone, Mint Green', 4.5, 1020, 36.99],
    ],
    2: [
      ['Corvo Amplified Cordless Phone for Hearing Loss', 4.2, 3305, 47.99],
      ['Nordwave Long-Range Cordless Phone, 2 Handsets', 4.7, 3870, 57.99],
      ['Brightline Compact Cordless Phone, Black', 4.0, 760, 24.99],
      ['Orrin Office Cordless Phone, 2-Line, Headset Jack', 4.4, 488, 89.99],
      ['Halden Mini Cordless Phone, 1 Handset', 4.1, 9020, 21.99],
      ['Tamsin Cordless Phone with Large Display, 5 Handsets', 3.6, 141, 74.99],
      ['Kestrel Cordless Phone with Voice Mail Light', 4.3, 1766, 27.99],
      ['Pellam Wall-Mount Cordless Phone', 5.0, 2, 34.99],
    ],
    3: [
      ['Brightline Cordless Phone with Smart Call Blocker', 4.4, 2508, 52.99],
      ['Nordwave Quiet Home Cordless Phone, Call Blocking, 3 Handsets', 4.8, 6412, 69.99],
      ['Corvo Picture-Dial Cordless Phone', 4.0, 377, 38.99],
      ['Halden Waterproof Cordless Phone', 3.9, 655, 45.99],
      ['Kestrel Cordless Phone and Charger Base', 4.2, 58, 23.99],
      ['Orrin Cordless Phone, Noise-Cancelling Handset', 4.5, 840, 61.99],
      ['Tamsin Classic Cordless Phone, Ivory', 4.6, 97, 33.99],
      ['Pellam Cordless Phone, 2 Handsets, Talking Caller ID', 4.3, 4120, 46.99],
    ],
  };
  const HUES = [205, 160, 25, 270, 340, 45, 190, 120];

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const short = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : String(n));

  function card([title, rating, count, price, sponsored], page, i) {
    const asin = `DEMO${page}${String(i + 1).padStart(2, '0')}`;
    const reviews =
      rating == null
        ? '<div class="demo-reviews demo-new">New listing</div>'
        : `<div class="demo-reviews">
            <span class="demo-stars"><span class="demo-star-shape" aria-hidden="true" style="--pct:${(rating / 5) * 100}%">★★★★★</span><span class="a-icon-alt">${rating} out of 5 stars</span></span>
            <a class="demo-count" href="#how" aria-label="${count.toLocaleString('en-US')} ratings">(${short(count)})</a>
          </div>`;
    return `
      <div class="demo-card" data-component-type="s-search-result" data-asin="${asin}">
        <div class="puis-card-container">
          <div class="demo-photo" style="--hue:${HUES[(page * 3 + i) % HUES.length]}" aria-hidden="true">
            <svg viewBox="0 0 64 64"><rect x="22" y="8" width="20" height="46" rx="6"/><rect x="26" y="14" width="12" height="9" rx="2" class="screen"/><g class="keys"><circle cx="28" cy="30" r="1.8"/><circle cx="32" cy="30" r="1.8"/><circle cx="36" cy="30" r="1.8"/><circle cx="28" cy="35" r="1.8"/><circle cx="32" cy="35" r="1.8"/><circle cx="36" cy="35" r="1.8"/><circle cx="28" cy="40" r="1.8"/><circle cx="32" cy="40" r="1.8"/><circle cx="36" cy="40" r="1.8"/></g><rect x="12" y="50" width="40" height="8" rx="4" class="base"/></svg>
          </div>
          ${sponsored ? '<span class="puis-sponsored-label-text">Sponsored</span>' : ''}
          <h2 class="demo-title"><span>${esc(title)}</span></h2>
          ${reviews}
          <div class="demo-price">$${price.toFixed(2)}</div>
        </div>
      </div>`;
  }

  const pageHTML = (p) => (PAGES[p] || []).map((c, i) => card(c, p, i)).join('');

  document.querySelector('#demo-results').innerHTML = pageHTML(1);

  // "Scan more pages" fetches ?page=N of this URL; answer with demo pages.
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
    const page = Number(url.searchParams.get('page'));
    if (url.pathname === location.pathname && page > 1) {
      await new Promise((r) => setTimeout(r, 350));
      return new Response(`<!doctype html><div class="s-main-slot">${pageHTML(page)}</div>`, {
        headers: { 'content-type': 'text/html' },
      });
    }
    return realFetch(input, init);
  };
})();
