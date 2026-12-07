(() => {
  'use strict';
  const root = document.documentElement;
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  // Show the full desktop experience without changing touch-only behavior.
  const desktop = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const events = new EventTarget();
  window.whatifFlowLayout = matchMedia('(max-width:760px), (hover:none) and (pointer:coarse)');

  window.whatifMotion = {
    get matches() { return system.matches && !desktop.matches; },
    addEventListener: events.addEventListener.bind(events),
    removeEventListener: events.removeEventListener.bind(events)
  };

  function sync() {
    root.classList.toggle('motion-full', desktop.matches);
    events.dispatchEvent(new Event('change'));
  }
  system.addEventListener('change', sync);
  desktop.addEventListener('change', sync);
  sync();
})();
