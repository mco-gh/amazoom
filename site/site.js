// Landing page behavior: appearance setting, the copy button, and install
// steps tailored to the visitor's browser.

// Appearance (Light / Dark / System). The head script applies the saved
// value before first paint; Light is the default, so System is saved too.
{
  const meta = document.querySelector('meta[name="color-scheme"]');
  for (const input of document.querySelectorAll('#scheme input')) {
    input.checked = input.value === meta.content;
    input.addEventListener('change', () => {
      meta.content = input.value;
      try {
        localStorage.setItem('starweight:scheme', input.value);
      } catch {}
    });
  }
  addEventListener('storage', (e) => {
    if (e.key !== 'starweight:scheme' || !e.newValue) return;
    meta.content = e.newValue;
    for (const input of document.querySelectorAll('#scheme input')) input.checked = input.value === e.newValue;
  });
}

// Copy button (Invoker Commands, with a click fallback).
{
  const timers = new WeakMap();
  let lastMessage = '';

  function report(button, ok) {
    const tip = button.nextElementSibling;
    clearTimeout(timers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    let message = ok ? 'Copied' : 'Copy failed. Select the text and copy it.';
    if (message === lastMessage) message += ' ';
    lastMessage = message;
    tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    requestAnimationFrame(() => (tip.textContent = message));
    timers.set(
      button,
      setTimeout(() => {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        tip.textContent = '';
      }, 2000),
    );
  }

  async function copy(button, target) {
    const text = target.innerText.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      report(button, true);
    } catch {
      report(button, false);
    }
  }

  if ('CommandEvent' in window) {
    document.addEventListener('command', (e) => {
      if (e.command === '--copy') copy(e.source, e.target);
    }, true);
  } else {
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented) return;
      const button = e.target.closest('button[command="--copy"]');
      const target = button && document.getElementById(button.getAttribute('commandfor'));
      if (target) copy(button, target);
    });
  }
}

// Install steps for this browser: the extensions page address differs, Edge
// puts Developer mode in its sidebar, and phones and non-Chromium browsers
// can't install it at all.
{
  const ua = navigator.userAgent;
  const mobile = navigator.userAgentData?.mobile ?? /Android|iPhone|iPad|Mobile/i.test(ua);
  const chromium = !!navigator.userAgentData || /Chrome\//.test(ua);
  const url = document.getElementById('ext-url');
  const where = document.getElementById('devmode-where');
  const notice = document.getElementById('install-notice');

  if (/Edg\//.test(ua)) {
    url.textContent = 'edge://extensions';
    where.textContent = "It's a switch in the left-hand sidebar of the extensions page (open the menu at the top left if you don't see it).";
  } else if (navigator.brave) {
    url.textContent = 'brave://extensions';
  } else if (/OPR\//.test(ua)) {
    url.textContent = 'opera://extensions';
  }

  if (mobile) {
    notice.textContent = "Starweight is for desktop browsers. Phones don't support extensions like it, so open this page on your computer to install it.";
    notice.hidden = false;
  } else if (!chromium) {
    notice.textContent =
      "Starweight works in Chrome, Edge, Brave, Arc, Opera and other Chromium browsers. It doesn't run in this browser yet, so open this page in one of those to install it.";
    notice.hidden = false;
  }
}
