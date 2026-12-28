// 홈의 프로젝트 바탕: 컴퓨터에서는 아래에 한 줄로 놓인 카드, 휴대폰에서는 앱 아이콘입니다.
// 누르면 설명이 지니처럼 빨려 나오고, 닫으면 다시 빨려 들어갑니다.
{
  const desk = document.getElementById('desk');
  const list = [...window.site.projects].sort((a, b) => a.when.localeCompare(b.when));   // 연도 순서. 같은 연도는 content.js 순서
  const { esc, phone, frame, pic, ext, note, tryOut } = window.site.parts;
  const small = matchMedia('(max-width:760px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const mix = (a, b, t) => a + (b - a) * t;
  const unit = v => Math.max(0, Math.min(1, v));
  const smooth = t => t * t * (3 - 2 * t);

  // 바탕화면의 바로가기. 컴퓨터에서는 오른쪽에 전체 목록만, 휴대폰에서는 아래 독에 모두 보입니다.
  const draw = (color, inner) => `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" fill="${color}"/>${inner}</svg>`;
  const links = [
    ['projects.html', '전체 목록', draw('#FFC24B', '<path d="M13 21a4 4 0 0 1 4-4h9l5 5h16a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4Z" fill="#10131C"/><path d="M13 29h38" stroke="#FFC24B" stroke-width="2.5"/>')],
    window.site.resume && ['#resume', '이력서', draw('#fff', '<path d="M19 13h18l9 9v29H19Z" fill="#1D3CFF"/><path d="M25 29h14M25 36h14M25 43h9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>')],
    window.site.email && ['mailto:' + window.site.email, '메일', draw('#1D3CFF', '<rect x="13" y="19" width="38" height="27" rx="4" fill="#fff"/><path d="m16 23 16 12 16-12" fill="none" stroke="#1D3CFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>')],
    window.site.github && [window.site.github, 'GitHub', draw('#10131C', '<path d="m24 22-10 10 10 10M40 22l10 10-10 10M35 18l-6 28" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>')]
  ].filter(Boolean);
  // 휴대폰에서는 연도(when)별 묶음으로 보입니다. 새 연도의 프로젝트를 넣으면 묶음이 저절로 생깁니다.
  const years = [...new Set(list.map(p => p.when))].sort();
  const card = (p, i) => `<button type="button" class="card" style="--i:${i};--g:${years.indexOf(p.when)};--c:${p.color}" aria-haspopup="dialog"><b>${esc(p.name)}</b><img src="${esc(p.image)}" alt="" draggable="false"><i><img src="${esc(p.icon)}" alt="" draggable="false"></i></button>`;
  desk.innerHTML = `<div class="menu"><b>${esc(window.site.name)}</b><time></time></div>
    <nav class="links" aria-label="바로가기">${links.map(([url, name, icon]) => `<a href="${esc(url)}">${icon}<span>${name}</span></a>`).join('')}</nav>
    <h2 class="unseen">프로젝트</h2>
    <div class="hand" style="--n:${list.length};--y:${years.length}">${years.map(y => `<div class="group" role="group" aria-label="${esc(y)}"><div class="tile">${list.map((p, i) => p.when === y ? card(p, i) : '').join('')}</div><b class="year">${esc(y)}</b></div>`).join('')}${years.map((y, g) => `<b class="yr" aria-hidden="true" style="--i:${list.findIndex(p => p.when === y)};--g:${g}">${esc(y)}</b>`).join('')}</div>
    <div class="win" role="dialog" aria-label="프로젝트"></div><div class="emu" role="dialog" aria-label="앱"></div><canvas aria-hidden="true"></canvas>
    <div class="boot"><button type="button" class="power" aria-label="프로젝트 켜기"><svg width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M23 6v16M13.4 12.2a15 15 0 1 0 19.2 0"/></svg></button><p>눌러서 프로젝트 켜기</p><a class="text" href="projects.html">목록으로 보기</a><div class="line"></div></div>`;
  const hand = desk.querySelector('.hand'), cards = [...hand.querySelectorAll('.card')].sort((a, b) => a.style.getPropertyValue('--i') - b.style.getPropertyValue('--i')), win = desk.querySelector('.win'), emu = desk.querySelector('.emu'), canvas = desk.querySelector('canvas');
  const pen = canvas.getContext('2d');
  let now = -1, busy = false;

  const box = e => { const a = e.getBoundingClientRect(), d = desk.getBoundingClientRect(); return { x: a.left - d.left, y: a.top - d.top, w: a.width, h: a.height }; };
  const spot = c => box(small.matches ? c.querySelector('i') : c);   // 창이 드나드는 자리
  const skip = () => document.dispatchEvent(new Event('barskip'));

  const fill = p => {
    win.setAttribute('aria-label', p.name);
    // 지난번에 옮겨진 자리에서 미끄러지지 않고 곧바로 가운데에서 시작합니다.
    win.style.transition = 'none'; move(win, 0, 0); win.offsetWidth; win.style.transition = '';
    win.innerHTML = `<div class="top"><b>${esc(p.name)}</b><button type="button" class="shut">닫기</button></div>
      <div class="body"><div class="info"><div class="words"><p class="kind">${esc(p.kind)}, ${esc(p.when)}</p><h3>${esc(p.name)}</h3><p class="sum">${esc(p.summary)}</p></div>
        <div class="shot" style="background:${p.color}">${p.demo ? phone(p, pic(p)) : `<img class="web" src="${esc(p.image)}" alt="${esc(p.alt)}">`}</div>
        <dl class="words"><div><dt>디자인</dt><dd>${esc(p.design)}</dd></div><div><dt>개발</dt><dd>${esc(p.dev)}</dd></div></dl>${p.note ? `<div class="words">${note(p)}</div>` : ''}
        <div class="acts words">${p.demo ? '<button type="button" class="btn main go">직접 써보기</button>' : ''}${ext(p.site, '사이트 보기')}${ext(p.code, '코드 보기')}</div></div></div>`;
    win.querySelector('.shut').addEventListener('click', () => shut());
    win.querySelector('.go')?.addEventListener('click', () => small.matches ? tryOut(p) : desk.classList.contains('app') ? rest() : play(p));
  };
  // 창 옮기기: 위쪽 막대를 잡고 끌면 움직입니다. (컴퓨터만)
  const move = (e, x, y) => { e.at = [x, y]; e.style.setProperty('--dx', x + 'px'); e.style.setProperty('--dy', y + 'px'); };
  const front = e => { win.style.zIndex = e === win ? 2 : 1; emu.style.zIndex = e === emu ? 2 : 1; };
  [win, emu].forEach(e => {
    let grab = null;
    e.addEventListener('pointerdown', a => {
      front(e);
      if (small.matches || busy || a.button || !a.target.closest('.top') || a.target.closest('button')) return;
      const r = box(e);
      grab = { x: a.clientX, y: a.clientY, at: e.at, l: 120 - r.x - r.w, r: desk.clientWidth - 120 - r.x, t: 36 - r.y, b: desk.clientHeight - 100 - r.y };
      e.setPointerCapture(a.pointerId); e.classList.add('drag');
    });
    e.addEventListener('pointermove', a => {
      if (grab) move(e, grab.at[0] + Math.max(grab.l, Math.min(grab.r, a.clientX - grab.x)), grab.at[1] + Math.max(grab.t, Math.min(grab.b, a.clientY - grab.y)));
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => e.addEventListener(n, () => { grab = null; e.classList.remove('drag'); }));
  });
  // 두 창을 나란히 놓습니다. 설명 창은 크기 그대로 옆으로만 비켜 줍니다.
  const size = () => {
    if (!desk.classList.contains('app')) return;
    const W = desk.clientWidth, top = win.offsetTop, tall = desk.clientHeight - top - (desk.clientHeight < 760 ? 16 : 76);
    const s = Math.min(1, (tall - 54) / 860), w = 406 * s, gap = 24, edge = 24;
    emu.style.setProperty('--s', s.toFixed(4));
    const left = Math.max(edge, (W - win.offsetWidth - gap - w) / 2);
    move(win, left - (W - win.offsetWidth) / 2, 0);
    emu.style.left = Math.min(left + win.offsetWidth + gap, W - w - edge) + 'px';
    move(emu, 0, 0);
  };

  // 창의 모습을 그림 한 장으로 옮겨 그립니다.
  const shoot = async () => {
    const r = box(win), k = Math.min(2, devicePixelRatio || 1), s = document.createElement('canvas');
    s.width = Math.round(r.w * k); s.height = Math.round(r.h * k);
    const c = s.getContext('2d'); c.scale(k, k);
    const shape = (e, color) => { const b = box(e); c.beginPath(); c.roundRect(b.x - r.x, b.y - r.y, b.w, b.h, parseFloat(getComputedStyle(e).borderRadius) * (e.offsetWidth ? b.w / e.offsetWidth : 1)); if (color) { c.fillStyle = color; c.fill(); } return b; };
    shape(win, '#fff');
    const top = box(win.querySelector('.top'));
    c.fillStyle = '#C3CAD8'; c.fillRect(0, top.y - r.y + top.h - 1, r.w, 1);
    const area = win.querySelector('.shot'), ph = area.querySelector('.phone'), img = area.querySelector('img');
    await img.decode().catch(() => {});
    c.beginPath(); { const i = box(win.querySelector('.info')); c.rect(i.x - r.x, i.y - r.y, i.w, i.h); } c.clip();
    shape(area, getComputedStyle(area).backgroundColor); c.clip();
    if (ph) { shape(ph, '#0A0C12'); shape(area.querySelector('.screen')); c.clip(); }
    const b = box(img);
    if (img.naturalWidth) c.drawImage(img, b.x - r.x, b.y - r.y, b.w, b.h);
    return { s, r, k };
  };

  // back이 false면 카드에서 창으로, true면 창에서 카드로 움직입니다.
  const genie = ({ s, r, k }, to, back) => new Promise(done => {
    const W = desk.clientWidth, H = desk.clientHeight, time = back ? 480 : 560;
    canvas.width = W * k; canvas.height = H * k; canvas.style.display = 'block';
    const floor = small.matches ? r.y + r.h : Math.max(to.y, r.y + 60), step = Math.max(1, k);
    const draw = q => {   // q: 0이면 창, 1이면 카드
      const bend = smooth(unit(q / .5)), slide = smooth(unit((q - .22) / .78));
      const y0 = mix(r.y, to.y, slide) * k, y1 = mix(r.y + r.h, to.y + to.h, bend) * k;
      pen.clearRect(0, 0, canvas.width, canvas.height);
      const tall = Math.max(1, y1 - y0);
      for (let y = Math.max(0, y0); y < Math.min(y1, canvas.height); y += step) {
        const n = bend * smooth(unit((y / k - r.y) / (floor - r.y))), t = small.matches ? 1 - (1 - n) * (1 - slide) : n;
        const x0 = mix(r.x, to.x, t) * k, x1 = mix(r.x + r.w, to.x + to.w, t) * k;
        const sy = Math.min(s.height - 1, (y - y0) / tall * s.height), sh = Math.min(s.height - sy, Math.max(1, step / tall * s.height));
        pen.drawImage(s, 0, sy, s.width, sh, x0, y, x1 - x0, step + .6);
      }
    };
    const start = performance.now();
    const run = t => {
      const v = unit((t - start) / time);
      draw(back ? v : 1 - v);
      v < 1 ? requestAnimationFrame(run) : done();
    };
    draw(back ? 0 : 1);
    requestAnimationFrame(run);
  });
  const wipe = () => { canvas.style.display = 'none'; canvas.width = canvas.height = 1; };

  // 직접 써보기: 설명 창은 그대로 두고, 앱이 담긴 새 창을 하나 더 띄웁니다.
  const play = p => {
    emu.setAttribute('aria-label', p.name + ' 앱');
    emu.innerHTML = `<div class="top"><b>${esc(p.name)}</b><button type="button" class="shut">닫기</button></div>${phone(p, pic(p) + frame(p))}`;
    emu.querySelector('.shut').addEventListener('click', () => { rest(); win.querySelector('.go').focus({ preventScroll: true, focusVisible: false }); });
    win.querySelector('.go').textContent = '앱 닫기';
    desk.classList.add('app');
    size(); front(emu);
    const f = emu.querySelector('iframe');
    f.style.opacity = 0;
    f.onload = () => {
      setTimeout(() => { f.style.opacity = 1; }, 900);
      try { f.contentWindow.addEventListener('keydown', k => { if (k.key === 'Escape') rest(); }); } catch {}
    };
  };
  // stay: 설명 창까지 닫는 중이면 창을 가운데로 되돌리지 않습니다.
  const rest = stay => {
    desk.classList.remove('app');
    emu.innerHTML = '';
    win.querySelector('.go').textContent = '직접 써보기';
    if (stay !== true) move(win, 0, 0);
  };

  const show = async i => {
    if (busy || i === now) return;
    if (now >= 0) await shut(true);
    busy = true;
    const p = list[i], from = spot(cards[i]);
    fill(p);
    if (Math.abs(desk.getBoundingClientRect().top) > 2) scrollTo({ top: desk.getBoundingClientRect().top + scrollY, behavior: calm.matches ? 'instant' : 'smooth' });
    if (!calm.matches) {
      const shot = await shoot();
      cards[i].classList.add('out');
      desk.classList.add('open');
      await genie(shot, from, false);
    } else { cards[i].classList.add('out'); desk.classList.add('open'); }
    win.classList.add('shown');
    wipe();
    now = i; busy = false;
    skip();
    win.querySelector('.shut').focus({ preventScroll: true, focusVisible: false });
  };

  // next: 바로 다른 카드를 열 때는 바탕이 닫힌 상태로 돌아가지 않습니다.
  const shut = async (next, quick) => {
    if (busy || now < 0) return;
    busy = true;
    const i = now, card = cards[i];
    if (desk.classList.contains('app')) rest(true);
    if (!calm.matches && !quick) {
      const shot = await shoot();
      const to = spot(card);
      const run = genie(shot, to, true);
      win.classList.remove('shown');
      await run;
    }
    win.classList.remove('shown');
    wipe();
    card.classList.remove('out');
    now = -1; busy = false;
    if (next !== true) { desk.classList.remove('open'); if (!quick) card.focus({ preventScroll: true, focusVisible: false }); }
    skip();
  };

  addEventListener('resize', size);
  cards.forEach((c, i) => c.addEventListener('click', () => show(i)));
  desk.addEventListener('click', e => { if (!e.target.closest('.win,.emu,.card,a,button')) shut(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) desk.classList.contains('app') ? rest() : shut(); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) shut(false, true); }).observe(desk);

  // 컴퓨터에서는 카드를 목록 순서대로, 휴대폰에서는 연도 묶음 안에 둡니다. (키보드 이동 순서도 보이는 순서와 같아집니다)
  const place = () => cards.forEach((c, i) => (small.matches ? hand.querySelectorAll('.tile')[years.indexOf(list[i].when)] : hand).append(c));
  place(); small.addEventListener('change', place);

  // 메뉴 막대의 시계
  const clock = desk.querySelector('time');
  const tick = () => {
    const t = new Date(), day = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' }).format(t);
    clock.innerHTML = `<span class="pc">${day} </span>${new Intl.DateTimeFormat('ko-KR', { hour: 'numeric', minute: '2-digit' }).format(t)}`;
  };
  tick(); setInterval(tick, 10000);

  // 전원: 처음에는 꺼져 있고, 한 번 켜면 이 방문 동안 켜져 있습니다.
  const boot = desk.querySelector('.boot'), inside = [...desk.querySelectorAll('.menu,.links'), hand];
  let lit = false;
  try { lit = sessionStorage.desk === 'on'; } catch {}
  if (lit) boot.remove();
  else {
    desk.classList.add('off');
    inside.forEach(e => { e.inert = true; });
    boot.querySelector('.power').addEventListener('click', () => {
      if (desk.classList.contains('starting')) return;
      try { sessionStorage.desk = 'on'; } catch {}
      const quick = calm.matches;
      desk.classList.add('starting');
      setTimeout(() => { desk.classList.add('deal'); desk.classList.remove('off'); skip(); }, quick ? 0 : 420);
      setTimeout(() => {
        const mine = boot.contains(document.activeElement);
        boot.remove(); inside.forEach(e => { e.inert = false; });
        if (mine) cards[0].focus({ preventScroll: true, focusVisible: false });
        desk.classList.remove('starting');
      }, quick ? 0 : 640);
      setTimeout(() => desk.classList.remove('deal'), quick ? 0 : 1250);
    });
  }
}
