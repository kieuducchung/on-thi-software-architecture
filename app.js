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
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  redo: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  calc: '<rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M8.5 7h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h3.5"/>',
  warn: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17v.5"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  steps: '<path d="M4 20h4v-4h4v-4h4V8h4"/>',
  arch: '<path d="M4 20V10l8-6 8 6v10M9 20v-6h6v6"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ---------- data & progress ---------- */
const MCQ = window.MCQ, SHORT = window.SHORT, SHORT_OUT = window.SHORT_OUT, SHORT_GK = window.SHORT_GK, SHORT_OLD = window.SHORT_OLD, ESSAYS = window.ESSAYS;
const MQ = Object.fromEntries(MCQ.map(q => [q.id, q]));
const srcKey = q => q.id[0] === 'S' ? 'S' : q.id.slice(0, 2);
const SRC_NAME = {S: 'Đề SE403', G1: 'Giữa kỳ đề 1', G2: 'Giữa kỳ đề 2', M1: 'MCQ1', M2: 'MCQ2'};
const SRCS = [['S', 'Đề SE403'], ['G1', 'Giữa kỳ đề 1'], ['G2', 'Giữa kỳ đề 2'], ['M1', 'MCQ1'], ['M2', 'MCQ2'], ['all', 'Tất cả']];
let P = LS.get('mcq', {});     // id → {r:1/0, p:chọn}
let SP = LS.get('short3', {}); // n → 1 nếu đã thuộc
const saveP = () => LS.set('mcq', P), saveS = () => LS.set('short3', SP);
const viAlways = () => LS.get('vi', false);

