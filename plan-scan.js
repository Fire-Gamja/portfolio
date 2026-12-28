// 화면에 보이는 요소의 위치를 읽어 설계 선으로 바꿉니다.
window.scanPlan = (doc, W = 390, H = 844) => {
  const win = doc.defaultView, out = [], seen = new Set();
  const r0 = v => Math.round(v);
  for (const el of doc.body.querySelectorAll('*')) {
    if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName) || el.ownerSVGElement || el.id === 'demo-note') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 6 || r.height < 6 || r.bottom < 2 || r.top > H - 2 || r.right < 2 || r.left > W - 2 || r.height > H * 1.05) continue;
    const mid = doc.elementFromPoint(Math.min(W - 1, Math.max(1, r.left + r.width / 2)), Math.min(H - 1, Math.max(1, r.top + r.height / 2)));
    if (!mid || !(mid === el || el.contains(mid) || mid.contains(el) && getComputedStyle(el).pointerEvents === 'none')) continue;
    const text = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join('').trim();
    const cs = win.getComputedStyle(el), box = [r0(r.left), r0(r.top), r0(r.width), r0(r.height)];
    if (text && !/[\uE000-\uF8FF]|[\u{F0000}-\u{FFFFF}]/u.test(text)) {
      const range = doc.createRange(); range.selectNodeContents(el);
      const t = range.getBoundingClientRect(), one = t.height < parseFloat(cs.fontSize) * 2;
      const w = Math.min(t.width, W - t.left);
      out.push(['t', r0(t.left), r0(t.top), r0(w), r0(t.height), one && t.width <= W ? text.slice(0, 40) : '', r0(parseFloat(cs.fontSize))]);
      continue;
    }
    const pic = el.tagName === 'IMG' || /url\(/.test(cs.backgroundImage) || el.tagName === 'svg' || text;
    const drawn = pic || parseFloat(cs.borderTopWidth) && cs.borderTopStyle !== 'none' || cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.boxShadow !== 'none';
    const key = box.join();
    if (!drawn || seen.has(key) || r.width >= W - 2 && r.height > H * .8) continue;
    seen.add(key);
    out.push([pic ? 'i' : 'b', ...box, Math.min(32, r0(parseFloat(cs.borderTopLeftRadius)) || 0)]);
  }
  return out.slice(0, 160);
};
