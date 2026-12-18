/* SE403 – Tự luận (sơ đồ vẽ tay, legend, barem) và Thi thử 3 phần */
'use strict';
(() => {
const {$, $$, LS, esc, ic, tbox, trb, vi, pageHead, subtabs, shuffle, pick, mmss, toast, rerender, modelHtml, bindVi, MCQ, MQ, SHORT, L, optHtml, fmt} = window.SE;
const app = $('#app');
const ESSAYS = window.ESSAYS, EV = window.ESSAY_VI, PARTS = window.ESSAY_PARTS, MARKS = window.ALLOC_MARKS;
const PEN = '#1f3f9a', RED = '#c0392b', PAPER = '#fffefb';

/* ================= hand-drawn SVG helpers ================= */
let uid = 0;
const CAPS = {};
const wrap = (s, max) => { const out = []; let line = ''; for (const w of String(s).split(/\s+/)) { if (line && (line + ' ' + w).length > max) { out.push(line); line = w } else line = line ? line + ' ' + w : w } if (line) out.push(line); return out };
const fit = (w, size) => Math.max(6, Math.floor(w / (size * 0.44)));   // shortcut: ước lượng bề rộng chữ Patrick Hand, đủ cho chữ Latin
const T = (x, y, s, size = 15, anchor = 'start', extra = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const lines = (x, y, arr, size, lh, anchor = 'start', extra = '') => arr.map((s, i) => T(x, y + i * lh, s, size, anchor, extra)).join('');
const redTx = 'style="fill:' + RED + '"';
function svgDoc(W, H, id, title, steps) {
  CAPS[id] = steps.map(s => s.cap);
  return `<svg class="dg" viewBox="0 0 ${W} ${Math.ceil(H)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(title)}">
  <defs><filter id="rf${id}" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="${id % 40 + 2}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>
  <marker id="ah${id}" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="12" markerHeight="12" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M1.5 1.5 L10.5 6 L1.5 10.5" fill="none" stroke="${PEN}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
  ${T(18, 26, title, 20)}
  <g fill="none" stroke="${PEN}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  ${steps.map((s, i) => `<g class="st" data-s="${i}"><g filter="url(#rf${id})">${s.sh}</g>${s.tx}</g>`).join('')}
  </g></svg>`;
}
function legend(items, y, W) {
  const m = 18, per = 4, rows = Math.ceil(items.length / per), cellW = (W - 2 * m - 24) / per, rowH = 56;
  let sh = `<rect x="${m}" y="${y}" width="${W - 2 * m}" height="${40 + rows * rowH}" rx="8"/>`, tx = T(m + 14, y + 26, 'Legend (chú thích)', 19, 'start', 'text-decoration="underline"');
  items.forEach((it, i) => {
    const x = m + 16 + (i % per) * cellW, cy = y + 40 + Math.floor(i / per) * rowH + 22, [s, t] = it.s(x, cy), ls = wrap(it.t, fit(cellW - 88, 14.5));
    sh += s; tx += (t || '') + lines(x + 76, cy + 5 - (ls.length - 1) * 8, ls, 14.5, 16);
  });
  return {sh, tx, h: 40 + rows * rowH};
}
const lbl = (x, y, arr, size = 14) => { const lw = Math.max(...arr.map(s => s.length)) * size * 0.44 + 12, lh = arr.length * (size + 2) + 6; return {sh: `<rect x="${x - lw / 2}" y="${y - lh / 2}" width="${lw}" height="${lh}" rx="4" fill="${PAPER}" stroke="none"/>`, tx: lines(x, y - lh / 2 + size + 1, arr, size, size + 2, 'middle'), lw, lh} };
const pkg = (x, y, w, h, extra = '') => `<path d="M${x} ${y} v-11 h${Math.min(60, w * .32)} v11"${extra}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"${extra}/>`;
const redDash = ` stroke="${RED}" stroke-dasharray="7 5"`;
const mark = (cx, cy, ch) => [`<circle cx="${cx}" cy="${cy}" r="13" fill="${PAPER}" stroke="${RED}" stroke-width="2.2"/>`, T(cx, cy + 6, ch, 18, 'middle', redTx)];

/* ---------- module view ---------- */
function moduleSvg(mv) {
  const id = ++uid, W = 1000, m = 18, iw = W - 2 * m - 32, gap = 20, steps = [], frames = [];
  let y = 44;
  mv.layers.forEach((ly, li) => {
    const n = ly.mods.length, rows = Math.ceil(n / 4), per = Math.ceil(n / rows), bw = (iw - (per - 1) * gap) / per;
    let sh = '', tx = '', cy = y + 42;
    const top = y;
    for (let r = 0; r < rows; r++) {
      const boxes = ly.mods.slice(r * per, r * per + per).map(md => { const nl = wrap(md.n, fit(bw - 16, 17)), rl = (md.r || []).flatMap(t => wrap('• ' + t, fit(bw - 20, 14.5))); return {md, nl, rl, h: 16 + nl.length * 20 + rl.length * 17 + 6} });
      const bh = Math.max(...boxes.map(b => b.h)), rw = boxes.length * bw + (boxes.length - 1) * gap;
      let bx = m + 16 + (iw - rw) / 2;
      boxes.forEach(b => {
        const by = cy + 11;
        sh += pkg(bx, by, bw, bh, b.md.ext ? redDash : '');
        tx += lines(bx + bw / 2, by + 22, b.nl, 17, 20, 'middle') + lines(bx + 10, by + 24 + b.nl.length * 20, b.rl, 14.5, 17);
        bx += bw + gap;
      });
      cy += 11 + bh + 16;
    }
    const h = cy - top;
    sh = `<rect x="${m}" y="${top}" width="${W - 2 * m}" height="${h}" rx="12" stroke-width="1.4"/>` + sh;
    tx = T(m + 14, top + 27, '«layer» ' + ly.name, 18.5) + tx;
    frames.push({top, bottom: top + h});
    steps.push({sh, tx, cap: `Tầng ${li + 1} “${ly.name}”: vẽ khung tầng và ghi tên, rồi vẽ ${n} hộp module (hình gói có tab), ghi 1–2 trách nhiệm trong mỗi hộp.${ly.mods.some(x => x.ext) ? ' Hộp hay thay đổi thì vẽ nét đứt.' : ''}`});
    y = top + h + 52;
  });
  let sh = '', tx = '';
  for (let i = 0; i < frames.length - 1; i++) {
    const a = frames[i].bottom + 3, b = frames[i + 1].top - 3, x = W / 2;
    sh += `<path d="M${x} ${a} L${x} ${b}" stroke-dasharray="7 6" marker-end="url(#ah${id})"/>`;
    tx += T(x + 12, (a + b) / 2 + 5, '«use»', 16);
  }
  const lg = legend([
    {s: (x, c) => [pkg(x, c - 8, 58, 26)], t: 'Module: hộp hình gói, ghi tên và trách nhiệm'},
    {s: (x, c) => [pkg(x, c - 8, 58, 26, redDash)], t: 'Module hay thay đổi (điểm mở rộng), giấu sau interface'},
    {s: (x, c) => [`<path d="M${x} ${c + 4} h58" stroke-dasharray="7 5" marker-end="url(#ah${id})"/>`, T(x + 6, c - 4, '«use»', 13)], t: 'A dùng B: mũi tên nét đứt «use», chỉ đi xuống'},
    {s: (x, c) => [`<rect x="${x}" y="${c - 16}" width="58" height="34" rx="7" stroke-width="1.4"/>`, T(x + 6, c - 2, 'layer', 13)], t: 'Tầng (layer): tầng trên chỉ dùng tầng dưới'}
  ], y - 14, W);
  steps.push({sh: sh + lg.sh, tx: tx + lg.tx, cap: 'Nối các tầng bằng mũi tên «use» nét đứt (chỉ đi xuống), rồi vẽ khung Legend giải thích từng ký hiệu. Thiếu legend là mất điểm hình vẽ.'});
  return {id, svg: svgDoc(W, y - 14 + lg.h + 14, id, mv.title, steps)};
}

/* ---------- allocation view ---------- */
const STEREO = {client: '«client»', lb: '«load balancer»', server: '«server»', db: '«database server»', ext: '«external system»', device: '«device»'};
function allocSvg(al, marks = {}) {
  const id = ++uid, W = 1100, m = 18, d = 10, gapV = 48;
  const ncol = Math.max(...al.nodes.map(n => n.col)) + 1, colW = (W - 2 * m) / ncol, nw = Math.min(colW - 80, 250);   // chừa ~70px giữa các cột cho nhãn kết nối
  const cols = Array.from({length: ncol}, () => []), N = {};
  al.nodes.forEach(n => {
    const nl = wrap(n.n, fit(nw - 14, 16.5)), sl = n.sw.flatMap(s => wrap('▪ ' + s, fit(nw - 16, 14)));
    N[n.id] = {n, nl, sl, h: 38 + nl.length * 19 + sl.length * 17 + (n.kind === 'db' ? 12 : 0), i: cols[n.col].length};
    cols[n.col].push(N[n.id]);
  });
  const routes = al.links.map(([a, b, label, dash]) => {
    const A = N[a], B = N[b], dc = Math.abs(A.n.col - B.n.col);
    return {A, B, label, dash, kind: dc === 1 ? 'straight' : dc === 0 ? 'vert' : (A.i === 0 && B.i === 0 ? 'top' : 'bottom')};
  });
  const nTop = routes.filter(r => r.kind === 'top').length, nBot = routes.filter(r => r.kind === 'bottom').length;
  const top = 74 + nTop * 24;
  const colH = cols.map(c => c.reduce((s, x) => s + x.h + d, 0) + (c.length - 1) * gapV), maxH = Math.max(...colH);
  cols.forEach((c, ci) => { let y = top + (maxH - colH[ci]) / 2; c.forEach(x => { x.x = m + ci * colW + (colW - nw - d) / 2; x.y = y; y += x.h + d + gapV }) });
  const nodeShape = (x, y, h, kind, multi) => {
    const dash = kind === 'ext' ? ' stroke-dasharray="7 5"' : '';
    if (kind === 'db') { const ry = 10, yy = y + d; return `<path d="M${x} ${yy + ry} v${h - ry} a${nw / 2} ${ry} 0 0 0 ${nw} 0 v-${h - ry}" fill="${PAPER}" fill-opacity=".9"/><ellipse cx="${x + nw / 2}" cy="${yy + ry}" rx="${nw / 2}" ry="${ry}" fill="${PAPER}"/>` }
    const box = (ox, oy) => `<path d="M${x + ox} ${y + d + oy} l${d} -${d} h${nw} v${h} l-${d} ${d}" fill="${PAPER}" fill-opacity=".9"${dash}/><rect x="${x + ox}" y="${y + d + oy}" width="${nw}" height="${h}" fill="${PAPER}" fill-opacity=".9"${dash}/><path d="M${x + ox + nw} ${y + d + oy} l${d} -${d}"${dash}/>`;
    return (multi ? box(14, -14) + box(7, -7) : '') + box(0, 0);
  };
  const nodeText = X => {
    const {x, y, n, nl, sl} = X, cx = x + nw / 2, ty = y + d + 18 + (n.kind === 'db' ? 12 : 0);
    const sep = ty + 20 + (nl.length - 1) * 19 + 9;
    return {sh: `<path d="M${x + 8} ${sep} h${nw - 16}" stroke-width="1.2"/>`, tx: T(cx, ty, STEREO[n.kind] + (n.multi ? ' ×N' : ''), 13.5, 'middle') + lines(cx, ty + 20, nl, 16.5, 19, 'middle') + lines(x + 9, sep + 18, sl, 14, 17)};
  };
  const steps = cols.map((c, ci) => {
    let sh = '', tx = '';
    c.forEach(X => { sh += nodeShape(X.x, X.y, X.h, X.n.kind, X.n.multi); const t = nodeText(X); sh += t.sh; tx += t.tx });
    return {sh, tx, cap: `Cột ${ci + 1}: vẽ ${c.map(X => '“' + X.n.n + '”').join(' và ')}. Mỗi node là hộp 3D (phần cứng), bên trong ghi phần mềm chạy trên nó.${c.some(X => X.n.multi) ? ' Node chạy nhiều bản thì vẽ chồng 2–3 hộp (×N).' : ''}${c.some(X => X.n.kind === 'db') ? ' Máy chủ dữ liệu vẽ hình trụ.' : ''}`};
  });
  let sh = '', tx = '', kT = 0, kB = 0;
  const used = {};
  const off = X => { used[X.n.id] = (used[X.n.id] || 0) + 1; return (used[X.n.id] - 1) * 16 - 8 };
  const bottomY = top + maxH;
  routes.forEach(r => {
    let {A, B} = r, path, lx, ly;
    const dash = r.dash ? ' stroke-dasharray="7 5"' : '';
    if (r.kind === 'straight') {
      if (A.n.col > B.n.col) [A, B] = [B, A];
      const x1 = A.x + nw + (A.n.kind === 'db' ? 0 : d), y1 = A.y + d + A.h / 2, x2 = B.x, y2 = B.y + d + B.h / 2;
      path = `M${x1} ${y1} L${x2} ${y2}`; lx = (x1 + x2) / 2; ly = (y1 + y2) / 2;
    } else if (r.kind === 'vert') {
      if (A.i > B.i) [A, B] = [B, A];
      const x = A.x + nw / 2, y1 = A.y + d + A.h + (A.n.kind === 'db' ? 10 : 0), y2 = B.y + 2;
      path = `M${x} ${y1} L${x} ${y2}`; lx = x; ly = (y1 + y2) / 2;
    } else if (r.kind === 'top') {
      const by = top - 30 - kT++ * 24, xa = A.x + nw / 2 + off(A), xb = B.x + nw / 2 + off(B);
      path = `M${xa} ${A.y + (A.n.multi ? -14 : 0)} V${by} H${xb} V${B.y + (B.n.multi ? -14 : 0)}`; lx = (xa + xb) / 2; ly = by;
    } else {
      const by = bottomY + 30 + kB++ * 24, xa = A.x + nw / 2 + off(A), xb = B.x + nw / 2 + off(B);
      path = `M${xa} ${A.y + d + A.h + (A.n.kind === 'db' ? 10 : 0)} V${by} H${xb} V${B.y + d + B.h + (B.n.kind === 'db' ? 10 : 0)}`; lx = (xa + xb) / 2; ly = by;
    }
    sh += `<path d="${path}"${dash}/>`;
    const L2 = lbl(lx, ly, wrap(r.label, 16), 14);
    sh += L2.sh; tx += L2.tx;
  });
  steps.push({sh, tx, cap: 'Nối các node bằng đường kết nối và ghi giao thức/dữ liệu trên dây (HTTPS, SQL…). Nét đứt = kết nối tới hệ thống ngoài hoặc bất đồng bộ.'});
  let msh = '', mtx = '';
  Object.entries(marks).forEach(([nid, chs]) => { const X = N[nid]; if (!X) return; [...chs].forEach((ch, k) => { const [s, t] = mark(X.x + nw + d - 6 - k * 30, X.y - 6 - (X.n.multi ? 12 : 0), ch); msh += s; mtx += t }) });
  const ly0 = bottomY + 36 + nBot * 24;
  const lg = legend([
    {s: (x, c) => [`<path d="M${x} ${c - 8} l8 -8 h46 v26 l-8 8" /><rect x="${x}" y="${c - 8}" width="46" height="26"/><path d="M${x + 46} ${c - 8} l8 -8"/>`], t: 'Node phần cứng; bên trong ghi phần mềm chạy trên nó'},
    {s: (x, c) => [`<path d="M${x + 6} ${c - 10} v22 a22 7 0 0 0 44 0 v-22"/><ellipse cx="${x + 28}" cy="${c - 10}" rx="22" ry="7"/>`], t: 'Máy chủ cơ sở dữ liệu'},
    {s: (x, c) => [`<rect x="${x + 12}" y="${c - 20}" width="40" height="24"/><rect x="${x + 6}" y="${c - 14}" width="40" height="24" fill="${PAPER}"/><rect x="${x}" y="${c - 8}" width="40" height="24" fill="${PAPER}"/>`], t: 'Nhiều bản sao giống nhau (×N): dự phòng, chia tải'},
    {s: (x, c) => [`<rect x="${x}" y="${c - 12}" width="54" height="26" stroke-dasharray="7 5"/>`], t: 'Hệ thống ngoài (không thuộc hệ thống mình)'},
    {s: (x, c) => [`<path d="M${x} ${c + 6} h58"/>`, T(x + 29, c - 2, 'HTTPS', 13, 'middle')], t: 'Đường kết nối, ghi giao thức hoặc dữ liệu'},
    {s: (x, c) => [`<path d="M${x} ${c + 6} h58" stroke-dasharray="7 5"/>`], t: 'Kết nối ra ngoài hoặc bất đồng bộ'},
    {s: (x, c) => mark(x + 20, c, 'P'), t: 'Chỗ giúp Performance (chia tải, cache, hàng đợi…)'},
    {s: (x, c) => mark(x + 20, c, 'A'), t: 'Chỗ giúp Availability (dự phòng, phát hiện lỗi, failover)'}
  ], ly0, W);
  steps.push({sh: msh + lg.sh, tx: mtx + lg.tx, cap: 'Khoanh đỏ P ở chỗ giúp performance, A ở chỗ giúp availability (để người chấm thấy ngay), rồi vẽ Legend.'});
  return {id, svg: svgDoc(W, ly0 + lg.h + 14, id, al.title, steps)};
}

/* ---------- system context diagram ---------- */
const KIND_VI = {person: '(người)', system: '(hệ thống ngoài)', device: '(thiết bị)'};
function contextSvg(cx, title) {
  const id = ++uid, W = 1000, CX = 500, CY = 316, rx = 345, ry = 222, ents = cx.entities, n = ents.length, sw = 220, shh = 122;
  const steps = [];
  const sx = CX - sw / 2, sy = CY - shh / 2, snl = wrap(cx.system, fit(sw - 24, 18.5));
  steps.push({sh: `<rect x="${sx}" y="${sy}" width="${sw}" height="${shh}" rx="24" stroke-width="2.2"/><path d="M${sx} ${sy + 34} h${sw}"/>`, tx: T(CX, sy + 25, '0', 19, 'middle') + lines(CX, sy + 34 + (shh - 34) / 2 + 6 - (snl.length - 1) * 10.5, snl, 18.5, 21, 'middle'),
    cap: 'Vẽ hệ thống là MỘT hộp bo góc ở giữa, ghi số “0” và tên hệ thống. Không vẽ gì bên trong (hộp đen).'});
  const E = ents.map((e, i) => {
    const th = Math.PI + i * 2 * Math.PI / n + (n === 2 ? 0 : n % 2 ? 0 : Math.PI / n * 0), ex = CX + rx * Math.cos(th), ey = CY + ry * Math.sin(th);
    const nl = wrap(e.n, fit(166, 17)), ew = 186, eh = 30 + nl.length * 20;
    return {e, ex, ey, nl, ew, eh};
  });
  steps.push({sh: E.map(o => `<rect x="${o.ex - o.ew / 2}" y="${o.ey - o.eh / 2}" width="${o.ew}" height="${o.eh}" rx="2"/>`).join(''),
    tx: E.map(o => lines(o.ex, o.ey - o.eh / 2 + 22, o.nl, 17, 20, 'middle') + T(o.ex, o.ey + o.eh / 2 - 9, KIND_VI[o.e.kind] || '', 13, 'middle')).join(''),
    cap: `Vẽ ${n} tác nhân ngoài xung quanh (hình chữ nhật): người dùng, hệ thống khác, thiết bị. Mỗi tác nhân chỉ vẽ một lần.`});
  const flow = (dir) => {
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
      const mx = (x1 + x2) / 2 + px * sg * (12 + ext), my = (y1 + y2) / 2 + py * sg * (12 + ext), L2 = lbl(mx, my, arr, 14);
      sh += L2.sh.replace('stroke="none"', `stroke="${PEN}" stroke-width=".8" stroke-dasharray="2 3"`); tx += L2.tx;
    });
    return {sh, tx};
  };
  const fi = flow('in'), fo = flow('out');
  steps.push({...fi, cap: 'Vẽ các mũi tên dữ liệu ĐI VÀO hệ thống (từ tác nhân tới hộp giữa) và ghi nhãn dữ liệu trên mỗi mũi tên.'});
  steps.push({...fo, cap: 'Vẽ các mũi tên dữ liệu ĐI RA (từ hệ thống tới tác nhân), song song với mũi tên vào, ghi nhãn rõ ràng.'});
  const lg = legend([
    {s: (x, c) => [`<rect x="${x}" y="${c - 14}" width="58" height="30" rx="2"/>`], t: 'Tác nhân ngoài: người, hệ thống khác, thiết bị'},
    {s: (x, c) => [`<rect x="${x}" y="${c - 18}" width="58" height="38" rx="10"/><path d="M${x} ${c - 5} h58"/>`, T(x + 29, c - 8, '0', 12, 'middle')], t: 'Hệ thống cần xây (hộp đen, process 0)'},
    {s: (x, c) => [`<path d="M${x} ${c + 6} h56" marker-end="url(#ah${id})"/>`, T(x + 28, c - 2, 'data', 13, 'middle')], t: 'Luồng dữ liệu: có nhãn, đúng chiều'},
    {s: (x, c) => [`<path d="M${x + 4} ${c - 12} h50 M${x + 4} ${c + 12} h50"/><path d="M${x} ${c - 18} L${x + 58} ${c + 18}" stroke="${RED}" stroke-width="2.4"/>`], t: 'KHÔNG vẽ kho dữ liệu (data store)'}
  ], CY + ry + 70, W);
  steps.push({sh: lg.sh, tx: lg.tx, cap: 'Vẽ Legend. Kiểm tra: không có kho dữ liệu, không vẽ bên trong hệ thống, mũi tên nào cũng có nhãn.'});
  return {id, svg: svgDoc(W, CY + ry + 70 + lg.h + 14, id, title, steps)};
}

function paper(d) {
  if (!d) return '';   // chưa mở đáp án thì chưa vẽ
  return `<div class="paper" data-paper="${d.id}" data-k="-1"><div class="scroll">${d.svg}</div>
  <div class="bar"><span class="cap" data-cap>Hình hoàn chỉnh. Bấm <b>Vẽ từng bước</b> để xem thứ tự vẽ ra giấy.</span>
  <button class="btn sm" data-dprev aria-label="Bước trước">${ic('left')}</button><button class="btn sm" data-dnext>${ic('steps')}<span>Vẽ từng bước</span></button><button class="btn sm" data-dall>Hiện hết</button><button class="btn sm" data-dzoom aria-label="Phóng to">${ic('expand')}</button></div></div>`;
}
function dStep(p, k) {
  const caps = CAPS[p.dataset.paper], n = caps.length;
  k = Math.max(-1, Math.min(k, n - 1)); p.dataset.k = k;
  $$('.st', p).forEach(g => { const s = +g.dataset.s; g.classList.toggle('off', k >= 0 && s > k); g.classList.remove('now'); if (s === k) { void g.getBoundingClientRect(); g.classList.add('now') } });
  $('[data-cap]', p).innerHTML = k < 0 ? 'Hình hoàn chỉnh. Bấm <b>Vẽ từng bước</b> để xem thứ tự vẽ ra giấy.' : `<b>Bước ${k + 1}/${n}.</b> ${esc(caps[k])}`;
  $('[data-dnext] span', p).textContent = k < 0 ? 'Vẽ từng bước' : k === n - 1 ? 'Xong' : 'Bước tiếp';
}
document.addEventListener('click', e => {
  const p = e.target.closest('[data-paper]');
  if (p) {
    const k = +p.dataset.k;
    if (e.target.closest('[data-dnext]')) return dStep(p, k === CAPS[p.dataset.paper].length - 1 ? -1 : k + 1);
    if (e.target.closest('[data-dprev]')) return dStep(p, k <= 0 ? 0 : k - 1);
    if (e.target.closest('[data-dall]')) return dStep(p, -1);
    if (e.target.closest('[data-dzoom]')) {
      const f = document.createElement('div'); f.className = 'full'; f.innerHTML = `<div class="paper"><div class="scroll">${$('svg', p).outerHTML}</div><div class="bar"><span class="cap">Bấm ra ngoài hoặc phím Esc để đóng. Kéo ngang để xem hết.</span><button class="btn sm" data-close>${ic('x')}Đóng</button></div></div>`;
      document.body.appendChild(f); f.onclick = ev => { if (ev.target === f || ev.target.closest('[data-close]')) f.remove() };
    }
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.full').forEach(f => f.remove()) });

/* ================= rubric ================= */
const RUB = {
  fr: [['fr1', 'Có 3–4 yêu cầu chức năng đúng, mỗi dòng "The system shall…"', .25], ['fr2', 'Có từ 5 yêu cầu chức năng đúng trở lên, không lẫn con số chất lượng', .25]],
  cons: [['c1', 'Ràng buộc kỹ thuật (Technical constraint), có nhãn', .25], ['c2', 'Ràng buộc kinh doanh (Business constraint), có nhãn', .25]],
  qa: [['q1', 'Kịch bản 1 đủ 6 phần, Response measure có con số', .25], ['q2', 'Kịch bản 2 đủ 6 phần, có con số', .25], ['q3', 'Kịch bản 3 đủ 6 phần, có con số', .25]],
  mod: [['m1', 'Hình module view: tầng, hộp module có trách nhiệm, mũi tên «use», CÓ legend', .5], ['m2', 'Giải thích modifiability: đổi X chỉ sửa module Y', .25], ['m3', 'Giải thích thêm 1 thuộc tính khác (reusability, testability…)', .25]],
  alloc: [['a1', 'Hình allocation view: node phần cứng, phần mềm trên node, kết nối, CÓ legend', .5], ['a2', 'Chỉ ra chỗ giúp performance (load balancer, cache, hàng đợi…)', .25], ['a3', 'Giải thích availability (dự phòng, heartbeat, failover)', .25]],
  ctx: [['x1', 'Hệ thống là 1 hộp đen ở giữa', .25], ['x2', 'Đủ các tác nhân ngoài', .25], ['x3', 'Mũi tên có nhãn dữ liệu, đúng chiều', .25], ['x4', 'Có legend, không vẽ kho dữ liệu', .25]],
  pres: [['p1', 'Trình bày rõ ràng, không viết tắt', .25]]
};
const rubGroups = alt => [['A. Functional requirements', 'fr', '0,5đ'], ['B. Constraints', 'cons', '0,5đ'], ['C. Quality attribute scenarios', 'qa', '0,75đ'], ['D1. Module view', 'mod', '1đ'], alt ? ['D2. System context diagram (biến thể)', 'ctx', '1đ'] : ['D2. Allocation view', 'alloc', '1đ'], ['Phần còn lại (dự kiến)', 'pres', '0,25đ']];
const rubTotal = (rub, alt) => rubGroups(alt).reduce((s, [, k]) => s + RUB[k].reduce((t, [id, , p]) => t + (rub[id] ? p : 0), 0), 0);
const rubricHtml = (rub, alt) => rubGroups(alt).map(([t, k, pts]) => `<div class="row" style="margin-top:16px"><b>${t}</b><span class="sp"></span><span class="tag">${pts}</span></div><div class="rubric">${RUB[k].map(([id, txt, p]) => `<label class="${rub[id] ? 'on' : ''}"><input type="checkbox" data-rub="${id}" ${rub[id] ? 'checked' : ''}><span>${txt}</span><em>${String(p).replace('.', ',')}đ</em></label>`).join('')}</div>`).join('');
function bindRubric(root, st, alt, save, onChange) {
  $$('[data-rub]', root).forEach(c => c.onchange = () => { st.rub[c.dataset.rub] = c.checked; c.closest('label').classList.toggle('on', c.checked); save(); onChange(rubTotal(st.rub, alt)) });
}

/* ================= pages ================= */
const QF = [['src', 'Source of stimulus', 'Nguồn kích thích'], ['stim', 'Stimulus', 'Kích thích'], ['env', 'Environment', 'Môi trường'], ['art', 'Artifact', 'Thành phần bị tác động'], ['resp', 'Response', 'Phản ứng'], ['meas', 'Response measure', 'Thước đo (phải có số)']];
const qaTable = (q, v) => `<table class="qa6"><tbody>${QF.map(([k, en, vn], i) => `<tr class="${k === 'meas' ? 'meas' : ''}"><th>${en}<small class="vi">${vn}</small></th><td>${esc(q[k])}${v ? vi(v[i]) : ''}</td></tr>`).join('')}</tbody></table>`;
const markKeys = (text, keys) => { let h = esc(text); [...keys].sort((a, b) => b.length - a.length).forEach(k => { h = h.split(esc(k)).join('<mark>' + esc(k) + '</mark>') }); return h };

window.essayPage = (b) => {
  if (b && /^P\d$/.test(b)) return essayDetail(ESSAYS.find(e => e.id === b) || ESSAYS[0]);
  const tab = ['de', 'ngu-canh', 'kich-ban'].includes(b) ? b : 'cach-lam';
  app.innerHTML = pageHead('pen', 'Tự luận', 'Phần 3 của đề, 4 điểm. Đề cho một đoạn mô tả hệ thống bằng tiếng Anh; bạn viết yêu cầu, ràng buộc, kịch bản chất lượng và vẽ 2 hình kiến trúc ra giấy.') +
    subtabs('tu', tab, [['cach-lam', 'Cách làm & barem'], ['de', 'Đề giải mẫu', ESSAYS.length], ['ngu-canh', 'Luyện System context', window.CONTEXT_PRACTICE.length], ['kich-ban', 'Luyện viết kịch bản']]) + '<div id="es"></div>';
  ({'cach-lam': guide, de: list, 'ngu-canh': ctxPractice, 'kich-ban': taxPractice})[tab]();
};

function guide() {
  const box = $('#es');
  const seg = [['A', 'Yêu cầu chức năng', .5], ['B', 'Ràng buộc', .5], ['C', 'Kịch bản chất lượng', .75], ['D1', 'Module view', 1], ['D2', 'Allocation view hoặc Context', 1]];
  box.innerHTML = `
  <div class="card"><h2>Bài làm có 5 phần, làm theo đúng thứ tự này</h2>
    <p class="mute" style="margin-top:4px">Độ rộng mỗi ô bằng số điểm. Hai hình vẽ ở phần D chiếm một nửa số điểm tự luận.</p>
    <div class="sheet">${seg.map(([k, t, p]) => `<div style="flex:${p}"><b>${k}</b><span>${t}</span><em>${String(p).replace('.', ',')}đ</em></div>`).join('')}<div class="rest" style="flex:.25"><em>0,25đ</em></div></div>
    <p class="small mute" style="margin-top:8px">Các phần cộng lại 3,75đ. 0,25đ còn lại chưa rõ thầy chấm vào đâu, trang này tạm tính cho trình bày rõ ràng. Barem chi tiết bên dưới là <b>barem dự kiến</b>, suy ra từ cấu trúc đề.</p>
  </div>
  <div class="sec"><h2>Quy trình khi cầm đề</h2><p class="lead">Làm như vầy với mọi đề, kể cả đề lạ.</p>
    <div class="grid g3">
      <div class="card flat"><span class="tag acc">Bước 1</span><h3 style="margin-top:8px">Đọc và gạch chân</h3><p class="small mute" style="margin-top:4px">Gạch chân động từ (để viết FR), các thứ "bắt buộc phải dùng" (ràng buộc), và các chữ như "life critical", "many users", "various vendors" (gợi ý thuộc tính chất lượng).</p></div>
      <div class="card flat"><span class="tag acc">Bước 2</span><h3 style="margin-top:8px">Viết A, B, C</h3><p class="small mute" style="margin-top:4px">Dùng khung câu có sẵn. Mỗi kịch bản viết thành bảng 6 dòng, dòng cuối luôn có con số (giây, %, ngày công).</p></div>
      <div class="card flat"><span class="tag acc">Bước 3</span><h3 style="margin-top:8px">Vẽ D bằng bút chì trước</h3><p class="small mute" style="margin-top:4px">Vẽ theo thứ tự ở mục "Vẽ từng bước", tô lại bằng bút mực, rồi khoanh đỏ chỗ chứng minh thuộc tính. Luôn có khung Legend ở góc hình.</p></div>
    </div>
  </div>
  <div class="sec"><h2>Cách làm và barem từng phần</h2><p class="lead">Mỗi phần có 3 bước làm, một khung câu để chép, và barem dự kiến.</p>
    <div class="parts6">${PARTS.map(p => { const rk = p.k === 'ctx' ? 'ctx' : p.k; return `
      <div class="ptile"><div class="hd"><h3>${esc(p.label)}</h3><span class="tag gold pts">${esc(p.pts)}</span></div>
        <ol>${p.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>
        <div class="frame"><b class="small">Khung câu:</b> ${esc(p.frame)}</div>
        <div class="small"><b>Barem dự kiến</b>${RUB[rk].map(([, t, pt]) => `<div class="row" style="gap:6px;flex-wrap:nowrap;align-items:flex-start;margin-top:4px"><span class="tag ok" style="height:22px">${String(pt).replace('.', ',')}</span><span class="mute">${esc(t)}</span></div>`).join('')}</div>
      </div>` }).join('')}</div>
  </div>
  <div class="sec"><div class="info">${ic('bulb')}<span>Hình vẽ trong trang được vẽ giống bài làm trên giấy thi: bút bi xanh, khoanh bút đỏ, có Legend. Bạn không cần vẽ đẹp, chỉ cần <b>đúng ký hiệu, có nhãn, có Legend</b>. Mỗi hình có nút <b>Vẽ từng bước</b> để xem nên vẽ cái gì trước.</span></div>
    <div class="row" style="margin-top:16px"><a class="btn acc lg" href="#/tu/${ESSAYS[0].id}">${ic('play')}Bắt đầu đề giải mẫu đầu tiên</a><a class="btn lg" href="#/tu/de">Xem cả ${ESSAYS.length} đề</a></div></div>`;
}

function list() {
  $('#es').innerHTML = `<div class="elist">${ESSAYS.map((e, i) => { const st = LS.get('ess.' + e.id, {}); return `
    <a class="eitem" href="#/tu/${e.id}"><div class="row"><span class="tag gold">Đề ${i + 1}</span><span class="tag">${esc(e.src)}</span><span class="sp"></span>${st.score !== undefined ? `<span class="tag ok">${String(st.score.toFixed(2)).replace('.', ',')}/4đ</span>` : '<span class="tag">Chưa làm</span>'}</div>
      <h3>${esc(e.title)}</h3><p>${esc(e.tag)}</p><p class="mute">${esc(e.descv.slice(0, 150))}…</p></a>` }).join('')}</div>`;
}

function essayDetail(e) {
  const key = 'ess.' + e.id, st = Object.assign({draft: {}, rev: {}, rub: {}, alt: false}, LS.get(key, {})), V = EV[e.id];
  const save = () => LS.set(key, st);
  const idx = ESSAYS.indexOf(e);
  const P = Object.fromEntries(PARTS.map(p => [p.k, p]));
  const howto = k => `<div class="howto">${P[k].how.map(h => `<div>${esc(h)}</div>`).join('')}</div><div class="frame small" style="margin-top:10px;padding:8px 12px;border-radius:12px;background:var(--soft);border:1px dashed var(--line2)"><b>Khung câu:</b> ${esc(P[k].frame)}</div>`;
  const draft = (k, ph) => `<textarea class="write" data-draft="${k}" placeholder="${esc(ph)}">${esc(st.draft[k] || '')}</textarea>`;
  const revealBtn = (k, t = 'Xem đáp án mẫu') => st.rev[k] ? '' : `<button class="btn acc" data-rev="${k}" style="margin-top:12px">${ic('eye')}${t}</button>`;
  const ans = (k, html) => st.rev[k] ? `<div class="reveal">${html}</div>` : '';
  const blk = (k, num, title, pts, body) => `<section class="block ${tbox('e' + e.id + k)}" id="b-${k}"><div class="block-h"><span class="num">${num}</span><h2>${title}</h2>${pts ? `<span class="tag gold pts">${pts}</span>` : ''}${trb('e' + e.id + k)}</div>${body}</section>`;
  const steps = [['read', '0', 'Đọc đề'], ['fr', 'A', 'Yêu cầu'], ['cons', 'B', 'Ràng buộc'], ['qa', 'C', 'Kịch bản'], ['mod', 'D1', 'Module'], ['alloc', 'D2', 'Allocation'], ['ctx', 'D*', 'Context'], ['score', '✓', 'Tự chấm']];
  const modD = st.rev.mod ? moduleSvg(e.module) : null, alD = st.rev.alloc ? allocSvg(e.alloc, MARKS[e.id]) : null, cxD = st.rev.ctx ? contextSvg(e.context, 'System context diagram – ' + e.context.system) : null;
  app.innerHTML = `
  <a class="btn ghost sm" href="#/tu/de">${ic('left')}Danh sách đề</a>
  <div class="pagehead" style="margin-top:12px"><div class="badge">${ic('pen')}</div><div><h1>${esc(e.title)}</h1><p>${esc(e.tag)} · ${esc(e.src)}</p></div></div>
  <nav class="steps">${steps.map(([k, n, t]) => `<a href="javascript:void 0" data-jump="${k}" class="${st.rev[k] || (k === 'score' && st.score !== undefined) ? 'done' : ''}"><i>${n}</i>${t}</a>`).join('')}</nav>
  <div class="row"><button class="btn tint sm" data-revall>${ic('eye')}Hiện tất cả đáp án</button><button class="btn ghost sm" data-hideall>Ẩn đáp án để tự làm lại</button><span class="sp"></span>${viToggleE()}</div>

  ${blk('read', '0', 'Đọc đề, gạch chân từ khóa', '', `
    <p class="desc" style="margin-top:14px">${markKeys(e.desc, e.keys)}</p>${vi(e.descv, 'p')}
    <div class="tip" style="margin-top:14px">${ic('bulb')}<span>Phần <mark>tô vàng</mark> là các cụm từ quyết định bài làm: chỗ nhiều lựa chọn (nhiều thiết bị, nhiều hãng, nhiều phiên bản) → modifiability; chỗ nguy hiểm hoặc nhiều người dùng → availability, performance; tiền bạc, dữ liệu cá nhân → security.</span></div>`)}

  ${blk('fr', 'A', 'Functional requirements', P.fr.pts, howto('fr') + draft('fr', 'FR1. The system shall allow …') + revealBtn('fr') +
    ans('fr', `<ul class="anslist">${e.fr.map((f, i) => `<li>${esc(f)}${vi(V.fr[i])}</li>`).join('')}</ul>`))}

  ${blk('cons', 'B', 'Constraints', P.cons.pts, howto('cons') + draft('cons', 'Technical: …\nBusiness: …') + revealBtn('cons') +
    ans('cons', `<div class="stack" style="gap:8px">${e.cons.map(([t, c], i) => `<div class="ctab"><span class="k ${t === 'Technical' ? 'k-tech' : 'k-bus'}">${t}</span><div>${esc(c)}${vi(V.cons[i])}</div></div>`).join('')}</div>`))}

  ${blk('qa', 'C', 'Quality attribute scenarios', P.qa.pts, howto('qa') + draft('qa', 'Availability – Source: … Stimulus: … Environment: … Artifact: … Response: … Measure: …') + revealBtn('qa') +
    ans('qa', e.qa.map((q, i) => `<h3 style="margin-top:${i ? 22 : 4}px">Kịch bản ${i + 1}: ${esc(q.attr)}</h3>${qaTable(q, V.qa[i])}<p class="sentence">${esc(q.src)} — ${esc(q.stim.charAt(0).toLowerCase() + q.stim.slice(1))} (${esc(q.env.toLowerCase())}); the ${esc(q.art)}: ${esc(q.resp.charAt(0).toLowerCase() + q.resp.slice(1))}. Measure: ${esc(q.meas)}.</p>`).join('') +
      `<div class="info" style="margin-top:16px">${ic('arch')}<span><b>Mẫu kiến trúc và tactic nên nêu:</b> ${esc(e.pattern)}</span></div>`))}

  ${blk('mod', 'D1', 'Module view', P.mod.pts, howto('mod') + `<div class="tip" style="margin-top:12px">${ic('pen')}<span>Vẽ ra giấy trước (khoảng 10 phút), xong mới bấm xem hình mẫu.</span></div>` + revealBtn('mod', 'Xem hình mẫu vẽ tay') +
    ans('mod', paper(modD) + (e.module.note ? `<p class="small mute" style="margin-top:8px">${esc(e.module.note)}</p>` : '') +
      `<h3 style="margin-top:18px">Viết kèm dưới hình</h3><div class="explain">${e.modExplain.map((x, i) => `<div><span class="lb">${/^Other/.test(x) ? '+' : 'M'}</span><span>${esc(x)}${vi(V.mod[i])}</span></div>`).join('')}</div>` +
      (e.id === 'P1' ? `<details class="more teacher"><summary>Xem bài giải gốc trong file ôn tập</summary><img src="img/hsmp-module.png" alt="Module view HSMP trong file ôn tập" loading="lazy"></details>` : '')))}

  ${blk('alloc', 'D2', 'Allocation view', P.alloc.pts, howto('alloc') + revealBtn('alloc', 'Xem hình mẫu vẽ tay') +
    ans('alloc', paper(alD) + `<h3 style="margin-top:18px">Viết kèm dưới hình</h3><div class="explain">${e.allocExplain.map((x, i) => `<div><span class="lb">${/^Performance/.test(x) ? 'P' : 'A'}</span><span>${esc(x)}${vi(V.alloc[i])}</span></div>`).join('')}</div>`))}

  ${blk('ctx', 'D*', 'Biến thể: System context diagram', P.ctx.pts, `<p class="mute small" style="margin-top:8px">Có đề thay hình thứ hai bằng sơ đồ ngữ cảnh. Luyện luôn cho chắc.</p>` + howto('ctx') + revealBtn('ctx', 'Xem hình mẫu vẽ tay') +
    ans('ctx', paper(cxD)))}

  <section class="block" id="b-score"><div class="block-h"><span class="num">✓</span><h2>Tự chấm theo barem</h2></div>
    <p class="mute small" style="margin-top:8px">So bài trên giấy với đáp án, tích vào ý bạn làm đúng.</p>
    <div class="seg" style="margin-top:12px"><button class="${st.alt ? '' : 'on'}" data-alt="0">Phần D2 là Allocation view</button><button class="${st.alt ? 'on' : ''}" data-alt="1">Phần D2 là Context diagram</button></div>
    ${rubricHtml(st.rub, st.alt)}
    <div class="total"><span>Tổng điểm tự luận</span><span class="sp"></span><b data-total>${rubTotal(st.rub, st.alt).toFixed(2).replace('.', ',')}</b><span>/ 4</span></div>
  </section>
  <div class="row" style="margin-top:20px">${idx > 0 ? `<a class="btn" href="#/tu/${ESSAYS[idx - 1].id}">${ic('left')}Đề trước</a>` : ''}<span class="sp"></span>${idx < ESSAYS.length - 1 ? `<a class="btn acc" href="#/tu/${ESSAYS[idx + 1].id}">Đề tiếp theo${ic('right')}</a>` : `<a class="btn acc" href="#/tu/ngu-canh">Luyện System context${ic('right')}</a>`}</div>`;

  $$('[data-jump]').forEach(a => a.onclick = () => $('#b-' + a.dataset.jump).scrollIntoView({behavior: 'smooth'}));
  $$('[data-draft]').forEach(t => t.oninput = () => { st.draft[t.dataset.draft] = t.value; save() });
  $$('[data-rev]').forEach(b => b.onclick = () => { st.rev[b.dataset.rev] = 1; save(); rerender() });
  $('[data-revall]').onclick = () => { steps.forEach(([k]) => st.rev[k] = 1); save(); rerender() };
  $('[data-hideall]').onclick = () => { st.rev = {}; save(); rerender() };
  $$('[data-alt]').forEach(b => b.onclick = () => { st.alt = b.dataset.alt === '1'; save(); rerender() });
  bindRubric(app, st, st.alt, () => { st.score = rubTotal(st.rub, st.alt); save() }, t => $('[data-total]').textContent = t.toFixed(2).replace('.', ','));
  bindVi(app);
}
const viToggleE = () => `<label class="small mute" style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" data-vi ${LS.get('vi', false) ? 'checked' : ''}> Luôn hiện tiếng Việt</label>`;

function ctxPractice() {
  const K = window.CONTEXT_PRACTICE, cur = K.find(k => k.id === LS.get('ctxk', 'K1')) || K[0], rev = LS.get('ctxrev', {}), box = $('#es');
  const d = rev[cur.id] ? contextSvg(cur.context, 'System context diagram – ' + cur.context.system) : null;
  box.innerHTML = `
  <div class="info" style="margin-bottom:16px">${ic('bulb')}<span>3 câu hỏi để vẽ sơ đồ ngữ cảnh: <b>Ai/cái gì ở ngoài</b> đưa dữ liệu vào hoặc nhận dữ liệu ra? <b>Dữ liệu gì</b>? <b>Chiều nào</b>? Kho dữ liệu (master file, database) và bộ phận bên trong thì KHÔNG vẽ.</span></div>
  <div class="chips">${K.map(k => `<button class="chip${k === cur ? ' on' : ''}" data-ck="${k.id}">${esc(k.title)}</button>`).join('')}</div>
  <section class="block ${tbox('c' + cur.id)}"><div class="block-h"><span class="num">${cur.id}</span><h2>${esc(cur.title)}</h2>${trb('c' + cur.id)}</div>
    <p class="desc" style="margin-top:12px">${esc(cur.desc)}</p>${vi(cur.descv, 'p')}
    <textarea class="write" data-cdraft placeholder="Tác nhân ngoài: …&#10;Vào hệ thống: …&#10;Ra khỏi hệ thống: …">${esc(LS.get('ctxd', {})[cur.id] || '')}</textarea>
    ${rev[cur.id] ? `<div class="reveal">
      <div style="overflow-x:auto"><table class="t"><thead><tr><th>Tác nhân ngoài</th><th>Dữ liệu vào hệ thống</th><th>Dữ liệu ra khỏi hệ thống</th></tr></thead><tbody>${cur.context.entities.map(en => `<tr><td><b>${esc(en.n)}</b><div class="small mute">${KIND_VI[en.kind]}</div></td><td>${(en.in || []).map(esc).join('<br>') || '–'}</td><td>${(en.out || []).map(esc).join('<br>') || '–'}</td></tr>`).join('')}</tbody></table></div>
      ${paper(d)}${cur.note ? `<div class="tip" style="margin-top:12px">${ic('bulb')}<span>${esc(cur.note)}</span></div>` : ''}
      ${cur.id === 'K1' ? `<details class="more teacher"><summary>Xem đáp án gốc của thầy</summary><img src="img/context-complaint.jpg" alt="Đáp án context diagram của thầy" loading="lazy"></details>` : ''}
    </div>` : `<button class="btn acc" data-crev style="margin-top:12px">${ic('eye')}Xem đáp án</button>`}
  </section>`;
  $$('[data-ck]', box).forEach(b => b.onclick = () => { LS.set('ctxk', b.dataset.ck); rerender() });
  const t = $('[data-cdraft]', box); t.oninput = () => { const dd = LS.get('ctxd', {}); dd[cur.id] = t.value; LS.set('ctxd', dd) };
  const r = $('[data-crev]', box); if (r) r.onclick = () => { rev[cur.id] = 1; LS.set('ctxrev', rev); rerender() };
}

function taxPractice() {
  const X = window.TAX_SCENARIOS, A = LS.get('tax', {}), shown = LS.get('taxshow', false), box = $('#es');
  box.innerHTML = `
  <div class="info" style="margin-bottom:16px">${ic('bulb')}<span>Đây là câu 29 trong file ôn tập: viết kịch bản chất lượng cho hệ thống khai thuế. Điền 6 ô cho mỗi thuộc tính, rồi so với đáp án. Ô cuối cùng luôn cần một con số.</span></div>
  <section class="block ${tbox('tax')}"><div class="block-h"><span class="num">Đề</span><h2>Web-based tax return system</h2>${trb('tax')}</div>
    <p class="desc" style="margin-top:12px">${esc(X.desc)}</p>${vi(X.descv, 'p')}
    <details class="more teacher"><summary>Xem giao diện trong đề</summary><img src="img/tax-ui.png" alt="Giao diện khai thuế trong đề" loading="lazy"></details>
  </section>
  ${X.items.map((q, i) => `
  <section class="block ${tbox('tx' + i)}"><div class="block-h"><span class="num">${i + 1}</span><h2>${esc(q.attr)}</h2>${trb('tx' + i)}</div>
    <table class="qa6"><tbody>${QF.map(([k, en, vn]) => `<tr><th>${en}<small class="vi">${vn}</small></th><td><input data-tax="${i}.${k}" value="${esc(A[i + '.' + k] || '')}" aria-label="${en}"></td></tr>`).join('')}</tbody></table>
    ${shown ? `<h3 style="margin-top:16px">Đáp án mẫu</h3>${qaTable(q, window.ESSAY_VI.TAX[i])}` : ''}
  </section>`).join('')}
  <div class="row" style="margin-top:18px">${shown ? `<button class="btn" data-taxhide>Ẩn đáp án</button>` : `<button class="btn acc lg" data-taxshow>${ic('eye')}So với đáp án</button>`}</div>`;
  $$('[data-tax]', box).forEach(inp => inp.oninput = () => { A[inp.dataset.tax] = inp.value; LS.set('tax', A) });
  const s = $('[data-taxshow]', box); if (s) s.onclick = () => { LS.set('taxshow', true); rerender() };
  const h = $('[data-taxhide]', box); if (h) h.onclick = () => { LS.set('taxshow', false); rerender() };
}

/* ================= full mock exam ================= */
function newMock(min) {
  const real = shuffle(MCQ.filter(q => q.id[0] === 'S')).slice(0, 4), rest = shuffle(MCQ.filter(q => q.id[0] !== 'S')).slice(0, 11);
  const bank = SHORT.filter(x => !x.out), short = shuffle(shuffle(bank.filter(x => x.hot)).slice(0, 5).concat(shuffle(bank.filter(x => !x.hot)).slice(0, 2))).map(x => x.id);
  return {start: Date.now(), dur: min * 60, part: 'tn', mcq: shuffle(real.concat(rest)).map(q => ({id: q.id, o: shuffle(q.o.map((_, i) => i))})), a: {}, short, sw: {}, calc: [genCalc(), genCalc(), genCalc()], cw: {}, essay: pick(ESSAYS).id, alt: Math.random() < .35, done: false, sg: {}, rub: {}};
}
const SH = Object.fromEntries(SHORT.map(s => [s.id, s]));
const mockScore = M => {
  const p1 = M.mcq.filter((t, i) => M.a[i] === MQ[t.id].a).length * .2;
  const p2 = M.calc.filter((c, i) => calcOk(c, M.cw[i] || '')).length * .3 + M.short.reduce((s, id, i) => s + (M.sg[i] || 0), 0);
  const p3 = rubTotal(M.rub, M.alt);
  return {p1, p2, p3, total: p1 + p2 + p3};
};
const f2 = x => x.toFixed(2).replace('.', ',');
window.mockPage = () => {
  const M = LS.get('mock', null), save = () => LS.set('mock', M);
  document.body.dataset.part = 'thi';
  if (!M) {
    const hist = LS.get('mockh', []), min = LS.get('mockmin', 90);
    app.innerHTML = pageHead('clock', 'Thi thử đủ 3 phần', 'Mô phỏng đề thật: trắc nghiệm, trả lời ngắn, tự luận. Có đồng hồ đếm ngược, phần tự luận làm ra giấy rồi tự chấm theo barem.') + `
    <div class="grid g3">
      <div class="lane"><div class="hd"><div class="ico c-iris">${ic('quiz')}</div><div><h3>Phần 1 · 3đ</h3><div class="pts">15 câu × 0,2đ, chấm tự động</div></div></div><p class="small mute">Có 4 câu lấy từ đề SE403 đã ra, thứ tự đáp án bị xáo.</p></div>
      <div class="lane"><div class="hd"><div class="ico c-lagoon">${ic('short')}</div><div><h3>Phần 2 · 3đ</h3><div class="pts">10 câu × 0,3đ</div></div></div><p class="small mute">7 câu trong ngân hàng (tự chấm theo đáp án mẫu) và 3 câu tính Availability (chấm tự động).</p></div>
      <div class="lane"><div class="hd"><div class="ico c-gold">${ic('pen')}</div><div><h3>Phần 3 · 4đ</h3><div class="pts">1 đề tự luận</div></div></div><p class="small mute">Làm ra giấy: A, B, C và 2 hình vẽ. Nộp bài xong tự chấm theo barem.</p></div>
    </div>
    <div class="card" style="margin-top:16px"><b>Thời gian làm bài</b><div class="chips" style="margin-top:10px">${[60, 75, 90].map(v => `<button class="chip${min === v ? ' on' : ''}" data-min="${v}">${v} phút</button>`).join('')}</div>
      <div class="row" style="margin-top:18px"><button class="btn acc lg" data-go>${ic('play')}Bắt đầu thi</button><span class="small mute">Bài làm lưu tự động, tải lại trang vẫn còn.</span></div></div>
    <div class="card" style="margin-top:16px"><h3>Lịch sử thi thử</h3>${hist.length ? `<div style="overflow-x:auto;margin-top:8px"><table class="t"><thead><tr><th>Lúc</th><th>Phần 1</th><th>Phần 2</th><th>Phần 3</th><th>Tổng /10</th></tr></thead><tbody>${hist.slice().reverse().map(h => `<tr><td>${esc(h.d)}</td><td>${f2(h.p1)}</td><td>${f2(h.p2)}</td><td>${f2(h.p3)}</td><td><b>${f2(h.total)}</b></td></tr>`).join('')}</tbody></table></div>` : '<p class="small mute" style="margin-top:6px">Chưa có lần thi nào.</p>'}</div>`;
    $$('[data-min]').forEach(b => b.onclick = () => { LS.set('mockmin', +b.dataset.min); rerender() });
    $('[data-go]').onclick = () => { LS.set('mock', newMock(min)); rerender() };
    return;
  }
  const E = ESSAYS.find(x => x.id === M.essay);
  if (M.done) return mockResult(M, E, save);
  const left = () => M.dur - (Date.now() - M.start) / 1000;
  const nA = Object.keys(M.a).length, nS = M.short.filter((_, i) => (M.sw[i] || '').trim()).length + M.calc.filter((_, i) => (M.cw[i] || '').trim()).length;
  const tabs = [['tn', `Phần 1 · ${nA}/15`], ['tl', `Phần 2 · ${nS}/10`], ['tu', 'Phần 3 · tự luận']];
  let body = '';
  if (M.part === 'tn') body = M.mcq.map((t, i) => { const q = MQ[t.id]; return `
    <div class="qcard ${tbox('x' + q.id)}"><div class="qhead"><span class="tag acc">${i + 1}</span><div class="qtext" style="font-size:16.5px">${esc(q.q)}${vi(q.qv)}</div>${trb('x' + q.id)}</div>
    <div class="opts">${t.o.map((k, j) => `<button class="opt${M.a[i] === k ? ' sel' : ''}" data-ma="${i}:${k}"><span class="L">${L[j]}</span>${optHtml(q, k)}</button>`).join('')}</div></div>` }).join('');
  if (M.part === 'tl') body = M.short.map((id, i) => { const s = SH[id]; return `
    <div class="qcard ${tbox('xs' + id)}"><div class="qhead"><span class="tag acc">${i + 1}</span><div class="qtext" style="font-size:16.5px">${esc(s.q)}${vi(s.qv)}</div>${trb('xs' + id)}</div>
    <textarea class="write" data-sw="${i}" placeholder="- Viết 1 đến 3 dòng, không viết tắt">${esc(M.sw[i] || '')}</textarea></div>` }).join('') +
    M.calc.map((c, i) => `<div class="qcard ${tbox('xc' + i)}"><div class="qhead"><span class="tag gold">${8 + i}</span><div class="qtext" style="font-size:16.5px">${esc(c.q)}${vi(c.qv)}</div>${trb('xc' + i)}</div>
    <div class="row calc" style="margin-top:14px"><input data-cw="${i}" value="${esc(M.cw[i] || '')}" inputmode="decimal" placeholder="Đáp số (${esc(c.unit)})" style="max-width:240px"><span class="small mute">Trên giấy nhớ viết công thức và các bước tính.</span></div></div>`).join('');
  if (M.part === 'tu') body = `
    <div class="qcard ${tbox('xe')}"><div class="qhead"><span class="tag gold">Đề</span><div class="qtext" style="font-size:16.5px">${esc(E.desc)}${vi(E.descv)}</div>${trb('xe')}</div>
    <h3 style="margin-top:18px">Yêu cầu (làm ra giấy)</h3>
    <ol style="margin:8px 0 0;padding-left:22px;line-height:1.9">
      <li>List the functional requirements of the system. <span class="tag">0,5đ</span></li>
      <li>List the constraints (technical and business). <span class="tag">0,5đ</span></li>
      <li>Write quality attribute scenarios for the most important quality attributes. <span class="tag">0,75đ</span></li>
      <li>Draw the module view of the architecture and explain how it supports modifiability and one other quality attribute. <span class="tag">1đ</span></li>
      <li>${M.alt ? 'Draw the system context diagram of the system.' : 'Draw the allocation (deployment) view and explain how it supports performance and availability.'} <span class="tag">1đ</span></li>
    </ol>
    <div class="tip" style="margin-top:14px">${ic('bulb')}<span>Nhớ: kịch bản đủ 6 phần có con số; hình vẽ có Legend; viết 2–3 câu giải thích dưới mỗi hình.</span></div></div>`;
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
  $('[data-quit]').onclick = () => { if (confirm('Hủy bài thi đang làm? Bài làm sẽ mất.')) { LS.set('mock', null); rerender() } };
  bindVi(app);
  window.SE.timer = setInterval(() => { const s = left(), el = $('#tm'); if (!el) return; el.querySelector('span').textContent = mmss(s); el.classList.toggle('low', s < 300); if (s <= 0) { toast('Hết giờ, đã tự nộp bài'); finish() } }, 1000);
};
function mockResult(M, E, save) {
  const S = mockScore(M), pct = S.total / 10;
  app.innerHTML = pageHead('trophy', 'Kết quả thi thử', 'Phần 1 và câu tính đã được chấm tự động. Hãy tự chấm 7 câu trả lời ngắn và phần tự luận để ra điểm cuối.') + `
  <div class="card"><div class="score"><div class="ring" style="--p:${pct * 100};--c:${pct >= .8 ? 'var(--ok)' : pct >= .5 ? 'var(--acc)' : 'var(--bad)'}"><div><div><b data-tt>${f2(S.total)}</b><br><span>/ 10 điểm</span></div></div></div>
    <div class="sp"><div class="grid g3" style="gap:10px">
      <div><span class="small mute">Phần 1</span><h2>${f2(S.p1)}<span class="small mute"> / 3</span></h2></div>
      <div><span class="small mute">Phần 2</span><h2 data-p2>${f2(S.p2)}<span class="small mute"> / 3</span></h2></div>
      <div><span class="small mute">Phần 3</span><h2 data-p3>${f2(S.p3)}<span class="small mute"> / 4</span></h2></div></div>
    <div class="row" style="margin-top:14px"><button class="btn acc" data-new>${ic('redo')}Lưu điểm và làm đề mới</button></div></div></div></div>

  <div class="sec"><h2>Phần 1: câu sai</h2><p class="lead">Đúng ${Math.round(S.p1 / .2)}/15 câu.</p><div class="stack">${M.mcq.map((t, i) => ({t, i, q: MQ[t.id]})).filter(o => M.a[o.i] !== o.q.a).map(({i, q}) => `
    <div class="qcard ${tbox('r' + q.id)}"><div class="qhead"><span class="tag bad">${i + 1}</span><div class="qtext" style="font-size:16px">${esc(q.q)}${vi(q.qv)}</div>${trb('r' + q.id)}</div>
    <div class="expl bad" style="margin-top:12px">${M.a[i] === undefined ? '<b>Bỏ trống</b>' : `<b>${ic('x')}Bạn chọn: ${esc(q.o[M.a[i]])}</b>`}<div style="color:var(--ok);font-weight:500;margin-top:4px">Đáp án đúng: ${esc(q.o[q.a])}</div>${esc(q.ex)}</div></div>`).join('') || '<div class="card empty">Không sai câu nào.</div>'}</div></div>

  <div class="sec"><h2>Phần 2: tự chấm</h2><p class="lead">So bài của bạn với đáp án mẫu rồi bấm điểm cho mỗi câu.</p><div class="stack">
  ${M.short.map((id, i) => { const s = SH[id]; return `<div class="qcard ${tbox('rs' + id)}"><div class="qhead"><span class="tag acc">${i + 1}</span><div class="qtext" style="font-size:16px">${esc(s.q)}${vi(s.qv)}</div>${trb('rs' + id)}</div>
    <div class="out" style="white-space:pre-wrap">${esc(M.sw[i] || '(bỏ trống)')}</div>${modelHtml(s)}
    <div class="row" style="margin-top:12px"><span class="small mute">Điểm câu này:</span>${[0, .15, .3].map(v => `<button class="chip${(M.sg[i] || 0) === v && M.sg[i] !== undefined ? ' on' : ''}" data-sg="${i}:${v}">${f2(v)}</button>`).join('')}</div></div>` }).join('')}
  ${M.calc.map((c, i) => { const ok = calcOk(c, M.cw[i] || ''); return `<div class="qcard"><div class="qhead"><span class="tag gold">${8 + i}</span><div class="qtext" style="font-size:16px">${esc(c.q)}</div></div>
    <div class="expl${ok ? '' : ' bad'}" style="margin-top:12px"><b>${ic(ok ? 'check' : 'x')}Bạn ghi: ${esc(M.cw[i] || '(bỏ trống)')} · ${ok ? '+0,3đ' : '0đ'}</b><div class="work">${c.work.map(esc).join('\n')}\n→ ${fmt(c.ans, 2)} ${esc(c.unit)}</div></div></div>` }).join('')}</div></div>

  <div class="sec"><h2>Phần 3: tự chấm tự luận</h2><p class="lead">Đề: ${esc(E.title)}. <a href="#/tu/${E.id}">Mở bài giải mẫu có hình vẽ tay</a> để so.</p>
    <div class="card">${rubricHtml(M.rub, M.alt)}</div></div>`;
  const upd = () => { const s = mockScore(M); $('[data-tt]').textContent = f2(s.total); $('[data-p2]').firstChild.textContent = f2(s.p2); $('[data-p3]').firstChild.textContent = f2(s.p3); $('.ring').style.setProperty('--p', s.total * 10) };
  $$('[data-sg]').forEach(b => b.onclick = () => { const [i, v] = b.dataset.sg.split(':'); M.sg[i] = +v; save(); $$(`[data-sg^="${i}:"]`).forEach(x => x.classList.toggle('on', x === b)); upd() });
  bindRubric(app, M, M.alt, save, upd);
  $('[data-new]').onclick = () => { const s = mockScore(M), d = new Date(), h = LS.get('mockh', []); h.push({d: d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'}), ...s}); LS.set('mockh', h.slice(-20)); LS.set('mock', null); rerender(); scrollTo(0, 0) };
  bindVi(app);
}
})();