/* ---------- translate ---------- */
const trOpen = new Set();
const trOn = k => viAlways() || trOpen.has(k);
const kwOpen = new Set();
const tbox = k => `tbox${trOn(k) ? ' vi-on' : ''}${kwOpen.has(k) ? ' kw-on' : ''}" data-k="${esc(k)}`;
/* từ khóa riêng của câu: nút, tô vàng trong câu hỏi, khung nghĩa */
const NEG = /\b(?!not (?:affect unrelated|proceed))(not|except|false|least|cannot|unlikely)\b/i;
const kwb = q => `<button class="trb kwb${kwOpen.has(q.id) ? ' on' : ''}" data-kw type="button" aria-pressed="${kwOpen.has(q.id)}">${ic('bulb')}<span>Từ khóa</span></button>`;
function qMark(q) {
  const s = q.q, c = Array(s.length).fill(''), n = NEG.exec(s);
  for (const [t] of KEY[q.id].w) { const i = s.indexOf(t); c.fill('kwm', i, i + t.length) }
  if (n) c.fill('neg', n.index, n.index + n[0].length);
  let h = ''; for (let i = 0, j; i < s.length; i = j) { j = i; while (j < s.length && c[j] === c[i]) j++; const t = esc(s.slice(i, j)); h += c[i] ? `<mark class="${c[i]}">${t}</mark>` : t }
  return h;
}
const kwBox = q => { const {w, a, n} = KEY[q.id], neg = NEG.exec(q.q); return `<div class="kwx">
    ${w.map(([t, m]) => `<div>Thấy <mark class="kwm">${esc(t)}</mark> = ${esc(m)}</div>`).join('')}${neg ? `<div>Có <mark class="neg">${neg[0]}</mark>: câu này hỏi ý SAI</div>` : ''}
    <div>→ Chọn <mark class="okw">${esc(a[0])}</mark> = ${esc(a[1])}</div>
    <small class="mute">${!w.length ? 'Câu hỏi này quá chung, không có chữ riêng. Nhớ mặt đáp án là đủ.' : n ? `Có ${n} câu khác gần giống hệt cũng có chữ này, đáp án y như vậy.` : 'Chữ vàng này chỉ câu này mới có.'}</small></div>` };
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
function home() {
  const real = MCQ.filter(q => q.id[0] === 'S'), realOk = real.filter(q => P[q.id]?.r === 1).length;
  const mOk = MCQ.filter(q => P[q.id]?.r === 1).length, sK = SHORT.filter(s => SP[s.n]).length;
  const eDone = ESSAYS.filter(e => ['', '.f1', '.f2'].some(k => LS.get('ess.' + e.id + k, {}).score !== undefined)).length, calc = LS.get('calcOk', 0);
  const setPr = src => LS.set('pr', {src, filter: 'all', pos: 0});
  const todo = [
    realOk < real.length && {h: '#/tn', src: 'S', t: `Làm ${real.length} câu trắc nghiệm của đề SE403`, d: `Đã đúng ${realOk}/${real.length}.`},
    sK < SHORT.length && {h: '#/tl', t: `Học ${SHORT.length} câu trả lời ngắn trong ngân hàng`, d: `Đã thuộc ${sK}/${SHORT.length}. Đề lấy 7 câu từ đây.`},
    calc < 5 && {h: '#/tl/ngoai', t: 'Luyện câu tính Availability', d: 'Đề có 3 câu ngoài ngân hàng dạng này.'},
    eDone < ESSAYS.length && {h: '#/tu/' + ESSAYS[0].id, t: 'Làm 1 đề tự luận giải mẫu', d: `Đã chấm ${eDone}/${ESSAYS.length} đề.`}
  ].filter(Boolean).slice(0, 3);
  app.innerHTML = `
  <section class="hello">
    <div class="intro">
      <h1>Ôn SE403 theo đúng cấu trúc đề thi</h1>
      <p>Đề có 3 phần. Bấm vào từng phần để học. Câu tiếng Anh nào cũng có nút <b>Dịch</b> bên cạnh.</p>
      <div class="exam-bar">
        <a class="p1" href="#/tn"><b>Trắc nghiệm</b><span>3 điểm</span><i style="width:${Math.round(mOk / MCQ.length * 100)}%"></i></a>
        <a class="p2" href="#/tl"><b>Trả lời ngắn</b><span>3 điểm · 7 câu trong ngân hàng + 3 câu tính</span><i style="width:${Math.round(sK / SHORT.length * 100)}%"></i></a>
        <a class="p3" href="#/tu"><b>Tự luận</b><span>4 điểm · 2 cách ra đề</span><i style="width:${Math.round(eDone / ESSAYS.length * 100)}%"></i></a>
      </div>
      <div class="exam-cap"><span>Ô rộng theo số điểm</span><span>Vạch màu là tiến độ của bạn</span></div>
    </div>
    <div class="today">
      <h3>Hôm nay học gì?</h3>
      ${todo.length ? todo.map((t, i) => `<a class="t-item" href="${t.h}" data-todo="${i}"><span class="n">${i + 1}</span><span><b>${t.t}</b><small>${t.d}</small></span>${ic('right')}</a>`).join('') : `<p>Bạn đã đi hết lộ trình. Vào thi thử để kiểm tra lại nhé.</p><a class="btn lg" href="#/thi">${ic('play')}Thi thử</a>`}
    </div>
  </section>
  <div class="lanes">
    <div class="lane l1">
      <div class="hd"><div class="ico c-iris">${ic('quiz')}</div><div><h3>Trắc nghiệm</h3><div class="pts">3 điểm</div></div></div>
      <ol>
        <li><a href="hoc-nhanh.html"><span class="k">1</span>Học nhanh từ khóa<em>1 đường, đủ 201 câu</em></a></li>
        <li><a href="#/tn" data-src="S"><span class="k">2</span>Đề SE403<em>${real.length} câu</em></a></li>
        <li><a href="#/tn" data-src="G1"><span class="k">3</span>2 đề giữa kỳ<em>30 câu</em></a></li>
        <li><a href="#/tn" data-src="M1"><span class="k">4</span>MCQ1, MCQ2<em>${MCQ.filter(q => /^M/.test(q.id)).length} câu</em></a></li>
        <li><a href="#/tn/thi"><span class="k">5</span>Thi thử trắc nghiệm<em>tính giờ</em></a></li>
      </ol>
      <div class="foot"><div class="prog"><i style="width:${Math.round(mOk / MCQ.length * 100)}%"></i></div>${mOk}/${MCQ.length} đúng</div>
    </div>
    <div class="lane l2">
      <div class="hd"><div class="ico c-lagoon">${ic('short')}</div><div><h3>Trả lời ngắn</h3><div class="pts">3 điểm</div></div></div>
      <ol>
        <li><a href="#/tl/nh"><span class="k">1</span>Ngân hàng câu hỏi<em>${SHORT.length} câu</em></a></li>
        <li><a href="#/tl/ngoai"><span class="k">2</span>Ngoài ngân hàng: Availability, đề giữa kỳ<em>${SHORT_OUT.length + SHORT_GK.length} câu</em></a></li>
      </ol>
      <div class="foot"><div class="prog"><i style="width:${Math.round(sK / SHORT.length * 100)}%"></i></div>${sK}/${SHORT.length} thuộc</div>
    </div>
    <div class="lane l3">
      <div class="hd"><div class="ico c-gold">${ic('pen')}</div><div><h3>Tự luận</h3><div class="pts">4 điểm</div></div></div>
      <ol>
        <li><a href="#/tu"><span class="k">1</span>Cách làm & barem<em>2 cách ra đề</em></a></li>
        <li><a href="#/tu/${ESSAYS[0].id}"><span class="k">2</span>Đề giải mẫu<em>${ESSAYS.length} đề</em></a></li>
        <li><a href="#/tu/ngu-canh"><span class="k">3</span>Luyện System context<em>${window.CONTEXT_PRACTICE.length} bài</em></a></li>
        <li><a href="#/tu/kich-ban"><span class="k">4</span>Luyện viết Scenario<em>1 bài</em></a></li>
      </ol>
      <div class="foot"><div class="prog"><i style="width:${Math.round(eDone / ESSAYS.length * 100)}%"></i></div>${eDone}/${ESSAYS.length} đề đã chấm</div>
    </div>
  </div>
  <div class="mock"><div class="ico">${ic('trophy')}</div><div class="sp"><h3>Thi thử đủ 3 phần</h3><p class="mute small">15 câu trắc nghiệm, 10 câu trả lời ngắn (7 trong ngân hàng, 3 câu tính), 1 đề tự luận làm ra giấy rồi tự chấm.</p></div><a class="btn acc" href="#/thi" style="--acc:var(--rose)">${ic('play')}Vào thi thử</a></div>`;
  $$('[data-todo]').forEach(a => a.onclick = () => { const t = todo[+a.dataset.todo]; if (t.src) setPr(t.src) });
  $$('[data-src]').forEach(a => a.onclick = () => setPr(a.dataset.src));
}

