/* SE403 – ứng dụng ôn thi một trang. Tiến độ lưu trong localStorage (khóa se403.*) */
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const LS = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('se403.' + k)); return v ?? d } catch { return d } },
  set(k, v) { localStorage.setItem('se403.' + k, JSON.stringify(v)) }
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
const pick = a => a[Math.floor(Math.random() * a.length)];
const L = 'ABCDE';
const mmss = s => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') };
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1900) };
const fmt = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('en-US', {maximumFractionDigits: d});

/* ---------- icons ---------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  quiz: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8.5 9 1.5 1.5L13 7.5M8.5 15.5h7"/>',
  short: '<path d="M4 6h16M4 12h10M4 18h7"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  tr: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
  flag: '<path d="M5 21V4h11l-1.5 4L16 12H5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  redo: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  calc: '<rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M8.5 7h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h3.5"/>',
  puzzle: '<path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z"/>',
  cards: '<rect x="3" y="6" width="14" height="15" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19.5V4.5M8 7h8"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  warn: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17v.5"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  steps: '<path d="M4 20h4v-4h4v-4h4V8h4"/>',
  arch: '<path d="M4 20V10l8-6 8 6v10M9 20v-6h6v6"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ---------- data & progress ---------- */
const MCQ = window.MCQ, SHORT = window.SHORT, ESSAYS = window.ESSAYS;
const MQ = Object.fromEntries(MCQ.map(q => [q.id, q]));
const TOPICS = {t1: 'Khái niệm & vai trò', t2: 'Structure & View', t3: 'Driver, QA & Scenario', t4: 'Tactic & Pattern', t5: 'Thiết kế & tài liệu', t6: 'Đánh giá (ATAM)', t7: 'Product line'};
const SRC = {S: 'Đề SE403', M: 'Ngân hàng', C: 'Quiz slide'};
const srcOf = q => q.id[0] === 'M' ? (q.id[1] === '1' ? 'MCQ1' : 'MCQ2') : SRC[q.id[0]];
let P = LS.get('mcq', {});     // id → {r:1/0, p:chọn, m:đánh dấu}
let SP = LS.get('short', {});  // id → {k:1/0 thuộc, w: bài viết}
const saveP = () => LS.set('mcq', P), saveS = () => LS.set('short', SP);
const viAlways = () => LS.get('vi', false);

/* ---------- translate ---------- */
const trOpen = new Set();
const trOn = k => viAlways() || trOpen.has(k);
const tbox = k => `tbox${trOn(k) ? ' vi-on' : ''}" data-k="${esc(k)}`;
const trb = k => `<button class="trb${trOn(k) ? ' on' : ''}" data-tr type="button" title="Dịch sang tiếng Việt (phím T)" aria-label="Dịch sang tiếng Việt">${ic('tr')}<span>Dịch</span></button>`;
const vi = (t, tag = 'div') => t ? `<${tag} class="vi">${esc(t)}</${tag}>` : '';
const viToggle = () => `<label class="small mute" style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" data-vi ${viAlways() ? 'checked' : ''}> Luôn hiện tiếng Việt</label>`;

/* ---------- shell ---------- */
const PARTS = [
  ['', 'home', 'Tổng quan', null],
  ['tn', 'quiz', 'Trắc nghiệm', 'var(--iris)'],
  ['tl', 'short', 'Trả lời ngắn', 'var(--lagoon)'],
  ['tu', 'pen', 'Tự luận', 'var(--gold)'],
  ['thi', 'clock', 'Thi thử', 'var(--rose)']
];
function shell(cur) {
  document.body.dataset.part = cur;
  const th = document.documentElement.dataset.theme;
  $('#top').innerHTML = `
    <a class="brand" href="#/"><span class="mark"><svg viewBox="0 0 24 24"><path d="M4 20V10l8-6 8 6v10M9 20v-6h6v6"/></svg></span><span><b>Ôn thi SE403</b><span>Software Architecture</span></span></a>
    <nav class="tabs-main" aria-label="Các phần">${PARTS.map(([r, i, t, c]) => `<a href="#/${r}" class="${cur === r ? 'on' : ''}">${c ? `<span class="dot" style="background:${c}"></span>` : ic(i)}<span>${t}</span></a>`).join('')}</nav>
    <div class="tools">
      <form class="sbox" data-search role="search">${ic('search')}<input type="search" placeholder="Tìm: ATAM, heartbeat…" aria-label="Tìm câu hỏi" value="${esc(route.q || '')}"></form>
      <a class="ibtn msearch" href="#/tim" aria-label="Tìm kiếm">${ic('search')}</a>
      <button class="ibtn" data-theme-toggle type="button" aria-label="Đổi giao diện sáng/tối">${ic(th === 'dark' ? 'sun' : 'moon')}</button>
    </div>`;
  $('#bnav').innerHTML = PARTS.map(([r, i, t]) => `<a href="#/${r}" class="${cur === r ? 'on' : ''}">${ic(i)}<span>${t === 'Tổng quan' ? 'Trang chủ' : t}</span></a>`).join('');
  $('[data-search]').onsubmit = e => { e.preventDefault(); const v = e.target.querySelector('input').value.trim(); if (v) location.hash = '#/tim/' + encodeURIComponent(v) };
}

