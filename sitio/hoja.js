/* DOCENTE UNCP — hoja para resolver a mano: un lienzo cuadriculado bajo cada problema,
   con plumones de colores, borrador, deshacer y más espacio. Los trazos se guardan en memoria
   por ejercicio (como vectores), así sobreviven cuando la página se vuelve a dibujar. */
(function () {
  'use strict';
  const TOKEN = { azul: '--azul', rojo: '--rojo', tinta: '--tinta', verde: '--verde' };
  const NOMBRE = { azul: 'azul', rojo: 'rojo', tinta: 'negro', verde: 'verde' };
  const H = { tool: { color: 'azul', grosor: 2.600, borrador: false }, datos: {} };
  const dato = (id) => H.datos[id] || (H.datos[id] = { alto: window.innerWidth >= 980 ? 470 : 320, ancho: 0, trazos: [] });
  const colorDe = (n) => getComputedStyle(document.documentElement).getPropertyValue(TOKEN[n] || '--tinta').trim() || '#16223d';

  function pintarTrazo(ctx, t, k) {
    const p = t.pts; if (!p.length) return;
    ctx.globalCompositeOperation = t.b ? 'destination-out' : 'source-over';
    ctx.strokeStyle = ctx.fillStyle = t.b ? '#000' : colorDe(t.c);
    ctx.lineWidth = t.w * k; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (p.length === 1) { ctx.beginPath(); ctx.arc(p[0][0] * k, p[0][1] * k, t.w * k / 2, 0, Math.PI * 2); ctx.fill(); return; }
    ctx.beginPath(); ctx.moveTo(p[0][0] * k, p[0][1] * k);
    for (let i = 1; i < p.length - 1; i++) ctx.quadraticCurveTo(p[i][0] * k, p[i][1] * k, (p[i][0] + p[i + 1][0]) / 2 * k, (p[i][1] + p[i + 1][1]) / 2 * k);
    ctx.lineTo(p[p.length - 1][0] * k, p[p.length - 1][1] * k); ctx.stroke();
  }
  function dibujar(cv) {
    const d = dato(cv.dataset.hoja), ctx = cv.getContext('2d'), dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cv._w, d.alto);
    const k = d.ancho ? cv._w / d.ancho : 1;
    for (const t of d.trazos) pintarTrazo(ctx, t, k);
    ctx.globalCompositeOperation = 'source-over';
    const caja = cv.closest('.hoja'); if (caja) caja.classList.toggle('con-trazos', d.trazos.length > 0);
  }
  function ajustar(cv) {
    const d = dato(cv.dataset.hoja), w = cv.parentElement.clientWidth, dpr = window.devicePixelRatio || 1;
    if (!w) return;
    cv.style.height = d.alto + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(d.alto * dpr); cv._w = w;
    dibujar(cv);
  }
  function preparar(cv) {
    if (cv._listo) return; cv._listo = true;
    let act = null;
    const punto = (ev) => { const r = cv.getBoundingClientRect(), d = dato(cv.dataset.hoja), k = d.ancho ? d.ancho / cv._w : 1; return [(ev.clientX - r.left) * k, (ev.clientY - r.top) * k]; };
    cv.addEventListener('pointerdown', (ev) => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      // En tablet con lápiz: el lápiz escribe y el dedo queda libre para desplazar la página.
      if (ev.pointerType === 'pen' && !H.lapiz && !H.dedo) { H.lapiz = true; document.querySelectorAll('.hoja').forEach((h) => { h.classList.add('solo-lapiz'); const b = h.querySelector('.hoja-dedo'); if (b) b.hidden = false; }); }
      if (H.lapiz && ev.pointerType === 'touch') return;
      ev.preventDefault();
      const d = dato(cv.dataset.hoja); if (!d.ancho) d.ancho = cv._w;
      try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* sin captura */ }
      act = { c: H.tool.color, w: H.tool.borrador ? 22 : H.tool.grosor, b: H.tool.borrador, pts: [punto(ev)] };
      d.trazos.push(act); dibujar(cv);
    });
    cv.addEventListener('pointermove', (ev) => {
      if (!act) return; ev.preventDefault();
      const evs = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev];
      for (const e of (evs.length ? evs : [ev])) act.pts.push(punto(e));
      dibujar(cv);
    });
    const fin = () => { act = null; };
    cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin); cv.addEventListener('lostpointercapture', fin);
    ajustar(cv);
  }
  function montar(raiz) { (raiz || document).querySelectorAll('canvas.hoja-lienzo').forEach(preparar); }
  let tRe = 0;
  window.addEventListener('resize', () => { clearTimeout(tRe); tRe = setTimeout(() => document.querySelectorAll('canvas.hoja-lienzo').forEach(ajustar), 150); });

  const ICO_PLUMON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="pl-cuerpo" d="M8.500 15.500 17 7l-3-3-8.500 8.500z"/><path class="pl-punta" d="m5.500 12.500 3 3L4 20z"/><path class="pl-tapa" d="m14 4 3 3 2-2-3-3z"/></svg>';
  function html(id) {
    const t = H.tool, d = dato(id);
    return `<div class="hoja${d.trazos.length ? ' con-trazos' : ''}${H.lapiz ? ' solo-lapiz' : ''}" data-hoja-caja="${id}">
      <div class="hoja-papel"><canvas class="hoja-lienzo" data-hoja="${id}" aria-label="Hoja para resolver a mano"></canvas><span class="hoja-guia">Resuelve aquí: escribe con el dedo, el lápiz o el mouse</span></div>
      <div class="hoja-barra" role="toolbar" aria-label="Plumones y borrador">
        <span class="hoja-grupo">${Object.keys(TOKEN).map((c) => `<button class="plumon pl-${c}${!t.borrador && t.color === c ? ' on' : ''}" data-acc="hoja-color" data-c="${c}" aria-label="Plumón ${NOMBRE[c]}" aria-pressed="${!t.borrador && t.color === c}">${ICO_PLUMON}</button>`).join('')}</span>
        <span class="hoja-grupo">${[[1.600, 'fino'], [2.600, 'medio'], [4.500, 'grueso']].map(([g, n]) => `<button class="grosor${t.grosor === g ? ' on' : ''}" data-acc="hoja-grosor" data-g="${g}" aria-label="Trazo ${n}" aria-pressed="${t.grosor === g}"><i style="width:${g * 2.400}px;height:${g * 2.400}px"></i></button>`).join('')}</span>
        <button class="hoja-btn hoja-borrador${t.borrador ? ' on' : ''}" data-acc="hoja-borrador" aria-pressed="${t.borrador}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15.500 12.500 7l5 5L11 18.500H7z"/><path d="M9.500 10 14.500 15M11 18.500h9"/></svg>Borrador</button>
        <button class="hoja-btn" data-acc="hoja-deshacer">Deshacer</button>
        <button class="hoja-btn" data-acc="hoja-limpiar">Limpiar</button>
        <button class="hoja-btn" data-acc="hoja-mas">Más espacio</button>
        <button class="hoja-btn hoja-dedo" data-acc="hoja-dedo"${H.lapiz || H.dedo ? '' : ' hidden'}>${H.lapiz ? 'Escribir también con el dedo' : 'Solo con el lápiz'}</button>
      </div></div>`;
  }
  // Acciones de la barra. Devuelve true si la manejó.
  function accion(acc, b) {
    const caja = b.closest('.hoja'); if (!caja) return false;
    const cv = caja.querySelector('canvas'), d = dato(caja.dataset.hojaCaja);
    if (acc === 'hoja-color') { H.tool.color = b.dataset.c; H.tool.borrador = false; }
    else if (acc === 'hoja-grosor') { H.tool.grosor = +b.dataset.g; H.tool.borrador = false; }
    else if (acc === 'hoja-borrador') H.tool.borrador = !H.tool.borrador;
    else if (acc === 'hoja-deshacer') { d.trazos.pop(); dibujar(cv); return true; }
    else if (acc === 'hoja-limpiar') { d.trazos = []; dibujar(cv); return true; }
    else if (acc === 'hoja-mas') { d.alto = Math.min(d.alto + 220, 1400); ajustar(cv); return true; }
    else if (acc === 'hoja-dedo') {
      H.lapiz = !H.lapiz; H.dedo = !H.lapiz;
      document.querySelectorAll('.hoja').forEach((h) => { h.classList.toggle('solo-lapiz', H.lapiz); const x = h.querySelector('.hoja-dedo'); if (x) x.textContent = H.lapiz ? 'Escribir también con el dedo' : 'Solo con el lápiz'; });
      return true;
    }
    else return false;
    document.querySelectorAll('.hoja').forEach((h) => {
      h.querySelectorAll('.plumon').forEach((x) => { const on = !H.tool.borrador && x.dataset.c === H.tool.color; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      h.querySelectorAll('.grosor').forEach((x) => { const on = +x.dataset.g === H.tool.grosor; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      const br = h.querySelector('.hoja-borrador'); br.classList.toggle('on', H.tool.borrador); br.setAttribute('aria-pressed', H.tool.borrador);
      h.classList.toggle('borrando', H.tool.borrador);
    });
    return true;
  }
  function olvidar(id) { delete H.datos[id]; }
  window.DocenteHoja = { html, montar, accion, olvidar };
})();
