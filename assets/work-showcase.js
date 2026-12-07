(() => {
  'use strict';
  const scene = document.querySelector('#work-feature');
  const showcase = scene?.querySelector('[data-work-showcase]');
  if (!showcase) return;
  const exhibit = scene.nextElementSibling?.matches('.work-exhibit') ? scene.nextElementSibling : null;
  const motion = matchMedia('(min-width: 761px) and (min-height: 400px)');
  const smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x-a)/(b-a))); return t*t*(3-2*t); };
  let frame = 0, coverShift = 0;
  function render() {
    frame = 0;
    const active = motion.matches && !window.whatifMotion.matches && !window.whatifFlowLayout.matches;
    scene.classList.toggle('is-scroll-demo', active);
    const box = scene.getBoundingClientRect();
    // The extra sticky runway is for the cover, not for slowing down the monitor sequence.
    const naturalTop = exhibit ? exhibit.getBoundingClientRect().top - coverShift : 0;
    const sceneEnd = exhibit ? naturalTop - box.top : box.height;
    const p = active ? Math.min(1, Math.max(0, -box.top/Math.max(1, sceneEnd-showcase.offsetHeight))) : 1;
    const on = smooth(p,.22,.44), right = smooth(p,.29,.51);
    const wide = active ? smooth(p,.59,.82) : 0;
    const values = {launch:1-smooth(p,.19,.36),on,right,wide,shell:1-wide};
    Object.entries(values).forEach(([key,value]) => showcase.style.setProperty('--'+key, value.toFixed(3)));
    if (exhibit) {
      const h = Math.max(1, showcase.offsetHeight);
      const cover = active ? Math.min(1, Math.max(0, 1 - naturalTop / h)) : 0;
      // Map native scroll to a fast opening movement and a soft final stop.
      const eased = .93 * (1 - Math.pow(1 - cover, 2.7)) + .07 * cover;
      coverShift = (cover <= 0 || cover >= 1) ? 0 : Math.round(h * (cover - eased) * 100) / 100;
      if (coverShift) exhibit.style.setProperty('--work-cover-shift', coverShift + 'px');
      else exhibit.style.removeProperty('--work-cover-shift');
    }
  }
  function queue() { if (!frame) frame = requestAnimationFrame(render); }
  addEventListener('scroll', queue, {passive:true});
  addEventListener('resize', queue);
  motion.addEventListener('change', queue);
  window.whatifMotion.addEventListener('change', queue);
  window.whatifFlowLayout.addEventListener('change', queue);
  render();
})();