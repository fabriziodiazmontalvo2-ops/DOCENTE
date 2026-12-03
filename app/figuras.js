/* DOCENTE UNCP — figuras: convierte una especificación @fig {json} en SVG o HTML.
   Los colores salen de las clases fg-* definidas en estilos.css (siguen el tema claro/oscuro). */
(function () {
  'use strict';
  let uid = 0;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const r2 = (n) => Math.round(n * 100) / 100;
  const TAU = Math.PI * 2;

  function marco(w, h, cuerpo, f, clase) {
    const cap = f && f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : '';
    return `<figure class="fig ${clase || ''}"><svg viewBox="0 0 ${r2(w)} ${r2(h)}" width="${r2(w)}" role="img" aria-label="${esc((f && f.cap) || 'Figura')}">${cuerpo}</svg>${cap}</figure>`;
  }
  // Texto con halo del color del papel para que no se confunda con las líneas.
  function tx(x, y, t, o) {
    o = o || {};
    const s = String(t);
    const it = !o.up && (/^[A-Za-zα-ωΑ-Ω]['′″]?$/.test(s) || o.it);
    return `<text x="${r2(x)}" y="${r2(y)}" class="fg-tx${it ? ' fg-it' : ''}${o.cls ? ' ' + o.cls : ''}" text-anchor="${o.a || 'middle'}" dominant-baseline="${o.b || 'central'}"${o.fs ? ` font-size="${o.fs}"` : ''}>${esc(s)}</text>`;
  }
  function pasoBonito(rango, n) {
    const bruto = rango / (n || 6);
    const p = Math.pow(10, Math.floor(Math.log10(bruto || 1)));
    const m = bruto / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
  }
  const numTxt = (v) => String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−');

  // ───────────────────────── geo ─────────────────────────
  function geo(f) {
    const P = f.pts || {};
    const W = Math.min(f.w || 320, 480), MAXH = 300;
    const pad = 30;
    const xs = [], ys = [];
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const radio = (c) => (c.r != null ? c.r : dist(P[c.c], P[c.thru]));
    for (const k in P) { xs.push(P[k][0]); ys.push(P[k][1]); }
    for (const c of f.circ || []) { const o = P[c.c], r = radio(c); xs.push(o[0] - r, o[0] + r); ys.push(o[1] - r, o[1] + r); }
    // Un arco ocupa solo lo que recorre: sus extremos y los cuartos de vuelta (0°, 90°…) que cruza.
    for (const a of f.arc || []) {
      const o = P[a.c];
      if (!(a.a1 > a.a0)) { xs.push(o[0] - a.r, o[0] + a.r); ys.push(o[1] - a.r, o[1] + a.r); continue; }
      const angs = [a.a0, a.a1];
      for (let k = Math.ceil(a.a0 / 90) * 90; k < a.a1; k += 90) angs.push(k);
      for (const g of angs) { const t = g * Math.PI / 180; xs.push(o[0] + a.r * Math.cos(t)); ys.push(o[1] + a.r * Math.sin(t)); }
    }
    for (const t of f.txt || []) { xs.push(t.at[0]); ys.push(t.at[1]); }
    const ax = f.axes ? (typeof f.axes === 'object' ? f.axes : {}) : null;
    const curvas = (f.fn || []).map((fn) => {
      let g; try { g = new Function('x', 'with(Math){return (' + fn.f + ')}'); } catch (e) { g = () => NaN; }
      const pts = [], a = fn.dom[0], b = fn.dom[1], N = 200;
      for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N; let y; try { y = g(x); } catch (e) { y = NaN; } pts.push([x, y]); }
      return { fn, pts };
    });
    if (ax && ax.x) xs.push(ax.x[0], ax.x[1]);
    if (ax && ax.y) ys.push(ax.y[0], ax.y[1]);
    for (const c of curvas) for (const p of c.pts) { xs.push(p[0]); if (isFinite(p[1]) && !(ax && ax.y)) ys.push(p[1]); }
    if (ax) { xs.push(0); ys.push(0); }
    if (!xs.length) { xs.push(0, 1); ys.push(0, 1); }
    let minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
    if (ax && !ax.x) { const m = (maxx - minx) * 0.08 || 1; minx -= m; maxx += m; }
    if (ax && !ax.y) { const m = (maxy - miny) * 0.08 || 1; miny -= m; maxy += m; }
    if (maxx - minx < 1e-9) { minx -= 1; maxx += 1; }
    if (maxy - miny < 1e-9) { miny -= (maxx - minx) * 0.12; maxy += (maxx - minx) * 0.12; }
    const s = Math.min((W - 2 * pad) / (maxx - minx), (MAXH - 2 * pad) / (maxy - miny));
    const H = (maxy - miny) * s + 2 * pad, WW = (maxx - minx) * s + 2 * pad;
    const X = (x) => r2(pad + (x - minx) * s), Y = (y) => r2(H - pad - (y - miny) * s);
    const id = 'g' + (++uid);
    const vis = Object.keys(P).filter((k) => k[0] !== '_');
    const cen = vis.length ? [vis.reduce((a, k) => a + P[k][0], 0) / vis.length, vis.reduce((a, k) => a + P[k][1], 0) / vis.length] : [(minx + maxx) / 2, (miny + maxy) / 2];
    let o = '';
    const poli = (pl) => pl.map((k) => X(P[k][0]) + ',' + Y(P[k][1])).join(' ');
    for (const pl of f.fill || []) o += `<polygon class="fg-fill" points="${poli(pl)}"/>`;
    for (const pl of f.shade || []) o += `<polygon class="fg-shade" points="${poli(pl)}"/>`;
    for (const c of (f.circ || []).filter((c) => c.fill)) o += `<circle class="fg-fill" cx="${X(P[c.c][0])}" cy="${Y(P[c.c][1])}" r="${r2(radio(c) * s)}"/>`;

    if (ax) {
      const paso = ax.step || pasoBonito(Math.max(maxx - minx, maxy - miny), 8);
      const x0 = X(0), y0 = Y(0), xa = X(minx), xb = X(maxx), ya = Y(miny), yb = Y(maxy);
      let g = '';
      for (let k = Math.ceil(minx / paso); k * paso <= maxx + 1e-9; k++) {
        const v = k * paso; if (Math.abs(v) < 1e-9) continue;
        if (ax.grid) g += `<line class="fg-grid" x1="${X(v)}" y1="${ya}" x2="${X(v)}" y2="${yb}"/>`;
        o += `<line class="fg-ln fg-fino" x1="${X(v)}" y1="${y0 - 3}" x2="${X(v)}" y2="${y0 + 3}"/>` + tx(X(v), y0 + 11, numTxt(v), { cls: 'fg-num' });
      }
      for (let k = Math.ceil(miny / paso); k * paso <= maxy + 1e-9; k++) {
        const v = k * paso; if (Math.abs(v) < 1e-9) continue;
        if (ax.grid) g += `<line class="fg-grid" x1="${xa}" y1="${Y(v)}" x2="${xb}" y2="${Y(v)}"/>`;
        o += `<line class="fg-ln fg-fino" x1="${x0 - 3}" y1="${Y(v)}" x2="${x0 + 3}" y2="${Y(v)}"/>` + tx(x0 - 7, Y(v), numTxt(v), { cls: 'fg-num', a: 'end' });
      }
      o = g + o;
      o += flecha(xa - 8, y0, xb + 12, y0, 'fg-ln fg-fino') + flecha(x0, ya + 8, x0, yb - 12, 'fg-ln fg-fino');
      o += tx(xb + 14, y0 + 11, 'x', { it: 1 }) + tx(x0 + 10, yb - 14, 'y', { it: 1 });
    }
    for (const c of f.circ || []) o += `<circle class="fg-ln${c.dash ? ' fg-dash' : ''}" fill="none" cx="${X(P[c.c][0])}" cy="${Y(P[c.c][1])}" r="${r2(radio(c) * s)}"/>`;
    for (const a of f.arc || []) {
      const c = P[a.c], t0 = a.a0 * Math.PI / 180, t1 = a.a1 * Math.PI / 180, R = r2(a.r * s);
      o += `<path class="fg-ln${a.dash ? ' fg-dash' : ''}" fill="none" d="M${X(c[0] + a.r * Math.cos(t0))} ${Y(c[1] + a.r * Math.sin(t0))} A${R} ${R} 0 ${Math.abs(a.a1 - a.a0) > 180 ? 1 : 0} 0 ${X(c[0] + a.r * Math.cos(t1))} ${Y(c[1] + a.r * Math.sin(t1))}"/>`;
    }
    if (curvas.length) {
      o += `<clipPath id="${id}c"><rect x="${pad - 6}" y="${pad - 6}" width="${r2(WW - 2 * pad + 12)}" height="${r2(H - 2 * pad + 12)}"/></clipPath>`;
      const alto = maxy - miny;
      for (const c of curvas) {
        let d = '', abierto = false;
        for (const p of c.pts) {
          if (!isFinite(p[1]) || p[1] > maxy + alto || p[1] < miny - alto) { abierto = false; continue; }
          d += (abierto ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1]); abierto = true;
        }
        o += `<path class="fg-curva${c.fn.dash ? ' fg-dash' : ''}" fill="none" clip-path="url(#${id}c)" d="${d}"/>`;
      }
    }
    // Rótulo al costado de un tramo, del lado opuesto al centro de la figura.
    const rotuloLado = (x1, y1, x2, y2, t, extra) => {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      let nx = -(y2 - y1), ny = x2 - x1; const L = Math.hypot(nx, ny) || 1; nx /= L; ny /= L;
      const cx = X(cen[0]), cy = Y(cen[1]);
      const lado = (mx + nx - cx) ** 2 + (my + ny - cy) ** 2 >= (mx - nx - cx) ** 2 + (my - ny - cy) ** 2 ? 1 : -1;
      const off = (extra || 11) + Math.abs(nx) * String(t).length * 2.6;
      return tx(mx + nx * off * lado, my + ny * off * lado, t, { cls: 'fg-med' });
    };
    for (const sg of f.seg || []) {
      const a = P[sg[0]], b = P[sg[1]], st = sg[2] || '';
      const x1 = X(a[0]), y1 = Y(a[1]), x2 = X(b[0]), y2 = Y(b[1]);
      const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      const cls = 'fg-ln' + (st === 'dash' ? ' fg-dash' : '') + (st === 'bold' ? ' fg-grueso' : '') + (st === 'accent' ? ' fg-ac' : '');
      if (st === 'arrow') o += flecha(x1, y1, x2, y2, 'fg-ln');
      else if (st === 'force') {
        // Fuerza o vector destacado: flecha roja más gruesa; el rótulo opcional va junto a la punta.
        o += flecha(x1, y1, x2, y2, 'fg-ln fg-fuerza', 'fg-punta-f');
        if (sg[3]) o += tx(x2 + ux * (9 + String(sg[3]).length * 2.4) - uy * 9, y2 + uy * 11 + ux * 9, sg[3], { cls: 'fg-med fg-f-rot' });
      } else if (st === 'spring') {
        // Resorte: tramos rectos en los extremos y zigzag en el medio.
        const lead = Math.min(10, L * 0.15), n = Math.max(6, Math.round((L - 2 * lead) / 7)), amp = 6;
        let d = `M${r2(x1)} ${r2(y1)} L${r2(x1 + ux * lead)} ${r2(y1 + uy * lead)}`;
        for (let i = 1; i <= n; i++) {
          const t = lead + (L - 2 * lead) * (i - 0.5) / n, s = i % 2 ? 1 : -1;
          d += ` L${r2(x1 + ux * t - uy * amp * s)} ${r2(y1 + uy * t + ux * amp * s)}`;
        }
        d += ` L${r2(x2 - ux * lead)} ${r2(y2 - uy * lead)} L${r2(x2)} ${r2(y2)}`;
        o += `<path class="fg-ln" fill="none" d="${d}"/>`;
      } else if (st === 'ground') {
        // Piso, pared o techo: línea gruesa con rayitas a la derecha del recorrido A → B.
        const nx = -uy, ny = ux;
        o += `<line class="fg-ln fg-grueso" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
        for (let t = 4; t <= L - 2; t += 8) {
          const px = x1 + ux * t, py = y1 + uy * t;
          o += `<line class="fg-ln fg-fino" x1="${r2(px)}" y1="${r2(py)}" x2="${r2(px + nx * 7 - ux * 5)}" y2="${r2(py + ny * 7 - uy * 5)}"/>`;
        }
      } else o += `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }
    // Elementos de circuito sobre un tramo: [A, B, tipo, rótulo]. Tipos: w (cable), R (resistencia),
    // bat (fuente; la placa larga, positiva, mira hacia B), C (condensador), A (amperímetro),
    // V (voltímetro), L (foco), S (interruptor abierto).
    for (const el of f.el || []) {
      const a = P[el[0]], b = P[el[1]], k = el[2] || 'w';
      const x1 = X(a[0]), y1 = Y(a[1]), x2 = X(b[0]), y2 = Y(b[1]);
      const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const h = { R: 15, bat: 4, C: 4, A: 10, V: 10, L: 9, S: 12, w: 0 }[k] || 0;
      const P1 = [mx - ux * h, my - uy * h], P2 = [mx + ux * h, my + uy * h];
      const linea = (p, q, c) => `<line class="${c || 'fg-ln'}" x1="${r2(p[0])}" y1="${r2(p[1])}" x2="${r2(q[0])}" y2="${r2(q[1])}"/>`;
      if (k === 'w' || !h) { o += linea([x1, y1], [x2, y2]); if (el[3]) o += rotuloLado(x1, y1, x2, y2, el[3]); continue; }
      o += linea([x1, y1], P1) + linea(P2, [x2, y2]);
      const en = (t, s) => [mx + ux * t + nx * s, my + uy * t + ny * s];
      if (k === 'R') {
        let d = `M${r2(P1[0])} ${r2(P1[1])}`;
        for (let i = 1; i <= 6; i++) { const p = en(-h + (2 * h) * (i - 0.5) / 6, i % 2 ? 5 : -5); d += ` L${r2(p[0])} ${r2(p[1])}`; }
        o += `<path class="fg-ln" fill="none" d="${d} L${r2(P2[0])} ${r2(P2[1])}"/>`;
      } else if (k === 'bat') {
        o += linea(en(-4, -6), en(-4, 6), 'fg-ln fg-grueso') + linea(en(4, -12), en(4, 12));
      } else if (k === 'C') {
        o += linea(en(-4, -10), en(-4, 10), 'fg-ln fg-grueso') + linea(en(4, -10), en(4, 10), 'fg-ln fg-grueso');
      } else if (k === 'A' || k === 'V') {
        o += `<circle class="fg-caja" cx="${r2(mx)}" cy="${r2(my)}" r="10"/>` + tx(mx, my + 0.5, k, { cls: 'fg-med fg-medidor', up: 1 });
      } else if (k === 'L') {
        o += `<circle class="fg-caja" cx="${r2(mx)}" cy="${r2(my)}" r="9"/>` + linea(en(-6.4, -6.4), en(6.4, 6.4)) + linea(en(-6.4, 6.4), en(6.4, -6.4));
      } else if (k === 'S') {
        const q = en(h - 2, 9);
        o += linea(P1, q) + `<circle class="fg-caja" cx="${r2(P1[0])}" cy="${r2(P1[1])}" r="2.4"/><circle class="fg-caja" cx="${r2(P2[0])}" cy="${r2(P2[1])}" r="2.4"/>`;
      }
      if (el[3]) o += rotuloLado(x1, y1, x2, y2, el[3], { R: 15, bat: 18, C: 17, A: 19, V: 19, L: 18, S: 17 }[k]);
    }
    for (const t of f.tick || []) {
      const a = P[t[0]], b = P[t[1]], n = t[2] || 1;
      const ax_ = X(a[0]), ay = Y(a[1]), bx = X(b[0]), by = Y(b[1]);
      const L = Math.hypot(bx - ax_, by - ay) || 1, ux = (bx - ax_) / L, uy = (by - ay) / L;
      for (let i = 0; i < n; i++) {
        const d = (i - (n - 1) / 2) * 4, mx = (ax_ + bx) / 2 + ux * d, my = (ay + by) / 2 + uy * d;
        o += `<line class="fg-ln" x1="${r2(mx - uy * 5)}" y1="${r2(my + ux * 5)}" x2="${r2(mx + uy * 5)}" y2="${r2(my - ux * 5)}"/>`;
      }
    }
    for (const a of f.ang || []) {
      const v = P[a.v], p1 = P[a.a], p2 = P[a.b];
      let t1 = Math.atan2(p1[1] - v[1], p1[0] - v[0]), t2 = Math.atan2(p2[1] - v[1], p2[0] - v[0]);
      let d = t2 - t1; while (d < 0) d += TAU; while (d >= TAU) d -= TAU;
      if (d > Math.PI && !a.reflex) { const t = t1; t1 = t2; t2 = t; d = TAU - d; }
      const vx = X(v[0]), vy = Y(v[1]), tm = t1 + d / 2;
      if (a.right) {
        const q = 9, u1 = [Math.cos(t1), Math.sin(t1)], u2 = [Math.cos(t2), Math.sin(t2)];
        o += `<path class="fg-ln fg-fino" fill="none" d="M${r2(vx + q * u1[0])} ${r2(vy - q * u1[1])} L${r2(vx + q * (u1[0] + u2[0]))} ${r2(vy - q * (u1[1] + u2[1]))} L${r2(vx + q * u2[0])} ${r2(vy - q * u2[1])}"/>`;
        if (a.t) o += tx(vx + 22 * Math.cos(tm), vy - 22 * Math.sin(tm), a.t, { cls: 'fg-ang' });
      } else {
        const R = a.r || (d < 0.45 ? 34 : d < 0.9 ? 24 : 17);
        o += `<path class="fg-arco" fill="none" d="M${r2(vx + R * Math.cos(t1))} ${r2(vy - R * Math.sin(t1))} A${R} ${R} 0 ${d > Math.PI ? 1 : 0} 0 ${r2(vx + R * Math.cos(t2))} ${r2(vy - R * Math.sin(t2))}"/>`;
        if (a.t) { const RL = R + 9 + String(a.t).length * 2.2; o += tx(vx + RL * Math.cos(tm), vy - RL * Math.sin(tm), a.t, { cls: 'fg-ang' }); }
      }
    }
    for (const k of f.dots || []) o += `<circle class="fg-pt" cx="${X(P[k][0])}" cy="${Y(P[k][1])}" r="2.8"/>`;
    for (const l of f.len || []) {
      const a = P[l[0]], b = P[l[1]];
      const mx = (X(a[0]) + X(b[0])) / 2, my = (Y(a[1]) + Y(b[1])) / 2;
      let nx = -(Y(b[1]) - Y(a[1])), ny = X(b[0]) - X(a[0]); const L = Math.hypot(nx, ny) || 1; nx /= L; ny /= L;
      const cx = X(cen[0]), cy = Y(cen[1]);
      const lado = (mx + nx - cx) * (mx + nx - cx) + (my + ny - cy) * (my + ny - cy) >= (mx - nx - cx) * (mx - nx - cx) + (my - ny - cy) * (my - ny - cy) ? 1 : -1;
      const off = 11 + Math.abs(nx) * String(l[2]).length * 2.4;
      o += tx(mx + nx * off * lado, my + ny * off * lado, l[2], { cls: 'fg-med' });
    }
    // Rótulos de los puntos: se alejan de los segmentos que llegan al punto.
    const vecinos = {};
    for (const sg of [...(f.seg || []), ...(f.el || [])]) { (vecinos[sg[0]] = vecinos[sg[0]] || []).push(sg[1]); (vecinos[sg[1]] = vecinos[sg[1]] || []).push(sg[0]); }
    const DIR = { N: [0, 1], S: [0, -1], E: [1, 0], O: [-1, 0], W: [-1, 0], NE: [.7, .7], NO: [-.7, .7], NW: [-.7, .7], SE: [.7, -.7], SO: [-.7, -.7], SW: [-.7, -.7] };
    for (const k of vis) {
      const rot = f.lab && f.lab[k] != null ? f.lab[k] : (f.nolab === true ? '' : k);
      if (rot === '' || (Array.isArray(f.nolab) && f.nolab.includes(k) && !(f.lab && f.lab[k]))) continue;
      const p = P[k]; let dx = 0, dy = 0;
      const pos = f.labpos && f.labpos[k] && DIR[String(f.labpos[k]).toUpperCase()];
      if (pos) { dx = pos[0]; dy = pos[1]; }
      else {
        for (const q of vecinos[k] || []) { const L = dist(p, P[q]) || 1; dx -= (P[q][0] - p[0]) / L; dy -= (P[q][1] - p[1]) / L; }
        if (Math.hypot(dx, dy) < 0.3) {
          const q = (vecinos[k] || [])[0];
          if (q) { const L = dist(p, P[q]) || 1; dx = -(P[q][1] - p[1]) / L; dy = (P[q][0] - p[0]) / L; if (dy < 0 || (dy === 0 && dx > 0)) { dx = -dx; dy = -dy; } if (ax) { dx = Math.abs(dx) || 0.7; dy = Math.abs(dy) || 0.7; } }
          else { dx = p[0] - cen[0]; dy = p[1] - cen[1]; if (Math.hypot(dx, dy) < 1e-9) { dx = 0.7; dy = 0.7; } }
        }
        const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      }
      const off = 12 + Math.abs(dx) * String(rot).length * 2.6;
      o += tx(X(p[0]) + dx * off, Y(p[1]) - dy * off, rot, { cls: 'fg-rot' });
    }
    for (const t of f.txt || []) o += tx(X(t.at[0]), Y(t.at[1]), t.t, { cls: 'fg-med' });
    return marco(WW, H, o, f);
  }
  function flecha(x1, y1, x2, y2, cls, punta) {
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, a = punta ? 9 : 7, b = punta ? 4 : 3.2;
    const bx = x2 - ux * a, by = y2 - uy * a;
    return `<line class="${cls}" x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(bx)}" y2="${r2(by)}"/><polygon class="${punta || 'fg-punta'}" points="${r2(x2)},${r2(y2)} ${r2(bx - uy * b)},${r2(by + ux * b)} ${r2(bx + uy * b)},${r2(by - ux * b)}"/>`;
  }

  // ───────────────────────── venn ─────────────────────────
  function venn(f) {
    const sets = f.sets || [], n = sets.length, vals = f.vals || {};
    const id = 'v' + (++uid);
    const W = 320, H = n === 3 ? 252 : 210;
    const C = n === 3 ? [[118, 94, 66], [202, 94, 66], [160, 162, 66]] : [[124, 106, 68], [196, 106, 68]];
    const POS = n === 3
      ? { '100': [90, 80], '010': [230, 80], '001': [160, 196], '110': [160, 66], '101': [118, 142], '011': [202, 142], '111': [160, 116], '000': [288, 234] }
      : { '10': [90, 106], '01': [230, 106], '11': [160, 106], '00': [288, 192] };
    const NOM = n === 3 ? [[56, 30], [264, 30], [226, 226]] : [[66, 34], [254, 34]];
    const clave = (bits) => bits === '0'.repeat(n) ? 'out' : sets.filter((_, i) => bits[i] === '1').map((s) => String(s)[0]).join('');
    const clavePos = (bits) => [...bits].map((b, i) => (b === '1' ? i + 1 : '')).join('');
    const valor = (bits) => { const k = clave(bits); return vals[k] != null ? vals[k] : vals[clavePos(bits)]; };
    let defs = '', o = '';
    C.forEach((c, i) => { defs += `<clipPath id="${id}k${i}"><circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/></clipPath>`; });
    const sombras = (f.shade || []).map(String);
    Object.keys(POS).forEach((bits, j) => {
      const k = clave(bits);
      if (!sombras.includes(k) && !sombras.includes(clavePos(bits))) return;
      const dentro = [...bits].map((b, i) => (b === '1' ? i : -1)).filter((i) => i >= 0);
      const fuera = [...bits].map((b, i) => (b === '0' ? i : -1)).filter((i) => i >= 0);
      defs += `<mask id="${id}m${j}"><rect width="${W}" height="${H}" fill="#fff"/>${fuera.map((i) => `<circle cx="${C[i][0]}" cy="${C[i][1]}" r="${C[i][2]}" fill="#000"/>`).join('')}</mask>`;
      let r = `<rect class="fg-shade" width="${W}" height="${H}" mask="url(#${id}m${j})"/>`;
      for (const i of dentro) r = `<g clip-path="url(#${id}k${i})">${r}</g>`;
      o += r;
    });
    o += `<rect class="fg-ln" fill="none" x="4" y="4" width="${W - 8}" height="${H - 8}" rx="6"/>`;
    if (f.U !== false) o += tx(18, 20, f.U || 'U', { a: 'start', cls: 'fg-rot' });
    C.forEach((c, i) => { o += `<circle class="fg-ln fg-c${i + 1}s" fill="none" cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>` + tx(NOM[i][0], NOM[i][1], sets[i], { cls: 'fg-rot' }); });
    for (const bits in POS) { const v = valor(bits); if (v != null && v !== '') o += tx(POS[bits][0], POS[bits][1], v, { cls: 'fg-med' }); }
    return marco(W, H, `<defs>${defs}</defs>` + o, f);
  }

  // ───────────────────────── numline ─────────────────────────
  function numline(f) {
    const W = 320, H = 62, pad = 24, y = 30;
    const X = (v) => r2(pad + (v - f.min) * (W - 2 * pad) / (f.max - f.min));
    let o = flecha(W - 30, y, W - 4, y, 'fg-ln') + flecha(30, y, 4, y, 'fg-ln') + `<line class="fg-ln" x1="10" y1="${y}" x2="${W - 10}" y2="${y}"/>`;
    const paso = f.step || (f.max - f.min <= 14 ? 1 : pasoBonito(f.max - f.min, 10));
    for (let k = Math.ceil(f.min / paso); k * paso <= f.max + 1e-9; k++) {
      const v = k * paso;
      o += `<line class="fg-ln fg-fino" x1="${X(v)}" y1="${y - 4}" x2="${X(v)}" y2="${y + 4}"/>` + tx(X(v), y + 16, numTxt(v), { cls: 'fg-num' });
    }
    const lim = (v) => (v === 'inf' || v === '+inf' ? f.max + 99 : v === '-inf' ? f.min - 99 : v);
    for (const it of f.ints || []) {
      const a = lim(it.a), b = lim(it.b);
      const xa = a < f.min ? 6 : X(a), xb = b > f.max ? W - 6 : X(b);
      o += `<line class="fg-inter" x1="${xa}" y1="${y}" x2="${xb}" y2="${y}"/>`;
    }
    for (const m of f.marks || []) {
      o += `<circle class="${m.open ? 'fg-abierto' : 'fg-cerrado'}" cx="${X(m.x)}" cy="${y}" r="4.6"/>`;
      if (m.lab) o += tx(X(m.x), y - 14, m.lab, { cls: 'fg-med' });
    }
    return marco(W, H, o, f);
  }

  // ───────────────────────── gráficos estadísticos ─────────────────────────
  function ejes(f, maxv, W, H, L, B, T) {
    const paso = pasoBonito(maxv, 5), tope = Math.ceil(maxv / paso - 1e-9) * paso;
    const Yv = (v) => r2(H - B - v * (H - B - T) / tope);
    let o = '';
    for (let v = 0; v <= tope + 1e-9; v += paso) o += `<line class="fg-grid" x1="${L}" y1="${Yv(v)}" x2="${W - 8}" y2="${Yv(v)}"/>` + tx(L - 6, Yv(v), numTxt(v), { a: 'end', cls: 'fg-num' });
    o += `<line class="fg-ln" x1="${L}" y1="${T - 6}" x2="${L}" y2="${H - B}"/><line class="fg-ln" x1="${L}" y1="${H - B}" x2="${W - 8}" y2="${H - B}"/>`;
    if (f.ylabel) o += `<text class="fg-tx fg-num" text-anchor="middle" transform="translate(11 ${r2((H - B + T) / 2)}) rotate(-90)">${esc(f.ylabel)}</text>`;
    if (f.xlabel) o += tx((L + W - 8) / 2, H - 8, f.xlabel, { cls: 'fg-num' });
    return { o, Yv };
  }
  function bar(f) {
    const W = 320, H = 224, L = f.ylabel ? 46 : 34, B = f.xlabel ? 44 : 30, T = 20, n = f.cats.length;
    const e = ejes(f, Math.max(...f.vals, 1), W, H, L, B, T); let o = e.o;
    const paso = (W - 8 - L) / n, bw = Math.min(paso * 0.62, 46);
    f.cats.forEach((c, i) => {
      const x = L + paso * (i + 0.5), y = e.Yv(f.vals[i]);
      o += `<rect class="fg-barra" x="${r2(x - bw / 2)}" y="${y}" width="${r2(bw)}" height="${r2(H - B - y)}" rx="2"/>` + tx(x, y - 8, numTxt(f.vals[i]), { cls: 'fg-med' }) + tx(x, H - B + 12, c, { cls: 'fg-num', fs: n > 7 ? 9 : null });
    });
    return marco(W, H, o, f);
  }
  function hist(f) {
    const W = 320, H = 224, L = f.ylabel ? 46 : 34, B = f.xlabel ? 44 : 30, T = 20, n = f.bins.length;
    const e = ejes(f, Math.max(...f.vals, 1), W, H, L, B, T); let o = e.o;
    const paso = (W - 20 - L) / n;
    f.bins.forEach((b, i) => {
      const x = L + 6 + paso * i, y = e.Yv(f.vals[i]);
      o += `<rect class="fg-barra fg-hist" x="${r2(x)}" y="${y}" width="${r2(paso)}" height="${r2(H - B - y)}"/>` + tx(x + paso / 2, y - 8, numTxt(f.vals[i]), { cls: 'fg-med' }) + tx(x, H - B + 12, numTxt(b[0]), { cls: 'fg-num' });
      if (i === n - 1) o += tx(x + paso, H - B + 12, numTxt(b[1]), { cls: 'fg-num' });
    });
    return marco(W, H, o, f);
  }
  function line(f) {
    const W = 320, H = 224, L = f.ylabel ? 46 : 34, B = f.xlabel ? 44 : 30, T = 20, n = f.xs.length;
    const e = ejes(f, Math.max(...f.ys, 1), W, H, L, B, T); let o = e.o, d = '';
    const paso = (W - 8 - L) / n;
    f.xs.forEach((c, i) => { const x = r2(L + paso * (i + 0.5)), y = e.Yv(f.ys[i]); d += (i ? 'L' : 'M') + x + ' ' + y; });
    o += `<path class="fg-curva" fill="none" d="${d}"/>`;
    f.xs.forEach((c, i) => {
      const x = L + paso * (i + 0.5), y = e.Yv(f.ys[i]);
      o += `<circle class="fg-pt fg-pt-ac" cx="${r2(x)}" cy="${y}" r="3.4"/>` + tx(x, y - 11, numTxt(f.ys[i]), { cls: 'fg-med' }) + tx(x, H - B + 12, c, { cls: 'fg-num' });
    });
    return marco(W, H, o, f);
  }
  function pie(f) {
    const W = 320, n = f.cats.length, cx = 160, cy = 104, R = 92;
    const tot = f.vals.reduce((a, b) => a + b, 0) || 1;
    const filas = Math.ceil(n / 2), H = 208 + filas * 19;
    let o = '', a0 = -Math.PI / 2;
    f.vals.forEach((v, i) => {
      const a1 = a0 + v / tot * TAU, am = (a0 + a1) / 2;
      const p = (a, r) => r2(cx + r * Math.cos(a)) + ' ' + r2(cy + r * Math.sin(a));
      o += n === 1 ? `<circle class="fg-c${i % 6 + 1}" cx="${cx}" cy="${cy}" r="${R}"/>` : `<path class="fg-c${i % 6 + 1} fg-sector" d="M${cx} ${cy} L${p(a0, R)} A${R} ${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1, R)} Z"/>`;
      if (v / tot >= 0.055) o += tx(cx + R * 0.64 * Math.cos(am), cy + R * 0.64 * Math.sin(am), numTxt(v) + (f.unit || ''), { cls: 'fg-ensector' });
      const col = i % 2, fil = Math.floor(i / 2), lx = 22 + col * 150, ly = 216 + fil * 19;
      o += `<rect class="fg-c${i % 6 + 1}" x="${lx}" y="${ly - 6}" width="12" height="12" rx="2"/>` + tx(lx + 18, ly, f.cats[i] + (v / tot < 0.055 ? ' (' + numTxt(v) + (f.unit || '') + ')' : ''), { a: 'start', cls: 'fg-num' });
      a0 = a1;
    });
    return marco(W, H, o, f);
  }

  // ───────────────────────── seq ─────────────────────────
  function seq(f) {
    const it = f.items || [], n = it.length, paso = Math.max(46, Math.min(64, 12 + Math.max(...it.map((s) => String(s).length)) * 9 + 22));
    const ops = f.ops || [], W = Math.max(n * paso + 16, 120), H = 46 + ops.length * 32;
    let o = '', xs = it.map((_, i) => 8 + paso * (i + 0.5));
    it.forEach((s, i) => {
      const q = String(s).trim() === '?';
      o += `<rect class="${q ? 'fg-caja fg-caja-q' : 'fg-caja'}" x="${r2(xs[i] - paso / 2 + 5)}" y="6" width="${paso - 10}" height="30" rx="6"/>` + tx(xs[i], 21, s, { cls: 'fg-med' + (q ? ' fg-q' : '') });
    });
    ops.forEach((fila, l) => {
      const y0 = 38 + l * 32, nx = [];
      fila.forEach((t, i) => {
        if (i + 1 >= xs.length) return;
        const a = xs[i], b = xs[i + 1], m = (a + b) / 2; nx.push(m);
        o += `<path class="fg-arco" fill="none" d="M${r2(a + 4)} ${y0} Q${r2(m)} ${y0 + 20} ${r2(b - 4)} ${y0}"/>` + tx(m, y0 + 21, t, { cls: 'fg-op' });
      });
      xs = nx;
    });
    return marco(W, H, o, f, 'fig-ancha');
  }

  // ───────────────────────── clock ─────────────────────────
  function clock(f) {
    const W = 180, c = 90, R = 80; let o = `<circle class="fg-ln fg-fill" cx="${c}" cy="${c}" r="${R}"/>`;
    for (let i = 0; i < 60; i++) {
      const a = i * 6 * Math.PI / 180, r1 = i % 5 ? R - 4 : R - 9;
      o += `<line class="fg-ln${i % 5 ? ' fg-fino' : ''}" x1="${r2(c + r1 * Math.sin(a))}" y1="${r2(c - r1 * Math.cos(a))}" x2="${r2(c + R * Math.sin(a))}" y2="${r2(c - R * Math.cos(a))}"/>`;
    }
    for (let h = 1; h <= 12; h++) { const a = h * 30 * Math.PI / 180; o += tx(c + (R - 20) * Math.sin(a), c - (R - 20) * Math.cos(a), h, { cls: 'fg-num', fs: 12 }); }
    const ah = ((f.h % 12) + f.m / 60) * 30 * Math.PI / 180, am = f.m * 6 * Math.PI / 180;
    o += `<line class="fg-ln fg-grueso" x1="${c}" y1="${c}" x2="${r2(c + 42 * Math.sin(ah))}" y2="${r2(c - 42 * Math.cos(ah))}"/>`;
    o += `<line class="fg-ln fg-ac" stroke-width="2" x1="${c}" y1="${c}" x2="${r2(c + 62 * Math.sin(am))}" y2="${r2(c - 62 * Math.cos(am))}"/><circle class="fg-pt" cx="${c}" cy="${c}" r="3.4"/>`;
    return marco(W, W, o, f);
  }

  // ───────────────────────── esquemas (HTML) ─────────────────────────
  function nodo(k) {
    if (typeof k === 'string') return `<li>${esc(k)}</li>`;
    return `<li><span class="mp-sub">${esc(k.t)}</span>${k.kids && k.kids.length ? `<ul>${k.kids.map(nodo).join('')}</ul>` : ''}</li>`;
  }
  function mapa(f) {
    const kids = (f.kids || []).map((k) => typeof k === 'string'
      ? `<div class="mp-rama"><div class="mp-t">${esc(k)}</div></div>`
      : `<div class="mp-rama"><div class="mp-t">${esc(k.t)}</div>${k.kids && k.kids.length ? `<ul>${k.kids.map(nodo).join('')}</ul>` : ''}</div>`).join('');
    return `<figure class="fig esquema"><div class="mp-raiz">${esc(f.root)}</div><div class="mp-ramas">${kids}</div>${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ''}</figure>`;
  }
  function flujo(f) {
    const it = f.items || [], notas = f.notes || [];
    let o = '';
    it.forEach((t, i) => {
      o += `<div class="fl-caja">${esc(t)}</div>`;
      if (i < it.length - 1) o += `<div class="fl-flecha"><span>${esc(notas[i] || '')}</span><svg viewBox="0 0 40 12" width="40" height="12" aria-hidden="true"><line class="fg-ln" x1="0" y1="6" x2="32" y2="6"/><polygon class="fg-punta" points="40,6 31,2 31,10"/></svg></div>`;
    });
    return `<figure class="fig esquema"><div class="fl-fila">${o}</div>${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ''}</figure>`;
  }
  function tiempo(f) {
    return `<figure class="fig esquema"><ol class="tm">${(f.items || []).map((x) => `<li><span class="tm-y">${esc(x.y)}</span><span class="tm-t">${esc(x.t)}</span></li>`).join('')}</ol>${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ''}</figure>`;
  }

  const TIPOS = { geo, venn, numline, bar, pie, hist, line, seq, clock, mapa, flujo, tiempo };
  function render(spec) {
    try {
      const f = typeof spec === 'string' ? JSON.parse(spec) : spec;
      const fn = TIPOS[f.t];
      return fn ? fn(f) : '';
    } catch (e) {
      return '<figure class="fig fig-error">No se pudo dibujar la figura.</figure>';
    }
  }
  window.DocenteFig = { render };
})();
