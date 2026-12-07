(() => {
  "use strict";
  const root = document.documentElement;
  const reduce = window.whatifMotion;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const two = (n) => String(n).padStart(2, '0');
  const make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };

  // ---------- 작업 데이터 (data/projects.js) ----------
  const labels = { game: '게임', app: '앱', design: '디자인' };
  const projects = (window.PROJECTS || []).filter((p) => p && p.id && p.title && p.published !== false);
  // Chapter 03 uses the same WORK record as the collection.
  const workFeatureLink = $('[data-work-feature-link]');
  const workProject = projects.find(p => p.title.trim().toUpperCase() === 'WORK' || p.id.toLowerCase() === 'work');
  if (workFeatureLink && workProject) workFeatureLink.href = 'projects/detail.html?id=' + encodeURIComponent(workProject.id);

  // ---------- 글자 단위로 나누기 ----------
  $$('.split').forEach((el) => {
    el.setAttribute('aria-label', el.textContent.trim());
    let i = 0;
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = make('span', 'w'); w.setAttribute('aria-hidden', 'true');
          [...part].forEach((ch) => { const c = make('span', 'c', ch); c.style.setProperty('--ci', i++); w.append(c); });
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el);
  });

  // ---------- 스크롤 등장 ----------
  const targets = $$('.reveal, .split');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((el) => io.observe(el));
  } else targets.forEach((el) => el.classList.add('in'));

  // ---------- 자석 버튼 ----------
  if (finePointer) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.style.transition = 'transform .6s cubic-bezier(.19,1,.22,1), background .4s, color .4s, border-color .4s';
      el.addEventListener('mousemove', (e) => { if (reduce.matches) return; const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .3}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  // ---------- 하나의 애니메이션 루프 ----------
  const nav = $('#nav'), hero = $('.hero');
  const opening = $('.opening');
  const openingMotion = window.whatifMotion;
  const flowLayout = window.whatifFlowLayout;
  const usePinnedOpening = () => !openingMotion.matches && !flowLayout.matches;
  const smoothPart = (a, b, p) => {
    const x = clamp((p - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
  const heroTitle = $('#intro-title');
  const ifWord = $('.hero-if', heroTitle);
  const roomyStory = matchMedia('(min-width: 761px) and (min-height: 680px)');
  let lastOpening = -1, centerX = 0, centerY = 0, heroHeight = 1;
  function measureOpening() {
    lastOpening = -1;
    const title = heroTitle.getBoundingClientRect();
    const part = ifWord.getBoundingClientRect();
    const frame = hero.getBoundingClientRect();
    const x = parseFloat(opening.style.getPropertyValue('--if-x')) || 0;
    const y = parseFloat(opening.style.getPropertyValue('--if-y')) || 0;
    // Undo the current translation before measuring the original word position.
    centerX = frame.left + frame.width / 2 - (part.left + part.width / 2 - x);
    centerY = frame.top + frame.height / 2 - (title.top + title.height / 2);
    heroHeight = Math.max(1, hero.offsetHeight);
  }
  const enableOpeningMotion = () => {
    opening.classList.toggle('opening-motion', usePinnedOpening());
    if (!usePinnedOpening()) {
      for (const name of ['opening-dim','opening-backdrop','opening-what','opening-if','opening-cue','if-x','if-y','story-lead','story-question','story-close','story-photo','story-marker']) opening.style.removeProperty('--' + name);
    }
    measureOpening();
  };
  enableOpeningMotion();
  openingMotion.addEventListener('change', enableOpeningMotion);
  flowLayout.addEventListener('change', enableOpeningMotion);
  roomyStory.addEventListener('change', measureOpening);
  addEventListener('resize', measureOpening);
  document.fonts?.ready.then(measureOpening);
  if ('ResizeObserver' in window) new ResizeObserver(measureOpening).observe(heroTitle);
  const updateOpening = () => {
    if (!usePinnedOpening()) return;
    const p = clamp(-opening.getBoundingClientRect().top / heroHeight, 0, 2);
    if (p === lastOpening) return;
    lastOpening = p;
    const set = (key, value) => opening.style.setProperty('--' + key, value);
    const shift = smoothPart(.05, .74, p);
    const beats = roomyStory.matches ? [[1.10, 1.29], [1.33, 1.52], [1.57, 1.77]] :
      [[1.07, 1.18], [1.21, 1.33], [1.36, 1.50]];
    set('opening-dim', smoothPart(.08, .90, p));
    set('opening-backdrop', 1 - smoothPart(.90, 1, p));
    set('opening-what', 1 - smoothPart(.07, .74, p));
    set('opening-if', 1 - smoothPart(1.04, 1.41, p));
    set('opening-cue', 1 - smoothPart(0, .27, p));
    set('if-x', centerX * shift + 'px');
    set('if-y', centerY * shift + 'px');
    // Give the opening paragraph its own beat before introducing the portrait.
    const photoStart = beats[0][1] + .01;
    set('story-photo', smoothPart(photoStart, photoStart + .32, p));
    const markerStart = beats[2][1] + .025;
    set('story-marker', smoothPart(markerStart, markerStart + .11, p));
    ['story-lead','story-question','story-close'].forEach((key, i) => set(key, smoothPart(...beats[i], p)));
  };
  addEventListener('scroll', updateOpening, { passive: true });
  updateOpening();
  let chromeFrame = 0;
  const paintChrome = () => {
    root.style.setProperty('--grain-top', Math.max(0, hero.getBoundingClientRect().bottom) + 'px');
    nav.classList.toggle('scrolled', scrollY > 40);
  };
  const loop = () => {
    chromeFrame = 0;
    updateOpening();
    paintChrome();
    if (!flowLayout.matches) chromeFrame = requestAnimationFrame(loop);
  };
  const queueChrome = () => {
    if (flowLayout.matches && !chromeFrame) chromeFrame = requestAnimationFrame(loop);
  };
  const chooseDriver = () => {
    cancelAnimationFrame(chromeFrame);
    chromeFrame = requestAnimationFrame(loop);
  };
  flowLayout.addEventListener('change', chooseDriver);
  addEventListener('scroll', queueChrome, {passive:true});
  addEventListener('resize', queueChrome, {passive:true});
  chooseDriver();

  // ---------- 부드러운 내부 이동 ----------
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const t = $(a.getAttribute('href')); if (!t) return;
    e.preventDefault();
    const direct = t.id === 'contact';
    const top = t.id === 'intro' ? opening.getBoundingClientRect().top + scrollY :
      t.id === 'about' && usePinnedOpening()
        ? opening.getBoundingClientRect().top + scrollY + heroHeight * (roomyStory.matches ? 1.92 : 1.18)
        : t.getBoundingClientRect().top + scrollY - (t.id === 'about' && flowLayout.matches ? nav.offsetHeight : 0);
    scrollTo({ top, behavior: direct || reduce.matches ? 'instant' : 'smooth' });
    if (direct) {
      t.focus({ preventScroll: true });
    }
    try { history.replaceState(null, '', a.getAttribute('href')); } catch {}
  }));

})();
