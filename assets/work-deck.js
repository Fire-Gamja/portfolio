(() => {
  'use strict';
  const scene = document.querySelector('.work-exhibit');
  if (!scene) return;
  const rows = Array.from(scene.querySelectorAll('[data-exhibit-row]'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function render() {
    frame = 0;
    if (reduce.matches) return;
    const v = innerHeight, travel = Math.min(115, innerWidth * .075);
    const offsets = rows.map(row => {
      const top = row.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (v * .98 - top) / (v * .47)));
      const extra = Math.min(1, Math.max(0, (v * .70 - top) / (v * .38)));
      return [p * p * (3 - 2 * p), extra * extra * (3 - 2 * extra)];
    });
    rows.forEach((row, i) => {
      const [entry, extra] = offsets[i];
      row.style.setProperty('--ex-offset', ((1 - entry) * travel).toFixed(2) + 'px');
      row.style.setProperty('--ex-opacity', (.32 + entry * .68).toFixed(3));
      row.style.setProperty('--ex-extra', extra.toFixed(3));
      row.style.setProperty('--ex-extra-y', ((1 - extra) * 28).toFixed(2) + 'px');
    });
  }
  function queue() { if (!frame) frame = requestAnimationFrame(render); }
  function updateMode() { scene.classList.toggle('exhibit-motion', !reduce.matches); queue(); }
  reduce.addEventListener('change', updateMode);
  addEventListener('scroll', queue, { passive:true });
  addEventListener('resize', queue);
  addEventListener('pageshow', queue);
  updateMode();
})();
