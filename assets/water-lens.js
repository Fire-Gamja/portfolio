(() => {
  'use strict';
  const lens = document.querySelector('.water-lens');
  if (!lens || !window.CSS || !(CSS.supports('backdrop-filter', 'url("#water-lens-filter")') || CSS.supports('-webkit-backdrop-filter', 'url("#water-lens-filter")'))) return;
  const enabled = matchMedia('(any-hover:hover) and (any-pointer:fine) and (forced-colors:none)');
  const editable = 'input,textarea,select,[contenteditable]:not([contenteditable="false"]),[data-native-cursor="text"]';
  const radius = 44;
  let frame = 0, x = 0, y = 0;
  function hide() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (!lens.hidden) { lens.hidden = true; document.body.classList.remove('water-lens-active'); }
  }
  function draw() {
    frame = 0;
    lens.style.transform = 'translate3d(' + (x-radius) + 'px,' + (y-radius) + 'px,0)';
    if (lens.hidden) { lens.hidden = false; document.body.classList.add('water-lens-active'); }
  }
  document.addEventListener('pointermove', event => {
    if (window.whatifMotion.matches || !enabled.matches || event.pointerType !== 'mouse' || event.buttons || event.target.closest?.(editable) || document.documentElement.classList.contains('dig-active')) { hide(); return; }
    x = event.clientX; y = event.clientY;
    if (!frame) frame = requestAnimationFrame(draw);
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', hide);
  addEventListener('blur', hide);
  enabled.addEventListener('change', hide);
  window.whatifMotion.addEventListener('change', hide);
})();
