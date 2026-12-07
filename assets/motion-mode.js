(() => {
  'use strict';
  const root = document.documentElement;
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new EventTarget();
  const key = 'whatif-motion-full';
  let optedIn = false;
  let button;
  try { optedIn = localStorage.getItem(key) === '1'; } catch {}
  window.whatifMotion = {
    get matches() { return system.matches && !optedIn; },
    addEventListener: events.addEventListener.bind(events),
    removeEventListener: events.removeEventListener.bind(events)
  };

  function sync() {
    root.classList.toggle('motion-full', optedIn);
    if (button) {
      button.hidden = !system.matches && !optedIn;
      button.setAttribute('aria-pressed', String(optedIn));
      button.setAttribute('aria-label', '사이트 모션 효과');
      button.textContent = optedIn ? '모션 효과 끄기' : '모션 효과 켜기';
    }
    events.dispatchEvent(new Event('change'));
  }
  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('[data-motion-toggle]');
    button?.addEventListener('click', () => {
      optedIn = !optedIn;
      try { if (optedIn) localStorage.setItem(key, '1'); else localStorage.removeItem(key); } catch {}
      sync();
    });
    sync();
  });
  system.addEventListener('change', sync);
  sync();
})();
