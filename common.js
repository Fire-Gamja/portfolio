// content.js의 내용을 화면에 채웁니다.
{
  const s = window.site, home = document.body.classList.contains('home');
  const esc = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const link = (url, label, cls = '') => url
    ? `<a class="${cls}" href="${esc(url)}">${esc(label)}</a>`
    : `<button type="button" class="${cls}" data-empty="${esc(label)}">${esc(label)}</button>`;
  const rows = list => list.map(r => `<li><span class="when">${esc(r.when)}</span><div><h3>${r.id ? link('#' + r.id, r.title, 'text') : 'url' in r ? link(r.url, r.title, 'text') : esc(r.title)}</h3>${r.text ? `<p>${esc(r.text)}</p>` : ''}</div></li>`).join('');

  document.querySelectorAll('[data-fill]').forEach(e => { e.textContent = s[e.dataset.fill]; });
  document.querySelectorAll('[data-link]').forEach(e => {
    const k = e.dataset.link;
    if (s[k] === null) return e.remove();
    const url = k === 'resume' ? s.resume && (home ? '' : './') + '#resume' : k === 'email' && s.email ? 'mailto:' + s.email : s[k];
    e.outerHTML = link(url, k === 'email' ? s.email || '[이메일 주소]' : e.textContent, e.className);
  });
  // 이력, 활동, 수상, 자격, 이력서는 홈에, 기록은 notes.html에 있습니다.
  const old = location.hash.slice(1);
  if (home && old && (old === 'notes' || s.notes.some(n => n.id === old))) location.replace('notes.html' + (old === 'notes' ? '' : '#' + old));
  if (!s.notes.length) document.querySelector('nav a[href="notes.html"]')?.remove();
  if (document.getElementById('post')) {
  const lists = home ? { career: s.career, acts: (s.resume?.more.find(m => m[0] === '활동')?.[1] || []).map(([when, title]) => ({ when, title })), awards: s.awards, certs: s.certs } : { notes: s.notes };
  for (const [k, list] of Object.entries(lists)) {
    document.getElementById(k + '-list').innerHTML = rows(list);
    if (home) document.getElementById(k).hidden = !list.length;
  }

  // 주소 끝이 #글id 이면 그 글을 보여줍니다.
  const post = document.getElementById('post');
  const title = document.title;
  const block = b => typeof b === 'string' ? `<p>${esc(b)}</p>`
    : b.head ? `<h2>${esc(b.head)}</h2>`
    : `<blockquote>${b.quote.map(q => `<p>“${esc(q)}”</p>`).join('')}</blockquote>`;
  const cv = r => {
    const list = (h, rows) => !rows.length ? '' : `<section class="plain"><h2>${esc(h)}</h2><ul>${rows.map(([a, b]) => `<li><span class="when">${esc(a)}</span><p>${esc(b)}</p></li>`).join('')}</ul></section>`;
    return `<div class="cv"><div class="top"><h1 tabindex="-1">${esc(s.name)}</h1><p class="role">${esc(r.role)}</p><p>${esc(r.intro)}</p>
      <p class="reachme"><a href="mailto:${esc(s.email)}">${esc(s.email)}</a><a href="${esc(s.github)}">${esc(s.github.replace('https://', ''))}</a></p></div>
      ${list('경력', s.career.filter(c => c.job).map(c => [c.when, `${c.title}, ${c.text}`]))}
      <section><h2>프로젝트</h2><ul>${r.projects.map(p => `<li><span class="when">${esc(p.when)}</span><div><h3>${esc(p.name)}</h3><p class="sub">${esc(p.role)}</p><ul class="pts">${p.did.map(d => `<li>${esc(d)}</li>`).join('')}</ul><p class="sub">${esc(p.tech)}</p></div></li>`).join('')}</ul></section>
      ${list('기술', r.skills)}${list('학력', s.career.filter(c => !c.job).map(c => [c.when, `${c.title}, ${c.text}`]))}${r.more.map(m => list(...m)).join('')}
      <p class="back"><a class="text" href="#top">처음으로 돌아가기</a></p></div>`;
  };
  const route = () => {
    const id = location.hash.slice(1);
    const n = home ? id === 'resume' && s.resume && { title: '이력서', cv: 1 } : s.notes.find(n => n.id && n.id === id);
    const was = !post.hidden;
    post.hidden = !n;
    document.body.classList.toggle('reading', !!n);
    document.title = n ? `${n.title} | ${s.name}` : title;
    if (n) {
      post.innerHTML = n.cv ? cv(s.resume) : `<p class="when">${esc(n.when)}</p><h1 tabindex="-1">${esc(n.title)}</h1>${n.body.map(block).join('')}<p><a class="text" href="#top">기록으로 돌아가기</a></p>`;
      scrollTo({ top: 0, behavior: 'instant' });
      post.querySelector('h1').focus({ preventScroll: true });
    } else if (was) {
      const t = document.getElementById(id);
      t && id !== 'top' ? t.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: 0, behavior: 'instant' });
    }
  };
  addEventListener('hashchange', route);
  route();
  }

  const toast = document.getElementById('toast');
  let timer;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-empty]');
    if (!b) return;
    toast.textContent = `"${b.dataset.empty}" 주소가 아직 비어 있어요.`;
    toast.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('on'), 2600);
  });

  // 상단바: 내리면 숨고 올리면 나타납니다. 색은 바 아래에 있는 화면을 따라갑니다.
  const bar = document.querySelector('header');
  let last = scrollY, wait;
  const paint = () => {
    wait = null;
    const y = Math.max(0, scrollY), gap = y - last;
    if (y <= bar.offsetHeight) bar.classList.remove('away');
    else if (Math.abs(gap) >= 6) bar.classList.toggle('away', gap > 0);
    if (Math.abs(gap) >= 6 || y === 0) last = y;
    const under = [...document.querySelectorAll('#desk,.row.open,footer')].find(e => { const r = e.getBoundingClientRect(); return r.height && r.top <= 36 && r.bottom > 36; });
    const light = under?.id === 'desk' && !under.classList.contains('off');
    bar.classList.toggle('on', !!under && !light);
    bar.classList.toggle('float', y > 0);
    bar.style.setProperty('--bar', !under ? '' : under.matches('footer') ? 'var(--blue)' : under.id === 'desk' ? (light ? '#E3EBFF' : '#0A0C12') : under.style.getPropertyValue('--c'));
  };
  const ask = () => { wait ??= requestAnimationFrame(paint); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  document.addEventListener('barskip', () => { last = Math.max(0, scrollY); ask(); });  // 코드가 스크롤을 맞춘 경우는 세지 않습니다.
  bar.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) bar.classList.remove('away'); });
  ask();
}
