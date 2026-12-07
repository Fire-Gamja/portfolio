(() => {
  "use strict";
  const hero = document.querySelector("#intro");
  const video = hero?.querySelector(".hero-loop");
  if (!video) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  let visible = hero.getBoundingClientRect().bottom > 0 && hero.getBoundingClientRect().top < innerHeight;
  let requested = false;
  function sync() {
    const ready = !root.classList.contains("dig-active");
    if (!ready || !visible || document.hidden || motion.matches) {
      if (!video.paused) video.pause();
      return;
    }
    if (!requested) {
      video.muted = true;
      video.src = video.dataset.src;
      requested = true;
    }
    video.play().catch(() => {});
  }
  video.addEventListener("error", () => { video.hidden = true; });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .12;
      sync();
    }, { threshold: [.12] }).observe(hero);
  }
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["class"] });
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  sync();
})();