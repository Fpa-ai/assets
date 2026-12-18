(function () {
  'use strict';

  var part = (location.pathname.split('/').filter(Boolean)[0] || 'root');
  var KEY = 'fpa.watermark.v1.' + part;
  var on = true;

  try {
    var saved = localStorage.getItem(KEY);
    if (saved === 'off' || saved === 'on') on = saved === 'on';
  } catch (e) { /* storage disabled */ }

  var overlay = null;
  var button = null;

  var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 3 18 18"/><path d="M10.6 5.2A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.2 3.2"/><path d="M6.6 6.6C3.6 8.6 2 12 2 12s3.5 7 10 7a10.8 10.8 0 0 0 5.4-1.4"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';

  function apply() {
    if (overlay) overlay.style.display = on ? '' : 'none';
    document.documentElement.classList.toggle('fpa-wm-off', !on);
    if (button) {
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute('aria-label', on ? 'Hide fpa-ai.com watermark' : 'Show fpa-ai.com watermark');
      button.setAttribute('title', on ? 'Hide watermark' : 'Show watermark');
      button.innerHTML = on ? EYE : EYE_OFF;
    }
  }

  function toggle() {
    on = !on;
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* storage disabled */ }
    apply();
  }

  function mountButton() {
    if (button) return;
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'fpa-wm-toggle';
    button.addEventListener('click', toggle);

    var themeBtn = document.getElementById('themeBtn');
    var actions = document.querySelector('.topbar-right') || document.querySelector('.top-actions') ||
      document.querySelector('.heading-actions') || document.querySelector('.topbar');

    if (themeBtn && themeBtn.parentNode) {
      themeBtn.parentNode.insertBefore(button, themeBtn.nextSibling);
    } else if (actions) {
      actions.appendChild(button);
    } else {
      button.classList.add('fpa-wm-floating');
      document.body.appendChild(button);
    }
    apply();
  }

  function mount() {
    if (overlay) return;
    document.documentElement.classList.add('fpa-wm-mounted');

    var host = document.querySelector('.main-area') || document.querySelector('.main') || document.body;
    overlay = document.createElement('div');
    overlay.className = 'fpa-watermark';
    overlay.setAttribute('aria-hidden', 'true');
    host.appendChild(overlay);

    mountButton();
    apply();
  }

  function boot() {
    setTimeout(function () {
      mount();
      setTimeout(mountButton, 350);
    }, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