/* ---------- router ---------- */
let timer = null;
function route() {
  clearInterval(timer);
  const [a = '', b, c] = location.hash.replace(/^#\/?/, '').split('/');
  route.q = a === 'tim' ? decodeURIComponent(b || '') : '';
  shell(a === 'tim' ? '' : a);
  const R = {'': home, tn: () => mcqPage(b), tl: () => shortPage(b), tu: () => window.essayPage(b, c), thi: () => window.mockPage(), tim: () => searchPage(route.q)};
  (R[a] || home)();
  if (!route.keep) window.scrollTo(0, 0);
  route.keep = false;
}
const rerender = () => { route.keep = true; const y = scrollY; route(); window.scrollTo(0, y) };
addEventListener('hashchange', route);
const pageHead = (icon, title, sub) => `<div class="pagehead"><div class="badge">${ic(icon)}</div><div><h1>${title}</h1><p>${sub}</p></div></div>`;
const subtabs = (base, cur, items) => `<nav class="subtabs">${items.map(([k, t, n]) => `<a href="#/${base}/${k}" class="${cur === k ? 'on' : ''}">${t}${n !== undefined ? `<em>${n}</em>` : ''}</a>`).join('')}</nav>`;

/* ========== HOME ========== */
function stats() {
  const mDone = MCQ.filter(q => P[q.id]?.r !== undefined).length, mOk = MCQ.filter(q => P[q.id]?.r === 1).length;
  const bank = SHORT.filter(s => !s.out), sKnown = bank.filter(s => SP[s.id]?.k === 1).length;
  const eDone = ESSAYS.filter(e => LS.get('ess.' + e.id, {}).score !== undefined).length;
  return {mDone, mOk, sKnown, bank: bank.length, eDone, calc: LS.get('calcOk', 0)};
}
function home() {
  const s = stats();
  const real = MCQ.filter(q => q.id[0] === 'S'), realDone = real.filter(q => P[q.id]?.r === 1).length;
  const hot = SHORT.filter(x => x.hot), hotK = hot.filter(x => SP[x.id]?.k === 1).length;
  const todo = [
    realDone < real.length && {n: 1, h: `#/tn`, set: () => LS.set('pr', {...LS.get('pr', {}), src: 'S', topic: 'all', filter: 'all', pos: 0}), t: `Làm ${real.length} câu trắc nghiệm của đề SE403`, d: `Đã đúng ${realDone}/${real.length}. Đây là các câu đã ra, học trước tiên.`},
    hotK < hot.length && {n: 2, h: '#/tl/the', set: () => LS.set('sf', {...LS.get('sf', {}), hot: true, topic: 'all', pos: 0}), t: `Thuộc ${hot.length} câu trả lời ngắn thầy cho`, d: `Đã thuộc ${hotK}/${hot.length}. 7/10 câu trong đề nằm ở đây.`},
    s.calc < 5 && {n: 3, h: '#/tl/tinh', t: 'Luyện 5 bài tính Availability', d: `Đã làm đúng ${s.calc} bài. Đề luôn có 3 câu ngoài ngân hàng dạng này.`},
    s.eDone < ESSAYS.length && {n: 4, h: '#/tu', t: 'Làm 1 đề tự luận giải mẫu', d: `Đã chấm ${s.eDone}/${ESSAYS.length} đề. Vẽ ra giấy rồi so với đáp án.`}
  ].filter(Boolean).slice(0, 3);
  app.innerHTML = `
  <section class="hello">
    <div class="intro">
      <h1>Ôn SE403 theo đúng cấu trúc đề thi</h1>
      <p>Đề có 3 phần. Bấm vào từng phần trên thanh dưới đây để học. Mọi câu tiếng Anh đều có nút <b>Dịch</b> ở bên cạnh.</p>
      <div class="exam-bar">
        <a class="p1" href="#/tn"><b>Trắc nghiệm</b><span>3 điểm</span><i style="width:${Math.round(s.mOk / MCQ.length * 100)}%"></i></a>
        <a class="p2" href="#/tl"><b>Trả lời ngắn</b><span>3 điểm · 7 trong bank + 3 ngoài</span><i style="width:${Math.round(s.sKnown / s.bank * 100)}%"></i></a>
        <a class="p3" href="#/tu"><b>Tự luận</b><span>4 điểm · FR, ràng buộc, kịch bản, 2 hình vẽ</span><i style="width:${Math.round(s.eDone / ESSAYS.length * 100)}%"></i></a>
      </div>
      <div class="exam-cap"><span>Độ rộng mỗi ô bằng số điểm của phần đó</span><span>Vạch màu dưới ô là tiến độ của bạn</span></div>
    </div>
    <div class="today">
      <h3>Hôm nay học gì?</h3>
      ${todo.length ? todo.map((t, i) => `<a class="t-item" href="${t.h}" data-todo="${i}"><span class="n">${i + 1}</span><span><b>${t.t}</b><small>${t.d}</small></span>${ic('right')}</a>`).join('') : `<p>Bạn đã đi hết lộ trình. Vào thi thử để kiểm tra lại nhé.</p><a class="btn lg" href="#/thi">${ic('play')}Thi thử</a>`}
    </div>
  </section>

  <div class="lanes">
    <div class="lane l1">
      <div class="hd"><div class="ico c-iris">${ic('quiz')}</div><div><h3>Trắc nghiệm</h3><div class="pts">3 điểm · ${MCQ.length} câu</div></div></div>
      <ol>
        <li><a href="#/tn" data-src="S"><span class="k">1</span>Đề SE403 đã ra<em>${real.length} câu</em></a></li>
        <li><a href="#/tn" data-src="all"><span class="k">2</span>Luyện theo 7 chủ đề<em>${MCQ.length} câu</em></a></li>
        <li><a href="#/tn/thi"><span class="k">3</span>Thi thử trắc nghiệm<em>tính giờ</em></a></li>
      </ol>
      <div class="foot"><div class="prog"><i style="width:${Math.round(s.mOk / MCQ.length * 100)}%"></i></div>${s.mOk}/${MCQ.length} đúng</div>
    </div>
    <div class="lane l2">
      <div class="hd"><div class="ico c-lagoon">${ic('short')}</div><div><h3>Trả lời ngắn</h3><div class="pts">3 điểm · ${SHORT.length} câu</div></div></div>
      <ol>
        <li><a href="#/tl/the"><span class="k">1</span>Thẻ ghi nhớ<em>${hot.length} câu thầy cho</em></a></li>
        <li><a href="#/tl/viet"><span class="k">2</span>Tự viết rồi so đáp án<em>chấm từ khóa</em></a></li>
        <li><a href="#/tl/tinh"><span class="k">3</span>Tính Availability<em>bài vô hạn</em></a></li>
        <li><a href="#/tl/ghep"><span class="k">4</span>Ghép mẫu kiến trúc<em>10 mô tả</em></a></li>
      </ol>
      <div class="foot"><div class="prog"><i style="width:${Math.round(s.sKnown / s.bank * 100)}%"></i></div>${s.sKnown}/${s.bank} thuộc</div>
    </div>
    <div class="lane l3">
      <div class="hd"><div class="ico c-gold">${ic('pen')}</div><div><h3>Tự luận</h3><div class="pts">4 điểm · ${ESSAYS.length} đề giải mẫu</div></div></div>
      <ol>
        <li><a href="#/tu"><span class="k">1</span>Cách làm 6 phần & barem<em>A → D</em></a></li>
        <li><a href="#/tu/${ESSAYS[0].id}"><span class="k">2</span>Đề giải mẫu từng bước<em>${ESSAYS.length} đề</em></a></li>
        <li><a href="#/tu/ngu-canh"><span class="k">3</span>Luyện System context<em>4 bài</em></a></li>
        <li><a href="#/tu/kich-ban"><span class="k">4</span>Luyện viết kịch bản 6 phần<em>đề khai thuế</em></a></li>
      </ol>
      <div class="foot"><div class="prog"><i style="width:${Math.round(s.eDone / ESSAYS.length * 100)}%"></i></div>${s.eDone}/${ESSAYS.length} đề đã chấm</div>
    </div>
  </div>
  <div class="mock"><div class="ico">${ic('trophy')}</div><div class="sp"><h3>Thi thử đủ 3 phần</h3><p class="mute small">15 câu trắc nghiệm, 10 câu trả lời ngắn (có 3 câu tính Availability), 1 đề tự luận làm ra giấy. Có đồng hồ và barem tự chấm.</p></div><a class="btn acc" href="#/thi" style="--acc:var(--rose)">${ic('play')}Vào thi thử</a></div>`;
  $$('[data-todo]').forEach(a => a.onclick = () => { const t = todo[+a.dataset.todo]; t.set && t.set() });
  $$('[data-src]').forEach(a => a.onclick = () => LS.set('pr', {...LS.get('pr', {}), src: a.dataset.src, topic: 'all', filter: 'all', pos: 0}));
}

/* ========== MCQ ========== */
function mcqPage(tab) {
  tab = tab === 'thi' ? 'thi' : 'luyen';
  app.innerHTML = pageHead('quiz', 'Trắc nghiệm', `Phần 1 của đề, 3 điểm. Ngân hàng ${MCQ.length} câu, mỗi câu có bản dịch và giải thích vì sao đúng.`) +
    subtabs('tn', tab, [['luyen', 'Luyện tập'], ['thi', 'Thi thử trắc nghiệm']]) + '<div id="qz"></div>';
  tab === 'luyen' ? practice() : mExam();
}
function prList(S) {
  return MCQ.filter(q => (S.topic === 'all' || q.t === S.topic) && (S.src === 'all' || q.id[0] === S.src || (S.src === 'M1' && q.id.startsWith('M1')) || (S.src === 'M2' && q.id.startsWith('M2'))) &&
    (S.filter === 'all' || (S.filter === 'new' && P[q.id]?.r === undefined) || (S.filter === 'wrong' && P[q.id]?.r === 0) || (S.filter === 'mark' && P[q.id]?.m)));
}
const optHtml = (q, k) => `<span class="t">${esc(q.o[k])}${q.ov?.[k] ? vi(q.ov[k], 'small') : ''}</span>`;
function practice() {
  const S = Object.assign({topic: 'all', src: 'all', filter: 'all', mode: 'pick', pos: 0}, LS.get('pr', {}));
  const list = prList(S); S.pos = Math.min(S.pos, Math.max(0, list.length - 1)); LS.set('pr', S);
  const q = list[S.pos], st = q ? P[q.id] || {} : {};
  const cnt = o => prList({...S, ...o}).length;
  const box = $('#qz');
  box.innerHTML = `
  <div class="filters">
    <div class="chips">${[['all', 'Mọi chủ đề']].concat(Object.entries(TOPICS)).map(([v, t]) => `<button class="chip${S.topic === v ? ' on' : ''}" data-topic="${v}">${t}<em>${cnt({topic: v, filter: 'all'})}</em></button>`).join('')}</div>
    <div class="row">
      <div class="seg">${[['all', 'Mọi nguồn'], ['S', '⭐ Đề SE403'], ['M1', 'MCQ1'], ['M2', 'MCQ2'], ['C', 'Slide']].map(([v, t]) => `<button class="${S.src === v ? 'on' : ''}" data-src="${v}">${t}</button>`).join('')}</div>
      <div class="seg">${[['all', 'Tất cả'], ['new', 'Chưa làm'], ['wrong', 'Làm sai'], ['mark', 'Đánh dấu']].map(([v, t]) => `<button class="${S.filter === v ? 'on' : ''}" data-filter="${v}">${t} <span class="mute">${cnt({filter: v})}</span></button>`).join('')}</div>
    </div>
  </div>
  ${!q ? `<div class="card empty">${ic('check')}<p style="margin-top:8px">Không còn câu nào trong bộ lọc này.</p></div>` : `
  <div class="qlayout">
    <div>
      <div class="qcard ${tbox(q.id)}">
        <div class="qtop"><span class="tag acc">Câu ${S.pos + 1}/${list.length}</span><span class="tag">${TOPICS[q.t]}</span><span class="tag${q.id[0] === 'S' ? ' gold' : ''}">${srcOf(q)}</span><span class="sp"></span>
          <div class="seg">${[['pick', 'Chọn đáp án'], ['flash', 'Lật thẻ']].map(([v, t]) => `<button class="${S.mode === v ? 'on' : ''}" data-mode="${v}">${t}</button>`).join('')}</div>
          <button class="btn sm ghost" data-mark title="Đánh dấu để xem lại">${ic('flag')}${st.m ? 'Bỏ dấu' : 'Đánh dấu'}</button></div>
        <div class="qhead"><div class="qtext">${esc(q.q)}${vi(q.qv)}</div>${trb(q.id)}</div>
        ${S.mode === 'pick' ? pickHtml(q, st.p) : flashHtml(q)}
      </div>
      <div class="qnav"><button class="btn" data-nav="-1" ${S.pos ? '' : 'disabled'}>${ic('left')}Câu trước</button><span class="sp"></span><span class="small mute" style="display:none" data-keys><span class="kbd">1</span>–<span class="kbd">4</span> chọn, <span class="kbd">←</span><span class="kbd">→</span> chuyển, <span class="kbd">T</span> dịch</span><span class="sp"></span><button class="btn acc" data-nav="1" ${S.pos < list.length - 1 ? '' : 'disabled'}>Câu sau${ic('right')}</button></div>
    </div>
    <aside class="side">
      <div class="row"><b class="small">Tiến độ bộ này</b><span class="sp"></span>${viToggle()}</div>
      <div class="prog" style="margin-top:10px"><i style="width:${Math.round(list.filter(x => P[x.id]?.r === 1).length / list.length * 100)}%;background:var(--ok)"></i></div>
      <p class="small mute" style="margin-top:6px">Đúng ${list.filter(x => P[x.id]?.r === 1).length} · Sai ${list.filter(x => P[x.id]?.r === 0).length} · Chưa làm ${list.filter(x => P[x.id]?.r === undefined).length}</p>
      <div class="grid-dots">${list.map((x, i) => { const r = P[x.id]?.r; return `<button class="${r === 1 ? 'g' : r === 0 ? 'r' : ''}${i === S.pos ? ' cur' : ''}" data-go="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>` }).join('')}</div>
      <button class="btn sm ghost" data-reset style="margin-top:12px;width:100%">${ic('redo')}Làm lại bộ này</button>
    </aside>
  </div>`}`;
  if (matchMedia('(min-width:861px)').matches && $('[data-keys]')) $('[data-keys]').style.display = '';
  const set = o => { LS.set('pr', Object.assign(S, o)); rerender() };
  $$('[data-topic]', box).forEach(b => b.onclick = () => set({topic: b.dataset.topic, pos: 0}));
  $$('[data-src]', box).forEach(b => b.onclick = () => set({src: b.dataset.src, pos: 0}));
  $$('[data-filter]', box).forEach(b => b.onclick = () => set({filter: b.dataset.filter, pos: 0}));
  $$('[data-mode]', box).forEach(b => b.onclick = () => set({mode: b.dataset.mode}));
  $$('[data-go]', box).forEach(b => b.onclick = () => set({pos: +b.dataset.go}));
  $$('[data-nav]', box).forEach(b => b.onclick = () => set({pos: S.pos + +b.dataset.nav}));
  bindVi(box);
  if (!q) return;
  $('[data-mark]', box).onclick = () => { P[q.id] = {...st, m: !st.m}; saveP(); rerender() };
  $('[data-reset]', box).onclick = () => { if (confirm(`Xóa kết quả ${list.length} câu đang lọc để làm lại?`)) { list.forEach(x => { if (P[x.id]) { delete P[x.id].r; delete P[x.id].p } }); saveP(); set({pos: 0}) } };
  $$('[data-pick]', box).forEach(b => b.onclick = () => { if (st.p !== undefined) return; const k = +b.dataset.pick; P[q.id] = {...st, p: k, r: k === q.a ? 1 : 0}; saveP(); rerender() });
  const again = $('[data-again]', box); if (again) again.onclick = () => { delete P[q.id].p; saveP(); rerender() };
  const fl = $('[data-flip]', box); if (fl) fl.onclick = () => { fl.remove(); $('[data-back]', box).classList.remove('hide'); $$('.opt[data-k]', box).forEach(o => +o.dataset.k === q.a && o.classList.add('ok')) };
  $$('[data-know]', box).forEach(b => b.onclick = () => { P[q.id] = {...st, r: +b.dataset.know}; saveP(); set({pos: Math.min(S.pos + 1, list.length - 1)}) });
}
function pickHtml(q, p) {
  const shown = p !== undefined;
  return `<div class="opts">${q.o.map((_, k) => `<button class="opt${shown ? (k === q.a ? ' ok' : k === p ? ' no' : '') : ''}" data-pick="${k}" ${shown ? 'disabled' : ''}><span class="L">${L[k]}</span>${optHtml(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</button>`).join('')}</div>
  ${shown ? `<div class="expl${p === q.a ? '' : ' bad'}"><b>${ic(p === q.a ? 'check' : 'x')}${p === q.a ? 'Chính xác' : 'Chưa đúng, đáp án là ' + L[q.a]}</b>${esc(q.ex)}</div><div class="row" style="margin-top:10px"><button class="btn sm ghost" data-again>${ic('redo')}Làm lại câu này</button></div>` : ''}`;
}
function flashHtml(q) {
  return `<div class="opts">${q.o.map((_, k) => `<div class="opt" data-k="${k}"><span class="L">${L[k]}</span>${optHtml(q, k)}${ic('check', 'ic')}</div>`).join('')}</div>
  <button class="flash" data-flip type="button">${ic('eye')} Tự nghĩ đáp án trước, rồi bấm để lật</button>
  <div class="hide" data-back><div class="expl"><b>${ic('check')}Đáp án ${L[q.a]}</b>${esc(q.ex)}</div>
  <div class="row" style="margin-top:12px"><button class="btn" data-know="0">${ic('x')}Mình nghĩ sai</button><button class="btn acc" data-know="1">${ic('check')}Mình nghĩ đúng</button></div></div>`;
}
/* MCQ exam */
function mExam() {
  const box = $('#qz'); const X = LS.get('mx', null);
  const cfg = Object.assign({n: 15, scope: 'all', mode: 'end'}, LS.get('mxcfg', {}));
  const pool = () => cfg.scope === 'wrong' ? MCQ.filter(q => P[q.id]?.r === 0) : cfg.scope === 'all' ? MCQ : MCQ.filter(q => q.t === cfg.scope);
  if (!X) {
    const hist = LS.get('mxh', []);
    box.innerHTML = `
    <div class="card"><h2>Tạo đề trắc nghiệm</h2><p class="mute" style="margin-top:4px">Câu hỏi và thứ tự đáp án được xáo mỗi lần. 1 phút mỗi câu.</p>
      <div style="margin-top:18px"><b class="small">Số câu</b><div class="chips" style="margin-top:8px">${[15, 20, 30, 50].map(v => `<button class="chip${cfg.n === v ? ' on' : ''}" data-n="${v}">${v} câu</button>`).join('')}</div></div>
      <div style="margin-top:16px"><b class="small">Phạm vi</b><div class="chips" style="margin-top:8px">${[['all', 'Toàn bộ'], ['wrong', 'Câu từng làm sai']].concat(Object.entries(TOPICS)).map(([v, t]) => `<button class="chip${cfg.scope === v ? ' on' : ''}" data-scope="${v}">${t}</button>`).join('')}</div></div>
      <div style="margin-top:16px"><b class="small">Cách chấm</b><div class="chips" style="margin-top:8px">${[['end', 'Nộp bài mới xem đáp án'], ['instant', 'Xem đáp án ngay']].map(([v, t]) => `<button class="chip${cfg.mode === v ? ' on' : ''}" data-mode="${v}">${t}</button>`).join('')}</div></div>
      <div class="row" style="margin-top:22px"><button class="btn acc lg" data-start ${pool().length ? '' : 'disabled'}>${ic('play')}Bắt đầu ${Math.min(cfg.n, pool().length)} câu</button></div>
    </div>
    <div class="card" style="margin-top:16px"><h3>Lịch sử</h3>${hist.length ? `<div style="overflow-x:auto;margin-top:8px"><table class="t"><thead><tr><th>Lúc</th><th>Số câu</th><th>Đúng</th><th>Quy ra /3 điểm</th></tr></thead><tbody>${hist.slice().reverse().slice(0, 10).map(h => `<tr><td>${esc(h.d)}</td><td>${h.n}</td><td>${h.c}</td><td><b>${(h.c / h.n * 3).toFixed(2)}</b></td></tr>`).join('')}</tbody></table></div>` : '<p class="mute small" style="margin-top:6px">Chưa có lần thi nào.</p>'}</div>`;
    const set = o => { LS.set('mxcfg', Object.assign(cfg, o)); rerender() };
    $$('[data-n]', box).forEach(b => b.onclick = () => set({n: +b.dataset.n}));
    $$('[data-scope]', box).forEach(b => b.onclick = () => set({scope: b.dataset.scope}));
    $$('[data-mode]', box).forEach(b => b.onclick = () => set({mode: b.dataset.mode}));
    $('[data-start]', box).onclick = () => startMx(shuffle(pool()).slice(0, cfg.n).map(q => q.id), cfg.mode);
    return;
  }
  if (X.done) return mxResult(X);
  const left = () => X.dur - (Date.now() - X.start) / 1000;
  const it = X.qs[X.pos], q = MQ[it.id], a = X.ans[X.pos], inst = X.mode === 'instant' && a !== undefined;
  box.innerHTML = `
  <div class="qlayout"><div>
    <div class="qcard ${tbox(q.id)}">
      <div class="qtop"><span class="tag acc">Câu ${X.pos + 1}/${X.qs.length}</span><span class="tag">${TOPICS[q.t]}</span></div>
      <div class="qhead"><div class="qtext">${esc(q.q)}${vi(q.qv)}</div>${trb(q.id)}</div>
      <div class="opts">${it.o.map((k, j) => `<button class="opt${inst ? (k === q.a ? ' ok' : k === a ? ' no' : '') : k === a ? ' sel' : ''}" data-a="${k}" ${inst ? 'disabled' : ''}><span class="L">${L[j]}</span>${optHtml(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</button>`).join('')}</div>
      ${inst ? `<div class="expl${a === q.a ? '' : ' bad'}"><b>${ic(a === q.a ? 'check' : 'x')}${a === q.a ? 'Chính xác' : 'Chưa đúng'}</b>${esc(q.ex)}</div>` : ''}
    </div>
    <div class="qnav"><button class="btn" data-mv="-1" ${X.pos ? '' : 'disabled'}>${ic('left')}Câu trước</button><span class="sp"></span><button class="btn acc" data-mv="1" ${X.pos < X.qs.length - 1 ? '' : 'disabled'}>Câu sau${ic('right')}</button></div>
  </div>
  <aside class="side"><div class="timer" id="tm">${ic('clock')}<span>${mmss(left())}</span></div>
    <p class="small mute">Đã làm ${Object.keys(X.ans).length}/${X.qs.length}</p>
    <div class="grid-dots">${X.qs.map((t, p) => { const v = X.ans[p]; let c = v === undefined ? '' : X.mode === 'instant' ? (v === MQ[t.id].a ? 'g' : 'r') : 'a'; return `<button class="${c}${p === X.pos ? ' cur' : ''}" data-xgo="${p}">${p + 1}</button>` }).join('')}</div>
    <button class="btn acc" data-submit style="width:100%;margin-top:14px">${ic('check')}Nộp bài</button>
    <button class="btn sm ghost" data-quit style="width:100%;margin-top:6px">Hủy đề</button></aside></div>`;
  const save = () => LS.set('mx', X);
  $$('[data-a]', box).forEach(b => b.onclick = () => { X.ans[X.pos] = +b.dataset.a; if (X.mode === 'end' && X.pos < X.qs.length - 1) X.pos++; save(); rerender() });
  $$('[data-mv]', box).forEach(b => b.onclick = () => { X.pos += +b.dataset.mv; save(); rerender() });
  $$('[data-xgo]', box).forEach(b => b.onclick = () => { X.pos = +b.dataset.xgo; save(); rerender() });
  $('[data-submit]', box).onclick = () => { const miss = X.qs.length - Object.keys(X.ans).length; if (!miss || confirm(`Còn ${miss} câu chưa làm. Vẫn nộp?`)) finishMx(X) };
  $('[data-quit]', box).onclick = () => { if (confirm('Hủy đề đang làm?')) { LS.set('mx', null); rerender() } };
  bindVi(box);
  timer = setInterval(() => { const s = left(), el = $('#tm'); if (!el) return clearInterval(timer); el.querySelector('span').textContent = mmss(s); el.classList.toggle('low', s < 60); if (s <= 0) finishMx(X) }, 1000);
}
function startMx(ids, mode) { LS.set('mx', {qs: ids.map(id => ({id, o: shuffle(MQ[id].o.map((_, i) => i))})), ans: {}, pos: 0, mode, start: Date.now(), dur: ids.length * 60, done: false}); rerender() }
function finishMx(X) {
  clearInterval(timer); X.done = true;
  X.qs.forEach((t, p) => { const a = X.ans[p]; if (a !== undefined) P[t.id] = {...(P[t.id] || {}), r: a === MQ[t.id].a ? 1 : 0} }); saveP();
  const c = X.qs.filter((t, p) => X.ans[p] === MQ[t.id].a).length, d = new Date();
  const h = LS.get('mxh', []); h.push({d: d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'}), n: X.qs.length, c}); LS.set('mxh', h.slice(-30));
  LS.set('mx', X); rerender();
}
function mxResult(X) {
  const box = $('#qz'), c = X.qs.filter((t, p) => X.ans[p] === MQ[t.id].a).length, pct = c / X.qs.length;
  const wrong = X.qs.map((t, p) => ({t, p})).filter(({t, p}) => X.ans[p] !== MQ[t.id].a);
  box.innerHTML = `
  <div class="card"><div class="score"><div class="ring" style="--p:${pct * 100};--c:${pct >= .8 ? 'var(--ok)' : pct >= .5 ? 'var(--acc)' : 'var(--bad)'}"><div><div><b>${(pct * 3).toFixed(2)}</b><br><span>/ 3 điểm</span></div></div></div>
    <div class="sp"><h2>${pct >= .8 ? 'Rất tốt, phần này bạn nắm chắc' : pct >= .5 ? 'Khá rồi, xem lại các câu sai nhé' : 'Cần ôn thêm, làm lại các câu sai'}</h2>
    <p class="mute" style="margin-top:4px">Đúng ${c}/${X.qs.length} câu</p>
    <div class="row" style="margin-top:14px">${wrong.length ? `<button class="btn acc" data-retry>${ic('redo')}Làm lại ${wrong.length} câu sai</button>` : ''}<button class="btn" data-new>Tạo đề mới</button></div></div></div></div>
  <div class="sec"><h2>Xem lại bài</h2><p class="lead">Câu sai xếp lên trước.</p><div class="stack">
  ${X.qs.map((t, p) => ({t, p})).sort((x, y) => (X.ans[x.p] === MQ[x.t.id].a) - (X.ans[y.p] === MQ[y.t.id].a)).map(({t, p}) => { const q = MQ[t.id], a = X.ans[p], ok = a === q.a; return `
    <div class="qcard ${tbox(q.id)}"><div class="qtop"><span class="tag ${ok ? 'ok' : 'bad'}">${ok ? 'Đúng' : a === undefined ? 'Bỏ trống' : 'Sai'}</span><span class="tag">Câu ${p + 1}</span></div>
      <div class="qhead"><div class="qtext" style="font-size:16.5px">${esc(q.q)}${vi(q.qv)}</div>${trb(q.id)}</div>
      <div class="opts">${t.o.map((k, j) => `<div class="opt${k === q.a ? ' ok' : k === a ? ' no' : ''}"><span class="L">${L[j]}</span>${optHtml(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</div>`).join('')}</div>
      <div class="expl${ok ? '' : ' bad'}">${esc(q.ex)}</div></div>` }).join('')}</div></div>`;
  const r = $('[data-retry]', box); if (r) r.onclick = () => startMx(shuffle(wrong.map(w => w.t.id)), X.mode);
  $('[data-new]', box).onclick = () => { LS.set('mx', null); rerender() };
}

/* ========== SHORT ANSWERS ========== */
const STOP = new Set('the a an of to and or in on for by is are be it its that this with as at from which what how their they them can any each than into such also when where while used use uses using system systems software'.split(' '));
const keywords = s => [...new Set(s.a.join(' ').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(w => w.length > 4 && !STOP.has(w)))];
const modelHtml = s => `<div class="model ${tbox('m' + s.id)}"><h4>${ic('check')}Đáp án mẫu (viết đúng như vầy vào bài)<span class="sp"></span>${trb('m' + s.id)}</h4><ul>${s.a.map((x, i) => `<li>${esc(x)}${vi(s.av?.[i])}</li>`).join('')}</ul>${s.tip ? `<div class="tip" style="margin-top:12px">${ic('bulb')}<span><b>Mẹo nhớ:</b> ${esc(s.tip)}</span></div>` : ''}</div>`;
function shortPage(tab) {
  tab = ['the', 'viet', 'ds', 'tinh', 'ghep'].includes(tab) ? tab : 'the';
  app.innerHTML = pageHead('short', 'Trả lời ngắn', 'Phần 2 của đề, 3 điểm: 7 câu trong ngân hàng và 3 câu ngoài (thường là tính Availability). Viết 1 đến 3 dòng gạch đầu dòng, không viết tắt.') +
    subtabs('tl', tab, [['the', 'Thẻ ghi nhớ'], ['viet', 'Tự viết'], ['ds', 'Danh sách đọc nhanh', SHORT.length], ['tinh', '🧮 Tính Availability'], ['ghep', 'Ghép mẫu kiến trúc', 10]]) + '<div id="sa"></div>';
  ({the: () => shortCards('the'), viet: () => shortCards('viet'), ds: shortList, tinh: calcLab, ghep: matchPage})[tab]();
}
function sList(F) { return SHORT.filter(s => (F.topic === 'all' || s.t === F.topic) && (!F.hot || s.hot) && (!F.todo || SP[s.id]?.k !== 1)) }
function shortFilters(F) {
  return `<div class="filters"><div class="chips">${[['all', 'Mọi chủ đề']].concat(SHORT_TOPICS.map(t => [t.id, t.name])).map(([v, t]) => `<button class="chip${F.topic === v ? ' on' : ''}" data-st="${v}">${t}<em>${SHORT.filter(s => v === 'all' || s.t === v).length}</em></button>`).join('')}</div>
  <div class="row"><button class="chip star${F.hot ? ' on' : ''}" data-hot>${ic('star')}Chỉ câu thầy cho</button><button class="chip${F.todo ? ' on' : ''}" data-todo>Chỉ câu chưa thuộc</button><span class="sp"></span>${viToggle()}</div></div>`;
}
function bindShortFilters(box, F, key) {
  const set = o => { LS.set(key, Object.assign(F, o)); rerender() };
  $$('[data-st]', box).forEach(b => b.onclick = () => set({topic: b.dataset.st, pos: 0}));
  $('[data-hot]', box).onclick = () => set({hot: !F.hot, pos: 0});
  $('[data-todo]', box).onclick = () => set({todo: !F.todo, pos: 0});
  return set;
}
function shortCards(mode) {
  const F = Object.assign({topic: 'all', hot: false, todo: false, pos: 0}, LS.get('sf', {}));
  const list = sList(F); F.pos = Math.min(F.pos, Math.max(0, list.length - 1));
  const s = list[F.pos], st = s ? SP[s.id] || {} : {}, box = $('#sa');
  const tip = mode === 'the' ? 'Đọc câu hỏi, tự trả lời trong đầu (hoặc nói ra), rồi lật xem đáp án và tự chấm.' : 'Gõ câu trả lời của bạn rồi bấm Chấm. Trang so từ khóa với đáp án mẫu: từ xanh là bạn đã có, từ đỏ là còn thiếu.';
  box.innerHTML = shortFilters(F) + (!s ? `<div class="card empty">${ic('check')}<p style="margin-top:8px">Không còn câu nào. Bỏ bớt bộ lọc nhé.</p></div>` : `
  <div class="qlayout"><div>
    <div class="qcard ${tbox(s.id)}">
      <div class="qtop"><span class="tag acc">Câu ${F.pos + 1}/${list.length}</span>${s.hot ? `<span class="tag gold">${ic('star')}Thầy cho</span>` : ''}${s.out ? '<span class="tag gold">Ngoài ngân hàng</span>' : ''}<span class="tag">${esc(s.src)}</span>${st.k !== undefined ? `<span class="tag ${st.k ? 'ok' : 'bad'}">${st.k ? 'Đã thuộc' : 'Chưa thuộc'}</span>` : ''}</div>
      <div class="qhead"><div class="qtext">${esc(s.q)}${vi(s.qv)}</div>${trb(s.id)}</div>
      ${mode === 'the' ? `<button class="flash" data-flip type="button">${ic('eye')} Tự trả lời trước, rồi bấm để lật</button><div class="hide" data-back>${modelHtml(s)}
        <div class="row" style="margin-top:14px"><button class="btn" data-know="0">${ic('x')}Chưa thuộc</button><button class="btn acc" data-know="1">${ic('check')}Đã thuộc</button></div></div>`
      : `<textarea class="write" data-w placeholder="- Viết 1 đến 3 gạch đầu dòng, không viết tắt…">${esc(st.w || '')}</textarea>
        <div class="row" style="margin-top:10px"><button class="btn acc" data-grade>${ic('check')}Chấm</button><span class="small mute">Bài viết được lưu tự động</span></div><div data-res></div>`}
    </div>
    <div class="qnav"><button class="btn" data-nav="-1" ${F.pos ? '' : 'disabled'}>${ic('left')}Câu trước</button><span class="sp"></span><button class="btn acc" data-nav="1" ${F.pos < list.length - 1 ? '' : 'disabled'}>Câu sau${ic('right')}</button></div>
  </div>
  <aside class="side"><div class="info" style="padding:10px 12px;font-size:13.5px">${ic('bulb')}<span>${tip}</span></div>
    <div class="grid-dots">${list.map((x, i) => `<button class="${SP[x.id]?.k === 1 ? 'g' : SP[x.id]?.k === 0 ? 'r' : ''}${i === F.pos ? ' cur' : ''}" data-go="${i}">${i + 1}</button>`).join('')}</div>
    <p class="small mute" style="margin-top:10px">Thuộc ${list.filter(x => SP[x.id]?.k === 1).length}/${list.length}</p></aside></div>`);
  const set = bindShortFilters(box, F, 'sf'); bindVi(box);
  if (!s) return;
  $$('[data-nav]', box).forEach(b => b.onclick = () => set({pos: F.pos + +b.dataset.nav}));
  $$('[data-go]', box).forEach(b => b.onclick = () => set({pos: +b.dataset.go}));
  const fl = $('[data-flip]', box); if (fl) fl.onclick = () => { fl.remove(); $('[data-back]', box).classList.remove('hide') };
  $$('[data-know]', box).forEach(b => b.onclick = () => { SP[s.id] = {...st, k: +b.dataset.know}; saveS(); set({pos: Math.min(F.pos + (F.todo && +b.dataset.know ? 0 : 1), list.length - 1)}) });
  const w = $('[data-w]', box);
  if (w) {
    w.oninput = () => { SP[s.id] = {...(SP[s.id] || {}), w: w.value}; saveS() };
    $('[data-grade]', box).onclick = () => {
      const kws = keywords(s), txt = w.value.toLowerCase(), have = kws.filter(k => txt.includes(k)), pct = kws.length ? Math.round(have.length / kws.length * 100) : 0;
      $('[data-res]', box).innerHTML = `<div class="out"><b class="big">${pct}%</b> từ khóa quan trọng đã có (${have.length}/${kws.length})<div class="kw">${kws.map(k => `<span class="${have.includes(k) ? '' : 'miss'}">${esc(k)}</span>`).join('')}</div></div>${modelHtml(s)}
        <div class="row" style="margin-top:12px"><span class="small mute">Tự đánh giá:</span><button class="btn sm" data-k2="0">Chưa thuộc</button><button class="btn sm acc" data-k2="1">Đã thuộc</button></div>`;
      $$('[data-k2]', box).forEach(b => b.onclick = () => { SP[s.id] = {...SP[s.id], k: +b.dataset.k2}; saveS(); toast('Đã lưu') });
    };
  }
}
function shortList() {
  const F = Object.assign({topic: 'all', hot: false, todo: false}, LS.get('sl', {}));
  const list = sList(F), box = $('#sa');
  box.innerHTML = shortFilters(F) + `<div class="slist">${list.map((s, i) => `<details class="sitem"><summary><span class="no">${s.hot ? '<span class="hotdot">★</span> ' : ''}${s.id}</span><span class="qq">${esc(s.q)}<small class="mute" style="display:block;font-weight:350">${esc(s.qv)}</small></span>${ic('right', 'chev')}</summary><div class="body">${modelHtml(s)}</div></details>`).join('') || '<div class="card empty">Không có câu nào.</div>'}</div>`;
  bindShortFilters(box, F, 'sl'); bindVi(box);
}

/* ---------- availability lab ---------- */
const HY = 8760;
const GEN = [
  () => { const b = pick([500, 800, 1000, 1200, 2000, 2500, 5000]), r = pick([1, 2, 4, 5, 8, 10, 12, 24]), A = b / (b + r) * 100;
    return {q: `A server has a Mean Time Between Failures of ${b} hours and a Mean Time To Repair of ${r} hours. What is its availability (in %)?`, qv: `Máy chủ có MTBF = ${b} giờ, MTTR = ${r} giờ. Availability bằng bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`Availability = MTBF / (MTBF + MTTR)`, `= ${b} / (${b} + ${r}) = ${b} / ${b + r}`, `≈ ${fmt(A / 100, 4)} = ${fmt(A, 2)}%`]} },
  () => { const a = pick([99, 99.5, 99.9, 99.95, 99.99]), h = (1 - a / 100) * HY, min = h < 2;
    return {q: `A system must be ${a}% available. How much downtime is allowed per year (in ${min ? 'minutes' : 'hours'})?`, qv: `Hệ thống yêu cầu ${a}%. Mỗi năm được phép ngừng bao nhiêu ${min ? 'phút' : 'giờ'}?`, ans: min ? h * 60 : h, unit: min ? 'phút' : 'giờ', tol: min ? .6 : .02,
      work: [`Downtime = (1 − ${a / 100}) × 365 × 24 hours`, `= ${fmt(1 - a / 100, 5)} × 8760 = ${fmt(h, 3)} hours`].concat(min ? [`= ${fmt(h, 3)} × 60 ≈ ${fmt(h * 60, 1)} minutes per year`] : [])} },
  () => { const d = pick([1, 2, 3, 4, 5, 6]), T = 720, A = (T - d) / T * 100;
    return {q: `A web system was down ${d} hours in a 30-day month. What is its availability (in %)?`, qv: `Hệ thống web ngừng ${d} giờ trong tháng 30 ngày. Availability bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`Total time = 30 × 24 = 720 hours; uptime = 720 − ${d} = ${720 - d} hours`, `Availability = ${720 - d} / 720 ≈ ${fmt(A, 2)}%`]} },
  () => { const n = pick([2, 3]), as = Array.from({length: n}, () => pick([98, 99, 99.5, 99.9])), A = as.reduce((p, x) => p * x / 100, 1) * 100;
    return {q: `${n} components with availabilities ${as.join('%, ')}% are connected in series (all are needed). What is the system availability (in %)?`, qv: `${n} thành phần (${as.join('%, ')}%) nối tiếp, cần tất cả cùng chạy. Availability hệ thống bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`In series the availabilities multiply:`, `A = ${as.map(x => x / 100).join(' × ')} ≈ ${fmt(A / 100, 4)} = ${fmt(A, 2)}%`]} },
  () => { const a = pick([90, 95, 98, 99, 99.5]), A = (1 - (1 - a / 100) ** 2) * 100;
    return {q: `Two redundant servers, each ${a}% available, run in parallel (one is enough). What is the system availability (in %)?`, qv: `Hai server dự phòng, mỗi cái ${a}%, chạy song song (một cái là đủ). Availability bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`The system fails only if both servers fail:`, `A = 1 − (1 − ${a / 100}) × (1 − ${a / 100}) = 1 − ${fmt((1 - a / 100) ** 2, 6)}`, `= ${fmt(A, 4)}%`]} },
  () => { const a = pick([99.5, 99.9, 99.95, 99.99]), b = pick([1000, 2000, 4000, 5000]), r = b * (1 - a / 100) / (a / 100);
    return {q: `A system has ${a}% availability and fails on average once every ${b} hours. What is its Mean Time To Repair (in hours)?`, qv: `Hệ thống ${a}%, trung bình ${b} giờ hỏng một lần. MTTR bằng bao nhiêu giờ?`, ans: r, unit: 'giờ', tol: .02,
      work: [`From A = MTBF / (MTBF + MTTR): MTTR = MTBF × (1 − A) / A`, `= ${b} × ${fmt(1 - a / 100, 4)} / ${a / 100} ≈ ${fmt(r, 2)} hours`]} },
  () => { const h = pick([8, 10, 12]), days = pick([5, 6]), d = pick([1, 2, 3]), T = h * days, A = (T - d) / T * 100;
    return {q: `A system only needs to be available ${h} hours a day, ${days} days a week. It was down ${d} hours in one week. What is its availability (in %)?`, qv: `Hệ thống chỉ cần chạy ${h} giờ/ngày, ${days} ngày/tuần. Một tuần ngừng ${d} giờ. Availability bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`Required operating time = ${h} × ${days} = ${T} hours; uptime = ${T - d} hours`, `Availability = ${T - d} / ${T} ≈ ${fmt(A, 2)}% (only count the hours when the system must be available)`]} }
];
window.genCalc = () => pick(GEN)();
window.calcOk = (p, v) => { const x = parseFloat(String(v).replace(',', '.').replace('%', '')); return !isNaN(x) && Math.abs(x - p.ans) <= Math.max(p.tol, Math.abs(p.ans) * .002) };
function calcLab() {
  const box = $('#sa');
  let cur = LS.get('calcCur', null) || genCalc();
  const nines = [[90, '36.5 ngày'], [99, '3.65 ngày'], [99.9, '8.76 giờ'], [99.99, '52.6 phút'], [99.999, '5.26 phút'], [99.9999, '31.5 giây']];
  box.innerHTML = `
  <div class="grid g2">
    <div class="card"><h3>1. Công thức phải nhớ</h3>
      <div class="formula" style="margin-top:12px">Availability = <span class="frac"><span>MTBF</span><span>MTBF + MTTR</span></span></div>
      <ul style="margin:14px 0 0;padding-left:20px;color:var(--ink2);font-size:14.5px">
        <li><b>MTBF</b> (Mean Time Between Failures): thời gian chạy trung bình giữa 2 lần hỏng.</li>
        <li><b>MTTR</b> (Mean Time To Repair): thời gian trung bình để sửa xong.</li>
        <li>Hoặc: <b>A = thời gian chạy / tổng thời gian cần chạy</b>.</li>
        <li><b>Nối tiếp</b> (cần tất cả): nhân các A. <b>Song song</b> (một cái là đủ): A = 1 − (1 − A₁)(1 − A₂).</li>
        <li>1 năm = 365 × 24 = <b>8760 giờ</b>; 1 tháng 30 ngày = <b>720 giờ</b>.</li>
      </ul>
      <div class="warnbox" style="margin-top:12px">Khi viết vào bài thi: <b>không viết tắt</b>. Viết "Mean Time Between Failures" và "Mean Time To Repair" ở lần đầu tiên.</div>
    </div>
    <div class="card"><h3>2. Bảng các số 9</h3><p class="small mute">Thời gian được phép ngừng mỗi năm</p>
      <table class="t nines" style="margin-top:8px"><thead><tr><th>Availability</th><th>Số 9</th><th>Ngừng / năm</th></tr></thead><tbody>${nines.map(([a, d], i) => `<tr><td>${a}%</td><td>${i + 1}</td><td>${d}</td></tr>`).join('')}</tbody></table>
      <div class="tip" style="margin-top:12px">${ic('bulb')}<span>Mỗi lần thêm một số 9, thời gian ngừng giảm 10 lần. Nhớ mốc 99,9% ≈ 8,76 giờ/năm là suy ra được các mốc còn lại.</span></div>
    </div>
  </div>
  <div class="card ${tbox('calc')}" style="margin-top:16px">
    <div class="row"><h3>3. Luyện tập (số ngẫu nhiên, làm bao nhiêu bài cũng được)</h3><span class="sp"></span><span class="tag ok">Đã làm đúng ${LS.get('calcOk', 0)} bài</span></div>
    <div class="qhead" style="margin-top:14px"><div class="qtext" style="font-size:17px">${esc(cur.q)}${vi(cur.qv)}</div>${trb('calc')}</div>
    <div class="row calc" style="margin-top:14px"><input data-cin inputmode="decimal" placeholder="Đáp số (${esc(cur.unit)})" style="max-width:220px"><button class="btn acc" data-check>${ic('check')}Kiểm tra</button><button class="btn ghost" data-show>${ic('eye')}Xem lời giải</button><button class="btn ghost" data-next>${ic('redo')}Bài khác</button></div>
    <div data-cres></div>
  </div>
  <div class="card calc" style="margin-top:16px"><h3>4. Máy tính nhanh</h3><p class="small mute">Dùng để kiểm tra lại khi tự đặt đề.</p>
    <div class="grid g3" style="margin-top:12px">
      <div><label>MTBF (giờ)</label><input data-mtbf value="1000" inputmode="decimal"></div>
      <div><label>MTTR (giờ)</label><input data-mttr value="10" inputmode="decimal"></div>
      <div><label>Availability</label><div class="out" style="margin:0;height:44px;display:flex;align-items:center" data-aout></div></div>
    </div>
    <div class="grid g2" style="margin-top:12px">
      <div><label>Availability yêu cầu (%)</label><input data-areq value="99.9" inputmode="decimal"></div>
      <div><label>Được ngừng</label><div class="out" style="margin:0;min-height:44px" data-dout></div></div>
    </div>
  </div>`;
  bindVi(box);
  const res = $('[data-cres]', box), work = () => `<div class="out"><b>Lời giải (viết vào bài):</b><div class="work">${cur.work.map(esc).join('\n')}</div><div class="work">→ Đáp số: <b>${fmt(cur.ans, 2)} ${esc(cur.unit)}</b></div></div>`;
  $('[data-check]', box).onclick = () => {
    const v = $('[data-cin]', box).value; if (!v.trim()) return toast('Nhập đáp số trước nhé');
    const ok = calcOk(cur, v); if (ok) LS.set('calcOk', LS.get('calcOk', 0) + 1);
    res.innerHTML = `<div class="expl${ok ? '' : ' bad'}"><b>${ic(ok ? 'check' : 'x')}${ok ? 'Chính xác' : 'Chưa đúng, thử lại hoặc xem lời giải'}</b></div>` + (ok ? work() : '');
  };
  $('[data-cin]', box).onkeydown = e => { if (e.key === 'Enter') $('[data-check]', box).click() };
  $('[data-show]', box).onclick = () => res.innerHTML = work();
  $('[data-next]', box).onclick = () => { LS.set('calcCur', genCalc()); rerender() };
  LS.set('calcCur', cur);
  const num = s => parseFloat(String(s).replace(',', '.'));
  const upd = () => {
    const b = num($('[data-mtbf]', box).value), r = num($('[data-mttr]', box).value), a = num($('[data-areq]', box).value);
    $('[data-aout]', box).innerHTML = b > 0 && r >= 0 ? `<b>${fmt(b / (b + r) * 100, 4)}%</b>` : '…';
    const h = (1 - a / 100) * HY;
    $('[data-dout]', box).innerHTML = a > 0 && a <= 100 ? `${fmt(h, 2)} giờ/năm (${fmt(h * 60, 1)} phút) · ${fmt(h / 12 * 60, 1)} phút/tháng` : '…';
  };
  $$('[data-mtbf],[data-mttr],[data-areq]', box).forEach(i => i.oninput = upd); upd();
}

/* ---------- pattern matching ---------- */
function matchPage() {
  const M = window.MATCH, box = $('#sa'), A = LS.get('match', {}), checked = LS.get('matchChk', false);
  const score = M.items.filter((it, i) => A[i] === it.a).length;
  box.innerHTML = `
  <div class="info" style="margin-bottom:16px">${ic('bulb')}<span>Đọc mô tả, tìm <b>từ khóa</b> rồi chọn mẫu kiến trúc phù hợp nhất. Câu 1–5 giống y câu 31 trong file ôn tập. Mẹo: "equal" → Peer-to-Peer, "transform data" → Pipe-and-Filter, "do not need to know location" → Broker, "enormous data" → Map-Reduce, "uses… that uses…" → Layered.</span></div>
  <div class="card">${M.items.map((it, i) => `
    <div class="mrow ${tbox('mt' + i)}"><span class="n">${i + 1}</span>
      <div><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><span class="sp">${esc(it.d)}</span>${trb('mt' + i)}</div>${vi(it.dv)}</div>
      <select data-m="${i}" class="${checked && A[i] ? (A[i] === it.a ? 'ok' : 'no') : ''}"><option value="">Chọn mẫu…</option>${M.options.map(o => `<option ${A[i] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>
      ${checked ? `<div class="why">${A[i] === it.a ? '✅' : '❌ Đáp án: <b>' + esc(it.a) + '</b>.'} ${esc(it.why)}</div>` : ''}
    </div>`).join('')}
    <div class="row" style="margin-top:16px"><button class="btn acc" data-mchk>${ic('check')}Chấm bài</button><button class="btn ghost" data-mreset>${ic('redo')}Làm lại</button>${checked ? `<span class="tag ${score >= 8 ? 'ok' : 'bad'}">Đúng ${score}/${M.items.length}</span>` : ''}</div>
  </div>`;
  bindVi(box);
  $$('[data-m]', box).forEach(s => s.onchange = () => { A[s.dataset.m] = s.value; LS.set('match', A) });
  $('[data-mchk]', box).onclick = () => { LS.set('matchChk', true); rerender() };
  $('[data-mreset]', box).onclick = () => { LS.set('match', {}); LS.set('matchChk', false); rerender() };
}

/* ========== SEARCH ========== */
function searchPage(q) {
  const ql = q.toLowerCase().trim();
  const hit = s => s && s.toLowerCase().includes(ql);
  const ms = ql ? MCQ.filter(x => hit(x.q) || hit(x.qv) || x.o.some(hit) || hit(x.ex)) : [];
  const ss = ql ? SHORT.filter(x => hit(x.q) || hit(x.qv) || x.a.some(hit) || x.av.some(hit)) : [];
  app.innerHTML = pageHead('search', 'Tìm kiếm', 'Tìm trong toàn bộ câu trắc nghiệm và trả lời ngắn (tiếng Anh hoặc tiếng Việt).') + `
  <form data-s2 class="row" style="margin-bottom:20px"><input class="write" style="margin:0;min-height:0;height:48px;max-width:480px" value="${esc(q)}" placeholder="Nhập từ khóa, ví dụ: utility tree"><button class="btn acc">${ic('search')}Tìm</button></form>
  ${ql ? `<p class="mute">${ms.length} câu trắc nghiệm, ${ss.length} câu trả lời ngắn</p>` : ''}
  ${ss.length ? `<div class="sec"><h2>Trả lời ngắn</h2><div class="slist" style="margin-top:12px">${ss.map(s => `<details class="sitem"><summary><span class="no">${s.id}</span><span class="qq">${esc(s.q)}</span>${ic('right', 'chev')}</summary><div class="body">${modelHtml(s)}</div></details>`).join('')}</div></div>` : ''}
  ${ms.length ? `<div class="sec"><h2>Trắc nghiệm</h2><div class="res" style="margin-top:12px">${ms.slice(0, 60).map(x => `<div class="card ${tbox('s' + x.id)}"><div class="qhead"><div class="qtext" style="font-size:16px">${esc(x.q)}${vi(x.qv)}</div>${trb('s' + x.id)}</div><div class="expl" style="margin-top:10px"><b>${ic('check')}${L[x.a]}. ${esc(x.o[x.a])}</b>${esc(x.ex)}</div></div>`).join('')}</div></div>` : ''}
  ${ql && !ms.length && !ss.length ? '<div class="card empty">Không tìm thấy. Thử từ khóa khác nhé.</div>' : ''}`;
  $('[data-s2]').onsubmit = e => { e.preventDefault(); const v = e.target.querySelector('input').value.trim(); location.hash = '#/tim/' + encodeURIComponent(v) };
  bindVi(app);
}

/* ---------- shared events ---------- */
function bindVi(root) { const v = $('[data-vi]', root); if (v) v.onchange = () => { LS.set('vi', v.checked); rerender() } }
document.addEventListener('click', e => {
  const tr = e.target.closest('[data-tr]');
  if (tr) { const box = tr.closest('.tbox'), on = box.classList.toggle('vi-on'); tr.classList.toggle('on', on); on ? trOpen.add(box.dataset.k) : trOpen.delete(box.dataset.k); return }
  if (e.target.closest('[data-theme-toggle]')) { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; localStorage.setItem('se403.theme', t); rerender() }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 't') { const b = $('.qcard [data-tr]'); if (b) b.click(); return }
  const idx = '12345'.indexOf(k);
  if (idx >= 0) { const o = $$('.qcard .opt[data-pick], .qcard .opt[data-a]'); if (o[idx] && !o[idx].disabled) o[idx].click(); return }
  if (k === 'arrowright') { const b = $('[data-nav="1"],[data-mv="1"]'); if (b && !b.disabled) b.click() }
  if (k === 'arrowleft') { const b = $('[data-nav="-1"],[data-mv="-1"]'); if (b && !b.disabled) b.click() }
  if (k === ' ' && $('[data-flip]')) { e.preventDefault(); $('[data-flip]').click() }
});
window.SE = {$, $$, LS, esc, ic, tbox, trb, vi, pageHead, subtabs, shuffle, pick, mmss, toast, rerender, modelHtml, bindVi, MCQ, MQ, SHORT, TOPICS, L, optHtml, fmt, get timer() { return timer }, set timer(v) { timer = v }};
addEventListener('DOMContentLoaded', route);