/* ========== MCQ ========== */
function mcqPage(tab) {
  tab = tab === 'thi' ? 'thi' : 'luyen';
  app.innerHTML = pageHead('quiz', 'Trắc nghiệm', 'Phần 1 của đề, 3 điểm. Học đề SE403 và 2 đề giữa kỳ trước, rồi MCQ1, MCQ2.') +
    subtabs('tn', tab, [['luyen', 'Luyện tập'], ['thi', 'Thi thử trắc nghiệm']]).replace('>', '><a href="hoc-nhanh.html">Học nhanh từ khóa</a>') + '<div id="qz"></div>';
  tab === 'luyen' ? practice() : mExam();
}
const inSrc = (q, src) => src === 'all' || srcKey(q) === src;
function prList(S) { return MCQ.filter(q => inSrc(q, S.src) && (S.filter === 'all' || (S.filter === 'new' && P[q.id]?.r === undefined) || (S.filter === 'wrong' && P[q.id]?.r === 0))) }
const optHtml = (q, k) => `<span class="t">${esc(q.o[k])}${q.ov?.[k] ? vi(q.ov[k], 'small') : ''}</span>`;
function practice() {
  const S = Object.assign({src: 'S', filter: 'all', pos: 0}, LS.get('pr', {}));
  if (!SRCS.some(([v]) => v === S.src)) S.src = 'S';
  const list = prList(S); S.pos = Math.min(S.pos, Math.max(0, list.length - 1)); LS.set('pr', S);
  const q = list[S.pos], st = q ? P[q.id] || {} : {}, box = $('#qz');
  const cnt = o => prList({...S, ...o}).length;
  box.innerHTML = `
  <div class="filters"><div class="row">
    <button class="chip${S.all ? ' on' : ''}" data-all aria-pressed="${!!S.all}">${ic('eye')}Hiện tất cả đáp án</button>${S.all ? `<button class="chip${S.list ? ' on' : ''}" data-list aria-pressed="${!!S.list}">Xem dạng danh sách</button>${S.list ? `<span class="sp"></span>${viToggle()}` : ''}` : ''}
  </div><div class="row">
    <div class="seg">${SRCS.map(([v, t]) => `<button class="${S.src === v ? 'on' : ''}" data-src="${v}">${t} <span class="mute">${cnt({src: v, filter: 'all'})}</span></button>`).join('')}</div>
    <div class="seg">${[['all', 'Tất cả'], ['new', 'Chưa làm'], ['wrong', 'Làm sai']].map(([v, t]) => `<button class="${S.filter === v ? 'on' : ''}" data-filter="${v}">${t} <span class="mute">${cnt({filter: v})}</span></button>`).join('')}</div>
  </div></div>
  ${!q ? `<div class="card empty">${ic('check')}<p style="margin-top:8px">Không còn câu nào trong bộ lọc này.</p></div>` : S.all && S.list ? `<div class="stack">${list.map(studyCard).join('')}</div>` : `
  <div class="qlayout">
    <div>
      ${S.all ? studyCard(q, S.pos, list) : `<div class="qcard ${tbox(q.id)}">
        <div class="qtop"><span class="tag acc">Câu ${S.pos + 1}/${list.length}</span><span class="tag${/^[SG]/.test(q.id) ? ' gold' : ''}">${SRC_NAME[srcKey(q)]}</span>${kwb(q)}</div>
        <div class="qhead"><div class="qtext">${qMark(q)}${vi(q.qv)}</div>${trb(q.id)}</div>${kwBox(q)}
        ${pickHtml(q, st.p)}
      </div>`}
      <div class="qnav"><button class="btn" data-nav="-1" ${S.pos ? '' : 'disabled'}>${ic('left')}Câu trước</button><span class="sp"></span><button class="btn acc" data-nav="1" ${S.pos < list.length - 1 ? '' : 'disabled'}>Câu sau${ic('right')}</button></div>
    </div>
    <aside class="side">
      <div class="row"><b class="small">Tiến độ</b><span class="sp"></span>${viToggle()}</div>
      <p class="small mute" style="margin-top:6px">Đúng ${list.filter(x => P[x.id]?.r === 1).length} · Sai ${list.filter(x => P[x.id]?.r === 0).length} · Chưa làm ${list.filter(x => P[x.id]?.r === undefined).length}</p>
      <div class="grid-dots">${list.map((x, i) => { const r = P[x.id]?.r; return `<button class="${r === 1 ? 'g' : r === 0 ? 'r' : ''}${i === S.pos ? ' cur' : ''}" data-go="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>` }).join('')}</div>
      <button class="btn sm ghost" data-reset style="margin-top:12px;width:100%">${ic('redo')}Làm lại bộ này</button>
    </aside>
  </div>`}`;
  const set = o => { LS.set('pr', Object.assign(S, o)); rerender() };
  $$('[data-src]', box).forEach(b => b.onclick = () => set({src: b.dataset.src, pos: 0}));
  $$('[data-filter]', box).forEach(b => b.onclick = () => set({filter: b.dataset.filter, pos: 0}));
  $$('[data-go]', box).forEach(b => b.onclick = () => set({pos: +b.dataset.go}));
  $$('[data-nav]', box).forEach(b => b.onclick = () => set({pos: S.pos + +b.dataset.nav}));
  $('[data-all]', box).onclick = () => set({all: !S.all});
  const ls = $('[data-list]', box); if (ls) ls.onclick = () => { set({list: !S.list}); if (S.list) $$('.stack > .qcard')[S.pos]?.scrollIntoView({block: 'center'}) };
  bindVi(box);
  if (!q || (S.all && S.list)) return;
  $('[data-reset]', box).onclick = () => { if (confirm(`Xóa kết quả ${list.length} câu đang xem để làm lại?`)) { list.forEach(x => delete P[x.id]); saveP(); set({pos: 0}) } };
  $$('[data-pick]', box).forEach(b => b.onclick = () => { if (st.p !== undefined) return; const k = +b.dataset.pick; P[q.id] = {p: k, r: k === q.a ? 1 : 0}; saveP(); rerender() });
  const again = $('[data-again]', box); if (again) again.onclick = () => { delete P[q.id].p; saveP(); rerender() };
}
/* chế độ học: hiện sẵn đáp án, không ghi kết quả */
const studyCard = (q, i, list) => `<div class="qcard ${tbox(q.id)}">
    <div class="qtop"><span class="tag acc">Câu ${i + 1}/${list.length}</span><span class="tag${/^[SG]/.test(q.id) ? ' gold' : ''}">${SRC_NAME[srcKey(q)]}</span>${kwb(q)}</div>
    <div class="qhead"><div class="qtext">${qMark(q)}${vi(q.qv)}</div>${trb(q.id)}</div>${kwBox(q)}
    <div class="opts">${q.o.map((_, k) => `<div class="opt still${k === q.a ? ' ok' : ''}"><span class="L">${L[k]}</span>${optHtml(q, k)}${k === q.a ? ic('check', 'ic') : ''}</div>`).join('')}</div>
    <div class="expl"><b>${ic('check')}Đáp án ${L[q.a]}</b>${esc(q.ex)}</div>
  </div>`;
