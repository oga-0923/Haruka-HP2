{
  const H = window.HARUKA, $ = (s, r = document) => [...r.querySelectorAll(s)];
  // 日本時間
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const day = `${p.year}-${p.month}-${p.day}`, md = p.month + p.day, now = `${p.hour}:${p.minute}`;

  // 営業状況
  let key, time = '', open = false;
  if (md >= '1230' || md <= '0103') key = 'sy';          // 年末年始は変則営業の可能性があるため断定しない
  else if (p.weekday === 'Tue') key = 'sc';
  else if (now < H.lunch[0]) [key, time] = ['sn', H.lunch[0]];
  else if (now < H.lunch[1]) [key, time, open] = ['so', H.lunch[1], true];
  else if (now < H.dinner[0]) [key, time] = ['sn', H.dinner[0]];
  else if (now < H.dinner[1]) [key, time, open] = ['so', H.dinner[1], true];
  else key = 'se';
  $('[data-status]').forEach(e => { e.textContent = H.st[key].replace('{t}', time); e.classList.toggle('open', open); });

  // 木曜の「今日です」と、期限切れのお知らせ
  if (p.weekday === 'Thu' && key !== 'sy') $('[data-thu]').forEach(e => { e.classList.add('now'); e.querySelector('em').hidden = false; });
  $('[data-until]').forEach(e => { if (day > e.dataset.until) e.remove(); });

  // スマホメニュー・言語メニュー
  const b = document.getElementById('burger'), nav = document.getElementById('nav'), lang = document.querySelector('.lang');
  const close = () => { nav.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); };
  b.addEventListener('click', () => { lang.open = false; b.setAttribute('aria-expanded', String(nav.classList.toggle('open'))); });
  lang.addEventListener('toggle', () => { if (lang.open) close(); });
  document.addEventListener('click', e => { if (!lang.contains(e.target)) lang.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { lang.open = false; close(); } });

  // 選んだ言語を覚え、次にトップを直接開いたときにその言語で表示する
  const store = { get() { try { return localStorage.getItem('haruka-lang'); } catch { return null; } }, set(v) { try { localStorage.setItem('haruka-lang', v); } catch {} } };
  const links = $('[data-lang]');
  links.forEach(a => a.addEventListener('click', () => store.set(a.dataset.lang)));
  const { page, l } = document.body.dataset, saved = store.get();
  const inside = document.referrer && new URL(document.referrer).origin === location.origin;
  if (page === 'index' && l === 'ja' && saved && saved !== 'ja' && !inside) { const a = links.find(x => x.dataset.lang === saved); if (a) location.replace(a.href); }

  // メニュー検索（ひらがなでもカタカナの料理名に一致）
  const q = document.getElementById('q');
  if (q) {
    const groups = $('.group'), none = document.getElementById('none');
    const kata = s => s.normalize('NFKC').toLowerCase().replace(/ほうれん草/g, 'ほうれんそう').replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
    const dishes = groups.flatMap(g => $('.dish', g)).map(e => [e, kata(e.dataset.s)]);
    q.addEventListener('input', () => {
      const words = kata(q.value).split(/\s+/).filter(Boolean);
      dishes.forEach(([e, s]) => { e.hidden = !words.every(w => s.includes(w)); });
      groups.forEach(g => { g.hidden = !$('.dish:not([hidden])', g).length; });
      none.hidden = groups.some(g => !g.hidden);
      $('.hide').forEach(e => { e.hidden = words.length > 0; });
    });
  }
}
{
  // トップの映像：動きを減らす設定・通信節約のときは自動再生しない。停止ボタンつき
  const v = document.getElementById('film'), b = document.getElementById('filmbtn');
  if (v) {
    const sync = () => { b.classList.toggle('stopped', v.paused); b.setAttribute('aria-label', v.paused ? b.dataset.play : b.dataset.pause); };
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    b.addEventListener('click', () => { if (v.paused) v.play().catch(sync); else v.pause(); });
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches && !navigator.connection?.saveData) v.play().catch(sync);
    sync();
    const head = document.querySelector('header'), on = () => head.classList.toggle('solid', scrollY > 40);
    addEventListener('scroll', on, { passive: true }); on();
  }
}
