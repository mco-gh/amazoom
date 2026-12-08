// Screenshot 2: sponsored listings hidden, sorted by most ratings.
const r = document.getElementById('sw-bar').shadowRoot;
r.querySelector('#hide').click();
r.querySelector('[data-mode="count"]').click();
await new Promise((s) => setTimeout(s, 300));