function pickHtml(q, p) {
  const shown = p !== undefined;
  return `<div class="opts">${q.o.map((_, k) => `<button class="opt${shown ? (k === q.a ? ' ok' : k === p ? ' no' : '') : ''}" data-pick="${k}" ${shown ? 'disabled' : ''}><span class="L">${L[k]}</span>${optHtml(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</button>`).join('')}</div>
  ${shown ? `<div class="expl${p === q.a ? '' : ' bad'}"><b>${ic(p === q.a ? 'check' : 'x')}${p === q.a ? 'Chính xác' : 'Chưa đúng, đáp án là ' + L[q.a]}</b>${esc(q.ex)}</div><div class="row" style="margin-top:10px"><button class="btn sm ghost" data-again>${ic('redo')}Làm lại câu này</button></div>` : ''}`;
}
/* MCQ exam */
function mExam() {
  const box = $('#qz'), X = LS.get('mx', null);
  const cfg = Object.assign({n: 15, scope: 'S', mode: 'end'}, LS.get('mxcfg', {}));
  if (cfg.scope !== 'wrong' && !SRCS.some(([v]) => v === cfg.scope)) cfg.scope = 'all';
  const pool = () => cfg.scope === 'wrong' ? MCQ.filter(q => P[q.id]?.r === 0) : MCQ.filter(q => inSrc(q, cfg.scope));
  if (!X) {
    const hist = LS.get('mxh', []);
    box.innerHTML = `
    <div class="card"><h2>Tạo đề trắc nghiệm</h2><p class="mute" style="margin-top:4px">Câu hỏi và thứ tự đáp án được xáo. 1 phút mỗi câu.</p>
      <div style="margin-top:18px"><b class="small">Lấy câu từ</b><div class="chips" style="margin-top:8px">${SRCS.concat([['wrong', 'Câu từng làm sai']]).map(([v, t]) => `<button class="chip${cfg.scope === v ? ' on' : ''}" data-scope="${v}">${t}</button>`).join('')}</div></div>
      <div style="margin-top:16px"><b class="small">Số câu</b><div class="chips" style="margin-top:8px">${[15, 30, 50].map(v => `<button class="chip${cfg.n === v ? ' on' : ''}" data-n="${v}">${v} câu</button>`).join('')}</div></div>
      <div style="margin-top:16px"><b class="small">Cách chấm</b><div class="chips" style="margin-top:8px">${[['end', 'Nộp bài mới xem đáp án'], ['instant', 'Xem đáp án ngay']].map(([v, t]) => `<button class="chip${cfg.mode === v ? ' on' : ''}" data-mode="${v}">${t}</button>`).join('')}</div></div>
      <div class="row" style="margin-top:22px"><button class="btn acc lg" data-start ${pool().length ? '' : 'disabled'}>${ic('play')}Bắt đầu ${Math.min(cfg.n, pool().length)} câu</button></div>
    </div>
    ${hist.length ? `<div class="card" style="margin-top:16px"><h3>Lịch sử</h3><div style="overflow-x:auto;margin-top:8px"><table class="t"><thead><tr><th>Lúc</th><th>Số câu</th><th>Đúng</th><th>Quy ra /3 điểm</th></tr></thead><tbody>${hist.slice().reverse().slice(0, 10).map(h => `<tr><td>${esc(h.d)}</td><td>${h.n}</td><td>${h.c}</td><td><b>${(h.c / h.n * 3).toFixed(2)}</b></td></tr>`).join('')}</tbody></table></div></div>` : ''}`;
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
  if (!q) { LS.set('mx', null); return rerender() }
  box.innerHTML = `
  <div class="qlayout"><div>
    <div class="qcard ${tbox(q.id)}">
      <div class="qtop"><span class="tag acc">Câu ${X.pos + 1}/${X.qs.length}</span></div>
      <div class="qhead"><div class="qtext">${esc(q.q)}${vi(q.qv)}</div>${trb(q.id)}</div>
      <div class="opts">${it.o.map((k, j) => `<button class="opt${inst ? (k === q.a ? ' ok' : k === a ? ' no' : '') : k === a ? ' sel' : ''}" data-a="${k}" ${inst ? 'disabled' : ''}><span class="L">${L[j]}</span>${optHtml(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</button>`).join('')}</div>
      ${inst ? `<div class="expl${a === q.a ? '' : ' bad'}"><b>${ic(a === q.a ? 'check' : 'x')}${a === q.a ? 'Chính xác' : 'Chưa đúng'}</b>${esc(q.ex)}</div>` : ''}
    </div>
    <div class="qnav"><button class="btn" data-mv="-1" ${X.pos ? '' : 'disabled'}>${ic('left')}Câu trước</button><span class="sp"></span><button class="btn acc" data-mv="1" ${X.pos < X.qs.length - 1 ? '' : 'disabled'}>Câu sau${ic('right')}</button></div>
  </div>
  <aside class="side"><div class="timer" id="tm">${ic('clock')}<span>${mmss(left())}</span></div>
    <p class="small mute">Đã làm ${Object.keys(X.ans).length}/${X.qs.length}</p>
    <div class="grid-dots">${X.qs.map((t, p) => { const v = X.ans[p]; const c = v === undefined ? '' : X.mode === 'instant' ? (v === MQ[t.id].a ? 'g' : 'r') : 'a'; return `<button class="${c}${p === X.pos ? ' cur' : ''}" data-xgo="${p}">${p + 1}</button>` }).join('')}</div>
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
  X.qs.forEach((t, p) => { const a = X.ans[p]; if (a !== undefined) P[t.id] = {r: a === MQ[t.id].a ? 1 : 0} }); saveP();
  const c = X.qs.filter((t, p) => X.ans[p] === MQ[t.id].a).length, d = new Date();
  const h = LS.get('mxh', []); h.push({d: d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'}), n: X.qs.length, c}); LS.set('mxh', h.slice(-30));
  LS.set('mx', X); rerender();
}
function mxResult(X) {
  const box = $('#qz'), c = X.qs.filter((t, p) => X.ans[p] === MQ[t.id].a).length, pct = c / X.qs.length;
  const wrong = X.qs.map((t, p) => ({t, p})).filter(({t, p}) => X.ans[p] !== MQ[t.id].a);
  box.innerHTML = `
  <div class="card"><div class="score"><div class="ring" style="--p:${pct * 100};--c:${pct >= .8 ? 'var(--ok)' : pct >= .5 ? 'var(--acc)' : 'var(--bad)'}"><div><div><b>${(pct * 3).toFixed(2)}</b><br><span>/ 3 điểm</span></div></div></div>
    <div class="sp"><h2>Đúng ${c}/${X.qs.length} câu</h2>
    <div class="row" style="margin-top:14px">${wrong.length ? `<button class="btn acc" data-retry>${ic('redo')}Làm lại ${wrong.length} câu sai</button>` : ''}<button class="btn" data-new>Tạo đề mới</button></div></div></div></div>
  ${wrong.length ? `<div class="sec"><h2>Các câu sai</h2><div class="stack" style="margin-top:12px">
  ${wrong.map(({t, p}) => { const q = MQ[t.id], a = X.ans[p]; return `
    <div class="qcard ${tbox(q.id)}"><div class="qhead"><span class="tag bad">${p + 1}</span><div class="qtext" style="font-size:16.5px">${qMark(q)}${vi(q.qv)}</div>${kwb(q)}${trb(q.id)}</div>${kwBox(q)}
      <div class="expl bad" style="margin-top:12px"><b>${a === undefined ? 'Bỏ trống' : ic('x') + 'Bạn chọn: ' + esc(q.o[a])}</b><div style="color:var(--ok);font-weight:500">Đáp án đúng: ${esc(q.o[q.a])}</div>${esc(q.ex)}</div></div>` }).join('')}</div></div>` : ''}`;
  const r = $('[data-retry]', box); if (r) r.onclick = () => startMx(shuffle(wrong.map(w => w.t.id)), X.mode);
  $('[data-new]', box).onclick = () => { LS.set('mx', null); rerender() };
  bindVi(box);
}

/* ========== SHORT ANSWERS ========== */
const partSel = {};
const ansLines = (a, av) => `<ul>${a.map((x, i) => `<li>${esc(x)}${vi(av?.[i])}</li>`).join('')}</ul>`;
/* đáp án mẫu của một câu; k = chỉ số thuộc tính với câu 16, 17 */
function modelHtml(s, k) {
  const body = s.parts ? (k !== undefined ? `<b class="small">${s.parts[k].k}</b>` + ansLines(s.parts[k].a, s.parts[k].av) : s.parts.map(p => `<b class="small">${p.k}</b>` + ansLines(p.a, p.av)).join('')) : ansLines(s.a, s.av);
  return `<div class="model"><h4>${ic('check')}Đáp án (viết đúng như vầy, không viết tắt)</h4>${body}</div>`;
}
function shortCard(s, showAll, out) {
  const key = 'sh' + s.n, open = showAll || shortCard.open.has(String(s.n)), k = partSel[s.n] ?? 0;
  return `<div class="qcard ${tbox(key)}" id="s-${s.n}">
    <div class="qtop"><span class="tag ${out ? 'gold' : 'acc'}">${s.src ? esc(s.src) : 'Câu ' + s.n}</span>${s.nw ? '<span class="tag gold">Câu mới 2026</span>' : ''}${!out && SP[s.n] ? '<span class="tag ok">Đã thuộc</span>' : ''}</div>
    <div class="qhead"><div class="qtext" style="font-size:17px">${esc(s.q)}${vi(s.qv)}</div>${trb(key)}</div>
    ${s.parts ? `<div class="seg" style="margin-top:14px">${s.parts.map((p, i) => `<button class="${i === k ? 'on' : ''}" data-part="${s.n}:${i}">${p.k}</button>`).join('')}</div>` : ''}
    ${open ? modelHtml(s, s.parts ? k : undefined) + (out ? '' : `<div class="row" style="margin-top:12px"><button class="btn sm${SP[s.n] ? ' tint' : ''}" data-know="${s.n}">${ic('check')}${SP[s.n] ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}</button></div>`)
      : `<button class="btn tint" data-open="${s.n}" style="margin-top:14px">${ic('eye')}Xem đáp án</button>`}
  </div>`;
}
shortCard.open = new Set();
function shortPage(tab) {
  tab = tab === 'ngoai' ? 'ngoai' : 'nh';
  app.innerHTML = pageHead('short', 'Trả lời ngắn', 'Phần 2 của đề, 3 điểm, 10 câu: 7 câu lấy từ ngân hàng 31 câu (file ôn tập 2026 của thầy), 3 câu ngoài ngân hàng (thường là tính Availability). Trả lời 1–2 dòng, không viết tắt.') +
    subtabs('tl', tab, [['nh', 'Ngân hàng câu hỏi', SHORT.length], ['ngoai', 'Ngoài ngân hàng', SHORT_OUT.length + SHORT_GK.length]]) + '<div id="sa"></div>';
  tab === 'nh' ? shortBank() : outPage();
}
function bindShort(box) {
  $$('[data-open]', box).forEach(b => b.onclick = () => { shortCard.open.add(b.dataset.open); rerender() });
  $$('[data-part]', box).forEach(b => b.onclick = () => { const [n, i] = b.dataset.part.split(':'); partSel[n] = +i; rerender() });
  $$('[data-know]', box).forEach(b => b.onclick = () => { const n = b.dataset.know; SP[n] ? delete SP[n] : SP[n] = 1; saveS(); rerender() });
  bindVi(box);
}
function shortBank() {
  const F = Object.assign({all: false, todo: false}, LS.get('sf2', {})), box = $('#sa');
  const list = SHORT.filter(s => !F.todo || !SP[s.n]), known = SHORT.filter(s => SP[s.n]).length;
  box.innerHTML = `
  <div class="row" style="margin-bottom:16px"><button class="chip${F.all ? ' on' : ''}" data-all>${ic('eye')}Hiện tất cả đáp án</button><button class="chip${F.todo ? ' on' : ''}" data-todo>Chỉ câu chưa thuộc</button><span class="tag ok">Đã thuộc ${known}/${SHORT.length}</span><span class="sp"></span>${viToggle()}</div>
  <div class="stack">${list.map(s => shortCard(s, F.all)).join('') || '<div class="card empty">Bạn đã thuộc hết. Giỏi lắm!</div>'}</div>`;
  $('[data-all]', box).onclick = () => { LS.set('sf2', {...F, all: !F.all}); rerender() };
  $('[data-todo]', box).onclick = () => { LS.set('sf2', {...F, todo: !F.todo}); rerender() };
  bindShort(box);
}

/* ---------- ngoài ngân hàng: availability ---------- */
const HY = 8760;
const GEN = [
  () => { const b = pick([500, 800, 1000, 1200, 2000, 5000]), r = pick([1, 2, 4, 5, 8, 10, 24]), A = b / (b + r) * 100;
    return {q: `A server has a Mean Time Between Failures of ${b} hours and a Mean Time To Repair of ${r} hours. What is its availability (in %)?`, qv: `Server có thời gian chạy giữa 2 lần hỏng ${b} giờ, thời gian sửa ${r} giờ. Availability bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`Availability = ${b} / (${b} + ${r}) = ${b} / ${b + r} ≈ ${fmt(A, 2)}%`]} },
  () => { const a = pick([99, 99.5, 99.9, 99.99]), h = (1 - a / 100) * HY, min = h < 2;
    return {q: `A system must be ${a}% available. How much downtime is allowed per year (in ${min ? 'minutes' : 'hours'})?`, qv: `Hệ thống yêu cầu ${a}%. Mỗi năm được ngừng bao nhiêu ${min ? 'phút' : 'giờ'}?`, ans: min ? h * 60 : h, unit: min ? 'phút' : 'giờ', tol: min ? .6 : .02,
      work: [`Downtime = (1 − ${fmt(a / 100, 5)}) × 365 × 24 = ${fmt(h, 3)} hours` + (min ? ` = ${fmt(h * 60, 1)} minutes` : '')]} },
  () => { const d = pick([1, 2, 3, 4, 6]), A = (720 - d) / 720 * 100;
    return {q: `A web system was down ${d} hours in a 30-day month. What is its availability (in %)?`, qv: `Hệ thống web ngừng ${d} giờ trong tháng 30 ngày. Availability bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`Total = 30 × 24 = 720 hours; uptime = ${720 - d} hours`, `Availability = ${720 - d} / 720 ≈ ${fmt(A, 2)}%`]} },
  () => { const as = [pick([98, 99, 99.5]), pick([99, 99.5, 99.9])], A = as[0] * as[1] / 100;
    return {q: `Two components with availabilities ${as[0]}% and ${as[1]}% are connected in series (both are needed). What is the system availability (in %)?`, qv: `Hai thành phần ${as[0]}% và ${as[1]}% nối tiếp (cần cả hai). Availability hệ thống bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`Series: A = ${fmt(as[0] / 100, 5)} × ${fmt(as[1] / 100, 5)} ≈ ${fmt(A, 2)}%`]} },
  () => { const a = pick([90, 95, 98, 99]), A = (1 - (1 - a / 100) ** 2) * 100;
    return {q: `Two redundant servers, each ${a}% available, run in parallel (one is enough). What is the system availability (in %)?`, qv: `Hai server dự phòng, mỗi cái ${a}%, chạy song song (một cái là đủ). Availability bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`Parallel: A = 1 − (1 − ${fmt(a / 100, 5)}) × (1 − ${fmt(a / 100, 5)}) = ${fmt(A, 4)}%`]} },
  () => { const h = pick([8, 10, 12]), days = pick([5, 6]), d = pick([1, 2, 3]), T = h * days, A = (T - d) / T * 100;
    return {q: `A system only needs to run ${h} hours a day, ${days} days a week. It was down ${d} hours in one week. What is its availability (in %)?`, qv: `Hệ thống chỉ cần chạy ${h} giờ/ngày, ${days} ngày/tuần. Một tuần ngừng ${d} giờ. Availability bao nhiêu %?`, ans: A, unit: '%', tol: .01,
      work: [`Required time = ${h} × ${days} = ${T} hours; uptime = ${T - d} hours`, `Availability = ${T - d} / ${T} ≈ ${fmt(A, 2)}%`]} }
];
window.genCalc = () => pick(GEN)();
window.calcOk = (p, v) => { const x = parseFloat(String(v).replace(',', '.').replace('%', '')); return !isNaN(x) && Math.abs(x - p.ans) <= Math.max(p.tol, Math.abs(p.ans) * .002) };
function outPage() {
  const box = $('#sa'), cur = LS.get('calcCur', null) || genCalc();
  box.innerHTML = `
  <div class="card"><h3>Công thức cần nhớ</h3>
    <div class="formula" style="margin-top:12px">Availability = <span class="frac"><span>MTBF</span><span>MTBF + MTTR</span></span></div>
    <p class="small mute" style="margin-top:10px">MTBF = Mean Time Between Failures (thời gian chạy giữa 2 lần hỏng) · MTTR = Mean Time To Repair (thời gian sửa) · 1 năm = 8760 giờ. Trong bài thi viết đầy đủ tên, không viết tắt.</p>
    <table class="t" style="margin-top:12px"><thead><tr><th>Availability</th><th>Được ngừng mỗi năm</th></tr></thead><tbody>${[[99, '3,65 ngày'], [99.9, '8,76 giờ'], [99.99, '52,6 phút'], [99.999, '5,26 phút']].map(([a, d]) => `<tr><td><b>${String(a).replace('.', ',')}%</b></td><td>${d}</td></tr>`).join('')}</tbody></table>
  </div>
  <div class="sec"><h2>Câu tính Availability</h2><p class="lead">Đề thường ra 3 câu ngoài ngân hàng dạng này.</p>
    <div class="stack">${SHORT_OUT.map(s => shortCard(s, false, true)).join('')}</div></div>
  <div class="sec"><h2>Câu đã gặp trong 2 đề giữa kỳ</h2><p class="lead">Những câu không có trong ngân hàng 2026. Các câu "architectural drivers", "định nghĩa của Bass", "5 lý do", "3 loại cấu trúc" của đề giữa kỳ đã nằm trong ngân hàng (câu 17, 1, 18, 6).</p>
    <div class="stack">${SHORT_GK.map(s => shortCard(s, false, true)).join('')}</div></div>
  <details class="sec more"><summary><b>Câu của ngân hàng cũ (32 câu) không còn trong file 2026</b> <span class="small mute">${SHORT_OLD.length} câu, đọc thêm nếu còn thời gian</span></summary>
    <div class="stack" style="margin-top:12px">${SHORT_OLD.map(s => shortCard(s, false, true)).join('')}</div></details>
  <div class="sec"><h2>Luyện tính (số ngẫu nhiên)</h2>
  <div class="qcard ${tbox('calc')}">
    <div class="qtop"><span class="tag ok">Đã làm đúng ${LS.get('calcOk', 0)} bài</span></div>
    <div class="qhead"><div class="qtext" style="font-size:17px">${esc(cur.q)}${vi(cur.qv)}</div>${trb('calc')}</div>
    <div class="row calc" style="margin-top:14px"><input data-cin inputmode="decimal" placeholder="Đáp số (${esc(cur.unit)})" style="max-width:220px"><button class="btn acc" data-check>${ic('check')}Kiểm tra</button><button class="btn ghost" data-show>${ic('eye')}Xem lời giải</button><button class="btn ghost" data-next>${ic('redo')}Bài khác</button></div>
    <div data-cres></div>
  </div></div>`;
  bindShort(box);
  LS.set('calcCur', cur);
  const res = $('[data-cres]', box), work = () => `<div class="out"><b>Lời giải:</b><div class="work">${cur.work.map(esc).join('\n')}</div></div>`;
  $('[data-check]', box).onclick = () => {
    const v = $('[data-cin]', box).value; if (!v.trim()) return toast('Nhập đáp số trước nhé');
    const ok = calcOk(cur, v); if (ok) LS.set('calcOk', LS.get('calcOk', 0) + 1);
    res.innerHTML = `<div class="expl${ok ? '' : ' bad'}"><b>${ic(ok ? 'check' : 'x')}${ok ? 'Chính xác' : 'Chưa đúng, thử lại hoặc xem lời giải'}</b></div>` + (ok ? work() : '');
  };
  $('[data-cin]', box).onkeydown = e => { if (e.key === 'Enter') $('[data-check]', box).click() };
  $('[data-show]', box).onclick = () => res.innerHTML = work();
  $('[data-next]', box).onclick = () => { LS.set('calcCur', genCalc()); rerender() };
}

/* ========== SEARCH ========== */
function searchPage(q) {
  const ql = q.toLowerCase().trim(), hit = s => s && s.toLowerCase().includes(ql);
  const shortHit = s => [s.q, s.qv, ...(s.a || []), ...(s.av || []), ...(s.parts || []).flatMap(p => [...p.a, ...p.av])].some(hit);
  const ms = ql ? MCQ.filter(x => hit(x.q) || hit(x.qv) || x.o.some(hit) || hit(x.ex)) : [];
  const ss = ql ? SHORT.concat(SHORT_OUT, SHORT_GK, SHORT_OLD).filter(shortHit) : [];
  app.innerHTML = pageHead('search', 'Tìm kiếm', 'Tìm trong câu trắc nghiệm và trả lời ngắn (tiếng Anh hoặc tiếng Việt).') + `
  <form data-s2 class="row" style="margin-bottom:20px"><input class="write" style="margin:0;min-height:0;height:48px;max-width:480px" value="${esc(q)}" placeholder="Nhập từ khóa, ví dụ: utility tree"><button class="btn acc">${ic('search')}Tìm</button></form>
  ${ql ? `<p class="mute">${ms.length} câu trắc nghiệm, ${ss.length} câu trả lời ngắn</p>` : ''}
  ${ss.length ? `<div class="sec"><h2>Trả lời ngắn</h2><div class="stack" style="margin-top:12px">${ss.map(s => shortCard(s, true, typeof s.n === 'string')).join('')}</div></div>` : ''}
  ${ms.length ? `<div class="sec"><h2>Trắc nghiệm</h2><div class="res" style="margin-top:12px">${ms.slice(0, 60).map(x => `<div class="card ${tbox('s' + x.id)}"><div class="qhead"><div class="qtext" style="font-size:16px">${esc(x.q)}${vi(x.qv)}</div>${trb('s' + x.id)}</div><div class="expl" style="margin-top:10px"><b>${ic('check')}${L[x.a]}. ${esc(x.o[x.a])}</b>${esc(x.ex)}</div></div>`).join('')}</div></div>` : ''}
  ${ql && !ms.length && !ss.length ? '<div class="card empty">Không tìm thấy. Thử từ khóa khác nhé.</div>' : ''}`;
  $('[data-s2]').onsubmit = e => { e.preventDefault(); location.hash = '#/tim/' + encodeURIComponent(e.target.querySelector('input').value.trim()) };
  bindShort(app);
}

/* ---------- shared events ---------- */
function bindVi(root) { const v = $('[data-vi]', root); if (v) v.onchange = () => { LS.set('vi', v.checked); rerender() } }
document.addEventListener('click', e => {
  const tr = e.target.closest('[data-tr]');
  if (tr) { const box = tr.closest('.tbox'), on = box.classList.toggle('vi-on'); tr.classList.toggle('on', on); on ? trOpen.add(box.dataset.k) : trOpen.delete(box.dataset.k); return }
  const kw = e.target.closest('[data-kw]');
  if (kw) { const box = kw.closest('.tbox'), on = box.classList.toggle('kw-on'); kw.classList.toggle('on', on); kw.setAttribute('aria-pressed', on); on ? kwOpen.add(box.dataset.k) : kwOpen.delete(box.dataset.k); return }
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
});
window.SE = {$, $$, LS, esc, ic, tbox, trb, vi, pageHead, subtabs, shuffle, pick, mmss, toast, rerender, modelHtml, bindVi, MCQ, MQ, SHORT, SHORT_OUT, L, optHtml, fmt, get timer() { return timer }, set timer(v) { timer = v }};
addEventListener('DOMContentLoaded', route);
