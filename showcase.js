// 대표작 장면(홈)과 프로젝트 목록(projects.html), 앱 체험판 창을 만듭니다.
{
  const esc = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const list = window.site.projects;
  const small = matchMedia('(max-width:760px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = v => 1 - (1 - clamp(v)) ** 3;
  const ext = (url, label) => url ? `<a class="text" href="${esc(url)}">${label}</a>` : '';
  const frame = p => `<iframe src="demo/${p.demo}/" title="${esc(p.name)} 체험판" allow="autoplay; microphone"></iframe>`;
  const phone = (p, inner) => `<div class="fit"><div class="phone"><div class="screen">${inner}</div></div></div>`;
  const pic = p => `<img src="${esc(p.image)}" alt="${esc(p.alt)}" loading="lazy">`;

  // 체험판 창
  const box = document.createElement('dialog');
  box.id = 'try';
  document.body.append(box);
  const open = p => {
    box.setAttribute('aria-label', p.name + ' 체험판');
    box.innerHTML = `${phone(p, frame(p))}<button type="button" class="btn inv shut">닫기</button>`;
    box.style.setProperty('--s', Math.min(1, (innerHeight - 40) / 860));
    box.showModal();
    document.documentElement.style.overflow = 'hidden';
  };
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('.shut')) box.close(); });
  box.addEventListener('close', () => { box.innerHTML = ''; document.documentElement.style.overflow = ''; });
  addEventListener('resize', () => box.style.setProperty('--s', Math.min(1, (innerHeight - 40) / 860)));

  // 설계 선 그리기
  const draw = (el, shapes) => {
    const out = shapes.map(([k, x, y, w, h, a, b]) => {
      if (k === 't') return a
        ? `<text x="${x}" y="${y + h / 2}" font-size="${b}" dominant-baseline="central" textLength="${w}" lengthAdjust="spacingAndGlyphs">${esc(a)}</text>`
        : `<path d="M${x} ${y + h * .3}h${w}M${x} ${y + h * .7}h${w * .7}"/>`;
      const r = `<rect x="${x + .5}" y="${y + .5}" width="${Math.max(1, w - 1)}" height="${Math.max(1, h - 1)}" rx="${Math.min(a, w / 2, h / 2)}"/>`;
      const cross = k === 'i' && w > 30 ? `<path class="x" d="M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}"/>` : '';
      const size = w > 120 && h > 60 ? `<text class="n" x="${x + w - 8}" y="${y + h - 10}" text-anchor="end">${w} × ${h}</text>` : '';
      return r + cross + size;
    }).join('');
    el.innerHTML = `<svg viewBox="0 0 390 844" fill="none" stroke="#fff" aria-hidden="true"><style>.plan rect{stroke-width:1.2}.plan .x{opacity:.35}.plan text{fill:#fff;stroke:none;font-family:'IBM Plex Sans KR',sans-serif;font-weight:500}.plan .n{font:11px var(--mono);fill:#B9C4FF}</style>${out}</svg>`;
  };

  // 홈: 스크롤하면 설계 화면이 완성된 화면으로 바뀌는 장면
  const scenes = document.getElementById('scenes');
  if (scenes) {
    const picks = list.filter(p => p.featured);
    scenes.innerHTML = picks.map(p => `<section class="scene" style="--c:${p.color}" aria-label="${esc(p.name)}"><div class="stick">
      <div class="copy"><p class="kind">${esc(p.kind)}</p><h3>${esc(p.name)}</h3><p class="sum">${esc(p.summary)}</p>
        <div class="acts"><button type="button" class="btn inv go">직접 써보기</button><a class="text" href="projects.html#${p.id}">자세히 보기</a></div></div>
      <div class="device">${phone(p, `${pic(p)}<div class="plan"></div><div class="edge"></div><button type="button" class="play" aria-label="${esc(p.name)} 직접 써보기"><span>눌러서 써보기</span></button>`)}
        <label class="wipe"><span>코드</span><input type="range" min="0" max="100" value="100" aria-label="${esc(p.name)}의 설계 선과 완성 화면 사이 경계"><span>디자인</span></label></div>
    </div></section>`).join('');

    const parts = [...scenes.children].map((el, i) => {
      const p = picks[i], q = s => el.querySelector(s);
      const screen = q('.screen'), plan = q('.plan'), input = q('.wipe input');
      const o = { el, p, at: 100, held: false };
      const at = v => { o.at = v; screen.style.setProperty('--at', v + '%'); input.value = v; };
      const live = () => screen.querySelector('iframe');
      const refresh = () => { const f = live(); try { if (f?.contentDocument?.body) { const s = scanPlan(f.contentDocument, 390, 844); if (s.length > 4) draw(plan, s); } } catch { /* 이전 설계 선을 그대로 둡니다. */ } };
      const start = () => {
        if (small.matches) return open(p);
        if (!live()) { screen.querySelector('img').insertAdjacentHTML('afterend', frame(p)); const f = live(); f.style.opacity = 0; f.onload = () => setTimeout(() => { f.style.opacity = 1; }, 900); }
        o.held = true; at(100); screen.classList.add('live');
        live().focus({ preventScroll: true });
      };
      draw(plan, window.plans[p.demo]);
      input.addEventListener('input', () => { o.held = true; if (live()) refresh(); at(+input.value); });
      setInterval(() => { if (o.on && o.at < 100 && live()) refresh(); }, 900);
      q('.play').addEventListener('click', start);
      q('.go').addEventListener('click', start);
      const fit = () => { const d = q('.device').getBoundingClientRect(), w = q('.device').clientWidth, h = q('.device').clientHeight - 62; if (d) el.style.setProperty('--s', Math.max(.4, Math.min(1, w / 420, h / 860)).toFixed(3)); };
      new ResizeObserver(fit).observe(q('.device')); fit();
      return Object.assign(o, { set: at, screen });
    });

    const move = () => {
      for (const o of parts) {
        const r = o.el.getBoundingClientRect(), vh = innerHeight;
        o.on = r.top < vh && r.bottom > 0;
        if (!o.on) { o.held = false; o.screen.classList.remove('live'); continue; }
        if (calm.matches) { if (!o.held) o.set(100); continue; }
        const enter = clamp((vh - r.top) / vh), stay = clamp(-r.top / (r.height - vh));
        o.el.style.setProperty('--in', ease(enter));
        o.el.style.setProperty('--text', ease((enter - .55) / .45));
        o.el.style.setProperty('--turn', ease((enter - .3) / .7 * .7 + stay * 1.2));
        if (!o.held) o.set(Math.round(clamp((stay - .12) / .55) * 100));
      }
    };
    let tick;
    addEventListener('scroll', () => { tick ??= requestAnimationFrame(() => { tick = null; move(); }); }, { passive: true });
    addEventListener('resize', move);
    move();
  }

  // 프로젝트 페이지: 제목을 누르면 펼쳐지는 목록
  const rows = document.getElementById('rows');
  if (rows) {
    rows.innerHTML = list.map(p => `<section class="row" id="${p.id}" style="--c:${p.color}">
      <h2><button type="button" class="head" aria-expanded="false" aria-controls="more-${p.id}"><b>${esc(p.name)}</b><span>${esc(p.kind)}<br>${esc(p.when)}</span>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M14 3v22M3 14h22"/></svg></button></h2>
      <div class="more" id="more-${p.id}"><div><div class="panel${p.demo ? '' : ' wide'}">
        ${p.demo ? phone(p, `${pic(p)}<button type="button" class="play" aria-label="${esc(p.name)} 직접 써보기"><span>눌러서 써보기</span></button>`) : `<img class="web" src="${esc(p.image)}" alt="${esc(p.alt)}" loading="lazy">`}
        <div><p class="sum">${esc(p.summary)}</p><dl><div><dt>디자인</dt><dd>${esc(p.design)}</dd></div><div><dt>개발</dt><dd>${esc(p.dev)}</dd></div></dl>
        <div class="acts">${p.demo ? '<button type="button" class="btn inv go">직접 써보기</button>' : ''}${ext(p.site, '사이트 보기')}${ext(p.code, '코드 보기')}</div></div>
      </div></div></div></section>`).join('');
    const toggle = (row, on) => { row.classList.toggle('open', on); row.querySelector('.head').setAttribute('aria-expanded', on); };
    const peek = document.createElement('div');
    peek.id = 'peek'; peek.setAttribute('aria-hidden', 'true'); document.body.append(peek);
    let tx = 0, ty = 0, x = 0, y = 0, run;
    const glide = () => { const dx = tx - x; x += dx * .16; y += (ty - y) * .16; peek.style.transform = `translate(${x}px,${y}px) rotate(${Math.max(-14, Math.min(14, dx * .12))}deg)`; run = peek.classList.contains('on') || Math.abs(dx) > 1 ? requestAnimationFrame(glide) : null; };
    [...rows.children].forEach((row, i) => {
      const p = list[i], head = row.querySelector('.head');
      head.addEventListener('click', () => { const on = !row.classList.contains('open'); toggle(row, on); peek.classList.remove('on'); });
      row.querySelectorAll('.play,.go').forEach(b => b.addEventListener('click', () => open(p)));
      head.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse' || calm.matches || row.classList.contains('open')) return;
        if (peek.dataset.id !== p.id) { peek.dataset.id = p.id; peek.className = p.demo ? '' : 'web'; peek.innerHTML = `<img src="${esc(p.image)}" alt="">`; }
        const w = p.demo ? 210 : 340, h = p.demo ? 300 : 213;
        tx = Math.min(innerWidth - w - 16, e.clientX + 36); ty = Math.max(12, Math.min(innerHeight - h - 12, e.clientY - h / 2));
        if (!peek.classList.contains('on')) { x = tx; y = ty; peek.classList.add('on'); }
        run ??= requestAnimationFrame(glide);
      });
      head.addEventListener('pointerleave', () => peek.classList.remove('on'));
    });
    const go = () => { const row = document.getElementById(location.hash.slice(1)); if (row?.classList.contains('row')) { toggle(row, true); row.scrollIntoView({ behavior: 'instant' }); } };
    addEventListener('hashchange', go);
    go();
  }
}
