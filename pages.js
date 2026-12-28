// 홈을 한 화면씩 넘깁니다. 터치는 CSS 스크롤 맞춤이, 마우스 휠과 키보드는 이 파일이 맡습니다.
{
  const pages = [...document.querySelectorAll('.first,#desk,.lists,footer')];
  const names = ['처음', '프로젝트', '이력과 활동', '연락'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width:761px)');
  const top = i => i ? Math.round(pages[i].getBoundingClientRect().top + scrollY) : 0;
  const here = () => pages.reduce((b, _, i) => Math.abs(top(i) - scrollY) < Math.abs(top(b) - scrollY) ? i : b, 0);
  const off = () => document.body.classList.contains('reading') || document.querySelector('dialog[open]');
  let moving = false, timer, movedAt = 0, last = 0, size = 0;

  const dots = document.createElement('nav');
  dots.className = 'dots';
  dots.setAttribute('aria-label', '화면 이동');
  dots.innerHTML = names.map(n => `<button type="button" aria-label="${n}"><span>${n}</span></button>`).join('');
  document.querySelector('main').append(dots);

  const stop = () => { clearTimeout(timer); moving = false; mark(); };
  const go = i => {
    if (i < 0 || i >= pages.length) return;
    moving = true; movedAt = performance.now();
    clearTimeout(timer); timer = setTimeout(stop, 1000);
    scrollTo({ top: top(i), behavior: calm.matches ? 'instant' : 'smooth' });
  };
  const mark = () => { const n = here(); [...dots.children].forEach((b, i) => i === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); };
  [...dots.children].forEach((b, i) => b.addEventListener('click', () => go(i)));
  addEventListener('scrollend', stop);
  addEventListener('scroll', () => { if (!moving) mark(); }, { passive: true });

  // 태블릿과 휴대폰은 주소창이 접히고 펴질 때 화면 높이가 바뀝니다. 보고 있던 구역을 화면에 다시 맞춥니다.
  let cur = 0, touching = false, fit;
  const keep = () => { if (!moving && !fit) cur = here(); };
  const refit = () => {
    clearTimeout(fit);
    fit = setTimeout(() => {
      if (touching) return refit();
      fit = 0;
      const gap = Math.abs(top(cur) - scrollY);
      if (!off() && gap > 1 && gap < innerHeight * .5 && pages[cur].offsetHeight <= innerHeight + 8) scrollTo({ top: top(cur), behavior: 'instant' });
      keep(); mark();
    }, 160);
  };
  addEventListener('scroll', keep, { passive: true });
  addEventListener('scrollend', keep);
  addEventListener('touchstart', () => { touching = true; }, { passive: true });
  ['touchend', 'touchcancel'].forEach(n => addEventListener(n, e => { touching = e.touches.length > 0; }, { passive: true }));
  addEventListener('resize', refit);
  window.visualViewport?.addEventListener('resize', () => { if (visualViewport.scale === 1) refit(); });

  // 화면보다 긴 구역은 끝까지 읽은 뒤에 넘어갑니다.
  const more = dir => { const r = pages[here()].getBoundingClientRect(); return dir > 0 ? r.bottom > innerHeight + 8 : here() > 0 && r.top < -8; };

  addEventListener('wheel', e => {
    if (off() || !wide.matches || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
    const win = e.target.closest?.('.win,.emu');
    if (win) { const box = e.target.closest('.info'); if (!box || box.scrollHeight <= box.clientHeight + 1) e.preventDefault(); return; }
    const dir = Math.sign(e.deltaY), now = performance.now(), gap = now - last, d = Math.abs(e.deltaY), grew = d > size * 1.6 && d > 30;
    last = now; size = d;
    if (!moving && more(dir)) return;
    e.preventDefault();
    if (moving) return;
    // 트랙패드의 관성으로 두 화면이 한꺼번에 넘어가지 않게 합니다.
    if (gap < 120 && now - movedAt < 1600 && !grew && !(d >= 100 && now - movedAt > 850)) return;
    go(here() + dir);
  }, { passive: false });

  addEventListener('keydown', e => {
    if (off() || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input,textarea,.win,.emu')) return;
    const press = e.target.closest?.('button,a');
    const dir = e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey && !press) ? 1 : e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey && !press) ? -1 : 0;
    if (!dir || (!moving && more(dir))) return;
    e.preventDefault();
    if (!moving) go(here() + dir);
  });
  mark();
}
