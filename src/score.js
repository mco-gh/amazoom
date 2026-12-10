// Starweight scoring. Plain script (content scripts can't be modules); exposes
// globalThis.Starweight.score so the node tests can load it too.
(() => {
  const AZ = (globalThis.Starweight ??= {});

  // A Bayesian average: every product starts with PRIOR_WEIGHT imaginary
  // ratings of PRIOR_MEAN stars, and real ratings pull it toward the true
  // average. Three 5-star ratings barely move it; thousands of 4.6s do.
  // This is the 2010 idea (rating x count) without letting sheer volume
  // beat quality: 4.6 from 2,000 people outranks 4.2 from 50,000.
  const PRIOR_MEAN = 3.5;
  const PRIOR_WEIGHT = 25;

  function bayesian(rating, count) {
    if (!(rating > 0) || !(count > 0)) return null;
    return (PRIOR_MEAN * PRIOR_WEIGHT + rating * count) / (PRIOR_WEIGHT + count);
  }

  // Parse "12,345", "(12.3K)", "1.2M", "12K+" into a number.
  function parseCount(text) {
    if (!text) return null;
    const m = String(text).replace(/,/g, '').match(/(\d+(?:\.\d+)?)\s*([KkMm])?/);
    if (!m) return null;
    const mult = { k: 1e3, m: 1e6 }[(m[2] || '').toLowerCase()] || 1;
    return Math.round(parseFloat(m[1]) * mult);
  }

  // Parse "4.5 out of 5 stars" into 4.5.
  function parseRating(text) {
    const m = String(text || '').match(/(\d(?:[.,]\d)?)\s*out of\s*5/i);
    return m ? parseFloat(m[1].replace(',', '.')) : null;
  }

  const SORTS = {
    // Unscored products sink to the bottom, then fall back to Amazon's order.
    best: (a, b) => (b.score ?? -1) - (a.score ?? -1) || a.order - b.order,
    count: (a, b) => (b.count ?? -1) - (a.count ?? -1) || a.order - b.order,
    amazon: (a, b) => a.order - b.order,
  };

  function rank(items, mode) {
    return [...items].sort(SORTS[mode] || SORTS.best);
  }

  // Exact matches. Re-ranking by reviews is right when comparing products
  // ("cordless phone") but wrong when you're after one item ("Eli Clifton
  // Israel's Lobby"): a newer book with fewer ratings sinks below older ones.
  // So when Amazon's top organic result contains every word of the search and
  // hardly any other result does, it's what you asked for, and it stays first.
  const FILLER = new Set(
    ('a an the of and or by for to in on with ' +
      'book books novel paperback hardcover hardback kindle ebook audiobook audible edition').split(' '),
  );
  const MAX_MATCHES = 3; // more results than this matching means a generic search

  // Lowercase words without accents or apostrophes: "Israel’s" -> "israels".
  function words(text) {
    return String(text || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/['\u2018\u2019`]/g, '')
      .split(/[^\p{L}\p{N}]+/u)
      .filter(Boolean);
  }

  function queryWords(query) {
    return [...new Set(words(query))].filter((w) => !FILLER.has(w));
  }

  function matchesAll(qwords, item) {
    item.words ??= new Set(words(item.text));
    return qwords.every((w) => item.words.has(w));
  }

  // The item to keep first, or null. `items` need `text`, `order`, `sponsored`.
  function exactMatch(items, qwords) {
    if (!qwords?.length) return null;
    const matching = items.filter((i) => matchesAll(qwords, i));
    if (!matching.length || matching.length > MAX_MATCHES) return null;
    const top = rank(
      items.filter((i) => !i.sponsored),
      'amazon',
    )[0];
    return matching.includes(top) ? top : null;
  }

  AZ.score = { bayesian, parseCount, parseRating, rank, words, queryWords, exactMatch, PRIOR_MEAN, PRIOR_WEIGHT };
})();
