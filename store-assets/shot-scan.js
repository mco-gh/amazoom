// Screenshot 1: scan two more pages so the best phone (from page 3) rises to #1.
const r = document.getElementById('sw-bar').shadowRoot;
r.querySelector('#scan').click();
await new Promise((s) => setTimeout(s, 4000));
