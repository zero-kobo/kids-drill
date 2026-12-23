/* 冬休みドリル：学年と日数を選ぶと、1日1枚のプリントをまとめて作る */
(function () {
  const root = document.getElementById('winter'); if (!root) return;
  const M = KD.MATH, st = { g: 'e1', n: 7, clock: true, ans: true };
  const G = {
    k: { name: '年長', sub: 'ひとけたの たしざん・ことばよみ' },
    e1: { name: '小1', sub: 'たしざん・ひきざん・とけい' },
    e2: { name: '小2', sub: '2けたの計算・九九・とけい' }
  };
  let plan = [];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const take = (key, lv, n) => KD.mathQs(M[key].levels[lv].gen, n).map((x) => ({ a: x.a, b: x.b, op: M[key].op, ans: M[key].fn(x.a, x.b) }));
  function make() {
    const words = KD.shuffle(KD.WORDS_H.filter((w) => w.w.length <= 4)); plan = [];
    for (let d = 0; d < st.n; d++) {
      const late = d >= Math.floor(st.n / 3);
      let q, c = [], w = [];
      if (st.g === 'k') { q = take('sum', 0, 8); for (let i = 0; i < 4; i++) w.push(words[(d * 4 + i) % words.length]); }
      else if (st.g === 'e1') { q = take('sum', late ? 1 : 0, 5).concat(take('sub', late ? 1 : 0, 5)); if (st.clock) c = KD.mathQs(M.clock.levels[late ? 1 : 0].gen, 2); }
      else { q = take('sum', late ? 3 : 2, 3).concat(take('sub', late ? 3 : 2, 3), take('mul', 9, 4)); if (st.clock) c = KD.mathQs(M.clock.levels[2].gen, 2); }
      plan.push({ q, c, w });
    }
  }
  const foot = '<div class="wp-foot">こどもドリルらんど　' + esc(location.host + location.pathname.replace(/[^/]*$/, '')) + '</div>';
  function daySheet(p, d) {
    let h = '<section class="wp"><div class="wp-h"><b>ふゆやすみドリル ' + (d + 1) + 'にちめ</b><span>' + G[st.g].name + '</span></div>' +
      '<div class="wp-m">なまえ（　　　　　　　　　）　<span>　　がつ　　にち</span></div><div class="wp-g">';
    p.q.forEach((x, i) => { h += '<div class="wp-q"><i>' + (i + 1) + '</i><span>' + x.a + ' ' + x.op + ' ' + x.b + ' ＝</span></div>'; });
    h += '</div>';
    if (p.c.length) { h += '<h3>なんじ なんぷん？</h3><div class="wp-c">'; p.c.forEach((x) => { h += '<div>' + KD.clockSVG(x.a, x.b) + '<p>（　　　）じ（　　　）ふん</p></div>'; }); h += '</div>'; }
    if (p.w.length) { h += '<h3>こえに だして よもう</h3><div class="wp-w">'; p.w.forEach((x) => { h += '<div><span aria-hidden="true">' + x.e + '</span><b>' + esc(x.w) + '</b></div>'; }); h += '</div>'; }
    return h + '<div class="wp-s"><span>きょうの きもち　😀　🙂　😣</span><span>おうちの人の サイン（　　　　　　）</span></div>' + foot + '</section>';
  }
  function calSheet() {
    let h = '<section class="wp"><div class="wp-h"><b>ふゆやすみ がんばりカレンダー</b><span>' + G[st.g].name + '</span></div><div class="wp-m">なまえ（　　　　　　　　　）</div><p class="wp-p">1まい おわったら、ほしを 1つ ぬろう！</p><div class="wp-k">';
    for (let d = 0; d < st.n; d++) h += '<div><b>' + (d + 1) + '</b><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24.0 4.0L29.3 17.7L44.0 18.5L32.6 27.8L36.3 42.0L24.0 34.0L11.7 42.0L15.4 27.8L4.0 18.5L18.7 17.7z" fill="none" stroke="#333" stroke-width="1.800" stroke-linejoin="round"/></svg></div>';
    return h + '</div><p class="wp-p">ぜんぶ ぬれたら、おうちの人から ひとこと</p><div class="wp-b"></div>' + foot + '</section>';
  }
  function ansSheets() {
    let h = '';
    for (let s = 0; s < st.n; s += 7) {
      h += '<section class="wp"><div class="wp-h"><b>こたえ</b><span>' + G[st.g].name + '</span></div>';
      plan.slice(s, s + 7).forEach((p, i) => {
        h += '<div class="wp-a"><b>' + (s + i + 1) + 'にちめ</b><p>' + p.q.map((x, k) => '<span>' + (k + 1) + ') ' + x.a + x.op + x.b + '=<em>' + x.ans + '</em></span>').join('') +
          p.c.map((x) => '<span>とけい <em>' + x.a + 'じ' + x.b + 'ふん</em></span>').join('') + '</p></div>';
      });
      h += foot + '</section>';
    }
    return h;
  }
  const btn = (k, v, t, s) => '<button type="button" class="wn-o" data-k="' + k + '" data-v="' + v + '" aria-pressed="' + (String(st[k]) === String(v)) + '">' + t + (s ? '<small>' + s + '</small>' : '') + '</button>';
  function draw() {
    const sheets = 1 + st.n + (st.ans ? Math.ceil(st.n / 7) : 0);
    root.innerHTML = '<p class="wn-t">1　がくねん</p><div class="wn-r">' + Object.keys(G).map((k) => btn('g', k, G[k].name, G[k].sub)).join('') + '</div>' +
      '<p class="wn-t">2　なんにちぶん？</p><div class="wn-r wn-n">' + [5, 7, 10, 14].map((n) => btn('n', n, n + '日分')).join('') + '</div>' +
      '<p class="wn-t">3　つけるもの</p><div class="wn-r">' + (st.g === 'k' ? '' : '<label><input type="checkbox" data-c="clock"' + (st.clock ? ' checked' : '') + '> とけいの問題</label>') +
      '<label><input type="checkbox" data-c="ans"' + (st.ans ? ' checked' : '') + '> こたえ</label></div>' +
      '<button type="button" class="btn go wn-go" data-p="1">まとめて プリントする<small>A4・' + sheets + 'まい</small></button>' +
      '<button type="button" class="btn sub wn-go" data-p="0">もんだいを つくりなおす</button>' +
      '<p class="wn-t">1日目の みほん</p><div class="wn-pv">' + daySheet(plan[0], 0) + '</div>';
  }
  const pa = document.createElement('div'); pa.id = 'print-area'; pa.setAttribute('aria-hidden', 'true'); document.body.appendChild(pa);
  window.addEventListener('afterprint', () => document.body.classList.remove('printing'));
  const track = (n, o) => { if (window.gtag) gtag('event', n, o); };
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { st[b.dataset.k] = b.dataset.k === 'n' ? Number(b.dataset.v) : b.dataset.v; make(); draw(); const f = root.querySelector('[data-k="' + b.dataset.k + '"][data-v="' + b.dataset.v + '"]'); if (f) f.focus({ preventScroll: true }); }
    else if (b.dataset.p === '0') { make(); draw(); }
    else { pa.innerHTML = calSheet() + plan.map(daySheet).join('') + (st.ans ? ansSheets() : ''); document.body.classList.add('printing'); track('winter_print', { grade: st.g, days: st.n }); window.print(); }
  });
  root.addEventListener('change', (e) => { const c = e.target.dataset.c; if (c) { st[c] = e.target.checked; make(); draw(); } });
  make(); draw();
})();
