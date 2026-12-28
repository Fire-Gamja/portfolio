// 프로젝트 목록(projects.html)과 앱 체험판 창을 만듭니다. 홈의 카드는 desk.js에 있습니다.
{
  const esc = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const list = window.site.projects;
  const ext = (url, label) => url ? `<a class="text" href="${esc(url)}">${label}</a>` : '';
  const frame = p => `<iframe src="demo/${p.demo}/" title="${esc(p.name)} 체험판" allow="autoplay; microphone"></iframe>`;
  const phone = (p, inner) => `<div class="fit"><div class="phone"><div class="screen">${inner}</div></div></div>`;
  const note = p => p.note ? `<p class="note">${esc(p.note)}</p>` : '';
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

  window.site.parts = { esc, phone, frame, pic, ext, note, tryOut: open };

  // 프로젝트 페이지: 제목을 누르면 펼쳐지는 목록
  const rows = document.getElementById('rows');
  if (rows) {
    // 최신 연도부터 when(연도)별로 묶습니다. 같은 연도 안에서는 content.js의 순서를 따릅니다.
    const years = [...new Set(list.map(p => p.when))].sort().reverse();
    rows.innerHTML = years.map(y => `<h2 class="yr">${esc(y)}</h2>` + list.filter(p => p.when === y).map(p => `<section class="row" id="${p.id}" style="--c:${p.color}">
      <h3><button type="button" class="head" aria-expanded="false" aria-controls="more-${p.id}"><b>${esc(p.name)}</b><span>${esc(p.kind)}</span>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M14 3v22M3 14h22"/></svg></button></h3>
      <div class="more" id="more-${p.id}"><div><div class="panel${p.demo ? '' : ' wide'}">
        ${p.demo ? phone(p, `${pic(p)}<button type="button" class="play" aria-label="${esc(p.name)} 직접 써보기"></button>`) : `<img class="web" src="${esc(p.image)}" alt="${esc(p.alt)}" loading="lazy">`}
        <div><p class="sum">${esc(p.summary)}</p><dl><div><dt>디자인</dt><dd>${esc(p.design)}</dd></div><div><dt>개발</dt><dd>${esc(p.dev)}</dd></div></dl>
        <div class="acts">${p.demo ? '<button type="button" class="btn inv go">직접 써보기</button>' : ''}${ext(p.site, '사이트 보기')}${ext(p.code, '코드 보기')}</div>${note(p)}</div>
      </div></div></div></section>`).join('')).join('');
    // 한 번에 하나만 열립니다. 위쪽 프로젝트가 닫혀도 누른 제목은 제자리에 있습니다.
    const toggle = (row, on) => { row.classList.toggle('open', on); row.querySelector('.head').setAttribute('aria-expanded', on); };
    const only = row => {
      const top = row.getBoundingClientRect().top;
      for (const other of rows.querySelectorAll('.open')) if (other !== row) { other.classList.add('snap'); toggle(other, false); }
      scrollBy({ top: row.getBoundingClientRect().top - top, behavior: 'instant' });
      requestAnimationFrame(() => rows.querySelectorAll('.snap').forEach(o => o.classList.remove('snap')));
      toggle(row, true);
      document.dispatchEvent(new Event('barskip'));
    };
    rows.querySelectorAll('.row').forEach(row => {
      row.querySelector('.head').addEventListener('click', () => { if (!row.classList.contains('open')) return only(row); toggle(row, false); document.dispatchEvent(new Event('barskip')); });
      row.querySelectorAll('.play,.go').forEach(b => b.addEventListener('click', () => open(list.find(p => p.id === row.id))));
    });
    const go = () => { const row = document.getElementById(location.hash.slice(1)); if (row?.classList.contains('row')) { only(row); row.scrollIntoView({ behavior: 'instant' }); } };
    addEventListener('hashchange', go);
    go();
  }
}
