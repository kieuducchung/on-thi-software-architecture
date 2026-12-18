/* SE403 – Tự luận (hình vẽ tay theo bố cục slide, có Legend, barem) và Thi thử 3 phần */
'use strict';
(() => {
const {$, $$, LS, esc, ic, tbox, trb, vi, pageHead, subtabs, shuffle, pick, mmss, toast, rerender, modelHtml, bindVi, MCQ, MQ, SHORT, L, optHtml, fmt} = window.SE;
const app = $('#app');
const ESSAYS = window.ESSAYS, PARTS = window.ESSAY_PARTS, PART = Object.fromEntries(PARTS.map(p => [p.k, p]));
const PEN = '#1f3f9a', RED = '#c0392b', PAPER = '#fffefb';

/* ================= hand-drawn SVG helpers ================= */
let uid = 0;
const CAPS = {};
const wrap = (s, max) => { const out = []; let line = ''; for (const w of String(s).split(/\s+/)) { if (line && (line + ' ' + w).length > max) { out.push(line); line = w } else line = line ? line + ' ' + w : w } if (line) out.push(line); return out };
const fit = (w, size) => Math.max(6, Math.floor(w / (size * 0.44)));   // shortcut: ước lượng bề rộng chữ Patrick Hand, đủ cho chữ Latin
const T = (x, y, s, size = 15, anchor = 'start', extra = '') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${size}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const lines = (x, y, arr, size, lh, anchor = 'start', extra = '') => arr.map((s, i) => T(x, y + i * lh, s, size, anchor, extra)).join('');
const redTx = 'style="fill:' + RED + '"';
function svgDoc(W, H, id, title, steps) {
  CAPS[id] = steps.map(s => s.cap);
  return `<svg class="dg" viewBox="0 0 ${W} ${Math.ceil(H)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(title)}">
  <defs><filter id="rf${id}" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="${id % 40 + 2}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>
  <marker id="ah${id}" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="12" markerHeight="12" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M1.5 1.5 L10.5 6 L1.5 10.5" fill="none" stroke="${PEN}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
  ${T(W / 2, 30, title, 22, 'middle', 'text-decoration="underline"')}
  <g fill="none" stroke="${PEN}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  ${steps.map((s, i) => `<g class="st" data-s="${i}"><g filter="url(#rf${id})">${s.sh}</g>${s.tx}</g>`).join('')}
  </g></svg>`;
}
function legend(items, y, W) {
  const m = 18, per = 4, rows = Math.ceil(items.length / per), cellW = (W - 2 * m - 24) / per, rowH = 54;
  let sh = `<rect x="${m}" y="${y}" width="${W - 2 * m}" height="${40 + rows * rowH}" rx="8"/>`, tx = T(m + 14, y + 26, 'Legend', 19, 'start', 'text-decoration="underline"');
  items.forEach((it, i) => {
    const x = m + 16 + (i % per) * cellW, cy = y + 40 + Math.floor(i / per) * rowH + 22, [s, t] = it.s(x, cy), ls = wrap(it.t, fit(cellW - 86, 14.5));
    sh += s; tx += (t || '') + lines(x + 76, cy + 5 - (ls.length - 1) * 8, ls, 14.5, 16);
  });
  return {sh, tx, h: 40 + rows * rowH};
}
const lbl = (x, y, arr, size = 14) => { const lw = Math.max(...arr.map(s => s.length)) * size * 0.44 + 12, lh = arr.length * (size + 2) + 6; return {sh: `<rect x="${x - lw / 2}" y="${y - lh / 2}" width="${lw}" height="${lh}" rx="4" fill="${PAPER}" stroke="none"/>`, tx: lines(x, y - lh / 2 + size + 1, arr, size, size + 2, 'middle'), lw, lh} };
const mark = (cx, cy, ch) => [`<circle cx="${cx}" cy="${cy}" r="13" fill="${PAPER}" stroke="${RED}" stroke-width="2.2"/>`, T(cx, cy + 6, ch, 18, 'middle', redTx)];
const marks = list => list.reduce((o, [x, y, ch]) => { const [s, t] = mark(x, y, ch); o.sh += s; o.tx += t; return o }, {sh: '', tx: ''});
const arrowL = (x, c, dash = '', both = false, id) => `<path d="M${x} ${c + 4} h58"${dash} marker-end="url(#ah${id})"${both ? ` marker-start="url(#ah${id})"` : ''}/>`;

/* ---------- module view: kiểu tầng (slide 19) ---------- */
function moduleSvg(mv) {
  const id = ++uid, W = 1000, m = 18, iw = W - 2 * m - 32, gap = 18, steps = [], frames = [], M = [];
  let y = 52;
  mv.layers.forEach(ly => {
    const n = ly.mods.length, rows = Math.ceil(n / 4), per = Math.ceil(n / rows), bw = (iw - (per - 1) * gap) / per, top = y;
    let sh = '', tx = '', cy = y + 40;
    for (let r = 0; r < rows; r++) {
      const boxes = ly.mods.slice(r * per, r * per + per).map(md => { const nl = wrap(md.n, fit(bw - 16, 16.5)), rl = (md.r || []).flatMap(t => wrap('• ' + t, fit(bw - 20, 14))); return {md, nl, rl, h: 16 + nl.length * 19 + rl.length * 17 + 6} });
      const bh = Math.max(...boxes.map(b => b.h)), rw = boxes.length * bw + (boxes.length - 1) * gap;
      let bx = m + 16 + (iw - rw) / 2;
      boxes.forEach(b => {
        sh += `<rect x="${bx}" y="${cy}" width="${bw}" height="${bh}" rx="4"/>`;
        tx += lines(bx + bw / 2, cy + 21, b.nl, 16.5, 19, 'middle') + lines(bx + 10, cy + 22 + b.nl.length * 19, b.rl, 14, 17);
        if (b.md.ext) M.push([bx + bw - 2, cy - 2, 'M']);
        bx += bw + gap;
      });
      cy += bh + 14;
    }
    const h = cy - top + 2;
    sh = `<rect x="${m}" y="${top}" width="${W - 2 * m}" height="${h}" rx="10" stroke-width="1.5"/>` + sh;
    tx = T(W / 2, top + 26, ly.name, 18.5, 'middle') + tx;
    frames.push({top, bottom: top + h});
    steps.push({sh, tx, cap: `Vẽ khung “${ly.name}”, tên tầng ở giữa phía trên, rồi vẽ ${n} hộp module bên trong (tên module, dưới là trách nhiệm).`});
    y = top + h + 46;
  });
  let sh = '', tx = '';
  for (let i = 0; i < frames.length - 1; i++) [W * .3, W * .7].forEach(x => { sh += `<path d="M${x} ${frames[i].bottom + 3} L${x} ${frames[i + 1].top - 3}" marker-end="url(#ah${id})"/>` });
  steps.push({sh, tx, cap: 'Nối tầng trên xuống tầng dưới bằng mũi tên nét liền (Provides / Uses): tầng trên chỉ dùng tầng ngay dưới.'});
  const mk = marks(M), lg = legend([
    {s: (x, c) => [`<rect x="${x}" y="${c - 17}" width="58" height="36" rx="7" stroke-width="1.5"/>`, T(x + 29, c - 2, 'Layer', 13, 'middle')], t: 'Tầng (layer), đánh số từ trên xuống'},
    {s: (x, c) => [`<rect x="${x + 4}" y="${c - 13}" width="50" height="28" rx="3"/>`], t: 'Module: tên và trách nhiệm'},
    {s: (x, c) => [arrowL(x, c, '', false, id)], t: 'Provides / Uses (tầng trên dùng tầng dưới)'},
    {s: (x, c) => mark(x + 22, c, 'M'), t: 'Module dễ sửa, thay riêng được (Modifiability)'}
  ], y - 10, W);
  steps.push({sh: mk.sh + lg.sh, tx: mk.tx + lg.tx, cap: 'Khoanh đỏ M ở các module dễ thay đổi (chứng minh modifiability), rồi vẽ khung Legend.'});
  return {id, svg: svgDoc(W, y - 10 + lg.h + 14, id, mv.title, steps)};
}

/* ---------- allocation view (slide 51) ---------- */
const STEREO = {comp: '«component»', client: '«client»', lb: '«network device»', server: '«server»', db: '«database server»', ext: '«external system»', device: '«device»'};
const KIND_STEPS = [
  [['client', 'device'], 'Vẽ phía người dùng và thiết bị bên trái.'],
  [['lb'], 'Vẽ thiết bị mạng (load balancer) đứng trước các server.'],
  [['server'], 'Vẽ server (hộp 3D), ghi phần mềm chạy trên đó. Server chạy nhiều bản thì vẽ chồng nhiều hộp (×N).'],
  [['db'], 'Vẽ database server (hình trụ): bản chính (primary) và bản sao (replica), đóng khung nhóm.'],
  [['ext'], 'Vẽ các hệ thống ngoài ở bên phải (nét đứt), đóng khung nhóm.']
];
const CC_STEPS = [
  [['client', 'device'], 'Vẽ các app chạy trên máy người dùng và thiết bị ở bên trái.'],
  [['comp'], 'Vẽ các component chạy phía server (gateway, các service). Góc mỗi hộp có ký hiệu component.'],
  [['db'], 'Vẽ kho dữ liệu (hình trụ).'],
  [['ext'], 'Vẽ các hệ thống ngoài ở bên phải (nét đứt).']
];
function allocSvg(al, cc) {
  const id = ++uid, W = 1100, d = 10, N = {};
  al.nodes.forEach(n => {
    const w = n.w || 180, nl = wrap(n.n, fit(w - 14, 16.5)), sl = n.sw.flatMap(s => wrap('▪ ' + s, fit(w - 18, 14))), h = 30 + nl.length * 19 + 8 + sl.length * 17 + 6 + (n.kind === 'db' ? 14 : 0);
    N[n.id] = {n, w, h, nl, sl, x: n.x - w / 2, y: n.y - h / 2, cx: n.x, cy: n.y};
  });
  const shape = X => {
    const {x, y, w, h, n} = X, dash = n.kind === 'ext' ? ' stroke-dasharray="7 5"' : '';
    if (n.kind === 'db') { const ry = 9; return `<path d="M${x} ${y + ry} v${h - ry} a${w / 2} ${ry} 0 0 0 ${w} 0 v-${h - ry}" fill="${PAPER}"/><ellipse cx="${x + w / 2}" cy="${y + ry}" rx="${w / 2}" ry="${ry}" fill="${PAPER}"/>` }
    if (n.kind === 'server') { const box = (ox, oy) => `<path d="M${x + ox} ${y + oy} l${d} -${d} h${w} v${h} l-${d} ${d}" fill="${PAPER}"/><rect x="${x + ox}" y="${y + oy}" width="${w}" height="${h}" fill="${PAPER}"/><path d="M${x + ox + w} ${y + oy} l${d} -${d}"/>`; return (n.multi ? box(14, -14) + box(7, -7) : '') + box(0, 0) }
    const icon = n.kind === 'comp' ? `<rect x="${x + w - 24}" y="${y + 7}" width="15" height="19" stroke-width="1.2"/><rect x="${x + w - 28}" y="${y + 10}" width="8" height="4" fill="${PAPER}" stroke-width="1.2"/><rect x="${x + w - 28}" y="${y + 18}" width="8" height="4" fill="${PAPER}" stroke-width="1.2"/>` : '';
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${n.kind === 'lb' ? 16 : n.kind === 'client' ? 8 : 2}" fill="${PAPER}"${dash}/>` + icon;
  };
  const text = X => {
    const {x, y, w, n, nl, sl} = X, cx = x + w / 2, ty = y + 18 + (n.kind === 'db' ? 14 : 0), sep = ty + 6 + nl.length * 19;
    return {sh: `<path d="M${x + 8} ${sep} h${w - 16}" stroke-width="1.1"/>`, tx: T(cx, ty, cc && n.kind === 'db' ? '«data store»' : STEREO[n.kind], 13, 'middle') + lines(cx, ty + 20, nl, 16.5, 19, 'middle') + lines(x + 9, sep + 17, sl, 14, 17)};
  };
  const frame = g => {
    const xs = g.ids.map(i => N[i]), gx = Math.min(...xs.map(X => X.x)) - 16, gy = Math.min(...xs.map(X => X.y)) - 46, gr = Math.max(...xs.map(X => X.x + X.w)) + 16 + d, gb = Math.max(...xs.map(X => X.y + X.h)) + 16;
    return {sh: `<rect x="${gx}" y="${gy}" width="${gr - gx}" height="${gb - gy}" rx="12" stroke-width="1.3" stroke-dasharray="3 5"/>`, tx: T(gx + 12, gy + 21, g.label, 15), b: gb};
  };
  // đẩy cả hình xuống để khung nhóm và dấu P/A không đè lên tên hình
  const minTop = Math.min(...Object.values(N).map(X => X.y - 30), ...(al.groups || []).map(g => Math.min(...g.ids.map(i => N[i].y)) - 46)), sy = Math.max(0, 60 - minTop);
  Object.values(N).forEach(X => { X.y += sy; X.cy += sy });
  const groups = (al.groups || []).map(g => ({...g, ...frame(g)}));
  const steps = [];
  (cc ? CC_STEPS : KIND_STEPS).forEach(([kinds, cap]) => {
    const xs = Object.values(N).filter(X => kinds.includes(X.n.kind)); if (!xs.length) return;
    let sh = '', tx = '';
    groups.filter(g => kinds.includes(N[g.ids[0]].n.kind)).forEach(g => { sh += g.sh; tx += g.tx });
    xs.forEach(X => { const t = text(X); sh += shape(X) + t.sh; tx += t.tx });
    steps.push({sh, tx, cap});
  });
  const clip = (X, dx, dy) => { const t = Math.min((X.w / 2 + 5) / Math.abs(dx || 1e-9), (X.h / 2 + 5) / Math.abs(dy || 1e-9)); return [X.cx + dx * t, X.cy + dy * t] };
  let sh = '', tx = '';
  al.links.forEach(([a, b, label, kind]) => {
    const A = N[a], B = N[b], dx = B.cx - A.cx, dy = B.cy - A.cy, [x1, y1] = clip(A, dx, dy), [x2, y2] = clip(B, -dx, -dy);
    sh += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"${kind === 'api' ? ' stroke-dasharray="7 5"' : kind === 'async' ? ' stroke-dasharray="2 5"' : ''} marker-end="url(#ah${id})"${kind === 'rep' ? ` marker-start="url(#ah${id})"` : ''}/>`;
    if (!label) return;
    const flat = Math.abs(dy) < Math.abs(dx) * .35, L2 = lbl((x1 + x2) / 2, (y1 + y2) / 2 - (flat ? 14 : 0), wrap(label, 14), 14);
    sh += L2.sh; tx += L2.tx;
  });
  steps.push({sh, tx, cap: cc ? 'Nối bằng connector, ghi giao thức trên dây: nét liền là gọi đồng bộ (HTTPS / REST, SQL), nét chấm là message bất đồng bộ, nét đứt là gọi API ra hệ thống ngoài.' : 'Nối các node: mũi tên liền là Request / Response, nét đứt là gọi API ra hệ thống ngoài, mũi tên hai đầu là Replication giữa 2 database. Ghi giao thức trên dây.'});
  const M = []; Object.entries(al.marks || {}).forEach(([nid, chs]) => { const X = N[nid]; [...chs].forEach((ch, k) => M.push([X.x + X.w + d - 4 - k * 30, X.y - 6 - (X.n.multi ? 14 : 0), ch])) });
  const bottom = Math.max(...Object.values(N).map(X => X.y + X.h + 10), ...groups.map(g => g.b)) + 30;
  // Legend chỉ ghi ký hiệu có trong hình
  const has = k => al.nodes.some(n => n.kind === k), link = k => al.links.some(l => (l[3] || '') === k);
  const mk = marks(M), lg = legend([
    has('client') && {s: (x, c) => [`<rect x="${x + 2}" y="${c - 13}" width="54" height="28" rx="6"/>`], t: cc ? 'Client app (chạy trên máy người dùng)' : 'Client (người dùng)'},
    has('comp') && {s: (x, c) => [`<rect x="${x + 2}" y="${c - 13}" width="54" height="28" rx="2"/><rect x="${x + 38}" y="${c - 9}" width="12" height="15" stroke-width="1.2"/><path d="M${x + 35} ${c - 6} h6 M${x + 35} ${c + 1} h6" stroke-width="1.2"/>`], t: 'Component (chạy lúc runtime)'},
    has('device') && {s: (x, c) => [`<rect x="${x + 2}" y="${c - 13}" width="54" height="28" rx="2"/>`], t: 'Device (thiết bị phần cứng)'},
    has('server') && {s: (x, c) => [`<path d="M${x} ${c - 8} l8 -8 h46 v26 l-8 8"/><rect x="${x}" y="${c - 8}" width="46" height="26"/><path d="M${x + 46} ${c - 8} l8 -8"/>`], t: 'Server (node), trong ghi phần mềm'},
    has('db') && {s: (x, c) => [`<path d="M${x + 6} ${c - 10} v22 a22 7 0 0 0 44 0 v-22"/><ellipse cx="${x + 28}" cy="${c - 10}" rx="22" ry="7"/>`], t: cc ? 'Data store (kho dữ liệu)' : 'Database server'},
    has('lb') && {s: (x, c) => [`<rect x="${x + 2}" y="${c - 13}" width="54" height="28" rx="12"/>`], t: 'Network device (load balancer)'},
    has('ext') && {s: (x, c) => [`<rect x="${x + 2}" y="${c - 13}" width="54" height="28" stroke-dasharray="7 5"/>`], t: 'External system (hệ thống ngoài)'},
    {s: (x, c) => [arrowL(x, c, '', false, id)], t: cc ? 'Connector đồng bộ (request / reply)' : 'Request / Response'},
    link('async') && {s: (x, c) => [arrowL(x, c, ' stroke-dasharray="2 5"', false, id)], t: 'Connector bất đồng bộ (message)'},
    link('api') && {s: (x, c) => [arrowL(x, c, ' stroke-dasharray="7 5"', false, id)], t: 'Integration / API call'},
    link('rep') && {s: (x, c) => [arrowL(x, c, '', true, id)], t: 'Replication'},
    al.marks && {s: (x, c) => { const p = mark(x + 14, c, 'P'), a = mark(x + 46, c, 'A'); return [p[0] + a[0], p[1] + a[1]] }, t: 'Chỗ chứng minh Performance (P), Availability (A)'}
  ].filter(Boolean), bottom, W);
  steps.push({sh: mk.sh + lg.sh, tx: mk.tx + lg.tx, cap: al.marks ? 'Khoanh đỏ P ở chỗ giúp performance, A ở chỗ giúp availability, rồi vẽ khung Legend.' : 'Vẽ khung Legend giải thích mọi ký hiệu và từng loại connector.'});
  return {id, svg: svgDoc(W, bottom + lg.h + 14, id, al.title, steps)};
}

/* ---------- system context diagram ---------- */
const KIND_VI = {person: '(người)', system: '(hệ thống ngoài)', device: '(thiết bị)'};
function contextSvg(cx, title) {
  const id = ++uid, W = 1000, CX = 500, CY = 316, rx = 345, ry = 222, ents = cx.entities, n = ents.length, sw = 220, shh = 122;
  const steps = [];
  const sx = CX - sw / 2, sy = CY - shh / 2, snl = wrap(cx.system, fit(sw - 24, 18.5));
  steps.push({sh: `<rect x="${sx}" y="${sy}" width="${sw}" height="${shh}" rx="24" stroke-width="2.2"/><path d="M${sx} ${sy + 34} h${sw}"/>`, tx: T(CX, sy + 25, '0', 19, 'middle') + lines(CX, sy + 34 + (shh - 34) / 2 + 6 - (snl.length - 1) * 10.5, snl, 18.5, 21, 'middle'),
    cap: 'Vẽ hệ thống là MỘT hộp bo góc ở giữa, ghi số “0” và tên hệ thống. Không vẽ gì bên trong.'});
  const E = ents.map((e, i) => {
    const th = Math.PI + i * 2 * Math.PI / n, ex = CX + rx * Math.cos(th), ey = CY + ry * Math.sin(th);
    const nl = wrap(e.n, fit(166, 17)), ew = 186, eh = 30 + nl.length * 20;
    return {e, ex, ey, nl, ew, eh};
  });
  steps.push({sh: E.map(o => `<rect x="${o.ex - o.ew / 2}" y="${o.ey - o.eh / 2}" width="${o.ew}" height="${o.eh}" rx="2"/>`).join(''),
    tx: E.map(o => lines(o.ex, o.ey - o.eh / 2 + 22, o.nl, 17, 20, 'middle') + T(o.ex, o.ey + o.eh / 2 - 9, KIND_VI[o.e.kind] || '', 13, 'middle')).join(''),
    cap: `Vẽ ${n} tác nhân ngoài xung quanh (hình chữ nhật). Mỗi tác nhân chỉ vẽ một lần.`});
  const flow = dir => {
    let sh = '', tx = '';
    E.forEach(o => {
      const items = dir === 'in' ? o.e.in : o.e.out; if (!items || !items.length) return;
      let ux = CX - o.ex, uy = CY - o.ey; const len = Math.hypot(ux, uy); ux /= len; uy /= len;
      const px = -uy, py = ux, sg = dir === 'in' ? 1 : -1, offv = 10 * sg;
      const te = Math.min(o.ew / 2 / Math.abs(ux || 1e-9), o.eh / 2 / Math.abs(uy || 1e-9)), ts = Math.min(sw / 2 / Math.abs(ux || 1e-9), shh / 2 / Math.abs(uy || 1e-9));
      let x1 = o.ex + ux * (te + 5) + px * offv, y1 = o.ey + uy * (te + 5) + py * offv, x2 = CX - ux * (ts + 6) + px * offv, y2 = CY - uy * (ts + 6) + py * offv;
      if (dir === 'out') { [x1, x2] = [x2, x1]; [y1, y2] = [y2, y1] }
      sh += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" marker-end="url(#ah${id})"/>`;
      const arr = items.flatMap(t => wrap(t, 21)), probe = lbl(0, 0, arr, 14), ext = Math.abs(px) * probe.lw / 2 + Math.abs(py) * probe.lh / 2;
      const L2 = lbl((x1 + x2) / 2 + px * sg * (12 + ext), (y1 + y2) / 2 + py * sg * (12 + ext), arr, 14);
      sh += L2.sh; tx += L2.tx;
    });
    return {sh, tx};
  };
  steps.push({...flow('in'), cap: 'Vẽ mũi tên dữ liệu ĐI VÀO hệ thống, ghi tên dữ liệu trên mỗi mũi tên.'});
  steps.push({...flow('out'), cap: 'Vẽ mũi tên dữ liệu ĐI RA khỏi hệ thống, ghi tên dữ liệu.'});
  const lg = legend([
    {s: (x, c) => [`<rect x="${x}" y="${c - 14}" width="58" height="30" rx="2"/>`], t: 'External entity (tác nhân ngoài)'},
    {s: (x, c) => [`<rect x="${x}" y="${c - 18}" width="58" height="38" rx="10"/><path d="M${x} ${c - 5} h58"/>`, T(x + 29, c - 8, '0', 12, 'middle')], t: 'The system (process 0)'},
    {s: (x, c) => [arrowL(x, c, '', false, id), T(x + 28, c - 4, 'data', 13, 'middle')], t: 'Data flow (luồng dữ liệu, có tên)'}
  ], CY + ry + 70, W);
  steps.push({sh: lg.sh, tx: lg.tx, cap: 'Vẽ Legend. Không vẽ kho dữ liệu, mũi tên nào cũng có tên dữ liệu.'});
  return {id, svg: svgDoc(W, CY + ry + 70 + lg.h + 14, id, title, steps)};
}

function paper(d) {
  return `<div class="paper" data-paper="${d.id}" data-k="-1"><div class="scroll">${d.svg}</div>
  <div class="bar"><span class="cap" data-cap>Bấm <b>Vẽ từng bước</b> để xem nên vẽ cái gì trước.</span>
  <button class="btn sm" data-dprev aria-label="Bước trước">${ic('left')}</button><button class="btn sm" data-dnext>${ic('steps')}<span>Vẽ từng bước</span></button><button class="btn sm" data-dzoom aria-label="Phóng to">${ic('expand')}</button></div></div>`;
}
function dStep(p, k) {
  const caps = CAPS[p.dataset.paper], n = caps.length;
  k = Math.max(-1, Math.min(k, n - 1)); p.dataset.k = k;
  $$('.st', p).forEach(g => { const s = +g.dataset.s; g.classList.toggle('off', k >= 0 && s > k); g.classList.remove('now'); if (s === k) { void g.getBoundingClientRect(); g.classList.add('now') } });
  $('[data-cap]', p).innerHTML = k < 0 ? 'Bấm <b>Vẽ từng bước</b> để xem nên vẽ cái gì trước.' : `<b>Bước ${k + 1}/${n}.</b> ${esc(caps[k])}`;
  $('[data-dnext] span', p).textContent = k < 0 ? 'Vẽ từng bước' : k === n - 1 ? 'Xong' : 'Bước tiếp';
}
document.addEventListener('click', e => {
  const p = e.target.closest('[data-paper]');
  if (!p) return;
  const k = +p.dataset.k;
  if (e.target.closest('[data-dnext]')) return dStep(p, k === CAPS[p.dataset.paper].length - 1 ? -1 : k + 1);
  if (e.target.closest('[data-dprev]')) return dStep(p, k <= 0 ? 0 : k - 1);
  if (e.target.closest('[data-dzoom]')) {
    const f = document.createElement('div'); f.className = 'full'; f.innerHTML = `<div class="paper"><div class="scroll">${$('svg', p).outerHTML}</div><div class="bar"><span class="cap">Bấm ra ngoài hoặc phím Esc để đóng.</span><button class="btn sm" data-close>${ic('x')}Đóng</button></div></div>`;
    document.body.appendChild(f); f.onclick = ev => { if (ev.target === f || ev.target.closest('[data-close]')) f.remove() };
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.full').forEach(f => f.remove()) });

/* ================= barem ================= */
const RUB = {
  fr: [['fr1', 'Liệt kê đúng các chức năng chính', .25], ['fr2', 'Đủ khoảng 5 dòng "The system shall…", không lẫn yêu cầu chất lượng', .25]],
  cons: [['c1', 'Có ràng buộc kỹ thuật (Technical)', .25], ['c2', 'Có ràng buộc kinh doanh (Business)', .25]],
  qa: [['q1', 'Scenario 1 đủ 6 phần, ô cuối có con số', .25], ['q2', 'Scenario 2 đủ 6 phần, có con số', .25], ['q3', 'Scenario 3 đủ 6 phần, có con số', .25]],
  mod: [['m1', 'Hình Module View đúng ký hiệu, có tên hình, có Legend', .5], ['m2', 'Chứng minh Modifiability (dễ sửa)', .25], ['m3', 'Chứng minh thêm 1 thuộc tính khác', .25]],
  alloc: [['a1', 'Hình Allocation View đúng ký hiệu, có tên hình, có Legend', .5], ['a2', 'Chứng minh Performance', .25], ['a3', 'Giải thích Availability', .25]],
  ctx: [['x1', 'Hệ thống là 1 hộp ở giữa', .25], ['x2', 'Đủ tác nhân ngoài', .25], ['x3', 'Mũi tên có tên dữ liệu, đúng chiều', .25], ['x4', 'Có Legend, không vẽ kho dữ liệu', .25]]
};
const rubGroups = alt => [['A. Functional requirements', 'fr', '0,5đ'], ['B. Constraints', 'cons', '0,5đ'], ['C. Quality attribute scenarios', 'qa', '0,75đ'], ['D1. Module view', 'mod', '1đ'], alt ? ['D2. System context diagram', 'ctx', '1đ'] : ['D2. Allocation view', 'alloc', '1đ']];
const rubTotal = (rub, alt) => rubGroups(alt).reduce((s, [, k]) => s + RUB[k].reduce((t, [id, , p]) => t + (rub[id] ? p : 0), 0), 0);
const rubricHtml = (rub, alt) => rubGroups(alt).map(([t, k, pts]) => `<div class="row" style="margin-top:14px"><b>${t}</b><span class="sp"></span><span class="tag">${pts}</span></div><div class="rubric">${RUB[k].map(([id, txt, p]) => `<label class="${rub[id] ? 'on' : ''}"><input type="checkbox" data-rub="${id}" ${rub[id] ? 'checked' : ''}><span>${txt}</span><em>${String(p).replace('.', ',')}đ</em></label>`).join('')}</div>`).join('');
function bindRubric(root, st, alt, save, onChange) {
  $$('[data-rub]', root).forEach(c => c.onchange = () => { st.rub[c.dataset.rub] = c.checked; c.closest('label').classList.toggle('on', c.checked); save(); onChange(rubTotal(st.rub, alt)) });
}
const f2 = x => x.toFixed(2).replace('.', ',');

/* ================= pages ================= */
const QF = [['Source of stimulus', 'Nguồn kích thích'], ['Stimulus', 'Kích thích'], ['Environment', 'Môi trường'], ['Artifact', 'Thành phần bị tác động'], ['Response', 'Phản ứng'], ['Response measure', 'Thước đo (có con số)']];
const qaGrid = items => `<div style="overflow-x:auto"><table class="qa6 qa3"><thead><tr><th></th>${items.map((q, i) => `<th>Scenario ${i + 1}: ${esc(q.attr)}</th>`).join('')}</tr></thead><tbody>${QF.map(([en, vn], i) => `<tr class="${i === 5 ? 'meas' : ''}"><th>${en}<small class="vi">${vn}</small></th>${items.map(q => `<td>${esc(q.e[i])}${vi(q.v[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const explain = arr => `<p class="small mute" style="margin-top:16px">Viết dưới hình:</p><div class="explain" style="margin-top:6px">${arr.map(([k, en, v]) => `<div><span class="lb">${k}</span><span>${esc(en)}${vi(v)}</span></div>`).join('')}</div>`;
const markKeys = (text, keys) => { let h = esc(text); [...keys].sort((a, b) => b.length - a.length).forEach(k => { h = h.split(esc(k)).join('<mark>' + esc(k) + '</mark>') }); return h };

const XK = {
  frspec: {t: 'Đặc tả chi tiết 1 chức năng', how: 'Viết đủ: Actor, Input, Processing (các bước kiểm tra, lưu), Output (khi thành công và khi lỗi), tương tác với thành phần khác.'},
  cc: {t: 'C&C view', how: 'Vẽ ít nhất 6 component chạy lúc runtime (app, gateway, service, database), nối bằng connector ghi rõ giao thức (HTTPS / REST, SQL, message), có hệ thống ngoài và Legend.'},
  inter: {t: '3 tương tác quan trọng', how: 'Chọn 3 mũi tên trong context diagram, mỗi dòng: Ai / Cái gì → hệ thống: gửi thông tin gì.'},
  pres: {t: 'Trình bày', how: 'Hình nào cũng có tên hình và Legend giải thích mọi ký hiệu, đường nối; chữ rõ, không vẽ lộn xộn.'}
};
const kInfo = t => { const b = XK[t.k] || {t: PART[t.k].label.replace(/^\S+ /, ''), how: PART[t.k].how}; return {t: t.t || b.t, how: b.how} };
const specHtml = f => `<table class="t spec"><tbody>
  <tr><th>Function</th><td><b>${esc(f.name)}</b></td></tr><tr><th>Actor</th><td>${esc(f.actor)}</td></tr>
  ${[['Input', f.input, 'ul'], ['Processing', f.processing, 'ol'], ['Output', f.output, 'ul'], ['Interactions', f.interactions, 'ul']].map(([h, a, tg]) => `<tr><th>${h}</th><td><${tg}>${a.map(x => `<li>${esc(x)}</li>`).join('')}</${tg}></td></tr>`).join('')}
  </tbody></table>${vi(f.v, 'p')}`;
const taskBody = (e, t) => ({
  fr: () => `<ul class="anslist">${e.fr.map(([en, v]) => `<li>${esc(en)}${vi(v)}</li>`).join('')}</ul>`,
  frspec: () => specHtml(e.frspec),
  cons: () => `<div class="stack" style="gap:8px">${e.cons.map(([k, en, v]) => `<div class="ctab"><span class="k ${k === 'Technical' ? 'k-tech' : 'k-bus'}">${esc(k)}</span><div>${esc(en)}${vi(v)}</div></div>`).join('')}</div>`,
  qa: () => qaGrid(e.qa),
  mod: () => paper(moduleSvg(e.module)) + explain(e.modEx),
  alloc: () => paper(allocSvg(e.alloc)) + explain(e.allocEx),
  ctx: () => paper(contextSvg(e.context, 'System Context Diagram – ' + e.context.system)),
  cc: () => paper(allocSvg(e.cc, true)) + explain(e.ccEx),
  inter: () => `<div class="stack" style="gap:8px">${e.inter.map(([w, en, v]) => `<div class="ctab"><span class="k k-tech">${esc(w)}</span><div>${esc(en)}${vi(v)}</div></div>`).join('')}</div>`
})[t.k]();
// câu cùng grp là "chọn 1 trong 2": chỉ tính câu điểm cao hơn
const tSum = (e, val) => { const g = {}; let s = 0; e.tasks.forEach((t, i) => { const v = val(t, i); if (t.grp) g[t.grp] = Math.max(g[t.grp] || 0, v); else s += v }); return s + Object.values(g).reduce((a, b) => a + b, 0) };
const tMax = e => tSum(e, t => t.p || 0);
function taskDetail(e) {
  const key = 'ess.' + e.id, st = Object.assign({rev: {}, sc: {}}, LS.get(key, {})), idx = ESSAYS.indexOf(e), max = tMax(e);
  const save = () => { if (max && Object.keys(st.sc).length) { st.score = tSum(e, (t, i) => st.sc[i] || 0); st.max = max } LS.set(key, st) };
  const en = e.lang !== 'vi', dk = 'e' + e.id + 'd';
  const pts = t => t.p ? `<span class="tag gold pts">${String(t.p).replace('.', ',')}đ</span>` : '';
  const blk = (t, i) => { const I = kInfo(t), tk = 'e' + e.id + 't' + i; return `
    <section class="block ${tbox(tk)}" id="b-${i}"><div class="block-h"><span class="num">${esc(t.n)}</span><h2>${esc(I.t)}</h2>${t.grp ? '<span class="tag">Chọn 1 trong 2</span>' : ''}${pts(t)}${trb(tk)}</div>
    <p class="small mute" style="margin-top:8px">${esc(I.how)}</p>
    ${t.k === 'pres' ? '' : st.rev[i] ? `<div class="reveal">${taskBody(e, t)}</div>` : `<button class="btn tint" data-rev="${i}" style="margin-top:12px">${ic('eye')}Xem đáp án</button>`}</section>` };
  app.innerHTML = `
  <a class="btn ghost sm" href="#/tu">${ic('left')}Tự luận</a>
  <div class="pagehead" style="margin-top:12px"><div class="badge">${ic('pen')}</div><div><h1>${esc(e.title)}</h1><p>${esc(e.src)}</p></div></div>
  <section class="block ${en ? tbox(dk) : ''}"><div class="block-h"><span class="num">Đề</span><h2>Đọc đề, gạch chân từ khóa</h2>${en ? trb(dk) : ''}</div>
    <p class="desc" style="margin-top:12px">${markKeys(e.desc, e.keys)}</p>${en ? vi(e.descv, 'p') : ''}
    <h3 style="margin-top:16px">Đề yêu cầu</h3>
    <ol class="tasks">${e.tasks.map(t => `<li><b>${esc(t.n)}.</b> ${esc(kInfo(t).t)}${t.grp ? ' (chọn 1 trong 2)' : ''}${t.p ? ` <span class="tag">${String(t.p).replace('.', ',')}đ</span>` : ''}</li>`).join('')}</ol>
    ${e.ptsNote ? `<p class="small mute" style="margin-top:8px">${esc(e.ptsNote)}</p>` : ''}</section>
  <div class="row" style="margin-top:16px"><button class="btn tint sm" data-revall>${ic('eye')}Hiện tất cả đáp án</button><button class="btn ghost sm" data-hideall>Ẩn đáp án</button><span class="sp"></span>${viToggleE()}</div>
  ${e.tasks.map(blk).join('')}
  ${max ? `<details class="block" id="b-score" ${st.score !== undefined ? 'open' : ''}><summary class="block-h" style="cursor:pointer"><span class="num">✓</span><h2>Tự chấm</h2><span class="tag ok pts" data-total>${f2(st.score || 0)} / ${max}</span></summary>
    <div class="rubric" style="margin-top:12px">${e.tasks.map((t, i) => `<div class="row" style="padding:8px 0;border-bottom:1px dashed var(--line)"><span><b>${esc(t.n)}</b> ${esc(kInfo(t).t)}${t.grp ? ' <span class="small mute">(chỉ tính 1 câu)</span>' : ''}</span><span class="sp"></span>${[0, t.p / 2, t.p].map(v => `<button class="chip${(st.sc[i] || 0) === v ? ' on' : ''}" data-ts="${i}:${v}">${f2(v)}</button>`).join('')}</div>`).join('')}</div></details>` : ''}
  <div class="row" style="margin-top:20px">${idx > 0 ? `<a class="btn" href="#/tu/${ESSAYS[idx - 1].id}">${ic('left')}Đề trước</a>` : ''}<span class="sp"></span>${idx < ESSAYS.length - 1 ? `<a class="btn acc" href="#/tu/${ESSAYS[idx + 1].id}">Đề tiếp theo${ic('right')}</a>` : ''}</div>`;
  $$('[data-rev]').forEach(b => b.onclick = () => { st.rev[b.dataset.rev] = 1; save(); rerender() });
  $('[data-revall]').onclick = () => { e.tasks.forEach((_, i) => st.rev[i] = 1); save(); rerender() };
  $('[data-hideall]').onclick = () => { st.rev = {}; save(); rerender() };
  $$('[data-ts]').forEach(b => b.onclick = () => { const [i, v] = b.dataset.ts.split(':'); st.sc[i] = +v; save(); $$(`[data-ts^="${i}:"]`).forEach(x => x.classList.toggle('on', x === b)); $('[data-total]').textContent = f2(st.score) + ' / ' + max });
  bindVi(app);
}

window.essayPage = b => {
  if (b && /^P\d$/.test(b)) { const e = ESSAYS.find(x => x.id === b) || ESSAYS[0]; return e.tasks ? taskDetail(e) : essayDetail(e) }
  const tab = ['ngu-canh', 'kich-ban'].includes(b) ? b : 'cach-lam';
  app.innerHTML = pageHead('pen', 'Tự luận', 'Phần 3 của đề, 4 điểm. Đề cho một đoạn mô tả hệ thống; bạn làm A, B, C và vẽ 2 hình ở phần D.') +
    subtabs('tu', tab, [['cach-lam', 'Cách làm & đề mẫu'], ['ngu-canh', 'Luyện System context', window.CONTEXT_PRACTICE.length], ['kich-ban', 'Luyện viết Scenario']]) + '<div id="es"></div>';
  ({'cach-lam': guide, 'ngu-canh': ctxPractice, 'kich-ban': taxPractice})[tab]();
};

const eItems = list => list.map(e => { const st = LS.get('ess.' + e.id, {}), i = ESSAYS.indexOf(e); return `
    <a class="eitem" href="#/tu/${e.id}"><div class="row"><span class="tag gold">Đề ${i + 1}</span><span class="sp"></span>${st.score !== undefined ? `<span class="tag ok">${f2(st.score)}/${st.max || 4}đ</span>` : ''}</div>
      <h3>${esc(e.title)}</h3><p>${esc(e.src)}</p></a>` }).join('');
function guide() {
  const seg = [['A', 'Functional requirements', .5], ['B', 'Constraints', .5], ['C', 'Scenarios', .75], ['D1', 'Module view', 1], ['D2', 'Allocation view hoặc System context', 1]];
  $('#es').innerHTML = `
  <div class="card"><h2>Barem tự luận</h2>
    <div class="sheet">${seg.map(([k, t, p]) => `<div style="flex:${p}"><b>${k}</b><span>${t}</span><em>${String(p).replace('.', ',')}đ</em></div>`).join('')}</div>
    <div style="overflow-x:auto;margin-top:16px"><table class="t"><thead><tr><th>Phần</th><th>Chấm gì</th><th>Cách làm</th></tr></thead><tbody>
    ${PARTS.map(p => `<tr><td><b>${esc(p.label)}</b><div class="small mute">${p.pts}</div></td><td class="small">${RUB[p.k].map(([, t, pt]) => `${esc(t)} <b>(${String(pt).replace('.', ',')}đ)</b>`).join('<br>')}</td><td class="small">${esc(p.how)}</td></tr>`).join('')}
    </tbody></table></div>
    <p class="small mute" style="margin-top:10px">Câu D ý 2 có thể là Allocation view hoặc System context diagram, nên luyện cả hai.</p>
  </div>
  <div class="sec"><h2>Đề giải mẫu theo barem 4 điểm</h2><p class="lead">Đọc đề, tự làm ra giấy, rồi bấm xem đáp án từng phần.</p>
  <div class="elist">${eItems(ESSAYS.filter(e => !e.tasks))}</div></div>
  <div class="sec"><h2>Đề thầy cho kiểm tra trên lớp và đề giữa kỳ</h2><p class="lead">Chép lại từ đề thật. Đề trên lớp chấm: Context 3đ, Allocation 3đ, Module view hoặc C&C view 3đ, Trình bày 1đ.</p>
  <div class="elist">${eItems(ESSAYS.filter(e => e.tasks))}</div></div>`;
}

function essayDetail(e) {
  const key = 'ess.' + e.id, st = Object.assign({rev: {}, rub: {}, alt: false}, LS.get(key, {})), save = () => LS.set(key, st), idx = ESSAYS.indexOf(e);
  const blk = (k, num, body) => { const p = PART[k], tk = 'e' + e.id + k; return `
    <section class="block ${tbox(tk)}" id="b-${k}"><div class="block-h"><span class="num">${num}</span><h2>${esc(p.label.replace(/^\S+ /, ''))}</h2><span class="tag gold pts">${p.pts}</span>${trb(tk)}</div>
    <p class="small mute" style="margin-top:8px">${esc(p.how)}</p>
    ${st.rev[k] ? `<div class="reveal">${body()}</div>` : `<button class="btn tint" data-rev="${k}" style="margin-top:12px">${ic('eye')}Xem đáp án</button>`}</section>` };
  const keys = ['fr', 'cons', 'qa', 'mod', 'alloc', 'ctx'];
  app.innerHTML = `
  <a class="btn ghost sm" href="#/tu">${ic('left')}Tự luận</a>
  <div class="pagehead" style="margin-top:12px"><div class="badge">${ic('pen')}</div><div><h1>${esc(e.title)}</h1><p>${esc(e.src)}</p></div></div>
  <section class="block ${tbox('e' + e.id + 'd')}"><div class="block-h"><span class="num">Đề</span><h2>Đọc đề, gạch chân từ khóa</h2>${trb('e' + e.id + 'd')}</div>
    <p class="desc" style="margin-top:12px">${markKeys(e.desc, e.keys)}</p>${vi(e.descv, 'p')}</section>
  <div class="row" style="margin-top:16px"><button class="btn tint sm" data-revall>${ic('eye')}Hiện tất cả đáp án</button><button class="btn ghost sm" data-hideall>Ẩn đáp án</button><span class="sp"></span>${viToggleE()}</div>
  ${blk('fr', 'A', () => `<ul class="anslist">${e.fr.map(([en, v]) => `<li>${esc(en)}${vi(v)}</li>`).join('')}</ul>`)}
  ${blk('cons', 'B', () => `<div class="stack" style="gap:8px">${e.cons.map(([t, en, v]) => `<div class="ctab"><span class="k ${t === 'Technical' ? 'k-tech' : 'k-bus'}">${t}</span><div>${esc(en)}${vi(v)}</div></div>`).join('')}</div>`)}
  ${blk('qa', 'C', () => qaGrid(e.qa))}
  ${blk('mod', 'D1', () => paper(moduleSvg(e.module)) + explain(e.modEx) + (e.id === 'P1' ? `<details class="more teacher"><summary>Bài giải gốc trong file ôn tập (vẽ kiểu gói UML, cùng nội dung)</summary><img src="img/hsmp-module.png" alt="Module view HSMP trong file ôn tập" loading="lazy"></details>` : ''))}
  ${blk('alloc', 'D2', () => paper(allocSvg(e.alloc)) + explain(e.allocEx))}
  ${blk('ctx', 'D2', () => paper(contextSvg(e.context, 'System Context Diagram – ' + e.context.system)))}
  <details class="block" id="b-score" ${st.score !== undefined ? 'open' : ''}><summary class="block-h" style="cursor:pointer"><span class="num">✓</span><h2>Tự chấm theo barem</h2><span class="tag ok pts" data-total>${f2(rubTotal(st.rub, st.alt))} / 4</span></summary>
    <div class="seg" style="margin-top:12px"><button class="${st.alt ? '' : 'on'}" data-alt="0">D2 là Allocation view</button><button class="${st.alt ? 'on' : ''}" data-alt="1">D2 là System context</button></div>
    ${rubricHtml(st.rub, st.alt)}</details>
  <div class="row" style="margin-top:20px">${idx > 0 ? `<a class="btn" href="#/tu/${ESSAYS[idx - 1].id}">${ic('left')}Đề trước</a>` : ''}<span class="sp"></span>${idx < ESSAYS.length - 1 ? `<a class="btn acc" href="#/tu/${ESSAYS[idx + 1].id}">Đề tiếp theo${ic('right')}</a>` : ''}</div>`;
  $$('[data-rev]').forEach(b => b.onclick = () => { st.rev[b.dataset.rev] = 1; save(); rerender() });
  $('[data-revall]').onclick = () => { keys.forEach(k => st.rev[k] = 1); save(); rerender() };
  $('[data-hideall]').onclick = () => { st.rev = {}; save(); rerender() };
  $$('[data-alt]').forEach(b => b.onclick = () => { st.alt = b.dataset.alt === '1'; save(); rerender() });
  bindRubric(app, st, st.alt, () => { st.score = rubTotal(st.rub, st.alt); save() }, t => $('[data-total]').textContent = f2(t) + ' / 4');
  bindVi(app);
}
const viToggleE = () => `<label class="small mute" style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" data-vi ${LS.get('vi', false) ? 'checked' : ''}> Luôn hiện tiếng Việt</label>`;

function ctxPractice() {
  const K = window.CONTEXT_PRACTICE, cur = K.find(k => k.id === LS.get('ctxk', 'K1')) || K[0], rev = LS.get('ctxrev', {}), box = $('#es');
  box.innerHTML = `
  <div class="chips">${K.map(k => `<button class="chip${k === cur ? ' on' : ''}" data-ck="${k.id}">${esc(k.title)}</button>`).join('')}</div>
  <section class="block ${tbox('c' + cur.id)}"><div class="block-h"><span class="num">${cur.id}</span><h2>${esc(cur.title)}</h2>${trb('c' + cur.id)}</div>
    <p class="desc" style="margin-top:12px">${esc(cur.desc)}</p>${vi(cur.descv, 'p')}
    <p class="small mute" style="margin-top:10px">Tìm: ai ở ngoài gửi dữ liệu vào, ai nhận dữ liệu ra. Kho dữ liệu và bộ phận bên trong thì không vẽ.</p>
    ${rev[cur.id] ? `<div class="reveal">${paper(contextSvg(cur.context, 'System Context Diagram – ' + cur.context.system))}${cur.note ? `<div class="tip" style="margin-top:12px">${ic('bulb')}<span>${esc(cur.note)}</span></div>` : ''}
      ${cur.id === 'K1' ? `<details class="more teacher"><summary>Xem đáp án gốc của thầy</summary><img src="img/context-complaint.jpg" alt="Đáp án context diagram của thầy" loading="lazy"></details>` : ''}</div>`
      : `<button class="btn tint" data-crev style="margin-top:12px">${ic('eye')}Xem đáp án</button>`}
  </section>`;
  $$('[data-ck]', box).forEach(b => b.onclick = () => { LS.set('ctxk', b.dataset.ck); rerender() });
  const r = $('[data-crev]', box); if (r) r.onclick = () => { rev[cur.id] = 1; LS.set('ctxrev', rev); rerender() };
}

function taxPractice() {
  const X = window.TAX_SCENARIOS, shown = LS.get('taxshow', false), box = $('#es');
  box.innerHTML = `
  <section class="block ${tbox('tax')}"><div class="block-h"><span class="num">Đề</span><h2>Web-based tax return system</h2>${trb('tax')}</div>
    <p class="desc" style="margin-top:12px">${esc(X.desc)}</p>${vi(X.descv, 'p')}
    <p class="small mute" style="margin-top:10px">Câu 29 file Ôn tập. Viết 3 scenario (Usability, Modifiability, Security) ra giấy, mỗi cái 6 phần, rồi so đáp án.</p>
    <details class="more teacher"><summary>Xem giao diện trong đề</summary><img src="img/tax-ui.png" alt="Giao diện khai thuế trong đề" loading="lazy"></details>
    ${shown ? `<div class="reveal">${qaGrid(X.items)}</div>` : `<button class="btn tint" data-taxshow style="margin-top:12px">${ic('eye')}Xem đáp án</button>`}
  </section>`;
  const s = $('[data-taxshow]', box); if (s) s.onclick = () => { LS.set('taxshow', true); rerender() };
}

/* ================= full mock exam ================= */
const SH = Object.fromEntries(SHORT.map(s => [s.n, s]));
const sq = it => { const s = SH[it.n]; return s.parts ? {q: s.parts[it.k].q, qv: s.qv + ' (' + s.parts[it.k].k + ')'} : {q: s.q, qv: s.qv} };
function newMock(min) {
  const real = shuffle(MCQ.filter(q => q.id[0] === 'S')).slice(0, 4), rest = shuffle(MCQ.filter(q => q.id[0] !== 'S')).slice(0, 11);
  const short = shuffle(SHORT).slice(0, 7).map(s => ({n: s.n, k: s.parts ? Math.floor(Math.random() * s.parts.length) : null}));
  return {start: Date.now(), dur: min * 60, part: 'tn', mcq: shuffle(real.concat(rest)).map(q => ({id: q.id, o: shuffle(q.o.map((_, i) => i))})), a: {}, short, sw: {}, calc: [genCalc(), genCalc(), genCalc()], cw: {}, essay: pick(ESSAYS.filter(x => !x.tasks)).id, alt: Math.random() < .35, done: false, sg: {}, rub: {}};
}
const mockScore = M => {
  const p1 = M.mcq.filter((t, i) => M.a[i] === MQ[t.id].a).length * .2;
  const p2 = M.calc.filter((c, i) => calcOk(c, M.cw[i] || '')).length * .3 + M.short.reduce((s, _, i) => s + (M.sg[i] || 0), 0);
  const p3 = rubTotal(M.rub, M.alt);
  return {p1, p2, p3, total: p1 + p2 + p3};
};
window.mockPage = () => {
  const M = LS.get('mock2', null), save = () => LS.set('mock2', M);
  document.body.dataset.part = 'thi';
  if (!M) {
    const hist = LS.get('mockh', []), min = LS.get('mockmin', 90);
    app.innerHTML = pageHead('clock', 'Thi thử đủ 3 phần', 'Giống đề thật: 15 câu trắc nghiệm, 10 câu trả lời ngắn, 1 đề tự luận (làm ra giấy rồi tự chấm).') + `
    <div class="card"><b>Thời gian làm bài</b><div class="chips" style="margin-top:10px">${[60, 75, 90].map(v => `<button class="chip${min === v ? ' on' : ''}" data-min="${v}">${v} phút</button>`).join('')}</div>
      <div class="row" style="margin-top:18px"><button class="btn acc lg" data-go>${ic('play')}Bắt đầu thi</button><span class="small mute">Bài làm lưu tự động.</span></div></div>
    ${hist.length ? `<div class="card" style="margin-top:16px"><h3>Lịch sử thi thử</h3><div style="overflow-x:auto;margin-top:8px"><table class="t"><thead><tr><th>Lúc</th><th>Phần 1</th><th>Phần 2</th><th>Phần 3</th><th>Tổng /10</th></tr></thead><tbody>${hist.slice().reverse().map(h => `<tr><td>${esc(h.d)}</td><td>${f2(h.p1)}</td><td>${f2(h.p2)}</td><td>${f2(h.p3)}</td><td><b>${f2(h.total)}</b></td></tr>`).join('')}</tbody></table></div></div>` : ''}`;
    $$('[data-min]').forEach(b => b.onclick = () => { LS.set('mockmin', +b.dataset.min); rerender() });
    $('[data-go]').onclick = () => { LS.set('mock2', newMock(min)); rerender() };
    return;
  }
  const E = ESSAYS.find(x => x.id === M.essay);
  if (M.done) return mockResult(M, E, save);
  const left = () => M.dur - (Date.now() - M.start) / 1000;
  const nA = Object.keys(M.a).length, nS = M.short.filter((_, i) => (M.sw[i] || '').trim()).length + M.calc.filter((_, i) => (M.cw[i] || '').trim()).length;
  const tabs = [['tn', `Trắc nghiệm ${nA}/15`], ['tl', `Trả lời ngắn ${nS}/10`], ['tu', 'Tự luận']];
  let body = '';
  if (M.part === 'tn') body = M.mcq.map((t, i) => { const q = MQ[t.id]; return `
    <div class="qcard ${tbox('x' + q.id)}"><div class="qhead"><span class="tag acc">${i + 1}</span><div class="qtext" style="font-size:16.5px">${esc(q.q)}${vi(q.qv)}</div>${trb('x' + q.id)}</div>
    <div class="opts">${t.o.map((k, j) => `<button class="opt${M.a[i] === k ? ' sel' : ''}" data-ma="${i}:${k}"><span class="L">${L[j]}</span>${optHtml(q, k)}</button>`).join('')}</div></div>` }).join('');
  if (M.part === 'tl') body = M.short.map((it, i) => { const s = sq(it); return `
    <div class="qcard ${tbox('xs' + i)}"><div class="qhead"><span class="tag acc">${i + 1}</span><div class="qtext" style="font-size:16.5px">${esc(s.q)}${vi(s.qv)}</div>${trb('xs' + i)}</div>
    <textarea class="write" data-sw="${i}" placeholder="Viết 1 đến 2 dòng, không viết tắt">${esc(M.sw[i] || '')}</textarea></div>` }).join('') +
    M.calc.map((c, i) => `<div class="qcard ${tbox('xc' + i)}"><div class="qhead"><span class="tag gold">${8 + i}</span><div class="qtext" style="font-size:16.5px">${esc(c.q)}${vi(c.qv)}</div>${trb('xc' + i)}</div>
    <div class="row calc" style="margin-top:14px"><input data-cw="${i}" value="${esc(M.cw[i] || '')}" inputmode="decimal" placeholder="Đáp số (${esc(c.unit)})" style="max-width:240px"><span class="small mute">Trên giấy nhớ ghi công thức.</span></div></div>`).join('');
  if (M.part === 'tu') body = `
    <div class="qcard ${tbox('xe')}"><div class="qhead"><span class="tag gold">Đề</span><div class="qtext" style="font-size:16.5px">${esc(E.desc)}${vi(E.descv)}</div>${trb('xe')}</div>
    <h3 style="margin-top:18px">Làm ra giấy</h3>
    <ol style="margin:8px 0 0;padding-left:22px;line-height:1.9">
      <li>List the functional requirements. <span class="tag">0,5đ</span></li>
      <li>List the constraints. <span class="tag">0,5đ</span></li>
      <li>Write quality attribute scenarios. <span class="tag">0,75đ</span></li>
      <li>Draw the module view; show modifiability and one other quality attribute. <span class="tag">1đ</span></li>
      <li>${M.alt ? 'Draw the system context diagram.' : 'Draw the allocation view; show performance and explain availability.'} <span class="tag">1đ</span></li>
    </ol></div>`;
  app.innerHTML = `
  <div class="mockbar"><div class="timer" id="tm">${ic('clock')}<span>${mmss(left())}</span></div>
    <div class="seg">${tabs.map(([k, t]) => `<button class="${M.part === k ? 'on' : ''}" data-mpart="${k}">${t}</button>`).join('')}</div><span class="sp"></span>
    <button class="btn acc" data-submit>${ic('check')}Nộp bài</button></div>
  <div class="stack" style="margin-top:16px">${body}</div>
  <div class="row" style="margin-top:18px">${M.part !== 'tn' ? `<button class="btn" data-mpart="${M.part === 'tu' ? 'tl' : 'tn'}">${ic('left')}Phần trước</button>` : ''}<span class="sp"></span>${M.part !== 'tu' ? `<button class="btn acc" data-mpart="${M.part === 'tn' ? 'tl' : 'tu'}">Phần tiếp${ic('right')}</button>` : ''}<button class="btn ghost" data-quit>Hủy bài thi</button></div>`;
  $$('[data-mpart]').forEach(b => b.onclick = () => { M.part = b.dataset.mpart; save(); rerender(); scrollTo(0, 0) });
  $$('[data-ma]').forEach(b => b.onclick = () => { const [i, k] = b.dataset.ma.split(':').map(Number); M.a[i] = k; save(); rerender() });
  $$('[data-sw]').forEach(t => t.oninput = () => { M.sw[t.dataset.sw] = t.value; save() });
  $$('[data-cw]').forEach(t => t.oninput = () => { M.cw[t.dataset.cw] = t.value; save() });
  const finish = () => { M.done = true; save(); rerender(); scrollTo(0, 0) };
  $('[data-submit]').onclick = () => { if (confirm('Nộp bài và xem kết quả?')) finish() };
  $('[data-quit]').onclick = () => { if (confirm('Hủy bài thi đang làm? Bài làm sẽ mất.')) { LS.set('mock2', null); rerender() } };
  bindVi(app);
  window.SE.timer = setInterval(() => { const s = left(), el = $('#tm'); if (!el) return; el.querySelector('span').textContent = mmss(s); el.classList.toggle('low', s < 300); if (s <= 0) { toast('Hết giờ, đã tự nộp bài'); finish() } }, 1000);
};
function mockResult(M, E, save) {
  const S = mockScore(M), pct = S.total / 10;
  app.innerHTML = pageHead('trophy', 'Kết quả thi thử', 'Trắc nghiệm và câu tính đã chấm tự động. Tự chấm 7 câu trả lời ngắn và phần tự luận.') + `
  <div class="card"><div class="score"><div class="ring" style="--p:${pct * 100};--c:${pct >= .8 ? 'var(--ok)' : pct >= .5 ? 'var(--acc)' : 'var(--bad)'}"><div><div><b data-tt>${f2(S.total)}</b><br><span>/ 10 điểm</span></div></div></div>
    <div class="sp"><div class="grid g3" style="gap:10px">
      <div><span class="small mute">Trắc nghiệm</span><h2>${f2(S.p1)}<span class="small mute"> / 3</span></h2></div>
      <div><span class="small mute">Trả lời ngắn</span><h2 data-p2>${f2(S.p2)}<span class="small mute"> / 3</span></h2></div>
      <div><span class="small mute">Tự luận</span><h2 data-p3>${f2(S.p3)}<span class="small mute"> / 4</span></h2></div></div>
    <div class="row" style="margin-top:14px"><button class="btn acc" data-new>${ic('redo')}Lưu điểm và làm đề mới</button></div></div></div></div>
  <div class="sec"><h2>Trắc nghiệm: câu sai</h2><div class="stack">${M.mcq.map((t, i) => ({i, q: MQ[t.id]})).filter(o => M.a[o.i] !== o.q.a).map(({i, q}) => `
    <div class="qcard ${tbox('r' + q.id)}"><div class="qhead"><span class="tag bad">${i + 1}</span><div class="qtext" style="font-size:16px">${esc(q.q)}${vi(q.qv)}</div>${trb('r' + q.id)}</div>
    <div class="expl bad" style="margin-top:12px">${M.a[i] === undefined ? '<b>Bỏ trống</b>' : `<b>${ic('x')}Bạn chọn: ${esc(q.o[M.a[i]])}</b>`}<div style="color:var(--ok);font-weight:500;margin-top:4px">Đáp án đúng: ${esc(q.o[q.a])}</div>${esc(q.ex)}</div></div>`).join('') || '<div class="card empty">Không sai câu nào.</div>'}</div></div>
  <div class="sec"><h2>Trả lời ngắn: tự chấm</h2><div class="stack">
  ${M.short.map((it, i) => { const s = sq(it); return `<div class="qcard ${tbox('rs' + i)}"><div class="qhead"><span class="tag acc">${i + 1}</span><div class="qtext" style="font-size:16px">${esc(s.q)}${vi(s.qv)}</div>${trb('rs' + i)}</div>
    <div class="out" style="white-space:pre-wrap">${esc(M.sw[i] || '(bỏ trống)')}</div>${modelHtml(SH[it.n], it.k ?? undefined)}
    <div class="row" style="margin-top:12px"><span class="small mute">Điểm câu này:</span>${[0, .15, .3].map(v => `<button class="chip${M.sg[i] === v ? ' on' : ''}" data-sg="${i}:${v}">${f2(v)}</button>`).join('')}</div></div>` }).join('')}
  ${M.calc.map((c, i) => { const ok = calcOk(c, M.cw[i] || ''); return `<div class="qcard"><div class="qhead"><span class="tag gold">${8 + i}</span><div class="qtext" style="font-size:16px">${esc(c.q)}</div></div>
    <div class="expl${ok ? '' : ' bad'}" style="margin-top:12px"><b>${ic(ok ? 'check' : 'x')}Bạn ghi: ${esc(M.cw[i] || '(bỏ trống)')} · ${ok ? '+0,3đ' : '0đ'}</b><div class="work">${c.work.map(esc).join('\n')}\n→ ${fmt(c.ans, 2)} ${esc(c.unit)}</div></div></div>` }).join('')}</div></div>
  <div class="sec"><h2>Tự luận: tự chấm</h2><p class="lead">Đề: ${esc(E.title)}. <a href="#/tu/${E.id}">Mở bài giải mẫu</a> để so.</p>
    <div class="card">${rubricHtml(M.rub, M.alt)}</div></div>`;
  const upd = () => { const s = mockScore(M); $('[data-tt]').textContent = f2(s.total); $('[data-p2]').firstChild.textContent = f2(s.p2); $('[data-p3]').firstChild.textContent = f2(s.p3); $('.ring').style.setProperty('--p', s.total * 10) };
  $$('[data-sg]').forEach(b => b.onclick = () => { const [i, v] = b.dataset.sg.split(':'); M.sg[i] = +v; save(); $$(`[data-sg^="${i}:"]`).forEach(x => x.classList.toggle('on', x === b)); upd() });
  bindRubric(app, M, M.alt, save, upd);
  $('[data-new]').onclick = () => { const s = mockScore(M), d = new Date(), h = LS.get('mockh', []); h.push({d: d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'}), ...s}); LS.set('mockh', h.slice(-20)); LS.set('mock2', null); rerender(); scrollTo(0, 0) };
  bindVi(app);
}
})();
