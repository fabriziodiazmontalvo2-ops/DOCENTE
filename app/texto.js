/* DOCENTE UNCP — texto enriquecido: convierte el formato de contenido (ver contenido/FORMATO.md)
   en HTML. Todo el texto se escapa antes de aplicar el formato, así que también es seguro para
   mostrar respuestas que vienen de fuera (por ejemplo, del profe IA). */
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function mate(tex, display) {
    if (!window.katex) return `<code>${esc(tex)}</code>`;
    try { return window.katex.renderToString(tex, { displayMode: !!display, throwOnError: false, strict: false, output: 'html' }); }
    catch (e) { return `<code>${esc(tex)}</code>`; }
  }

  // Formato dentro de una línea o párrafo.
  function linea(t) {
    if (!t) return '';
    const guardado = [];
    let s = '', i = 0;
    t = String(t);
    while (i < t.length) {
      const c = t[i];
      if (c === '\\' && t[i + 1] === '$') { s += '\u0001'; i += 2; continue; }
      if (c === '$') {
        const doble = t[i + 1] === '$', ini = i + (doble ? 2 : 1);
        let j = ini, fin = -1;
        while (j < t.length) {
          j = t.indexOf(doble ? '$$' : '$', j);
          if (j < 0) break;
          if (t[j - 1] === '\\') { j++; continue; }
          fin = j; break;
        }
        if (fin < 0) { s += '$'; i++; continue; }
        guardado.push(mate(t.slice(ini, fin), doble));
        s += '\u0000' + (guardado.length - 1) + '\u0000';
        i = fin + (doble ? 2 : 1);
        continue;
      }
      s += c; i++;
    }
    s = esc(s)
      .replace(/\*\*([^*\n][^*]*?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[\s(¿¡«"'>])\*([^*\s][^*\n]*?)\*(?=[\s.,;:!?)»"']|$)/g, '$1<em>$2</em>')
      .replace(/==([^=\n]+?)==/g, '<mark>$1</mark>')
      .replace(/`([^`\n]+?)`/g, '<code>$1</code>')
      .replace(/\u0001/g, '$')
      .replace(/\n/g, '<br>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, k) => guardado[+k]);
  }

  function celdas(fila) {
    const out = []; let cur = '', enMate = false;
    for (let i = 0; i < fila.length; i++) {
      const c = fila[i];
      if (c === '$' && fila[i - 1] !== '\\') enMate = !enMate;
      if (c === '|' && !enMate) { out.push(cur); cur = ''; } else cur += c;
    }
    out.push(cur);
    if (out.length && !out[0].trim()) out.shift();
    if (out.length && !out[out.length - 1].trim()) out.pop();
    return out.map((x) => x.trim());
  }

  function limpiarSvg(s) {
    return s.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '').replace(/javascript:/gi, '');
  }

  const RECUADROS = [[/^\*\*Truco/i, 'truco'], [/^\*\*Ojo/i, 'ojo'], [/^\*\*(Recuerda|Importante|Nota)/i, 'recuerda'], [/^\*\*Ejemplo/i, 'ejemplo']];

  function rico(src) {
    if (!src) return '';
    const L = String(src).replace(/\r/g, '').split('\n');
    const out = []; let par = [], i = 0;
    const cerrar = () => { if (par.length) { out.push('<p>' + linea(par.join('\n')) + '</p>'); par = []; } };
    while (i < L.length) {
      const l = L[i], t = l.trim();
      if (!t) { cerrar(); i++; continue; }
      if (l.startsWith('@fig ')) { cerrar(); out.push(window.DocenteFig ? window.DocenteFig.render(l.slice(5)) : ''); i++; continue; }
      if (/^@svg\b/.test(l)) {
        cerrar(); const b = []; i++;
        while (i < L.length && !/^@endsvg\b/.test(L[i])) b.push(L[i++]);
        i++; out.push('<figure class="fig fig-svg">' + limpiarSvg(b.join('\n')) + '</figure>'); continue;
      }
      if (t.startsWith('$$')) {
        cerrar(); let b = t.slice(2), cerrado = false;
        const k = b.indexOf('$$');
        if (k >= 0) { b = b.slice(0, k); cerrado = true; }
        i++;
        while (!cerrado && i < L.length) {
          const k2 = L[i].indexOf('$$');
          if (k2 >= 0) { b += '\n' + L[i].slice(0, k2); cerrado = true; } else b += '\n' + L[i];
          i++;
        }
        out.push('<div class="mate-centro">' + mate(b, true) + '</div>'); continue;
      }
      if (t[0] === '|') {
        cerrar(); const filas = [];
        while (i < L.length && L[i].trim()[0] === '|') filas.push(L[i++].trim());
        const sep = filas.findIndex((f) => /^\|?:?-+:?(\|:?-+:?)*\|?$/.test(f.replace(/\s/g, '')));
        // Una cabecera con todas las celdas vacías no se dibuja (tablas sin títulos, como un cuadrado mágico).
        const cab = sep > 0 ? filas.slice(0, sep).filter((f) => celdas(f).some((c) => c.trim())) : [], cuerpo = sep >= 0 ? filas.slice(sep + 1) : filas;
        out.push('<div class="tabla-scroll"><table>' +
          (cab.length ? '<thead>' + cab.map((f) => '<tr>' + celdas(f).map((c) => '<th>' + linea(c) + '</th>').join('') + '</tr>').join('') + '</thead>' : '') +
          '<tbody>' + cuerpo.map((f) => '<tr>' + celdas(f).map((c) => '<td>' + linea(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
        continue;
      }
      if (/^>\s?/.test(l)) {
        cerrar(); const b = [];
        while (i < L.length && /^>\s?/.test(L[i])) b.push(L[i++].replace(/^>\s?/, ''));
        const cuerpo = b.join('\n'); let cls = 'nota';
        for (const r of RECUADROS) if (r[0].test(cuerpo.trim())) { cls = r[1]; break; }
        out.push(`<div class="recuadro recuadro-${cls}">` + rico(cuerpo) + '</div>'); continue;
      }
      const esVi = /^\s*[-•]\s+/, esNum = /^\s*\d+[.)]\s+/;
      if (esVi.test(l) || esNum.test(l)) {
        cerrar(); const ord = esNum.test(l) && !esVi.test(l), re = ord ? esNum : esVi, items = [];
        while (i < L.length && L[i].trim() && (re.test(L[i]) || /^\s{2,}\S/.test(L[i]))) {
          if (re.test(L[i])) items.push(L[i].replace(re, '')); else items[items.length - 1] += '\n' + L[i].trim();
          i++;
        }
        out.push((ord ? '<ol>' : '<ul>') + items.map((x) => '<li>' + linea(x) + '</li>').join('') + (ord ? '</ol>' : '</ul>')); continue;
      }
      par.push(l); i++;
    }
    cerrar();
    return out.join('');
  }

  window.DocenteTexto = { rico, linea, esc };
})();
