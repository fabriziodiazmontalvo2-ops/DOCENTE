/* DOCENTE UNCP — aplicación.
   Dos tipos de pantalla:
   · Páginas, con el menú: Hoy, Plan, Cursos, la portada de cada tema, Simulacro, Progreso y Ajustes.
   · La clase, a pantalla completa y sin menú: una sola cosa a la vez (una tarjeta de teoría, un
     ejemplo o un ejercicio) y la barra de acción siempre en el mismo lugar, abajo:
     eliges → «Comprobar» → «Continuar». El foquito «Resolver», la hoja y la teoría están siempre a mano. */
(function () {
  'use strict';
  const IDX = window.DOCENTE_INDICE || { cursos: [], diag: [], lecturas: {}, examenes: 0, recientes: 0, areas: {} };
  const DATOS = (window.DOCENTE_DATOS = window.DOCENTE_DATOS || {});
  const TX = window.DocenteTexto, E = window.DocenteEstado, HJ = window.DocenteHoja, BH = window.DocenteBuho;
  const buho = (estado, tam, clase) => BH.html(estado, tam, clase);
  // El búho de las cabeceras, con símbolos de Matemática, Física y Comunicación que flotan a su alrededor.
  const SIMBOLOS = ['π', '√', 'x²', 'A', '¿?', 'Ω'];
  const escena = (estado) => `<div class="escena" aria-hidden="true">${SIMBOLOS.map((t, i) => `<i style="--i:${i}">${t}</i>`).join('')}${buho(estado, 's')}</div>`;
  const esquina = (estado) => `<span class="buho-esquina">${buho(estado, 'xs')}</span>`;
  // Cada curso tiene su color y su símbolo: se ven en las tarjetas, los filtros, el formulario y el plan.
  const CURSO_ESTILO = { nv: ['#f08c2e', '±'], ar: ['#e8336a', '÷'], es: ['#16a39a', '%'], al: ['#7b5cff', 'x²'], ge: ['#1e8fe0', '△'], tr: ['#12a36b', 'θ'], f1: ['#4263eb', 'Δx'], f2: ['#74b816', 'Ω'], rm: ['#e8a412', '∞'], co: ['#ef5b4b', 'Aa'], li: ['#a04fd0', '❝'], rv: ['#0ea5c6', '¿?'] };
  const cc = (cid) => `--cc:${(CURSO_ESTILO[cid] || ['#a02c4f'])[0]}`;
  const tileCurso = (cid, cls) => `<span class="c-tile${cls ? ' ' + cls : ''}" style="${cc(cid)}" aria-hidden="true">${(CURSO_ESTILO[cid] || [0, '•'])[1]}</span>`;
  const chipsCurso = (sel, acc) => `<button class="chipf${!sel ? ' on' : ''}" data-acc="${acc}" data-c="" aria-pressed="${!sel}">Todos</button>${IDX.cursos.map((c) => `<button class="chipf chip-c${sel === c.id ? ' on' : ''}" style="${cc(c.id)}" data-acc="${acc}" data-c="${c.id}" aria-pressed="${sel === c.id}"><i class="chip-dot"></i>${esc(c.nombre)}</button>`).join('')}`;
  const cursoDeLeccion = (L) => { for (const c of IDX.cursos) { const D = DATOS[c.id]; if (D && Object.values(D.temas).includes(L)) return c.id; } return ''; };
  // Marca opcional (versión personalizada para una academia): nombre, lema y logo en dos piezas.
  const MARCA = window.DOCENTE_MARCA || null;
  const NOMBRE = MARCA ? MARCA.nombre : 'Docente UNCP';
  const esc = TX.esc, rico = TX.rico, linea = TX.linea;
  const $ = (s, r) => (r || document).querySelector(s);
  const LETRAS = ['A', 'B', 'C', 'D', 'E'];
  const NIVEL = { 1: 'Fácil', 2: 'Medio fácil', 3: 'Medio', 4: 'Medio fuerte', 5: 'Fuerte', 6: 'Muy fuerte' };
  // Bloques del examen; las cantidades reales salen del examen más reciente del área (ver formato()).
  const FORMATO = [
    { id: 'MAT', nombre: 'Matemática', cursos: ['ar', 'es', 'al', 'ge', 'tr'], n: 13 },
    { id: 'COM', nombre: 'Comunicación y Literatura', cursos: ['co', 'li'], n: 6 },
    { id: 'RM', nombre: 'Razonamiento matemático', cursos: ['rm'], n: 18 },
    { id: 'RV', nombre: 'Razonamiento verbal', cursos: ['rv'], n: 12 },
    { id: 'FIS', nombre: 'Física', cursos: ['f1', 'f2'], n: 0 },
  ];

  const TEMAS = {};
  for (const c of IDX.cursos) for (const t of c.temas) TEMAS[t.id] = Object.assign({ curso: c }, t);
  const EJ = {}, LECT = Object.assign({}, IDX.lecturas || {});
  for (const e of IDX.diag || []) EJ[e.id] = e;

  const ui = {
    ej: {}, pl: null, sim: null, cajon: null, confirmar: null, profe: null, modoPlayer: false,
    filtro: { q: '', curso: '' }, filtroErr: '', filtroForm: { q: '', curso: '' }, gen: null,
    chat: { abierto: false, msgs: [], ctx: null, ocupado: false, ctl: null },
    diagBloques: { matematica: true, comunicacion: true, ciencias: true },
    anim: 'pagina', tip: 0,  // anim: lo que acaba de pasar (pagina, paso, veredicto, fin, buho) para animar solo una vez
  };

  // ───────────────────────── utilidades ─────────────────────────
  const ICO = {
    foco: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.3 1 2.5h6c0-1.2.3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    rayo: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    mal: '<path d="M6 6l12 12M18 6 6 18"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    atras: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    casa: '<path d="M4 11.5 12 4l8 7.5V20h-5.5v-5h-5v5H4z"/>',
    ruta: '<path d="M6 19V8a3 3 0 0 1 6 0v8a3 3 0 0 0 6 0V5"/><circle cx="6" cy="20" r="1.5"/><circle cx="18" cy="4" r="1.5"/>',
    libro: '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM17 20h2V7"/>',
    reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    barras: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
    llama: '<path d="M12 3c1 3.5 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.5 1.5 2 2 2 0-3-.5-5 1-8z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    ajustes: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    diana: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    repetir: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
    buscar: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    lapiz: '<path d="M4 20l4.5-1 10.5-10.5-3.5-3.5L5 15.5z"/><path d="m14 6 4 4"/>',
    rejilla: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    recursos: '<path d="M4 7h16v12H4zM9 7V5h6v2M4 12h16"/>',
    alerta: '<path d="M12 4 3 20h18zM12 10v4M12 17.5v.5"/>',
    formula: '<path d="M7 5h10M7 5c0 5 4 5 4 7s-4 2-4 7h10"/>',
    brujula: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    chispa: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
    luna: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    trofeo: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/>',
    bola: '<circle cx="12" cy="10.5" r="7"/><path d="M8.5 9.5a3.5 3.5 0 0 1 3-3M7.5 17.5 6 21h12l-1.5-3.5"/>',
  };
  const ico = (n, cls) => `<svg class="ico ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICO[n] || ''}</svg>`;
  const pct = (x) => Math.round((x || 0) * 100);
  const mezclar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const norm = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  function estado(m) {
    if (m == null) return { t: 'Sin medir', c: 'nd' };
    if (m < 0.35) return { t: 'Por aprender', c: 'bajo' };
    if (m < 0.7) return { t: 'En progreso', c: 'medio' };
    return { t: 'Dominado', c: 'alto' };
  }
  function estimado(t) {
    const m = E.dominio(t.id); if (m != null) return m;
    const ks = t.curso.temas.map((x) => E.dominio(x.id)).filter((x) => x != null);
    return ks.length ? ks.reduce((a, b) => a + b, 0) / ks.length * 0.9 : 0.25;
  }
  const areaInfo = () => { const a = E.d.perfil.area; return (a && IDX.areas && IDX.areas[a]) || null; };
  // Bloques del examen según el área del alumno (por defecto, el Área I).
  function formato() {
    const A = areaInfo() || (IDX.areas || {}).I || null;
    const f = Object.assign({ MAT: 13, COM: 6, RM: 18, RV: 12, FIS: 0 }, A && A.formato);
    const letras = f.COM + f.RV;
    if (f.RV < letras * 0.25 || f.COM < letras * 0.15) { f.RV = Math.round(letras * 0.55); f.COM = letras - f.RV; }
    return FORMATO.map((b) => Object.assign({}, b, { n: f[b.id] || 0 })).filter((b) => b.n > 0);
  }
  function peso(t) {
    const f = t.frec || {}, ex = IDX.examenes || 1, A = areaInfo(), a = E.d.perfil.area;
    let w = (f.ex || 0) / ex;
    if (A && A.ex >= 2) { const wa = ((t.fa && t.fa[a]) || [0, 0])[1] / A.ex; w = A.ex >= 5 ? 0.8 * wa + 0.2 * w : 0.5 * wa + 0.5 * w; }
    // La predicción del próximo examen (exámenes recientes del área, pesando más los últimos) pesa la mitad.
    if (a && (IDX.prediccion || {})[a]) w = 0.5 * w + 0.5 * ((t.pr || {})[a] || [0])[0];
    return 0.2 + 0.8 * Math.min(1, w / 0.55);
  }
  function prioridad(t) {
    const m = estimado(t);
    if (t.curso.id === 'nv') return m < 0.6 ? 2 + (1 - m) : 0.02;
    return peso(t) * (1 - m);
  }
  function frecTexto(t) {
    const f = t.frec || {}, A = areaInfo(), a = E.d.perfil.area;
    if (!IDX.examenes || t.curso.id === 'nv') return '';
    if (A && A.ex >= 2) { const fa = (t.fa && t.fa[a]) || [0, 0]; return fa[1] ? `En el Área ${a} vino en ${fa[1]} de ${A.ex} exámenes (${fa[0]} preguntas)` : `No vino en los ${A.ex} exámenes analizados del Área ${a}`; }
    if (!f.ex) return 'Poco frecuente en los exámenes analizados';
    return `Vino en ${f.ex} de ${IDX.examenes} exámenes (${f.n} preguntas)`;
  }
  function frecNivel(t) {
    const A = areaInfo(), a = E.d.perfil.area;
    const r = A && A.ex >= 2 ? ((t.fa && t.fa[a]) || [0, 0])[1] / A.ex : ((t.frec || {}).ex || 0) / (IDX.examenes || 1);
    return r >= 0.45 ? 3 : r >= 0.2 ? 2 : r > 0 ? 1 : 0;
  }
  const FREC_TXT = ['No vino en los exámenes', 'Viene poco', 'Viene seguido', 'Viene casi siempre'];
  // Física solo entra si el examen del área del alumno la trae (Áreas I y II).
  const enArea = (cid) => { const b = FORMATO.find((x) => x.cursos.includes(cid)); return !b || b.id !== 'FIS' || formato().some((x) => x.id === 'FIS'); };
  const temasListos = () => Object.values(TEMAS).filter((t) => t.lista && enArea(t.curso.id));
  const rutaOrdenada = () => temasListos().sort((a, b) => prioridad(b) - prioridad(a));
  const nivelTema = (id) => (E.d.temas[id] && E.d.temas[id].niv) || 0;
  const dominioCurso = (c) => { const ts = c.temas.filter((t) => t.lista); return ts.length ? ts.reduce((a, t) => a + nivelTema(t.id), 0) / (ts.length * 6) : 0; };
  function diasParaExamen() {
    const f = E.d.perfil.fecha; if (!f) return null;
    const d = Math.ceil((new Date(f + 'T08:00:00') - new Date()) / 86400000);
    return isFinite(d) ? d : null;
  }
  const diasEntre = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
  const masDias = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const fechaCorta = (iso) => { const d = new Date(iso + 'T12:00:00'); return d.getDate() + ' ' + ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'][d.getMonth()]; };
  function tiempoTxt(s) { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' : '') + String(m).padStart(h ? 2 : 1, '0') + ':' + String(x).padStart(2, '0'); }

  // Anillo de 6 segmentos: cuántos peldaños de la escalera ya superaste.
  function anillo(niv, tam) {
    tam = tam || 40; const r = 15.5, c = 20, segs = [];
    for (let k = 0; k < 6; k++) {
      const a0 = (-90 + k * 60 + 5) * Math.PI / 180, a1 = (-90 + (k + 1) * 60 - 5) * Math.PI / 180;
      segs.push(`<path class="${k < niv ? 'an-on' : 'an-off'}" d="M${(c + r * Math.cos(a0)).toFixed(2)} ${(c + r * Math.sin(a0)).toFixed(2)} A${r} ${r} 0 0 1 ${(c + r * Math.cos(a1)).toFixed(2)} ${(c + r * Math.sin(a1)).toFixed(2)}"/>`);
    }
    return `<svg class="anillo" viewBox="0 0 40 40" width="${tam}" height="${tam}" role="img" aria-label="Nivel ${niv} de 6">${segs.join('')}<text x="20" y="21" class="an-n">${niv}</text></svg>`;
  }

  // ── tema: claro (fondo blanco, por defecto) u oscuro ──
  const oscuro = () => E.d.perfil.tema === 'oscuro';
  function aplicarTema() {
    document.documentElement.setAttribute('data-theme', oscuro() ? 'dark' : 'light');
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = oscuro() ? '#171d21' : '#ffffff';
  }
  // El color nuevo se abre en círculo desde el botón (si el navegador sabe hacerlo).
  function cambiarTema(t, btn) {
    const aplicar = () => { E.d.perfil.tema = t; E.guardar(); aplicarTema(); repintar(); };
    let quieto = false; try { quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* nada */ }
    if (!document.startViewTransition || quieto || !btn) { aplicar(); return; }
    const r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(aplicar);
    vt.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
      { duration: 600, easing: 'cubic-bezier(.2, .8, .2, 1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  }
  const btnTema = (cls) => `<button class="${cls} btn-tema" data-acc="tema" aria-label="${oscuro() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}">${ico(oscuro() ? 'sol' : 'luna')}<span>${oscuro() ? 'Claro' : 'Oscuro'}</span></button>`;

  // ───────────────────────── carga de cursos ─────────────────────────
  const cargas = {};
  function indexar(id) {
    const d = DATOS[id]; if (!d || d._ok) return; d._ok = true;
    for (const tid in d.temas) for (const e of d.temas[tid].ejercicios) EJ[e.id] = e;
    Object.assign(LECT, d.lecturas || {});
  }
  function cargarCurso(id) {
    if (DATOS[id]) { indexar(id); return Promise.resolve(DATOS[id]); }
    if (cargas[id]) return cargas[id];
    return (cargas[id] = new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = 'datos/' + id + '.js';
      s.onload = () => { if (DATOS[id]) { indexar(id); ok(DATOS[id]); } else no(new Error('sin datos')); };
      s.onerror = () => { delete cargas[id]; no(new Error('No se pudo cargar el curso')); };
      document.head.appendChild(s);
    }));
  }
  const cargarCursos = (ids) => Promise.all([...new Set(ids)].map(cargarCurso));
  const cargando = (t) => `<div class="cargando">${buho('lee', 'm')}<p>${esc(t || 'Abriendo el cuaderno…')}</p></div>`;
  const fallo = (t) => `<div class="pagina angosto"><div class="vacio">${buho('animo', 's')}<p>${esc(t || 'No se pudo cargar esta parte. Revisa tu conexión y vuelve a intentar.')}</p><a class="btn" href="#inicio">Volver a Hoy</a></div></div>`;

  // ───────────────────────── escalera de niveles ─────────────────────────
  function infoRung(tid, n) {
    const t = TEMAS[tid], L = t && DATOS[t.curso.id] && DATOS[t.curso.id].temas[tid];
    if (!L) return null;
    const es = L.ejercicios.filter((e) => e.nivel === n), ok = es.filter((e) => (E.intento(e.id) || [])[0] === 1).length;
    // Los ejercicios de la predicción 2027-I suman aciertos pero no suben la meta del peldaño.
    const base = es.filter((e) => !e.pred), ref = base.length ? base.length : es.length;
    const meta = Math.min(ref, Math.max(2, Math.ceil(ref * 0.6)));
    return { total: es.length, ok, meta, sup: es.length > 0 && ok >= meta, quedan: es.length - ok, sig: [2, 3, 4, 5, 6].find((k) => k > n && L.ejercicios.some((e) => e.nivel === k)) };
  }
  // Nivel alcanzado = último peldaño superado sin saltarse ninguno.
  function calcNivel(tid) {
    const t = TEMAS[tid]; if (!t || !DATOS[t.curso.id]) return nivelTema(tid);
    const L = DATOS[t.curso.id].temas[tid]; let niv = 0;
    for (let n = 1; n <= 6; n++) { if (!L.ejercicios.some((e) => e.nivel === n)) continue; if (infoRung(tid, n).sup) niv = n; else break; }
    const T = E.tema(tid); if ((T.niv || 0) !== niv) { T.niv = niv; E.guardar(); }
    return niv;
  }
  // Lo que toca ahora en un tema: teoría → ejemplos → el primer peldaño no superado.
  function siguientePaso(tid) {
    const t = TEMAS[tid], L = DATOS[t.curso.id] && DATOS[t.curso.id].temas[tid], T = E.d.temas[tid] || {};
    if (!L) return { modo: 'aprender', n: 0, txt: 'Empezar' };
    if (L.teoria.length && !T.teo) return { modo: 'aprender', n: 0, txt: 'Aprender la teoría' };
    if (L.ejemplos.length && !T.ej) return { modo: 'ejemplos', n: 0, txt: 'Ver cómo se resuelve' };
    const niveles = [1, 2, 3, 4, 5, 6].filter((k) => L.ejercicios.some((e) => e.nivel === k));
    if (!niveles.length) return { modo: 'aprender', n: 0, txt: 'Repasar la teoría' };
    let n = niveles.find((k) => !infoRung(tid, k).sup);
    if (n && n < 3 && (E.dominio(tid) || 0) >= 0.6) n = niveles.find((k) => k >= 3 && !infoRung(tid, k).sup) || n;
    if (!n) n = niveles[niveles.length - 1];
    return { modo: 'practica', n, txt: `Practicar nivel ${n} · ${NIVEL[n]}` };
  }

  // ───────────────────────── ejercicio ─────────────────────────
  function estEj(id) { return ui.ej[id] || (ui.ej[id] = { sel: -1, hecho: false, ayuda: false, sol: false, n: { trad: 1, fast: 1 }, tab: 'trad', pista: false }); }
  const clavePasos = (o, st) => (st.tab === 'fast' && o.fast ? 'fast' : 'trad');

  function htmlSolucion(o, st, opts) {
    opts = opts || {};
    const k = clavePasos(o, st), pasos = o[k], n = Math.min(st.n[k], pasos.length);
    return `<div class="solucion">
      ${o.idea ? `<div class="idea"><span class="etiqueta">${ico('diana')} Idea clave: de la teoría al ejercicio</span>${rico(o.idea)}</div>` : ''}
      <div class="mtabs" role="tablist">
        <button class="mtab${k === 'trad' ? ' on' : ''}" role="tab" aria-selected="${k === 'trad'}" data-acc="tab" data-t="trad">Método tradicional</button>
        ${o.fast ? `<button class="mtab rapido${k === 'fast' ? ' on' : ''}" role="tab" aria-selected="${k === 'fast'}" data-acc="tab" data-t="fast">${ico('rayo')} Método rápido</button>` : ''}
      </div>
      <ol class="pasos${k === 'fast' ? ' pasos-rapido' : ''}">${pasos.slice(0, n).map((p, i) => `<li class="paso${i === n - 1 ? ' nuevo' : ''}"><span class="n">${i + 1}</span><div class="paso-c">${rico(p)}</div></li>`).join('')}</ol>
      ${n < pasos.length ? `<div class="pasos-ctrl">${opts.sinPaso ? '' : `<button class="btn" data-acc="paso">Siguiente paso ${ico('flecha')}</button>`}<button class="btn btn-suave" data-acc="todo">Ver todos los pasos</button><span class="cuenta">Paso ${n} de ${pasos.length}</span></div>` : ''}
      ${opts.profe && ui.profe ? `<button class="btn btn-suave btn-profe" data-acc="profe">${ico('chat')} No entendí: preguntar al profe</button>` : ''}
    </div>`;
  }

  function htmlOpts(e, st, modo) {
    const ver = modo === 'revision' || modo === 'consulta' || (modo === 'practica' && st.hecho);
    return `<div class="ej-opts" role="group" aria-label="Alternativas">${e.opts.map((o, i) => {
      let cls = 'opt';
      if (ver) cls += i === e.ans ? ' ok' : i === st.sel ? ' mal' : ' apagada';
      else if (i === st.sel) cls += ' sel';
      const marca = ver && i === e.ans ? ico('ok', 'marca') : ver && i === st.sel ? ico('mal', 'marca') : '';
      return `<button class="${cls}" data-acc="opt" data-i="${i}"${ver ? ' disabled' : ''} aria-pressed="${i === st.sel}"><span class="letra">${LETRAS[i]}</span><span class="otx">${linea(o)}</span>${marca}</button>`;
    }).join('')}</div>`;
  }

  // Cuerpo de un ejercicio. modo: practica | diag | sim | revision.
  function htmlEjCuerpo(e, modo) {
    const st = estEj(e.id), rev = modo === 'revision' || modo === 'consulta', conHoja = !rev && E.d.perfil.hoja !== false;
    const lec = e.lectura && LECT[e.lectura], verSol = st.sol && (modo === 'practica' || rev);
    const enClase = ui.pl && ui.pl.tipo === 'clase' && !rev;
    const chips = `<span class="chip nivel-${e.nivel}">Nivel ${e.nivel} · ${NIVEL[e.nivel] || ''}</span>${e.ia ? `<span class="chip ia">${ico('chispa')} Uno igual, creado por el profe con IA</span>` : e.src ? `<span class="chip real">${esc(e.src)}</span>` : e.pred ? `<span class="chip pred">${ico('bola')} Predicción ${esc(e.pred)}</span>` : '<span class="chip">Tipo UNCP</span>'}${!enClase && modo !== 'diag' && modo !== 'sim' && TEMAS[e.tema] ? `<span class="chip">${esc(TEMAS[e.tema].titulo)}</span>` : ''}`;
    let veredicto = '';
    if (modo === 'revision') veredicto = st.sel === e.ans ? `<p class="veredicto bien">${ico('ok')}<span>Correcta.</span></p>` : st.sel < 0 ? `<p class="veredicto mal"><span>Sin responder. La respuesta es <strong>${LETRAS[e.ans]}</strong>.</span></p>` : `<p class="veredicto mal">${ico('mal')}<span>Marcaste ${LETRAS[st.sel]}. La respuesta es <strong>${LETRAS[e.ans]}</strong>.</span></p>`;
    return `<div class="pl-ej${conHoja ? ' con-hoja' : ''}" data-ej="${esc(e.id)}" data-modo="${modo}">
      <div class="ej-meta">${chips}</div>
      ${lec ? `<details class="lectura" open><summary>Lectura${lec.titulo ? ': ' + esc(lec.titulo) : ''}</summary><div class="lectura-c">${rico(lec.texto)}</div></details>` : ''}
      <div class="ej-q">${rico(e.q)}</div>
      ${conHoja ? HJ.html(e.id) : ''}
      ${htmlOpts(e, st, modo)}
      ${veredicto}
      ${rev ? `<div class="ej-acc"><button class="btn-foco${st.sol ? ' on' : ''}" data-acc="resolver" aria-expanded="${st.sol}">${ico('foco')}<span>${st.sol ? 'Ocultar solución' : 'Resolver'}</span></button></div>` : ''}
      ${st.pista && e.pista && !st.sol ? `<div class="pista"><span class="etiqueta">Pista</span>${rico(e.pista)}</div>` : ''}
      ${verSol ? htmlSolucion(e, st, { profe: true }) : ''}
      ${e.ia && modo === 'practica' && st.hecho ? '<p class="mini">Este problema lo creó el profe con IA a partir de una pregunta real. Si algo no cuadra, pregúntale o pásalo.</p>' : ''}
    </div>`;
  }

  // Teoría de un tema para el cajón: primero las tarjetas que la idea clave del ejercicio menciona.
  function htmlTeoriaTema(L, e) {
    const idea = norm(e && e.idea), texto = idea + ' ' + norm(e && e.q);
    const VACIAS = new Set(['para', 'como', 'con', 'los', 'las', 'del', 'una', 'uno', 'que', 'por', 'sus', 'entre', 'desde', 'sobre', 'tema', 'basica', 'basicas', 'basico']);
    const cl = L.teoria.map((c, i) => {
      const pal = norm(c.t).split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !VACIAS.has(w));
      return { c, i, exacta: !!idea && idea.includes(norm(c.t)), pts: e && pal.length ? pal.filter((w) => texto.includes(w)).length / pal.length : 0 };
    });
    const mejor = Math.max(0, ...cl.map((x) => x.pts)), hayExacta = cl.some((x) => x.exacta);
    cl.forEach((x) => { x.clave = !!e && (hayExacta ? x.exacta : (mejor >= 0.34 && x.pts === mejor)); });
    if (cl.filter((x) => x.clave).length > 2) cl.forEach((x) => { x.clave = false; });
    cl.sort((a, b) => (b.clave - a.clave) || (a.i - b.i));
    const hayClave = cl.some((x) => x.clave);
    return cl.map((x) => `<details class="teo-item"${x.clave ? ' open' : ''}><summary><span>${esc(x.c.t)}</span>${x.clave ? '<b class="clave">Clave para este problema</b>' : ''}</summary><div class="teo-c">${rico(x.c.c)}</div></details>`).join('') +
      (L.formulas ? `<details class="teo-item formulario"${hayClave ? '' : ' open'} style="${cc(cursoDeLeccion(L))}"><summary><span>${ico('formula')} Formulario del tema</span></summary><div class="teo-c fichas">${rico(L.formulas)}</div></details>` : '') +
      (L.errores ? `<details class="teo-item"><summary><span>Errores que el examen aprovecha</span></summary><div class="teo-c">${rico(L.errores)}</div></details>` : '');
  }

  // ───────────────────────── la clase (reproductor a pantalla completa) ─────────────────────────
  function crearPlayer(o) {
    for (const p of o.pasos) if (p.t === 'ej') { delete ui.ej[p.id]; HJ.olvidar(p.id); } else if (p.t === 'ejemplo') delete ui.ej['ex:' + o.tid + ':' + p.i];
    o.pasos.push({ t: 'fin' });
    ui.pl = Object.assign({ i: 0, res: {} }, o);
    ui.cajon = null;
  }
  function prepararClase(tid, modo, n, volver) {
    const t = TEMAS[tid]; indexar(t.curso.id);
    const L = DATOS[t.curso.id].temas[tid];
    if (!modo) { const s = siguientePaso(tid); modo = s.modo; n = s.n; }
    let pasos = [];
    if (modo === 'aprender') {
      if (L.examen) pasos.push({ t: 'intro' });
      L.teoria.forEach((c, i) => pasos.push({ t: 'teoria', i }));
      if (L.formulas || L.errores) pasos.push({ t: 'formulario' });
    } else if (modo === 'ejemplos') pasos = L.ejemplos.map((x, i) => ({ t: 'ejemplo', i }));
    else {
      modo = 'practica';
      // Tanda de hasta 6: primero lo que aún no resolviste bien; los propios antes que los de examen.
      const orden = (e) => { const r = E.intento(e.id); return (r ? (r[0] === 1 ? 4 : 2) : 0) + (e.src ? 1 : 0); };
      pasos = L.ejercicios.filter((e) => e.nivel === n).sort((a, b) => orden(a) - orden(b)).slice(0, 6).map((e) => ({ t: 'ej', id: e.id }));
    }
    if (!pasos.length) pasos.push({ t: 'vacio' });
    const SUB = { aprender: 'Teoría', ejemplos: 'Ejemplos resueltos', practica: 'Nivel ' + n + ' · ' + NIVEL[n] };
    crearPlayer({ tipo: 'clase', tid, modo, n: n || 0, pasos, titulo: L.titulo, sub: SUB[modo], volver: volver || 'tema-' + tid });
    E.d.ultimo = { tid, modo, n: n || 0 }; E.guardar();
  }
  function abrirClase(tid, modo, n, volver) {
    const t = TEMAS[tid]; if (!t || !t.lista) return;
    if (!DATOS[t.curso.id]) {
      $('#vista').innerHTML = cargando('Preparando la clase…');
      cargarCurso(t.curso.id).then(() => abrirClase(tid, modo, n, volver), () => { $('#vista').innerHTML = fallo(); });
      return;
    }
    prepararClase(tid, modo, n, volver);
    ir('clase-' + tid);
  }
  function ir(h) { if (location.hash === '#' + h) { pintar(); window.scrollTo(0, 0); } else location.hash = h; }

  function idPaso() {
    const P = ui.pl, p = P && P.pasos[P.i]; if (!p) return null;
    if (p.t === 'ej') return p.id;
    if (p.t === 'ejemplo') return 'ex:' + P.tid + ':' + p.i;
    return null;
  }
  function objeto(id) {
    if (!id) return null;
    if (id.startsWith('ex:')) { const [, tid, i] = id.split(':'); const t = TEMAS[tid]; return DATOS[t.curso.id].temas[tid].ejemplos[+i]; }
    return EJ[id];
  }
  function leccionDe(tid) { const t = TEMAS[tid]; return t && DATOS[t.curso.id] ? DATOS[t.curso.id].temas[tid] : null; }

  // Marco común: barra superior (salir, título, herramientas, progreso) y barra de acción abajo.
  function shell(o) {
    ui.modoPlayer = true;
    return `<div class="player"><header class="pl-top"><div class="pl-top-in">
        <button class="pl-x" data-acc="${o.x || 'salir'}" aria-label="${o.xTxt || 'Salir'}">${ico('x')}</button>
        <div class="pl-tit"><strong>${esc(o.titulo)}</strong>${o.sub ? `<small>${o.sub}</small>` : ''}</div>
        <div class="pl-tools">${o.tools || ''}</div>
      </div><div class="pl-prog" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${o.prog}"><i style="width:${o.prog}%"></i></div></header>
      <main class="pl-main">${o.main}</main>
      <footer class="pl-bar${o.clsBar || ''}"><div class="pl-bar-in">${o.bar}</div></footer></div>`;
  }
  function herramientas(conHoja, tid) {
    const on = E.d.perfil.hoja !== false;
    return (conHoja ? `<button class="pl-ico${on ? ' on' : ''}" data-acc="hoja-ver" aria-pressed="${on}" title="Mostrar u ocultar la hoja">${ico('lapiz')}<span>Hoja</span></button>` : '') +
      (tid && TEMAS[tid] && TEMAS[tid].lista && leccionDe(tid) ? `<button class="pl-ico" data-acc="cajon" data-id="${tid}" title="Ver la teoría del tema">${ico('libro')}<span>Teoría</span></button>` : '');
  }
  const RITMO = 135; // segundos por pregunta en el examen: 80 preguntas en 3 horas
  function crono(st) {
    if (E.d.perfil.crono === false) return '';
    const seg = st.hecho && st.seg != null ? st.seg : Math.round((Date.now() - st.t0) / 1000);
    return `<span class="pl-crono${seg > RITMO ? ' lento' : ''}" id="crono" data-t0="${st.t0}" data-vivo="${st.hecho ? 0 : 1}" title="Tiempo en este ejercicio. En el examen tienes unos 2:15 por pregunta.">${ico('reloj')}<b>${tiempoTxt(seg)}</b></span>`;
  }
  const btnPrim = (acc, txt, extra) => `<button class="btn btn-primario btn-grande" data-acc="${acc}"${extra || ''}>${txt}</button>`;
  const btnAnt = (P) => (P.i > 0 ? `<button class="btn btn-suave" data-acc="anterior">${ico('atras')} Anterior</button>` : '<span></span>');

  // Barra de acción de un ejercicio de práctica.
  // Al acertar: feliz o guiño con pulgar; al fallar: ánimo o «¡vamos!». Fija por ejercicio para que no cambie al repintar.
  function poseRespuesta(id, ok) {
    let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
    return ok ? (h % 2 ? 'guino' : 'feliz') : (h % 2 ? 'vamos' : 'animo');
  }
  function barEjercicio(e, st) {
    if (!st.hecho) {
      return { bar: `<div class="pl-bar-grupo"><button class="btn-foco${st.sol ? ' on' : ''}" data-acc="resolver" aria-expanded="${st.sol}">${ico('foco')}<span>${st.sol ? 'Ocultar solución' : 'Resolver'}</span></button>${e.pista && !st.pista && !st.sol ? '<button class="btn btn-suave" data-acc="pista">Pista</button>' : ''}</div>` + btnPrim('comprobar', 'Comprobar', st.sel < 0 ? ' disabled' : ''), cls: '' };
    }
    const ok = st.sel === e.ans;
    const titulo = ok ? (st.ayuda ? 'Correcto, con ayuda' : '¡Correcto!') : `La respuesta es ${LETRAS[e.ans]}`;
    const ritmo = st.seg != null ? ` Tardaste ${tiempoTxt(st.seg)}${st.seg > RITMO ? ', más que el ritmo del examen (2:15)' : ''}.` : '';
    const nota = (ok ? (st.ayuda ? 'Volverá en tu repaso para que lo hagas sin mirar.' : 'Sigue así.') : `Marcaste ${LETRAS[st.sel]}. Mira la solución paso a paso.`) + ritmo;
    const gen = ui.gen && ui.gen.de === e.id ? ui.gen : null;
    const igual = ui.profe && ui.profe.json && ui.pl && !e.lectura ? (gen && gen.estado === 'creando' ? `<button class="btn btn-suave" disabled>${ico('chispa')} Creando uno igual…</button>` : `<button class="btn btn-suave" data-acc="gemelo" title="El profe crea un problema del mismo tipo para que practiques">${ico('chispa')} ${gen && gen.estado === 'error' ? 'Reintentar uno igual' : 'Uno igual'}</button>`) : '';
    return {
      bar: `<div class="pl-feed">${buho(poseRespuesta(e.id, ok), 'xs')}<div><strong>${titulo}</strong><span>${gen && gen.estado === 'error' ? esc(gen.msg) : nota}</span></div></div><div class="pl-bar-grupo">${st.sol ? '' : `<button class="btn-foco" data-acc="resolver">${ico('foco')}<span>${ok ? 'Ver solución' : 'Resolver'}</span></button>`}${igual}${btnPrim('continuar', 'Continuar ' + ico('flecha'))}</div>`,
      cls: ok ? ' bien' : ' mal',
    };
  }

  function vistaPlayer() {
    const P = ui.pl, p = P.pasos[P.i], total = P.pasos.length - 1;
    const prog = p.t === 'fin' ? 100 : Math.round(P.i / Math.max(1, total) * 100);
    const L = P.tid ? leccionDe(P.tid) : null;
    let main = '', bar = '', cls = '', tools = '', tid = P.tid;
    if (p.t === 'intro') {
      const t = TEMAS[P.tid];
      main = `<article class="pl-texto">${esquina('vamos')}<p class="eyebrow">Así lo pregunta la UNCP</p><h1>${esc(L.titulo)}</h1>${L.resumen ? `<p class="bajada">${esc(L.resumen)}</p>` : ''}<div class="caja-examen">${rico(L.examen)}</div>${frecTexto(t) ? `<p class="mini">${esc(frecTexto(t))}.</p>` : ''}</article>`;
      bar = '<span></span>' + btnPrim('siguiente', 'Empezar la teoría ' + ico('flecha'));
    } else if (p.t === 'teoria') {
      const c = L.teoria[p.i], ult = P.pasos[P.i + 1].t !== 'teoria';
      main = `<article class="pl-texto">${esquina(p.i % 2 ? 'piensa' : 'lee')}<p class="eyebrow">Teoría · ${p.i + 1} de ${L.teoria.length}</p><h1>${esc(c.t)}</h1>${rico(c.c)}</article>`;
      bar = btnAnt(P) + btnPrim('siguiente', (ult ? (P.pasos[P.i + 1].t === 'formulario' ? 'Ver el formulario' : 'Terminar la teoría') : 'Siguiente') + ' ' + ico('flecha'));
    } else if (p.t === 'formulario') {
      main = `<article class="pl-texto">${esquina('guino')}<p class="eyebrow">Para memorizar</p><h1>Formulario del tema</h1>${L.formulas ? `<div class="fichas" style="${cc(TEMAS[P.tid] ? TEMAS[P.tid].curso.id : '')}">${rico(L.formulas)}</div>` : ''}${L.errores ? `<h2>Errores que el examen aprovecha</h2>${rico(L.errores)}` : ''}</article>`;
      bar = btnAnt(P) + btnPrim('siguiente', 'Terminar la teoría ' + ico('flecha'));
    } else if (p.t === 'ejemplo') {
      const x = L.ejemplos[p.i], key = 'ex:' + P.tid + ':' + p.i, st = estEj(key);
      const pasos = x[clavePasos(x, st)], quedan = st.sol && st.n[clavePasos(x, st)] < pasos.length;
      main = `<article class="pl-texto" data-ej="${key}" data-modo="ejemplo">${esquina('piensa')}<p class="eyebrow">Ejemplo resuelto · ${p.i + 1} de ${L.ejemplos.length}</p><h1>${esc(x.t || 'De la teoría al ejercicio')}</h1><div class="ej-q">${rico(x.q)}</div>${st.sol ? htmlSolucion(x, st, { sinPaso: true }) : ''}</article>`;
      bar = btnAnt(P) + (!st.sol ? `<button class="btn-foco btn-grande" data-acc="resolver">${ico('foco')}<span>Resolver paso a paso</span></button>` : quedan ? btnPrim('paso', 'Siguiente paso ' + ico('flecha')) : btnPrim('siguiente', (P.pasos[P.i + 1].t === 'fin' ? 'Terminar' : 'Siguiente ejemplo') + ' ' + ico('flecha')));
    } else if (p.t === 'ej') {
      const e = EJ[p.id], st = estEj(p.id);
      if (!st.t0) st.t0 = Date.now();
      const b = barEjercicio(e, st);
      tid = e.tema; main = htmlEjCuerpo(e, 'practica'); bar = b.bar; cls = b.cls;
      tools = crono(st) + herramientas(true, tid);
    } else if (p.t === 'vacio') {
      main = '<div class="pl-texto"><div class="vacio"><p>Todavía no hay ejercicios en este nivel.</p></div></div>';
      bar = '<span></span>' + btnPrim('salir', 'Volver');
    } else {
      const f = vistaFin(P); main = f.main; bar = f.bar;
    }
    if (!tools && tid && p.t !== 'fin') tools = herramientas(false, tid);
    // El contador de arriba solo cuenta ejercicios; la teoría y los ejemplos llevan su propio contador.
    const ejs = P.pasos.filter((x) => x.t === 'ej');
    const sub = esc(P.sub || '') + (p.t === 'ej' ? ` · ${ejs.indexOf(p) + 1} de ${ejs.length}` : '');
    return shell({ titulo: P.titulo, sub, prog, tools, main, bar, clsBar: cls });
  }

  function vistaFin(P) {
    const ids = P.pasos.filter((p) => p.t === 'ej').map((p) => p.id);
    const ok = ids.filter((id) => P.res[id] === 1).length, n = ids.length;
    const tira = `<div class="tira">${ids.map((id) => `<span class="pt ${P.res[id] === 1 ? 'ok' : P.res[id] === 2 ? 'ayuda' : P.res[id] === 0 ? 'mal' : ''}"></span>`).join('')}</div>`;
    const volver = `<button class="btn btn-suave" data-acc="salir">${P.tipo === 'clase' ? 'Volver al tema' : 'Volver'}</button>`;
    if (P.tipo === 'clase' && P.modo === 'aprender') {
      const L = leccionDe(P.tid), sig = L.ejemplos.length ? { m: 'ejemplos', t: 'Ver cómo se resuelve' } : { m: 'practica', t: 'Practicar' };
      return { main: `<section class="pl-fin">${buho('feliz', 'l')}<h1>Teoría lista</h1><p>Ya viste las ${L.teoria.length} tarjetas de «${esc(L.titulo)}». Ahora mira cómo se aplica en ejemplos resueltos, paso a paso.</p></section>`, bar: volver + btnPrim('clase', sig.t + ' ' + ico('flecha'), ` data-id="${P.tid}" data-modo="${sig.m}" data-n="1"`) };
    }
    if (P.tipo === 'clase' && P.modo === 'ejemplos') {
      const s = siguientePaso(P.tid);
      return { main: `<section class="pl-fin">${buho('hola', 'l')}<h1>Ahora te toca a ti</h1><p>Ya viste cómo se resuelve. Empieza la práctica por niveles: de lo fácil a las preguntas reales de la UNCP.</p></section>`, bar: volver + btnPrim('clase', esc(s.modo === 'practica' ? s.txt : 'Practicar nivel 1') + ' ' + ico('flecha'), ` data-id="${P.tid}" data-modo="practica" data-n="${s.n || 1}"`) };
    }
    const titulo = `${ok} de ${n} sin ayuda`;
    let msg = ok === n ? 'Excelente. Este grupo ya es tuyo.' : ok >= n * 0.6 ? 'Vas bien. Los que fallaste volverán en tu repaso.' : 'Todavía cuesta. Abre la teoría, mira la solución de los que fallaste y vuelve a intentarlo.', prim;
    if (P.tipo === 'clase') {
      const R = infoRung(P.tid, P.n), niv = calcNivel(P.tid);
      msg = R.sup ? `Nivel ${P.n} superado: llevas ${R.ok} de ${R.total} sin ayuda.${R.sig ? '' : ' Llegaste al peldaño más alto de este tema.'}` : `En este nivel llevas ${R.ok} de ${R.total}; necesitas ${R.meta} sin ayuda para superarlo.`;
      if (R.sup && R.sig) prim = btnPrim('clase', `Subir al nivel ${R.sig} ` + ico('flecha'), ` data-id="${P.tid}" data-modo="practica" data-n="${R.sig}"`);
      else if (R.quedan > 0) prim = btnPrim('clase', 'Otra tanda de este nivel', ` data-id="${P.tid}" data-modo="practica" data-n="${P.n}"`);
      else prim = btnPrim('salir', 'Volver al tema');
      return { main: `<section class="pl-fin"><div class="fin-cab">${buho(R.sup ? 'heroe' : 'animo', 'l')}${anillo(niv, 96)}</div>${R.sup ? `<span class="insignia">${ico('trofeo')} ¡Nivel ${P.n} superado!</span>` : ''}<p class="eyebrow">Nivel ${P.n} · ${NIVEL[P.n]}</p><h1${R.sup ? ' class="logro"' : ''}>${titulo}</h1>${tira}<p>${msg}</p></section>`, bar: (prim.includes('data-acc="salir"') ? '<span></span>' : volver) + prim };
    }
    if (P.tipo === 'reto') prim = btnPrim('otro', 'Otro reto ' + ico('repetir'));
    else if (P.tipo === 'repaso' && E.pendientesRepaso().length) prim = btnPrim('otro', 'Seguir repasando ' + ico('flecha'));
    else if (P.tipo === 'errores') prim = btnPrim('salir', 'Volver al cuaderno');
    else if (P.tipo === 'prediccion') prim = btnPrim('pred-practicar', 'Otra tanda ' + ico('repetir'), P.tid ? ` data-id="${P.tid}"` : '');
    else prim = btnPrim('salir', 'Volver a Hoy');
    return { main: `<section class="pl-fin">${buho(n && ok === n ? 'heroe' : n && ok >= n * 0.6 ? 'fiesta' : 'animo', 'l')}<p class="eyebrow">${esc(P.titulo)}</p><h1>${titulo}</h1>${tira}<p>${msg}</p></section>`, bar: (prim.includes('data-acc="salir"') ? '<span></span>' : volver) + prim };
  }

  function avanzar() {
    const P = ui.pl; if (!P) return;
    const antes = P.i;
    if (P.i < P.pasos.length - 1) P.i++;
    if (P.pasos[P.i].t === 'fin' && P.tipo === 'clase') {
      const T = E.tema(P.tid);
      if (P.modo === 'aprender') T.teo = 1;
      if (P.modo === 'ejemplos') T.ej = 1;
      E.guardar();
    }
    ui.cajon = null; pintarCajon();
    ui.anim = P.pasos[P.i].t === 'fin' ? 'fin' : 'paso';
    repintar(true);
    if (P.i !== antes && P.pasos[P.i].t === 'fin' && finBueno(P)) setTimeout(() => BH.confeti(46), 250);
  }
  // ¿La tanda que acaba de terminar merece confeti?
  function finBueno(P) {
    const ids = P.pasos.filter((p) => p.t === 'ej').map((p) => p.id);
    if (P.tipo === 'clase' && P.modo !== 'practica') return true;
    if (P.tipo === 'clase') return infoRung(P.tid, P.n).sup;
    return ids.length > 0 && ids.filter((id) => P.res[id] === 1).length >= ids.length * 0.6;
  }
  function comprobar() {
    const id = idPaso(), e = EJ[id], st = id && estEj(id);
    if (!e || st.hecho || st.sel < 0) return;
    st.hecho = true;
    const ok = st.sel === e.ans;
    st.seg = Math.min(900, Math.round((Date.now() - (st.t0 || Date.now())) / 1000));
    ui.pl.res[id] = ok && !st.ayuda ? 1 : ok ? 2 : 0;
    if (!e.ia) {
      E.registrar(e, ok, st.ayuda);
      const c = TEMAS[e.tema] && TEMAS[e.tema].curso.id;
      if (c && !st.ayuda) { const R = E.d.ritmo[c] || (E.d.ritmo[c] = [0, 0]); R[0]++; R[1] += st.seg; E.guardar(); }
      calcNivel(e.tema);
    }
    ui.anim = 'veredicto';
    repintar();
    if (ok && !st.ayuda) { const b = $('.pl-feed'), r = b && b.getBoundingClientRect(); BH.confeti(16, r ? r.left + 30 : null, r ? r.top : null); BH.estrellas($('.pl-main .opt.ok')); }
  }

  // ───────────────────────── páginas ─────────────────────────
  const V = {};
  const QUE = { nuevos: 'Tema nuevo: teoría y niveles 1 a 3', examen: 'Subir a nivel examen (niveles 4 y 5)', fuerte: 'Los más fuertes (nivel 6)' };

  // ── plan semanal ──
  // Como el ciclo de una academia: cada curso avanza un poco cada semana. Lo que aprendes una semana
  // (niveles 1-3) vuelve dos semanas después a nivel examen (4-5) y cuatro semanas después en su
  // versión más fuerte (6). Las últimas semanas son de repaso y simulacros.
  function armarPlan() {
    const P = E.d.plan;
    if (!P.inicio) { P.inicio = E.hoy(); E.guardar(); }
    const f = E.d.perfil.fecha, conFecha = !!(f && diasEntre(P.inicio, f) > 6);
    const N = conFecha ? Math.min(30, Math.max(2, Math.ceil(diasEntre(P.inicio, f) / 7))) : (P.semanas || 14);
    const R = N >= 12 ? 2 : N >= 5 ? 1 : 0, W = Math.max(1, N - R), sem = [];
    for (let k = 0; k < N; k++) sem.push({ n: k + 1, desde: masDias(P.inicio, 7 * k), hasta: masDias(P.inicio, 7 * k + 6), nuevos: [], examen: [], fuerte: [], final: k >= W });
    for (const c of IDX.cursos) {
      const ts = enArea(c.id) ? c.temas.filter((t) => t.lista) : [];
      ts.forEach((t, i) => {
        const w = c.id === 'nv' ? 0 : Math.min(W - 1, Math.floor(i * W / ts.length));
        sem[w].nuevos.push(t.id);
        if (c.id !== 'nv') { sem[Math.min(N - 1, w + 2)].examen.push(t.id); sem[Math.min(N - 1, w + 4)].fuerte.push(t.id); }
      });
    }
    const d = diasEntre(P.inicio, E.hoy());
    return { sem, N, W, R, conFecha, actual: Math.max(0, Math.min(N - 1, Math.floor(d / 7))) };
  }
  const TAREA = {
    nuevos: { t: 'Temas nuevos', nota: 'teoría, ejemplos y niveles 1 a 3', n: 0, hecho: (id) => nivelTema(id) >= 3 || (E.dominio(id) || 0) >= 0.7 },
    examen: { t: 'Subir a nivel examen', nota: 'niveles 4 y 5, con preguntas reales de la UNCP', n: 4, hecho: (id) => nivelTema(id) >= 5 },
    fuerte: { t: 'Los más fuertes', nota: 'nivel 6: más difíciles que el examen', n: 6, hecho: (id) => nivelTema(id) >= 6 },
  };
  const faseDe = (pl, k) => (k >= pl.W ? 'Repaso final y simulacros' : k < Math.ceil(pl.W * 0.45) ? 'Fundamentos' : 'Nivel examen');
  const simEnSemana = (S) => E.d.sim.some((x) => x.f >= S.desde && x.f <= S.hasta);
  function avanceSemana(S) {
    let n = 0, ok = 0;
    for (const g of ['nuevos', 'examen', 'fuerte']) for (const id of S[g]) { n++; if (TAREA[g].hecho(id)) ok++; }
    return { n, ok };
  }
  function pendientes(S) {
    const out = [];
    for (const g of ['nuevos', 'examen', 'fuerte']) for (const id of S[g]) if (!TAREA[g].hecho(id)) out.push([g, id]);
    return out;
  }

  // ── Hoy ──
  // Lo que dice el búho en Hoy: primero lo urgente; si no, un consejo que cambia cada día (o al tocarlo).
  const CONSEJOS = [
    'En el examen tienes unos 2 minutos y 15 segundos por pregunta. Si una te traba, márcala y sigue.',
    'Reemplazar las alternativas en el enunciado a veces es más rápido que plantear la ecuación.',
    'Lo que fallas vuelve en tu repaso. Repasar es donde se gana el puntaje.',
    'En comprensión lectora, la respuesta se apoya en el texto, no en lo que tú sabes del tema.',
    'En geometría, dibuja la figura en la hoja y marca los datos antes de calcular.',
    'Un examen real por semana te acostumbra al tiempo del día del examen.',
    'Usar el foquito no es trampa: el ejercicio vuelve después para que lo hagas solo.',
    'En razonamiento matemático, busca el patrón en los primeros casos antes de hacer cuentas largas.',
    'Una edad negativa o un ángulo de 200° en un triángulo se descartan sin calcular.',
    'Estudiar un poco todos los días rinde más que una maratón el domingo.',
  ];
  function poseDelDia() {
    const d = E.d;
    if (!d.perfil.area || !d.diag.hecho) return 'hola';
    if (E.racha() >= 3) return 'heroe';
    return ['hola', 'guino', 'camina'][Math.floor(Date.now() / 86400000) % 3];
  }
  function dichoDelProfe(rep) {
    const d = E.d, n = d.perfil.nombre ? esc(d.perfil.nombre).split(' ')[0] : '';
    if (!ui.tip) {
      if (!d.perfil.area) return `¡Hola${n ? ', ' + n : ''}! Soy tu profe búho${MARCA ? ' de ' + esc(NOMBRE) : ''}. Elige tu área y armamos tu plan.`;
      if (!d.diag.hecho) return 'Primero veamos cuánto sabes. Sin presión: es solo para ordenar tu plan.';
      if (rep) return `Tienes ${rep} ejercicio${rep === 1 ? '' : 's'} para repasar hoy. ¡Empieza por ahí!`;
    }
    const dia = Math.floor(Date.now() / 86400000);
    return CONSEJOS[(dia + ui.tip) % CONSEJOS.length];
  }
  // «rinde uno de 2018 a 2027», según los exámenes que hay en el banco
  function rangoReales() {
    const ys = (IDX.bancoExamenes || []).filter((g) => g.ids.length >= 12).map((g) => +((g.ex.match(/20\d\d/) || [0])[0])).filter(Boolean);
    if (!ys.length) return 'preguntas de la UNCP';
    const a = Math.min(...ys), z = Math.max(...ys);
    return a === z ? 'rinde el de ' + a : `rinde uno de ${a} a ${z}`;
  }
  V.inicio = function () {
    const d = E.d, tot = E.totales(), dias = diasParaExamen(), rep = E.pendientesRepaso().length;
    const AR = IDX.areas || {};
    const racha = E.racha();
    const cab = (MARCA ? `<div class="marca-movil"><img src="${MARCA.engranaje}" alt=""><img src="${MARCA.texto}" alt="${esc(NOMBRE)}"></div>` : '') + `<header class="hoy-cab"><div class="saludo"><button class="buho-btn" data-acc="buho-tip" data-t="${ui.truco == null ? '' : ui.truco}" aria-label="Otro consejo del profe">${buho(ui.buhoEstado || poseDelDia(), 'm')}</button><div><p class="eyebrow">${d.perfil.area ? (MARCA ? esc(NOMBRE) + ' · ' : '') + 'Área ' + d.perfil.area : esc(NOMBRE)}${dias != null && dias >= 0 ? ` · faltan ${dias} día${dias === 1 ? '' : 's'} para tu examen` : ''}</p><h1>${d.perfil.nombre ? 'Hola, ' + esc(d.perfil.nombre) : 'Hola'}</h1><p class="dice" aria-live="polite"><span class="dice-f">${esc(dichoDelProfe(rep))}</span><span class="dice-t" aria-hidden="true"></span></p></div></div>
      <div class="pildoras"><span class="pildora${racha ? ' viva' : ''}">${ico('llama')} ${racha} día${racha === 1 ? '' : 's'} seguidos</span><span class="pildora">${ico('ok')} ${tot.hoy} hoy</span>${btnTema('pildora')}</div></header>`;
    let foco;
    if (!d.perfil.area) {
      foco = `<section class="foco"><p class="eyebrow">Antes de empezar</p><h2>¿A qué área postulas?</h2><p>El examen cambia según el área: cuántas preguntas trae cada curso y qué temas se repiten más. Con tu área ajusto el plan, el diagnóstico y los simulacros.</p>
        <div class="areas">${['I', 'II', 'III', 'IV', 'V'].map((a) => `<button class="area-btn" data-acc="area" data-a="${a}"><strong>Área ${a}</strong><span>${AR[a] ? AR[a].ex + ' exámenes analizados' : 'sin exámenes'}</span></button>`).join('')}</div>
        <p class="mini">Tu carrera figura con su área en el prospecto de admisión. Puedes cambiarla en Ajustes.</p></section>`;
    } else if (!d.diag.hecho) {
      const enCurso = d.diag.cola && d.diag.cola.length;
      foco = `<section class="foco"><p class="eyebrow">Paso 1</p><h2>${enCurso ? 'Termina tu diagnóstico' : 'Primero, veamos cuánto sabes'}</h2><p>Una o dos preguntas por tema. Con eso sé desde qué nivel empezar cada uno. Si no sabes, marca «No lo sé todavía»: adivinar me confunde.</p>
        <div class="foco-acc"><a class="btn btn-primario btn-grande" href="#diagnostico">${ico('diana')} ${enCurso ? 'Continuar el diagnóstico' : 'Hacer el diagnóstico'}</a><a class="btn btn-suave" href="#cursos">Ir directo a los cursos</a></div></section>`;
    } else {
      const pl = armarPlan(), S = pl.sem[pl.actual], pend = pendientes(S), prim = pend[0];
      foco = `<section class="foco foco-hoy"${prim ? ` style="${cc(TEMAS[prim[1]].curso.id)}"` : ''}>${prim ? tileCurso(TEMAS[prim[1]].curso.id, 'foco-tile') : ''}<p class="eyebrow">Semana ${S.n} de ${pl.N} · ${faseDe(pl, pl.actual)}</p>
        ${prim ? `<h2>${esc(TEMAS[prim[1]].titulo)}</h2><p class="foco-sub">${esc(TEMAS[prim[1]].curso.nombre)} · ${QUE[prim[0]]}</p>
          <div class="foco-acc"><button class="btn btn-primario btn-grande" data-acc="plan-ir" data-id="${prim[1]}" data-n="${TAREA[prim[0]].n}">${ico('play')} Empezar</button><span class="mini">${pend.length} tarea${pend.length === 1 ? '' : 's'} esta semana · <a href="#plan">ver el plan</a></span></div>`
          : `<h2>¡Semana completa!</h2><p>Hiciste todo lo de esta semana. Mídete con un simulacro o adelanta la siguiente.</p><div class="foco-acc"><a class="btn btn-primario btn-grande" href="#simulacro">${ico('reloj')} Hacer un simulacro</a><a class="btn btn-suave" href="#plan">Ver el plan</a></div>`}
        ${pend.length > 1 ? `<ol class="despues">${pend.slice(1, 4).map(([g, id]) => `<li><button class="fila-tarea" style="${cc(TEMAS[id].curso.id)}" data-acc="plan-ir" data-id="${id}" data-n="${TAREA[g].n}">${tileCurso(TEMAS[id].curso.id, 'mini')}<span class="ft-t"><strong>${esc(TEMAS[id].titulo)}</strong><small>${QUE[g]}</small></span>${ico('flecha')}</button></li>`).join('')}</ol>` : ''}</section>`;
    }
    const nErr = Object.keys(E.d.ej).filter((id) => E.d.ej[id][0] !== 1).length;
    const atajos = `<section class="atajos">
      <a class="atajo" href="#repaso" style="--cc:#7b5cff"><span class="at-ico">${ico('repetir')}</span><strong>Repaso</strong><span>${rep ? rep + ' pendiente' + (rep === 1 ? '' : 's') + ' hoy' : 'Nada pendiente hoy'}</span></a>
      <a class="atajo" href="#examenes" style="--cc:#1e8fe0"><span class="at-ico">${ico('reloj')}</span><strong>Examen real</strong><span>${rangoReales()}</span></a>
      <a class="atajo" href="#errores" style="--cc:#ef5b4b"><span class="at-ico">${ico('alerta')}</span><strong>Mis errores</strong><span>${nErr ? nErr + ' por corregir' : 'Aún no tienes'}</span></a>
      ${ctxPred() ? `<a class="atajo" href="#prediccion" style="--cc:#12a36b"><span class="at-ico">${ico('bola')}</span><strong>Predicción ${PROX}</strong><span>lo que más puede venir</span></a>` : ''}</section>`;
    const bienvenida = d.perfil.vioGuia || tot.n > 0 ? '' : `<section class="bienvenida"><div><p class="eyebrow">Cómo funciona</p><h2>Cuatro cosas y ya sabes usarlo</h2></div>
      <ol class="pasos-uso">
        <li><span class="pu-ico">${ico('play')}</span><strong>Toca «Empezar»</strong><span>Cada día te digo qué estudiar según tu plan.</span></li>
        <li><span class="pu-ico">${ico('libro')}</span><strong>Aprende y mira</strong><span>Teoría una idea por pantalla y ejemplos resueltos paso a paso.</span></li>
        <li><span class="pu-ico">${ico('ok')}</span><strong>Elige y «Comprobar»</strong><span>Escribe en la hoja, elige tu respuesta y compruébala.</span></li>
        <li><span class="pu-ico foco">${ico('foco')}</span><strong>¿Te trabaste? El foquito</strong><span>«Resolver» te lo explica con el método tradicional y el rápido.</span></li>
      </ol>
      <div class="fila"><button class="btn btn-primario" data-acc="guia-ok">Entendido</button><a class="btn btn-suave" href="#guia">Leer la guía completa</a></div></section>`;
    const temasEx = temasListos().filter((t) => nivelTema(t.id) >= 4).length;
    const datos = `<section class="datos">
      <div><span class="num">${tot.n}</span><span class="rot">ejercicios resueltos</span></div>
      <div><span class="num">${tot.n ? pct(tot.ok / tot.n) + ' %' : '—'}</span><span class="rot">aciertos sin ayuda</span></div>
      <div><span class="num">${temasEx}<small>/${temasListos().length}</small></span><span class="rot">temas a nivel examen</span></div>
      <div><span class="num">${E.enRepaso()}</span><span class="rot">en repaso</span></div></section>`;
    const cursos = `<section><div class="sec-cab"><h2>Tus cursos</h2><a href="#cursos">Ver todos</a></div><div class="cursos">${IDX.cursos.filter((c) => enArea(c.id)).map((c) => {
      const m = dominioCurso(c);
      return `<button class="curso" style="${cc(c.id)}" data-acc="ver-curso" data-c="${c.id}"><span class="curso-cab2">${tileCurso(c.id)}<span class="curso-n">${esc(c.nombre)}</span></span><span class="barra"><i style="width:${pct(m)}%"></i></span><span class="curso-d">${c.temas.length} temas · ${pct(m)} % de la escalera</span></button>`;
    }).join('')}</div></section>`;
    return `<div class="pagina">${cab}${bienvenida}${foco}${atajos}${datos}${cursos}</div>`;
  };

  // ── Plan ──
  V.plan = function () {
    const pl = armarPlan(), dias = diasParaExamen(), act = pl.sem[pl.actual], av = avanceSemana(act);
    const nFund = Math.ceil(pl.W * 0.45), nEx = pl.W - nFund;
    const semanas = pl.sem.map((S, k) => {
      const a = avanceSemana(S), hecha = a.n > 0 && a.ok === a.n;
      const grupos = ['nuevos', 'examen', 'fuerte'].filter((g) => S[g].length).map((g) => `<div class="sem-g"><h3>${TAREA[g].t} <small>${TAREA[g].nota}</small></h3><ul class="tareas">${S[g].map((id) => { const h = TAREA[g].hecho(id), t = TEMAS[id]; return `<li><button class="tarea${h ? ' lista' : ''}" style="${cc(t.curso.id)}" data-acc="plan-ir" data-id="${id}" data-n="${TAREA[g].n}"><span class="caja">${h ? ico('ok') : ''}</span><span class="tt"><span>${esc(t.titulo)}</span><small><i class="chip-dot"></i>${esc(t.curso.nombre)}${g === 'nuevos' ? '' : ' · tu nivel: ' + nivelTema(id)}</small></span></button></li>`; }).join('')}</ul></div>`).join('');
      const extra = k >= 2 || S.final ? `<div class="sem-g"><h3>Además <small>para medirte</small></h3><ul class="tareas"><li><a class="tarea${simEnSemana(S) ? ' lista' : ''}" href="#simulacro"><span class="caja">${simEnSemana(S) ? ico('ok') : ''}</span><span class="tt"><span>Simulacro de la semana</span><small>${S.final ? 'formato UNCP completo' : 'medio examen o rápido'}</small></span></a></li><li><a class="tarea" href="#repaso"><span class="caja"></span><span class="tt"><span>Repaso de lo que fallaste</span><small>todos los días, 10 minutos</small></span></a></li></ul></div>` : '';
      return `<details class="semana${k === pl.actual ? ' actual' : ''}${hecha ? ' hecha' : ''}"${k === pl.actual ? ' open' : ''}><summary><span class="sem-n">${S.n}</span><span class="sem-t">Semana ${S.n} · ${faseDe(pl, k)}${k === pl.actual ? ' · esta semana' : ''}</span><span class="sem-d">${fechaCorta(S.desde)} al ${fechaCorta(S.hasta)}</span><span class="sem-p">${a.ok} de ${a.n}</span></summary><div class="sem-c">${grupos || '<p class="mini">Semana solo de repaso y simulacros.</p>'}${extra}</div></details>`;
    }).join('');
    const top = rutaOrdenada().filter((t) => (E.dominio(t.id) || 0) < 0.7).slice(0, 5);
    return `<div class="pagina"><header class="cab-buho"><div><p class="eyebrow">Tu plan${E.d.perfil.area ? ' · Área ' + E.d.perfil.area : ''}</p><h1>Plan de ${pl.N} semanas</h1></div>${escena('camina')}</header>
      <p class="bajada">Cada semana avanzas un poco de cada curso. Lo que aprendes una semana (niveles 1 a 3) regresa dos semanas después a <strong>nivel examen</strong> (4 y 5, con preguntas reales de la UNCP) y cuatro semanas después en su versión <strong>más fuerte</strong> (6).${pl.R ? ' Las ' + (pl.R === 1 ? 'última semana es' : 'dos últimas semanas son') + ' de repaso y simulacros.' : ''} Toca una tarea para empezarla.</p>
      <div class="plan-cab">
        <div><span class="num">${act.n}<small> de ${pl.N}</small></span><span class="rot">semana actual</span></div>
        <div><span class="num">${dias != null && dias >= 0 ? dias : '—'}</span><span class="rot">${dias != null && dias >= 0 ? 'días para tu examen' : 'pon la fecha de tu examen'}</span></div>
        <div><span class="num">${av.ok}<small> de ${av.n}</small></span><span class="rot">tareas de esta semana</span></div>
        <div><span class="num">${temasListos().filter((t) => nivelTema(t.id) >= 4).length}</span><span class="rot">temas ya a nivel examen</span></div>
      </div>
      ${pl.conFecha ? '' : `<p class="aviso">Aún no pones la fecha de tu examen: el plan dura ${pl.N} semanas desde el ${fechaCorta(E.d.plan.inicio)}. <a href="#ajustes">Poner la fecha</a></p>`}
      <div class="fases" aria-hidden="true"><span style="--n:${nFund}" class="${pl.actual < nFund ? 'on' : ''}">Fundamentos</span>${nEx > 0 ? `<span style="--n:${nEx}" class="${pl.actual >= nFund && pl.actual < pl.W ? 'on' : ''}">Nivel examen</span>` : ''}${pl.R ? `<span style="--n:${pl.R}" class="${pl.actual >= pl.W ? 'on' : ''}">Repaso final</span>` : ''}</div>
      ${semanas}
      ${top.length ? `<h2>Lo que más puntos te da ahora</h2><p class="guia">Los temas que más se repiten en el examen${E.d.perfil.area ? ' de tu área' : ''} y que menos dominas.</p><ol class="lista-temas">${top.map(filaTema).join('')}</ol>` : ''}</div>`;
  };

  // ── Cursos ──
  function filaTema(t) {
    const m = E.dominio(t.id), es = estado(m), fn = frecNivel(t), niv = nivelTema(t.id);
    const frec = t.curso.id === 'nv' ? 'Base' : FREC_TXT[fn];
    return `<li><a class="tema-fila${t.lista ? '' : ' pronto'}" ${t.lista ? `href="#tema-${t.id}"` : ''}>${anillo(niv, 44)}<span class="tf-t"><strong>${esc(t.titulo)}</strong><small><span class="frec f${t.curso.id === 'nv' ? 0 : fn}" aria-hidden="true"><i></i><i></i><i></i></span>${frec}${t.nReal ? ' · ' + t.nReal + ' de examen' : ''}</small></span><span class="estado ${es.c}">${es.t}</span>${ico('flecha', 'tf-ir')}</a></li>`;
  }
  function htmlListaCursos() {
    const f = ui.filtro, q = norm(f.q.trim());
    const secs = IDX.cursos.filter((c) => !f.curso || c.id === f.curso).map((c) => {
      const ts = c.temas.filter((t) => !q || norm(t.titulo).includes(q) || norm(c.nombre).includes(q));
      if (!ts.length) return '';
      return `<section class="curso-sec" style="${cc(c.id)}"><div class="curso-cab">${tileCurso(c.id)}<h2>${esc(c.nombre)}</h2><span class="barra"><i style="width:${pct(dominioCurso(c))}%"></i></span><span class="mini">${ts.length} tema${ts.length === 1 ? '' : 's'}</span></div><ol class="lista-temas">${ts.map((t) => filaTema(TEMAS[t.id])).join('')}</ol></section>`;
    }).join('');
    return secs || `<div class="vacio">${buho('piensa', 's')}<p>No encontré temas con «${esc(f.q)}». Prueba con otra palabra.</p></div>`;
  }
  V.cursos = function () {
    const f = ui.filtro;
    return `<div class="pagina"><header class="cab-buho"><div><p class="eyebrow">Temario oficial UNCP</p><h1>Cursos</h1></div>${escena('lee')}</header>
      <label class="buscar">${ico('buscar')}<input id="buscar" type="search" placeholder="Busca un tema: conjuntos, edades, tildes…" value="${esc(f.q)}" autocomplete="off" aria-label="Buscar un tema"></label>
      <div class="chips-filtro" role="group" aria-label="Filtrar por curso">${chipsCurso(f.curso, 'filtro-curso')}</div>
      <p class="mini leyenda">${anillo(3, 22)} El anillo muestra cuántos de los 6 niveles superaste. Las rayitas indican cuánto se repite el tema en el examen${E.d.perfil.area ? ' de tu área' : ''}.</p>
      <div id="lista-cursos">${htmlListaCursos()}</div></div>`;
  };

  // ── Portada de un tema ──
  function vistaTema(tid) {
    const t = TEMAS[tid];
    if (!t) return fallo('Ese tema no existe.');
    if (!DATOS[t.curso.id]) { cargarCurso(t.curso.id).then(pintar, () => { $('#vista').innerHTML = fallo(); }); return cargando('Abriendo el tema…'); }
    const L = DATOS[t.curso.id].temas[tid], T = E.d.temas[tid] || {}, niv = calcNivel(tid), sig = siguientePaso(tid), m = E.dominio(tid), es = estado(m);
    const porNivel = {}; for (const e of L.ejercicios) (porNivel[e.nivel] = porNivel[e.nivel] || []).push(e);
    const peldanos = [1, 2, 3, 4, 5, 6].map((n) => {
      const xs = porNivel[n] || [], R = xs.length ? infoRung(tid, n) : null, nr = xs.filter((e) => e.src).length;
      return `<button class="peldano${R && R.sup ? ' sup' : ''}${sig.modo === 'practica' && sig.n === n ? ' sig' : ''}" data-acc="clase" data-id="${tid}" data-modo="practica" data-n="${n}"${xs.length ? '' : ' disabled'}><span class="p-n">${R && R.sup ? ico('ok') : n}</span><span class="p-t">${NIVEL[n]}</span><span class="p-c">${xs.length ? R.ok + ' de ' + xs.length : 'sin ejercicios'}</span>${nr ? `<span class="p-r">${nr} de examen</span>` : ''}</button>`;
    }).join('');
    const paso = (hecho, n, titulo, txt, acciones) => `<li class="${hecho ? 'hecho' : ''}"><span class="rt-n">${hecho ? ico('ok') : n}</span><div class="rt-c"><h2>${titulo}</h2><p>${txt}</p>${acciones}</div></li>`;
    return `<div class="pagina tema-v" style="${cc(t.curso.id)}">
      <a class="volver" href="#cursos">${ico('atras')} ${esc(t.curso.nombre)}</a>
      <header class="tema-cab">${tileCurso(t.curso.id, 'tema-glifo')}${anillo(niv, 76)}<div class="tema-cab-t"><h1>${esc(L.titulo)}</h1>${L.resumen ? `<p class="bajada">${esc(L.resumen)}</p>` : ''}<div class="tema-meta"><span class="estado ${es.c}">${es.t}${m != null ? ' · ' + pct(m) + ' %' : ''}</span>${chipPred(t)}${frecTexto(t) ? `<span class="mini">${esc(frecTexto(t))}</span>` : ''}</div></div></header>
      <div class="tema-acc"><button class="btn btn-primario btn-grande" data-acc="clase" data-id="${tid}" data-modo="${sig.modo}" data-n="${sig.n || 0}">${ico('play')} ${esc(sig.txt)}</button>${L.teoria.length ? `<button class="btn btn-grande" data-acc="cajon" data-id="${tid}">${ico('libro')} Formulario y teoría</button>` : ''}${t.nPred ? `<button class="btn btn-grande" data-acc="pred-practicar" data-id="${tid}">${ico('bola')} Predicción ${PROX}</button>` : ''}</div>
      <ol class="ruta-tema">
        ${paso(T.teo, 1, 'Aprende la teoría', `${L.teoria.length} tarjetas: una idea por pantalla, con su ejemplo y su figura.`, `<button class="btn" data-acc="clase" data-id="${tid}" data-modo="aprender">${T.teo ? 'Repasar' : 'Empezar'}</button>`)}
        ${paso(T.ej, 2, 'Mira cómo se resuelve', `${L.ejemplos.length} ejemplos con la idea clave, el método tradicional y el método rápido, paso a paso.`, `<button class="btn" data-acc="clase" data-id="${tid}" data-modo="ejemplos"${L.ejemplos.length ? '' : ' disabled'}>${T.ej ? 'Volver a verlos' : 'Ver ejemplos'}</button>`)}
        ${paso(niv >= 6, 3, 'Practica por niveles', 'De lo fácil a lo más fuerte. Desde el nivel 3 hay preguntas reales de la UNCP; el 4 es el nivel del examen. Superas un nivel al resolver sin ayuda la mayoría de sus ejercicios.', `<div class="peldanos">${peldanos}</div>`)}
      </ol>
      ${L.examen ? `<details class="plegable"><summary>Así lo pregunta la UNCP</summary><div>${rico(L.examen)}</div></details>` : ''}
      ${htmlHist(tid, L)}
      ${L.prerrequisitos && L.prerrequisitos.length ? `<p class="mini">Antes conviene saber: ${L.prerrequisitos.filter((p) => TEMAS[p]).map((p) => `<a href="#tema-${p}">${esc(TEMAS[p].titulo)}</a>`).join(', ')}.</p>` : ''}
    </div>`;
  }
  // Cómo vino el tema en los exámenes desde 2023: la evidencia de la predicción, con sus preguntas reales.
  function htmlHist(tid, L) {
    const H = L.hist || []; if (!H.length) return '';
    const ids = [...new Set(H.map((h) => h[3]).filter((id) => id && EJ[id]))];
    const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    return `<details class="plegable hist"><summary>Así vino en los últimos exámenes</summary><div><ol class="hist-lista">${H.map(([ex, a, pat]) => `<li><span class="h-ex">${esc(ex)}${a ? ' · Área ' + esc(a) : ''}</span><span class="h-p">${esc(cap(pat))}</span></li>`).join('')}</ol>${ids.length ? `<button class="btn" data-acc="hist-practicar" data-id="${tid}">${ico('play')} Resolver ${ids.length === 1 ? 'esa pregunta' : 'estas ' + ids.length + ' preguntas'}</button>` : ''}</div></details>`;
  }
  // Probabilidad de que el tema venga en el próximo examen, en el área del alumno.
  function chipPred(t) {
    if (!t || t.curso.id === 'nv') return '';
    const C = ctxPred(), p = prTema(t, C)[0];
    return C ? `<a class="chip pred ${nivelProb(p)}" href="#prediccion">${ico('bola')} ${p > 0 ? pctTxt(p) + ' de venir en el ' + PROX : 'Poco probable en el ' + PROX}</a>` : '';
  }
  function vistaClase(tid) {
    const t = TEMAS[tid]; if (!t || !t.lista) return fallo('Ese tema no existe.');
    if (!ui.pl || ui.pl.tipo !== 'clase' || ui.pl.tid !== tid) {
      if (!DATOS[t.curso.id]) { cargarCurso(t.curso.id).then(pintar, () => { $('#vista').innerHTML = fallo(); }); return cargando('Preparando la clase…'); }
      prepararClase(tid, null, 0, 'tema-' + tid);
    }
    return vistaPlayer();
  }

  // ── Diagnóstico ──
  function colaDiag(modo, bloques) {
    const cola = [], porTema = {}, grupos = {};
    for (const e of IDX.diag || []) (grupos[e.tema] = grupos[e.tema] || []).push(e);
    for (const tid in grupos) { const g = grupos[tid].sort((a, b) => a.nivel - b.nivel); porTema[tid] = g.length > 1 ? { n1: g[0].id, n2: g[g.length - 1].id } : { n1: null, n2: g[0].id }; }
    for (const c of IDX.cursos) {
      if ((c.bloque !== 'base' && !bloques[c.bloque]) || !enArea(c.id)) continue;
      let ts = c.temas.filter((t) => porTema[t.id] && (porTema[t.id].n1 || porTema[t.id].n2)).map((t) => TEMAS[t.id]);
      if (modo === 'rapido') ts = ts.sort((a, b) => peso(b) - peso(a)).slice(0, c.id === 'nv' ? 4 : 3);
      for (const t of c.temas) if (ts.find((x) => x.id === t.id)) cola.push({ tema: t.id, n1: porTema[t.id].n1 || null, n2: porTema[t.id].n2 || null });
    }
    return cola;
  }
  function idDiag() { const g = E.d.diag, it = g.cola && g.cola[g.i]; if (!it) return null; return it[g.fase || (it.n2 ? 'n2' : 'n1')]; }
  function responderDiag(ok) {
    const g = E.d.diag, it = g.cola[g.i]; if (!it) return;
    const fase = g.fase || (it.n2 ? 'n2' : 'n1');
    if (fase === 'n2') { if (ok) { g.res[it.tema] = 2; g.i++; g.fase = null; } else if (it.n1) g.fase = 'n1'; else { g.res[it.tema] = 0; g.i++; g.fase = null; } }
    else { g.res[it.tema] = ok ? 1 : 0; g.i++; g.fase = null; }
    if (g.i >= g.cola.length) terminarDiag();
    E.guardar(); ui.anim = 'paso'; repintar(true);
  }
  function terminarDiag() {
    const g = E.d.diag, VAL = { 2: 0.62, 1: 0.36, 0: 0.12 };
    for (const tid in g.res) E.tema(tid).m = VAL[g.res[tid]];
    g.hecho = true; g.fecha = E.hoy(); g.cola = null; g.i = 0; g.fase = null;
  }
  function vistaDiagPlayer() {
    const g = E.d.diag, it = g.cola[g.i], fase = g.fase || (it.n2 ? 'n2' : 'n1'), e = EJ[it[fase]], t = TEMAS[it.tema];
    if (!e) { g.i++; g.fase = null; if (g.i >= g.cola.length) terminarDiag(); E.guardar(); return V.diagnostico(); }
    const st = estEj(e.id);
    const main = (fase === 'n1' && it.n2 ? '<p class="aviso">Probemos con una más sencilla del mismo tema.</p>' : '') + htmlEjCuerpo(e, 'diag') + '<p class="mini centro">No te digo si acertaste: el diagnóstico solo mide.</p>';
    const bar = `<button class="btn btn-suave" data-acc="nose">No lo sé todavía</button>${btnPrim('diag-sig', 'Siguiente ' + ico('flecha'), st.sel < 0 ? ' disabled' : '')}`;
    return shell({ x: 'diag-pausa', xTxt: 'Pausar el diagnóstico', titulo: 'Diagnóstico', sub: esc(t.curso.nombre + ' · tema ' + (g.i + 1) + ' de ' + g.cola.length), prog: pct(g.i / g.cola.length), tools: herramientas(true, null), main, bar });
  }
  V.diagnostico = function () {
    const g = E.d.diag;
    if (g.cola && g.cola.length && g.i < g.cola.length) return vistaDiagPlayer();
    if (g.hecho) {
      const filas = IDX.cursos.map((c) => {
        const ts = c.temas.filter((t) => g.res[t.id] != null); if (!ts.length) return '';
        const m = ts.reduce((a, t) => a + g.res[t.id], 0) / (ts.length * 2);
        return `<li><span class="curso-n">${esc(c.nombre)}</span><span class="barra"><i style="width:${pct(m)}%"></i></span><span class="curso-d">${ts.filter((t) => g.res[t.id] === 2).length} de ${ts.length} a nivel examen</span></li>`;
      }).join('');
      return `<div class="pagina angosto"><header class="cab-buho"><div><p class="eyebrow">Diagnóstico del ${esc(g.fecha)}</p><h1>Tu punto de partida</h1></div>${escena('feliz')}</header>
        <p>Con tus respuestas calculé tu nivel en cada tema. Tu plan empieza por lo que más viene en el examen y menos dominas.</p>
        <ul class="niveles">${filas}</ul>
        <h2>Empieza por aquí</h2><ol class="lista-temas">${rutaOrdenada().slice(0, 5).map(filaTema).join('')}</ol>
        <div class="fila"><a class="btn btn-primario btn-grande" href="#inicio">${ico('play')} Ir a mi clase de hoy</a><button class="btn btn-suave" data-acc="diag-repetir">Repetir el diagnóstico</button></div></div>`;
    }
    const nR = colaDiag('rapido', ui.diagBloques).length, nC = colaDiag('completo', ui.diagBloques).length;
    if (!nC) return `<div class="pagina angosto"><h1>Diagnóstico</h1><div class="vacio"><p>Todavía no hay preguntas de diagnóstico cargadas.</p></div></div>`;
    return `<div class="pagina angosto"><header class="cab-buho"><div><p class="eyebrow">Paso 1</p><h1>Diagnóstico de nivel</h1></div>${escena('piensa')}</header>
      <p class="bajada">Por cada tema te hago una pregunta de nivel examen. Si la aciertas, pasamos al siguiente; si no, una más sencilla para saber si empezamos desde la base. No hay nota.</p>
      <fieldset class="opciones"><legend>¿Qué evaluamos?</legend>
        <label><input type="checkbox" id="dg-mat" data-acc="dg-bloque" data-b="matematica"${ui.diagBloques.matematica ? ' checked' : ''}> Matemática y razonamiento matemático</label>
        <label><input type="checkbox" id="dg-com" data-acc="dg-bloque" data-b="comunicacion"${ui.diagBloques.comunicacion ? ' checked' : ''}> Comunicación y razonamiento verbal</label>
        ${enArea('f1') && IDX.cursos.some((c) => c.bloque === 'ciencias' && c.temas.some((t) => t.lista)) ? `<label><input type="checkbox" id="dg-cie" data-acc="dg-bloque" data-b="ciencias"${ui.diagBloques.ciencias ? ' checked' : ''}> Física</label>` : ''}
      </fieldset>
      <div class="dos">
        <button class="tarjeta-btn" data-acc="diag-ini" data-m="rapido"><strong>Rápido</strong><span>${nR} temas, los que más vienen. Unos ${Math.round(nR * 1.6)} minutos.</span></button>
        <button class="tarjeta-btn" data-acc="diag-ini" data-m="completo"><strong>Completo</strong><span>${nC} temas. Puedes pausar y seguir otro día.</span></button>
      </div></div>`;
  };

  // ── Repaso y reto (usan la clase) ──
  V.repaso = function () {
    if (ui.pl && ui.pl.tipo === 'repaso') return vistaPlayer();
    const ids = E.pendientesRepaso();
    if (!ids.length) return `<div class="pagina angosto"><header class="cab-buho"><div><p class="eyebrow">Repaso espaciado</p><h1>Nada pendiente</h1></div>${escena('feliz')}</header><p class="bajada">Aquí regresan los ejercicios que fallaste o resolviste mirando la solución: al día siguiente, y luego a los 3, 7 y 16 días, hasta que los aciertes sin ayuda. En seguimiento: ${E.enRepaso()}.</p><a class="btn btn-primario btn-grande" href="#inicio">Volver a Hoy</a></div>`;
    const cursos = ids.map((id) => { const tid = (E.d.ej[id] || [])[5]; return TEMAS[tid] && TEMAS[tid].curso.id; }).filter(Boolean);
    if (cursos.some((c) => !DATOS[c])) { cargarCursos(cursos).then(pintar, () => { $('#vista').innerHTML = fallo(); }); return cargando('Buscando tus ejercicios pendientes…'); }
    cursos.forEach(indexar);
    crearPlayer({ tipo: 'repaso', pasos: ids.filter((id) => EJ[id]).slice(0, 10).map((id) => ({ t: 'ej', id })), titulo: 'Repaso', sub: 'lo que todavía no es tuyo', volver: 'inicio' });
    return vistaPlayer();
  };
  V.reto = function () {
    if (ui.pl && ui.pl.tipo === 'reto') return vistaPlayer();
    const cand = rutaOrdenada().filter((t) => t.nReal > 0).slice(0, 8), cursos = cand.map((t) => t.curso.id);
    if (!cand.length) return `<div class="pagina angosto"><h1>Reto UNCP</h1><div class="vacio"><p>Todavía no hay preguntas de examen real en el banco.</p></div></div>`;
    if (cursos.some((c) => !DATOS[c])) { cargarCursos(cursos).then(pintar, () => { $('#vista').innerHTML = fallo(); }); return cargando('Eligiendo preguntas de examen…'); }
    cursos.forEach(indexar);
    const ids = [];
    for (const t of mezclar(cand)) {
      const rs = DATOS[t.curso.id].temas[t.id].ejercicios.filter((e) => e.src);
      const nuevas = rs.filter((e) => !E.intento(e.id)), pool = nuevas.length ? nuevas : rs;
      if (pool.length) ids.push(mezclar(pool)[0].id);
      if (ids.length >= 5) break;
    }
    crearPlayer({ tipo: 'reto', pasos: ids.map((id) => ({ t: 'ej', id })), titulo: 'Reto UNCP', sub: 'preguntas reales de admisión', volver: 'inicio' });
    return vistaPlayer();
  };

  // ── Simulacro ──
  const TIPOS_SIM = [
    { id: 'completo', nombre: 'Formato UNCP', f: 1, nota: 'Todas las preguntas de los cursos del programa, con las cantidades del examen de tu área.' },
    { id: 'medio', nombre: 'Medio examen', f: 0.5, nota: 'La mitad, con las mismas proporciones.' },
    { id: 'rapido', nombre: 'Rápido', f: 0.2, nota: 'Para un rato libre.' },
  ];
  function armarSimulacro(tipo) {
    const ids = [], bloques = [];
    for (const b of formato()) {
      const n = Math.max(1, Math.round(b.n * tipo.f));
      let pool = [];
      for (const c of b.cursos) if (DATOS[c]) for (const tid in DATOS[c].temas) pool = pool.concat(DATOS[c].temas[tid].ejercicios.filter((e) => e.nivel >= 3 || e.src));
      const punt = (e) => (e.src ? 0 : 2) + (E.intento(e.id) ? 1 : 0) + Math.random() * 0.9;
      const eleg = pool.map((e) => [punt(e), e]).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
      eleg.sort((a, b) => String(a.lectura || a.id).localeCompare(String(b.lectura || b.id)));
      eleg.forEach((e) => { ids.push(e.id); bloques.push(b.id); });
    }
    ids.forEach((id) => { delete ui.ej[id]; HJ.olvidar(id); });
    return { ids, bloques, i: 0, t0: Date.now(), dur: Math.round(ids.length * 135), fin: false, tipo: tipo.nombre, rejilla: false };
  }
  const BLOQUE_DE = { ar: 'MAT', es: 'MAT', al: 'MAT', ge: 'MAT', tr: 'MAT', nv: 'MAT', f1: 'FIS', f2: 'FIS', co: 'COM', li: 'COM', rm: 'RM', rv: 'RV' };
  function armarReal(g) {
    const ids = g.ids.filter((id) => EJ[id]);
    ids.forEach((id) => { delete ui.ej[id]; HJ.olvidar(id); });
    const bloques = ids.map((id) => BLOQUE_DE[(TEMAS[EJ[id].tema] || { curso: { id: 'ar' } }).curso.id] || 'MAT');
    return { ids, bloques, i: 0, t0: Date.now(), dur: Math.round(ids.length * RITMO), fin: false, tipo: g.ex + ' · Área ' + g.area, real: true, rejilla: false };
  }
  function iniciarSim(armar) {
    ui.sim = { cargando: true }; ir('simulacro');
    cargarCursos(IDX.cursos.filter((c) => c.bloque !== 'base').map((c) => c.id)).then(() => {
      ui.sim = armar();
      if (!ui.sim.ids.length) { ui.sim = null; $('#vista').innerHTML = fallo('Todavía no hay suficientes preguntas para este examen.'); return; }
      ui.sim.reloj = setInterval(() => {
        const s = ui.sim; if (!s || s.fin) return;
        const q = s.dur - (Date.now() - s.t0) / 1000, el = $('#sim-reloj');
        if (el) { el.querySelector('b').textContent = tiempoTxt(q); el.classList.toggle('poco', q < 300); }
        if (q <= 0) { terminarSim(); if (rutaActual() === 'simulacro') repintar(true); }
      }, 1000);
      repintar(true);
    }, () => { ui.sim = null; $('#vista').innerHTML = fallo(); });
  }
  function terminarSim() {
    const s = ui.sim; if (!s || s.fin) return;
    s.fin = true; s.seg = Math.min(s.dur, Math.round((Date.now() - s.t0) / 1000)); clearInterval(s.reloj);
    let ok = 0; const porB = {};
    s.ids.forEach((id, k) => {
      const st = estEj(id), e = EJ[id], b = s.bloques[k]; porB[b] = porB[b] || { n: 0, ok: 0 }; porB[b].n++;
      if (st.sel >= 0) { const bien = st.sel === e.ans; if (bien) { ok++; porB[b].ok++; } E.registrar(e, bien, false); }
    });
    s.ok = ok; s.porB = porB;
    E.d.sim.push({ f: E.hoy(), tipo: s.tipo, n: s.ids.length, ok, seg: s.seg }); if (E.d.sim.length > 40) E.d.sim.shift();
    E.guardar();
  }
  function vistaSimPlayer() {
    const s = ui.sim, id = s.ids[s.i], e = EJ[id], resp = s.ids.filter((x) => estEj(x).sel >= 0).length, ult = s.i === s.ids.length - 1;
    const rejilla = s.rejilla ? `<div class="sim-nav" aria-label="Ir a una pregunta">${s.ids.map((x, k) => `<button class="sim-n${k === s.i ? ' act' : ''}${estEj(x).sel >= 0 ? ' resp' : ''}" data-acc="sim-ir" data-k="${k}" aria-label="Pregunta ${k + 1}">${k + 1}</button>`).join('')}</div>` : '';
    const tools = `<span class="pl-reloj" id="sim-reloj">${ico('reloj')}<b>${tiempoTxt(s.dur - (Date.now() - s.t0) / 1000)}</b></span><button class="pl-ico${s.rejilla ? ' on' : ''}" data-acc="sim-rejilla" aria-pressed="${s.rejilla}">${ico('rejilla')}<span>Preguntas</span></button>` + herramientas(true, null);
    let bar;
    if (ui.confirmar === 'sim-fin') bar = `<span class="pl-pregunta">¿Terminar? ${s.ids.length - resp ? 'Dejaste ' + (s.ids.length - resp) + ' sin responder.' : 'Respondiste todas.'}</span><div class="pl-bar-grupo"><button class="btn btn-suave" data-acc="cancelar">Seguir</button>${btnPrim('sim-fin-si', 'Terminar y ver resultados')}</div>`;
    else if (ui.confirmar === 'sim-salir') bar = `<span class="pl-pregunta">¿Salir? Se pierde este simulacro.</span><div class="pl-bar-grupo"><button class="btn btn-suave" data-acc="cancelar">Seguir</button><button class="btn btn-peligro btn-grande" data-acc="sim-salir-si">Salir</button></div>`;
    else bar = `${s.i > 0 ? `<button class="btn btn-suave" data-acc="sim-ant">${ico('atras')} Anterior</button>` : '<span></span>'}<div class="pl-bar-grupo"><span class="mini">${resp} de ${s.ids.length} respondidas</span>${ult ? btnPrim('sim-fin', 'Terminar') : btnPrim('sim-sig', 'Siguiente ' + ico('flecha'))}</div>`;
    return shell({ x: 'sim-salir', xTxt: 'Salir del examen', titulo: (s.real ? '' : 'Simulacro · ') + s.tipo, sub: esc(`Pregunta ${s.i + 1} de ${s.ids.length}`), prog: pct(s.i / s.ids.length), tools, main: rejilla + htmlEjCuerpo(e, 'sim'), bar });
  }
  V.simulacro = function () {
    const s = ui.sim;
    if (s && s.cargando) return cargando('Armando tu simulacro…');
    if (s && !s.fin) return vistaSimPlayer();
    if (s && s.fin) {
      return `<div class="pagina angosto"><div class="fin-cab" style="justify-content:flex-start">${buho(s.ok >= s.ids.length * 0.5 ? 'heroe' : 'animo', 'm')}</div><p class="eyebrow">${s.real ? 'Examen real' : 'Simulacro'} · ${esc(s.tipo)}</p><h1>${s.ok} de ${s.ids.length} correctas (${pct(s.ok / s.ids.length)} %)</h1>
        <p>Tiempo usado: ${tiempoTxt(s.seg)} de ${tiempoTxt(s.dur)}. Tu plan ya se actualizó con estos resultados.</p>
        <ul class="niveles">${FORMATO.filter((b) => s.porB[b.id]).map((b) => `<li><span class="curso-n">${b.nombre}</span><span class="barra"><i style="width:${pct(s.porB[b.id].ok / s.porB[b.id].n)}%"></i></span><span class="curso-d">${s.porB[b.id].ok} de ${s.porB[b.id].n}</span></li>`).join('')}</ul>
        <div class="fila"><button class="btn btn-primario btn-grande" data-acc="sim-nuevo">Rendir otro examen</button><a class="btn btn-suave" href="#errores">Ver mis errores</a></div>
        <h2>Revisión pregunta por pregunta</h2><p class="guia">Abre el foquito en las que fallaste: ahí está el puntaje que te falta.</p>
        ${s.ids.map((id, k) => `<article class="rev"><p class="rev-n">Pregunta ${k + 1}</p>${htmlEjCuerpo(EJ[id], 'revision')}</article>`).join('')}</div>`;
    }
    return V.examenes();
  };
  V.examenes = function () {
    const hist = E.d.sim.slice(-6).reverse(), F = formato(), A = areaInfo(), miA = E.d.perfil.area;
    const porEx = new Map();
    // Solo exámenes con preguntas suficientes para rendirlos como examen (12 o más).
    (IDX.bancoExamenes || []).forEach((g, k) => { if (g.ids.length < 12) return; if (!porEx.has(g.ex)) porEx.set(g.ex, []); porEx.get(g.ex).push([g, k]); });
    const mejor = (tipo) => { const xs = E.d.sim.filter((h) => h.tipo === tipo); return xs.length ? Math.max(...xs.map((h) => h.ok / h.n)) : null; };
    const reales = [...porEx.entries()].map(([ex, gs]) => `<div class="ex-real"><strong>${esc(ex)}</strong><div class="ex-areas">${gs.map(([g, k]) => { const m = mejor(g.ex + ' · Área ' + g.area); return `<button class="ex-area${g.area === miA ? ' mia' : ''}" data-acc="real-ini" data-k="${k}"><span>Área ${g.area}</span><small>${g.ids.length} preguntas · ${Math.round(g.ids.length * RITMO / 60)} min${m != null ? ' · tu mejor: ' + pct(m) + ' %' : ''}</small></button>`; }).join('')}</div></div>`).join('');
    return `<div class="pagina angosto"><header class="cab-buho"><div><p class="eyebrow">Entrenamiento</p><h1>Exámenes</h1></div>${escena('vamos')}</header>
      <p class="bajada">Ríndelos con tiempo, como el día del examen: 2 min 15 s por pregunta, sin foquito hasta el final. Al terminar ves tu nota por bloque y la solución de cada pregunta.</p>
      ${ctxPred() ? `<a class="pr-banner" href="#prediccion"><span class="at-ico">${ico('bola')}</span><span class="pr-banner-t"><strong>Predicción del Ordinario ${PROX}</strong><span>Los temas con más probabilidad de venir en tu área, un simulacro armado con esa predicción y ejercicios nuevos de sus modelos.</span></span>${ico('flecha')}</a>` : ''}
      <h2>Exámenes reales de la UNCP</h2>
      <p class="guia">Las preguntas de Matemática, Física y Comunicación de cada examen, en su orden original. No están las de Química y Biología, ni las que dependían de una foto o tenían la clave dudosa.${miA ? ' Tu área está resaltada.' : ''}</p>
      <div class="ex-lista">${reales || '<div class="vacio"><p>Todavía no hay exámenes reales en el banco.</p></div>'}</div>
      <h2>Simulacro mixto</h2>
      <p class="guia">Preguntas de varios exámenes con la proporción de tu área${E.d.perfil.area ? '' : ' (uso el Área I porque aún no eliges la tuya)'}: ${F.map((b) => `${b.n} de ${b.nombre.toLowerCase()}`).join(', ')}.${A ? (A.estimado ? ' Proporción estimada a partir del ' + esc(A.base) + '.' : ' Así vino en el ' + esc(A.base) + '.') : ''} Usa primero preguntas que aún no has visto.</p>
      <div class="tres">${TIPOS_SIM.map((t) => { const n = F.reduce((a, b) => a + Math.max(1, Math.round(b.n * t.f)), 0); return `<button class="tarjeta-btn" data-acc="sim-ini" data-t="${t.id}"><strong>${t.nombre}</strong><span>${n} preguntas · ${Math.round(n * RITMO / 60)} min. ${t.nota}</span></button>`; }).join('')}</div>
      ${hist.length ? `<h2>Tus últimos intentos</h2><div class="tabla-scroll"><table><thead><tr><th>Fecha</th><th>Examen</th><th>Aciertos</th><th>Tiempo</th></tr></thead><tbody>${hist.map((h) => `<tr><td>${esc(h.f)}</td><td>${esc(h.tipo)}</td><td>${h.ok} de ${h.n} (${pct(h.ok / h.n)} %)</td><td>${tiempoTxt(h.seg)}</td></tr>`).join('')}</tbody></table></div>` : ''}</div>`;
  };

  // ── Predicción del Ordinario 2027-I ──
  // Para cada tema: probabilidad de que venga en el área del alumno y cuántas preguntas trae cuando viene.
  // Sale de los 12 exámenes más recientes del área, pesando más los últimos (ver compilar.mjs). Si el área
  // tiene pocos exámenes analizados, se usa el promedio de las áreas que sí tienen.
  const PROX = '2027-I';
  function ctxPred() {
    const P = IDX.prediccion || {}, a = E.d.perfil.area;
    if (a && P[a]) return { a, info: P[a], modo: 'area' };
    if (!a && P.I) return { a: 'I', info: P.I, modo: 'defecto' };
    const areas = Object.keys(P);
    return areas.length ? { a, areas, modo: 'general' } : null;
  }
  function prTema(t, C) {
    if (!C || !t) return [0, 0];
    const pr = t.pr || {};
    if (C.modo !== 'general') return pr[C.a] || [0, 0];
    const xs = C.areas.map((x) => pr[x] || [0, 0]), si = xs.filter((x) => x[0] > 0);
    return [xs.reduce((s, x) => s + x[0], 0) / xs.length, si.length ? si.reduce((s, x) => s + x[1], 0) / si.length : 0];
  }
  // Temas de cada bloque del examen del alumno, del más probable al menos probable.
  function temasPred(C) {
    return formato().map((b) => {
      const ts = [];
      for (const cid of b.cursos) { const c = IDX.cursos.find((x) => x.id === cid); if (c) for (const t0 of c.temas) { const t = TEMAS[t0.id], [p, n] = prTema(t, C); if (p > 0) ts.push({ t, p, n: Math.max(1, n) }); } }
      return { b, ts: ts.sort((x, y) => y.p - x.p || y.n - x.n) };
    });
  }
  // Ejercicios de un tema para la predicción: primero los predictivos, luego las preguntas reales recientes;
  // dentro de cada grupo, los que aún no intentaste.
  function poolPred(t) {
    const L = t && DATOS[t.curso.id] && DATOS[t.curso.id].temas[t.id]; if (!L) return [];
    const anio = (e) => +((String(e.src || '').match(/20\d\d/) || [0])[0]);
    const rango = (e) => (e.pred ? 0 : e.src ? (anio(e) >= 2025 ? 1 : 2) : 3) + (E.intento(e.id) ? 4 : 0) + Math.random() * 0.8;
    return L.ejercicios.filter((e) => e.pred || e.src || e.nivel >= 4).map((e) => [rango(e), e]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  }
  // Simulacro predictivo: las preguntas de cada bloque se reparten entre sus temas según cuántas se espera
  // que traiga cada uno (probabilidad × preguntas cuando viene).
  function armarPredictivo() {
    const C = ctxPred(), ids = [], bloques = [];
    for (const { b, ts } of temasPred(C)) {
      const xs = ts.filter((x) => x.t.lista).map((x) => ({ e: x.p * x.n, pool: poolPred(x.t) })).filter((x) => x.pool.length);
      const tot = xs.reduce((s, x) => s + x.e, 0); if (!tot) continue;
      xs.forEach((x) => { x.q = b.n * x.e / tot; x.k = Math.min(x.pool.length, Math.floor(x.q)); });
      let falta = b.n - xs.reduce((s, x) => s + x.k, 0);
      for (const x of xs.slice().sort((u, v) => (v.q - v.k) - (u.q - u.k))) if (falta > 0 && x.k < x.pool.length) { x.k++; falta--; }
      for (const x of xs) while (falta > 0 && x.k < x.pool.length) { x.k++; falta--; }
      const eleg = [].concat(...xs.map((x) => x.pool.slice(0, x.k)));
      // Como en el examen: ordenadas por curso y tema, y las de una misma lectura, juntas.
      const ord = (e) => { const t = TEMAS[e.tema]; return IDX.cursos.indexOf(t.curso) * 100 + t.curso.temas.findIndex((y) => y.id === t.id); };
      eleg.sort((u, v) => ord(u) - ord(v) || String(u.lectura || u.id).localeCompare(String(v.lectura || v.id)));
      eleg.forEach((e) => { ids.push(e.id); bloques.push(b.id); });
    }
    ids.forEach((id) => { delete ui.ej[id]; HJ.olvidar(id); });
    return { ids, bloques, i: 0, t0: Date.now(), dur: Math.round(ids.length * RITMO), fin: false, tipo: 'Predictivo ' + PROX, rejilla: false };
  }
  // Práctica predictiva: de un tema, o una mezcla de los temas más probables que menos dominas.
  function idsPracticaPred(tid) {
    if (tid) return poolPred(TEMAS[tid]).slice(0, 6).map((e) => e.id);
    const C = ctxPred(), cand = [];
    for (const { ts } of temasPred(C)) for (const x of ts) if (x.t.lista && (x.t.nPred || x.t.nReal)) cand.push([x.p * (1.05 - estimado(x.t)) * (0.75 + Math.random() * 0.5), x.t]);
    const ids = [];
    for (const [, t] of cand.sort((u, v) => v[0] - u[0])) { const e = poolPred(t)[0]; if (e) ids.push(e.id); if (ids.length >= 10) break; }
    return ids;
  }
  // ids0: una lista fija (las preguntas reales con que vino el tema); si no, la elige la predicción.
  function practicarPred(tid, ids0) {
    const C = ctxPred(), cursos = tid ? [TEMAS[tid].curso.id] : [].concat(...temasPred(C).map((x) => x.b.cursos)).filter((c) => IDX.cursos.some((y) => y.id === c));
    const volver = (ui.pl && ui.pl.tipo === 'prediccion' && ui.pl.volver) || rutaActual();
    $('#vista').innerHTML = cargando('Eligiendo los ejercicios más probables…');
    cargarCursos(cursos).then(() => {
      const ids = ids0 ? ids0.filter((id) => EJ[id]) : idsPracticaPred(tid);
      if (!ids.length) { $('#vista').innerHTML = fallo('Todavía no hay ejercicios de predicción para este tema.'); return; }
      crearPlayer({ tipo: 'prediccion', tid: tid || '', pasos: ids.map((id) => ({ t: 'ej', id })), titulo: ids0 ? 'Así vino en el examen' : 'Predicción ' + PROX, sub: tid ? TEMAS[tid].titulo : 'los temas más probables', volver });
      if (rutaActual() === 'prediccion') { ui.anim = 'paso'; repintar(true); } else ir('prediccion');
    }, () => { $('#vista').innerHTML = fallo(); });
  }
  const pctTxt = (p) => Math.round(p * 100) + ' %';
  const nivelProb = (p) => (p >= 0.6 ? 'alta' : p >= 0.3 ? 'media' : 'baja');
  V.prediccion = function () {
    if (ui.pl && ui.pl.tipo === 'prediccion') return vistaPlayer();
    const C = ctxPred();
    if (!C) return `<div class="pagina angosto"><h1>Predicción ${PROX}</h1><div class="vacio"><p>Todavía no hay exámenes suficientes para predecir.</p></div></div>`;
    const grupos = temasPred(C), todos = [].concat(...grupos.map((g) => g.ts.map((x) => Object.assign({ b: g.b }, x))));
    const casi = todos.filter((x) => x.p >= 0.6), esperadas = casi.reduce((s, x) => s + x.p * x.n, 0);
    const nPred = todos.reduce((s, x) => s + (x.t.nPred || 0), 0), nSim = formato().reduce((s, b) => s + b.n, 0);
    const desde = C.info ? C.info.desde.replace(/^UNCP /, '') : '', hasta = C.info ? C.info.hasta.replace(/^UNCP /, '') : '';
    const base = C.modo === 'area' ? `los ${C.info.ex} exámenes más recientes del Área ${C.a} (de ${esc(desde)} a ${esc(hasta)})`
      : C.modo === 'defecto' ? `los ${C.info.ex} exámenes más recientes del Área I (de ${esc(desde)} a ${esc(hasta)}), porque aún no eliges tu área`
      : `los exámenes recientes de todas las áreas, porque del Área ${esc(C.a)} hay pocos analizados`;
    const fila = (x) => {
      const t = x.t, cid = t.curso.id, niv = nivelTema(t.id), np = nivelProb(x.p);
      const n = x.n >= 1.5 ? `unas ${String(Math.round(x.n * 10) / 10).replace('.', ',')} preguntas` : '1 pregunta';
      const prac = t.lista && (t.nPred || t.nReal) ? `<button class="pr-play" data-acc="pred-practicar" data-id="${t.id}" aria-label="Practicar ${esc(t.titulo)}">${ico('play')}</button>` : '<span class="pr-play vacio-p" aria-hidden="true"></span>';
      return `<li class="pr-fila ${np}" style="${cc(cid)}">${tileCurso(cid, 'mini')}<a class="pr-t" href="#tema-${t.id}"><strong>${esc(t.titulo)}</strong><small>${esc(t.curso.nombre)} · ${n} cuando viene${niv ? ' · tu nivel ' + niv + ' de 6' : ''}${t.nPred ? ' · ' + t.nPred + ' predictivos' : ''}</small></a><span class="pr-medida"><b>${pctTxt(x.p)}</b><span class="pr-barra" aria-hidden="true"><i style="width:${Math.round(x.p * 100)}%"></i></span></span>${prac}</li>`;
    };
    const secciones = grupos.filter((g) => g.ts.length).map(({ b, ts }) => {
      const vis = ts.slice(0, 8), resto = ts.slice(8);
      return `<section class="pr-bloque"><div class="sec-cab"><h2>${esc(b.nombre)}</h2><span class="mini">${b.n} pregunta${b.n === 1 ? '' : 's'} en tu examen</span></div>
        <ol class="pr-lista">${vis.map(fila).join('')}</ol>${resto.length ? `<details class="pr-mas"><summary>Ver ${resto.length} tema${resto.length === 1 ? '' : 's'} menos probable${resto.length === 1 ? '' : 's'}</summary><ol class="pr-lista">${resto.map(fila).join('')}</ol></details>` : ''}</section>`;
    }).join('');
    const top = todos.slice().sort((x, y) => y.p * y.n - x.p * x.n).slice(0, 5);
    return `<div class="pagina"><header class="cab-buho"><div><p class="eyebrow">Ordinario UNCP ${PROX}${C.modo === 'area' ? ' · Área ' + C.a : ''}</p><h1>Predicción del examen</h1></div>${escena('piensa')}</header>
      <p class="bajada">Qué temas tienen más probabilidad de venir en tu examen y cuántas preguntas suelen traer. La calculé con ${base}: cuenta en cuántos vino cada tema y pesa más los últimos.</p>
      <section class="foco pr-hero"><span class="c-tile foco-tile pr-tile" aria-hidden="true">${ico('bola')}</span><p class="eyebrow">Lo que casi seguro viene</p>
        <h2>${casi.length} tema${casi.length === 1 ? '' : 's'} con 60 % o más</h2>
        <p class="foco-sub">Juntos suelen dar unas ${Math.round(esperadas)} preguntas del examen. Los más fuertes: ${top.map((x) => `<a href="#tema-${x.t.id}">${esc(x.t.titulo)}</a>`).join(', ')}.</p>
        <div class="pr-acc">
          <button class="tarjeta-btn pr-op" data-acc="pred-sim"><span class="at-ico">${ico('reloj')}</span><strong>Simulacro predictivo</strong><span>${nSim} preguntas · ${Math.round(nSim * RITMO / 60)} min. Los temas en la proporción en que se espera que vengan.</span></button>
          <button class="tarjeta-btn pr-op" data-acc="pred-practicar"><span class="at-ico">${ico('bola')}</span><strong>Práctica predictiva</strong><span>10 ejercicios de los temas más probables que menos dominas, con su solución.</span></button>
        </div>
        ${nPred ? `<p class="mini">${nPred} ejercicios nuevos escritos para el ${PROX}, con los modelos de pregunta que la UNCP viene repitiendo.</p>` : ''}</section>
      ${secciones}
      <details class="plegable"><summary>Cómo se calcula</summary><div><p>De cada área tomo sus 12 exámenes más recientes. Cada examen pesa 0,8 veces lo que pesa el siguiente más nuevo, así lo último cuenta más. La probabilidad de un tema es la parte de ese peso que corresponde a los exámenes en que vino; las preguntas «cuando viene» son el promedio, con los mismos pesos.</p><p>Es una tendencia, no una garantía: la UNCP puede cambiar. Por eso tu plan igual recorre todo el temario y aquí solo eliges por dónde empezar.</p></div></details></div>`;
  };

  // ── Progreso y ajustes ──
  V.progreso = function () {
    const tot = E.totales(), dias = [];
    for (let k = 13; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); dias.push({ d: d.getDate(), n: E.d.dias[key] || 0 }); }
    const mx = Math.max(5, ...dias.map((x) => x.n));
    return `<div class="pagina angosto"><header class="cab-buho"><div><p class="eyebrow">Tu avance</p><h1>Progreso</h1></div>${escena('feliz')}</header>
      <section class="datos">
        <div><span class="num">${tot.n}</span><span class="rot">ejercicios resueltos</span></div>
        <div><span class="num">${tot.n ? pct(tot.ok / tot.n) + ' %' : '—'}</span><span class="rot">aciertos sin ayuda</span></div>
        <div><span class="num">${E.racha()}</span><span class="rot">días seguidos</span></div>
        <div><span class="num">${E.enRepaso()}</span><span class="rot">en repaso</span></div>
      </section>
      <h2>Últimos 14 días</h2>
      <div class="dias" role="img" aria-label="Ejercicios resueltos por día en los últimos 14 días">${dias.map((x) => `<div class="dia"><span class="dia-n">${x.n || ''}</span><i style="height:${Math.round(x.n / mx * 100)}%"></i><span class="dia-d">${x.d}</span></div>`).join('')}</div>
      ${Object.keys(E.d.ritmo || {}).length ? `<h2>Tu ritmo</h2><p class="guia">Tiempo promedio por ejercicio resuelto sin ayuda. En el examen tienes unos 2:15 por pregunta.</p><ul class="niveles">${IDX.cursos.filter((c) => E.d.ritmo[c.id] && E.d.ritmo[c.id][0]).map((c) => { const R = E.d.ritmo[c.id], prom = R[1] / R[0]; return `<li><span class="curso-n">${esc(c.nombre)}</span><span class="barra${prom > RITMO ? ' lenta' : ''}"><i style="width:${Math.min(100, pct(prom / (RITMO * 2)))}%"></i></span><span class="curso-d">${tiempoTxt(prom)} · ${R[0]} ejercicios</span></li>`; }).join('')}</ul>` : ''}
      <h2>Escalera por curso</h2>
      ${IDX.cursos.map((c) => `<details class="prog-curso" style="${cc(c.id)}"><summary><span class="curso-n">${tileCurso(c.id, 'mini')}${esc(c.nombre)}</span><span class="barra"><i style="width:${pct(dominioCurso(c))}%"></i></span><span class="curso-d">${pct(dominioCurso(c))} %</span></summary><ol class="lista-temas">${c.temas.map((t) => filaTema(TEMAS[t.id])).join('')}</ol></details>`).join('')}
      ${E.d.sim.length ? `<h2>Simulacros</h2><div class="tabla-scroll"><table><thead><tr><th>Fecha</th><th>Tipo</th><th>Aciertos</th><th>Tiempo</th></tr></thead><tbody>${E.d.sim.slice().reverse().map((h) => `<tr><td>${esc(h.f)}</td><td>${esc(h.tipo)}</td><td>${h.ok} de ${h.n} (${pct(h.ok / h.n)} %)</td><td>${tiempoTxt(h.seg)}</td></tr>`).join('')}</tbody></table></div>` : ''}</div>`;
  };
  V.ajustes = function () {
    const p = E.d.perfil;
    return `<div class="pagina angosto"><header class="cab-buho"><div><p class="eyebrow">Tus datos</p><h1>Ajustes</h1></div>${escena('hola')}</header>
      <section><h2>Apariencia</h2><p class="guia">El modo claro usa fondo blanco. El oscuro descansa la vista de noche.</p>
      <div class="segmento" role="group" aria-label="Tema"><button data-acc="tema-set" data-t="claro" class="${oscuro() ? '' : 'on'}" aria-pressed="${!oscuro()}">${ico('sol')} Claro</button><button data-acc="tema-set" data-t="oscuro" class="${oscuro() ? 'on' : ''}" aria-pressed="${oscuro()}">${ico('luna')} Oscuro</button></div></section>
      <h2>Tu perfil</h2>
      <form class="form" id="form-perfil">
        <label for="pf-nombre">¿Cómo te llamo?</label><input id="pf-nombre" type="text" maxlength="40" value="${esc(p.nombre)}" autocomplete="given-name">
        <label for="pf-area">Área a la que postulas</label><select id="pf-area">${['', 'I', 'II', 'III', 'IV', 'V'].map((a) => `<option value="${a}"${p.area === a ? ' selected' : ''}>${a ? 'Área ' + a : 'Aún no lo sé'}</option>`).join('')}</select>
        <label for="pf-fecha">Fecha de tu examen</label><input id="pf-fecha" type="date" value="${esc(p.fecha)}">
        <p class="mini">Con la fecha, el plan reparte todo el temario en las semanas que te quedan. La UNCP aún no publica el cronograma del ordinario 2027-I; el de 2026-I fue el 14 y 15 de marzo. Si todavía no tienes fecha, usa mediados de marzo y cámbiala cuando salga la oficial.</p>
        <label for="pf-sem">Duración del plan si no pones fecha</label><select id="pf-sem">${[8, 10, 12, 14, 16, 20].map((n) => `<option value="${n}"${(E.d.plan.semanas || 14) === n ? ' selected' : ''}>${n} semanas${n === 14 ? ' (como un ciclo semestral)' : ''}</option>`).join('')}</select>
        <label class="check"><input type="checkbox" id="pf-crono"${E.d.perfil.crono === false ? '' : ' checked'}> Mostrar el cronómetro en los ejercicios</label>
        <div class="fila"><button class="btn btn-primario" type="submit">Guardar</button><span class="mini" id="pf-msg" role="status"></span></div>
      </form>
      <h2>Cómo te enseño</h2>
      <ol class="metodo">
        <li><strong>Diagnóstico.</strong> Mido tu nivel tema por tema.</li>
        <li><strong>Teoría, una idea por pantalla.</strong> Cada idea con su ejemplo y su figura.</li>
        <li><strong>De la teoría al ejercicio.</strong> En cada ejemplo, la idea clave te dice qué teoría usar y qué dato del enunciado lo delata.</li>
        <li><strong>Práctica por niveles.</strong> Del 1 (fácil) al 6 (más fuerte que el examen). Eliges, tocas «Comprobar», y si te trabas, el foquito «Resolver» te lo explica con el método tradicional y el rápido.</li>
        <li><strong>Examen real y repaso.</strong> Preguntas de la UNCP en los niveles altos; lo que fallas regresa hasta que lo domines.</li>
      </ol>
      <p class="mini">Atajos con teclado: 1 a 5 (o A a E) eligen la alternativa y Enter comprueba o continúa.</p>
      <h2>Dónde se guarda tu avance</h2>
      <p>${E.remoto === 'cuenta' ? 'En tu cuenta de Claude: puedes seguir en otro dispositivo con la misma cuenta.' : E.remoto === 'conectando' ? 'Conectando con tu cuenta…' : (MARCA ? 'En este navegador y en este dispositivo.' : 'Solo en este navegador. Si abres el programa dentro de Claude con tu sesión iniciada, se guarda también en tu cuenta.')}</p>${MARCA ? `<h2>Acerca de</h2><p>Aplicación de ${esc(NOMBRE)} para preparar el examen de admisión de la UNCP: teoría, práctica por niveles y exámenes reales resueltos.</p>` : ''}
      <h2>Tu plan</h2>
      <p>El plan empezó el ${E.d.plan.inicio ? fechaCorta(E.d.plan.inicio) : 'día que lo abras'}. Si dejaste de estudiar unos días, reinicia la cuenta de semanas desde hoy sin perder tu avance.</p>
      <div class="fila"><button class="btn" data-acc="plan-reiniciar">Reiniciar las semanas desde hoy</button></div>
      <h2>Empezar de cero</h2>
      <p>Borra el diagnóstico, tu nivel en cada tema y el historial. No se puede deshacer.</p>
      <div class="fila">${ui.confirmar === 'reset' ? `<span class="aviso">¿Seguro?</span><button class="btn btn-peligro" data-acc="reset-si">Sí, borrar todo mi avance</button><button class="btn btn-suave" data-acc="cancelar">Cancelar</button>` : `<button class="btn" data-acc="reset">Borrar mi avance</button>`}</div></div>`;
  };
  V.recursos = function () {
    const nErr = Object.keys(E.d.ej).filter((id) => E.d.ej[id][0] !== 1).length, rep = E.pendientesRepaso().length;
    const it = (href, icono, titulo, txt, acc) => `<${acc ? 'button' : 'a'} class="recurso" ${acc ? `data-acc="${acc}"` : `href="#${href}"`}><span class="at-ico">${ico(icono)}</span><strong>${titulo}</strong><span>${txt}</span></${acc ? 'button' : 'a'}>`;
    return `<div class="pagina"><header class="cab-buho"><div><p class="eyebrow">Herramientas</p><h1>Recursos</h1></div>${escena('guino')}</header><p class="bajada">Todo lo que te ayuda a prepararte además de las clases.</p>
      <div class="recursos">
        ${it('errores', 'alerta', 'Cuaderno de errores', nErr ? `${nErr} ejercicios que fallaste o resolviste con ayuda. Revísalos con el foquito y vuelve a intentarlos.` : 'Aquí se guardan los ejercicios que falles, para repasarlos antes del examen.')}
        ${it('formulario', 'formula', 'Formulario general', 'Todas las fórmulas y reglas del temario en un solo lugar, con buscador. Ideal para la última semana.')}
        ${it('guia', 'brujula', 'Guía del examen', 'Cómo usar el programa, cómo administrar las 3 horas, cómo descartar alternativas y qué hacer la semana previa.')}
        ${it('prediccion', 'bola', 'Predicción ' + PROX, 'Los temas con más probabilidad de venir en tu área, con un simulacro y ejercicios predictivos.')}
        ${it('examenes', 'reloj', 'Exámenes reales', 'Rinde los exámenes de admisión de 2018 a 2027 con tiempo, en su orden original.')}
        ${it('repaso', 'repetir', 'Repaso espaciado', rep ? `${rep} ejercicio${rep === 1 ? '' : 's'} te esperan hoy.` : 'Lo que fallas regresa al día siguiente y luego a los 3, 7 y 16 días.')}
        ${it('reto', 'diana', 'Reto UNCP', 'Cinco preguntas reales de los temas donde más puntos puedes ganar.')}
        ${it('progreso', 'barras', 'Progreso', 'Tu avance por curso, tu ritmo por pregunta y tus simulacros.')}
        ${it('diagnostico', 'diana', 'Diagnóstico', E.d.diag.hecho ? 'Vuelve a medir tu nivel cuando quieras.' : 'Mide tu nivel tema por tema para ordenar tu plan.')}
        ${ui.profe ? it('', 'chat', 'Pregúntale al profe', 'Resuelve tus dudas o pídele un ejercicio parecido.', 'chat-abrir') : ''}
      </div></div>`;
  };

  // ── Cuaderno de errores ──
  const todosLosCursos = () => IDX.cursos.map((c) => c.id);
  function listaErrores() {
    return Object.keys(E.d.ej).filter((id) => E.d.ej[id][0] !== 1 && EJ[id])
      .sort((a, b) => (E.d.ej[b][2] - E.d.ej[a][2]) || (E.d.ej[a][0] - E.d.ej[b][0]));
  }
  V.errores = function () {
    if (ui.pl && ui.pl.tipo === 'errores') return vistaPlayer();
    if (todosLosCursos().some((c) => !DATOS[c])) { cargarCursos(todosLosCursos()).then(pintar, () => { $('#vista').innerHTML = fallo(); }); return cargando('Abriendo tu cuaderno de errores…'); }
    const ids = listaErrores(), f = ui.filtroErr;
    const cursosCon = IDX.cursos.filter((c) => ids.some((id) => TEMAS[EJ[id].tema] && TEMAS[EJ[id].tema].curso.id === c.id));
    const vis = ids.filter((id) => !f || (TEMAS[EJ[id].tema] && TEMAS[EJ[id].tema].curso.id === f));
    const fila = (id) => { const e = EJ[id], r = E.d.ej[id], t = TEMAS[e.tema]; return `<details class="err-item" data-ej-lazy="${esc(id)}"><summary><span class="estado ${r[0] === 0 ? 'bajo' : 'medio'}">${r[0] === 0 ? 'Fallado' : 'Con ayuda'}</span><span class="err-t"><strong>${esc(t ? t.titulo : e.tema)}</strong><small>${esc(e.src || (e.pred ? 'Predicción ' + e.pred : 'Tipo UNCP'))} · nivel ${e.nivel}${r[1] > 1 ? ' · ' + r[1] + ' intentos' : ''}</small></span></summary><div class="err-c"></div></details>`; };
    return `<div class="pagina angosto"><header class="cab-buho"><div><p class="eyebrow">Herramienta</p><h1>Cuaderno de errores</h1></div>${escena('animo')}</header>
      <p class="bajada">Los ejercicios que fallaste o resolviste mirando la solución. Ábrelos para ver la respuesta y el foquito; cuando los aciertes sin ayuda, salen de aquí solos.</p>
      ${ids.length ? `<div class="fila"><button class="btn btn-primario btn-grande" data-acc="practicar-errores">${ico('repetir')} Volver a intentar ${Math.min(10, vis.length)}${f ? ' de este curso' : ''}</button></div>
      ${cursosCon.length > 1 ? `<div class="chips-filtro"><button class="chipf${!f ? ' on' : ''}" data-acc="filtro-err" data-c="">Todos (${ids.length})</button>${cursosCon.map((c) => `<button class="chipf${f === c.id ? ' on' : ''}" data-acc="filtro-err" data-c="${c.id}">${esc(c.nombre)}</button>`).join('')}</div>` : ''}
      <div class="err-lista">${vis.slice(0, 80).map(fila).join('')}</div>${vis.length > 80 ? `<p class="mini">Se muestran los 80 más recientes de ${vis.length}.</p>` : ''}`
      : '<div class="vacio">' + buho('feliz', 's') + '<p>Todavía no tienes errores guardados. Cuando falles un ejercicio o lo resuelvas mirando la solución, aparecerá aquí.</p></div>'}</div>`;
  };

  // ── Formulario general ──
  const itemsFormula = (txt) => String(txt || '').split('\n').filter((l) => /^\s*[-*] /.test(l)).map((l) => l.replace(/^\s*[-*] /, ''));
  const nForm = (txt) => itemsFormula(txt).length || 1;
  const cuerpoFormulas = (tid) => { const L = leccionDe(tid); return L ? rico(L.formulas) + `<a class="fi-ir" href="#tema-${tid}">Ir a la lección ${ico('flecha')}</a>` : ''; };
  function formAzar() {
    const todas = [];
    for (const c of IDX.cursos) for (const t of c.temas) { const L = DATOS[c.id] && DATOS[c.id].temas[t.id]; if (L && L.formulas) for (const x of itemsFormula(L.formulas)) todas.push([c, t.id, L.titulo, x]); }
    if (!todas.length) return '';
    const [c, tid, tit, x] = todas[Math.floor(Math.random() * todas.length)];
    return `<div class="fa-cab">${tileCurso(c.id)}<div><p class="eyebrow">Fórmula al azar · ${esc(c.nombre)}</p><strong>${esc(tit)}</strong></div></div>
      <div class="fa-f">${rico(x)}</div>
      <div class="fa-acc"><button class="btn btn-suave" data-acc="form-azar">${ico('repetir')} Otra fórmula</button><a class="fi-ir" href="#tema-${tid}">Ir al tema ${ico('flecha')}</a></div>`;
  }
  function htmlListaFormulas() {
    const f = ui.filtroForm, q = norm(f.q.trim());
    const secs = IDX.cursos.filter((c) => !f.curso || c.id === f.curso).map((c) => {
      const ts = c.temas.filter((t) => { const L = DATOS[c.id] && DATOS[c.id].temas[t.id]; return L && L.formulas && (!q || norm(t.titulo).includes(q) || norm(L.formulas).includes(q)); });
      if (!ts.length) return '';
      const n = ts.reduce((k, t) => k + nForm(DATOS[c.id].temas[t.id].formulas), 0);
      return `<section class="curso-sec f-sec" style="${cc(c.id)}"><h2 class="f-sec-cab">${tileCurso(c.id)}<span>${esc(c.nombre)}</span><small>${ts.length} tema${ts.length === 1 ? '' : 's'} · ${n} fórmula${n === 1 ? '' : 's'}</small></h2>
        <div class="f-temas">${ts.map((t, k) => { const L = DATOS[c.id].temas[t.id], nf = nForm(L.formulas); return `<details class="form-item" data-form-lazy="${t.id}"${q ? ' open' : ''}><summary><span class="fi-n">${String(k + 1).padStart(2, '0')}</span><span class="fi-t"><strong>${esc(L.titulo)}</strong><small>${nf} fórmula${nf === 1 ? '' : 's'}</small></span></summary><div class="form-c fichas">${q ? cuerpoFormulas(t.id) : ''}</div></details>`; }).join('')}</div></section>`;
    }).join('');
    return secs || `<div class="vacio">${buho('piensa', 's')}<p>No encontré fórmulas con «${esc(f.q)}».</p></div>`;
  }
  V.formulario = function () {
    if (todosLosCursos().some((c) => !DATOS[c])) { cargarCursos(todosLosCursos()).then(pintar, () => { $('#vista').innerHTML = fallo(); }); return cargando('Juntando todas las fórmulas…'); }
    const f = ui.filtroForm;
    let nT = 0, nF = 0;
    for (const c of IDX.cursos) for (const t of c.temas) { const L = DATOS[c.id] && DATOS[c.id].temas[t.id]; if (L && L.formulas) { nT++; nF += nForm(L.formulas); } }
    return `<div class="pagina angosto form-v">
      <header class="f-hero"><div class="f-hero-t"><p class="eyebrow">Herramienta</p><h1>Formulario general</h1><p>Las fórmulas y reglas que debes tener en la cabeza el día del examen, tema por tema.</p>
        <div class="f-stats"><span><b class="num">${nF}</b> fórmulas</span><span><b class="num">${nT}</b> temas</span><span><b class="num">${IDX.cursos.length}</b> cursos</span></div></div>${escena('piensa')}</header>
      <section class="f-azar" id="f-azar" aria-live="polite">${formAzar()}</section>
      <label class="buscar">${ico('buscar')}<input id="buscar-form" type="search" placeholder="Busca una fórmula o un tema: «MCM», «mediana», «tilde»…" value="${esc(f.q)}" autocomplete="off" aria-label="Buscar en el formulario"></label>
      <div class="chips-filtro" role="group" aria-label="Filtrar por curso">${chipsCurso(f.curso, 'filtro-form')}</div>
      <div id="lista-formulas">${htmlListaFormulas()}</div></div>`;
  };

  // ── Guía del examen ──
  V.guia = function () {
    return `<div class="pagina angosto guia-v"><header class="cab-buho"><div><p class="eyebrow">Guía</p><h1>Cómo prepararte y cómo rendir el examen</h1></div>${escena('camina')}</header>
      <h2>Cómo usar ${esc(NOMBRE)}</h2>
      <ol class="pasos-uso grande">
        <li><span class="pu-ico">${ico('casa')}</span><strong>Hoy</strong><span>Abre la app y toca «Empezar». Te digo qué toca según tu plan de semanas. Diez minutos de repaso al inicio y luego la tarea del día.</span></li>
        <li><span class="pu-ico">${ico('libro')}</span><strong>Una clase tiene 3 pasos</strong><span>Teoría (una idea por pantalla), ejemplos resueltos (la idea clave te dice qué teoría usar y qué dato del enunciado la delata) y práctica por niveles.</span></li>
        <li><span class="pu-ico">${ico('ok')}</span><strong>Practicar</strong><span>Escribe en la hoja con el dedo o el lápiz, elige tu respuesta y toca «Comprobar». Si aciertas sin ayuda, sumas para subir de nivel.</span></li>
        <li><span class="pu-ico foco">${ico('foco')}</span><strong>El foquito «Resolver»</strong><span>Te muestra la solución paso a paso, con el método tradicional y el rápido. Si lo usas antes de responder, el ejercicio vuelve en tu repaso.</span></li>
        <li><span class="pu-ico">${ico('barras')}</span><strong>Los 6 niveles</strong><span>1 y 2 son la base, 3 ya trae preguntas reales, 4 es el nivel del examen, 5 sus preguntas difíciles y 6 va más allá. El anillo de cada tema muestra cuántos superaste.</span></li>
        <li><span class="pu-ico">${ico('alerta')}</span><strong>Errores y repaso</strong><span>Lo que fallas va a tu cuaderno de errores y regresa en el repaso hasta que lo aciertes sin ayuda.</span></li>
      </ol>
      <h2>El examen en números</h2>
      <p>En la Primera Selección 2027 el examen tuvo <strong>80 preguntas en 3 horas</strong>: unos <strong>2 minutos y 15 segundos por pregunta</strong>. Ese es el ritmo que mide el cronómetro de los ejercicios. Cuántas preguntas trae cada curso depende de tu área: lo ves en la página «Exámenes».</p>
      <div class="recuadro recuadro-recuerda"><p><strong>Revisa tu prospecto.</strong> La fecha, el lugar, los documentos que debes llevar, el puntaje de cada pregunta y si las incorrectas descuentan puntos los fija la Dirección de Admisión en el prospecto de cada proceso. Si las incorrectas no descuentan, no dejes ninguna en blanco.</p></div>
      <h2>Estrategia de las tres vueltas</h2>
      <ol>
        <li><strong>Primera vuelta (unos 80 minutos):</strong> responde todo lo que sabes hacer rápido. Si una pregunta te toma más de 2 minutos sin ver el camino, márcala y sigue.</li>
        <li><strong>Segunda vuelta (unos 70 minutos):</strong> vuelve a las marcadas que necesitan cálculo. Ya con el tiempo asegurado, trabájalas con calma.</li>
        <li><strong>Tercera vuelta (lo que quede):</strong> las más difíciles. Usa descarte y reemplazo de alternativas. Deja 10 minutos para revisar que marcaste bien la ficha.</li>
      </ol>
      <h2>Trucos que funcionan en la UNCP</h2>
      <ul>
        <li><strong>Reemplaza las alternativas.</strong> En ecuaciones, edades o móviles, prueba las alternativas en el enunciado: a veces es más rápido que plantear.</li>
        <li><strong>Descarta por absurdo.</strong> Una edad negativa, un porcentaje mayor que 100 o un ángulo de un triángulo de 200° quedan fuera sin calcular.</li>
        <li><strong>En verdadero o falso,</strong> decide primero la proposición que te parezca más segura y descarta las alternativas que no la cumplen.</li>
        <li><strong>En comprensión lectora,</strong> lee primero la pregunta, luego el texto buscando lo que te piden. La respuesta siempre se apoya en el texto, no en lo que tú sabes.</li>
        <li><strong>En razonamiento matemático,</strong> busca el patrón en los primeros casos (sucesiones, conteo, operadores) antes de hacer cuentas largas.</li>
        <li><strong>En geometría,</strong> dibuja la figura en la hoja y marca los datos. Busca triángulos notables (30°-60°, 45°, 37°-53°).</li>
        <li><strong>En física,</strong> haz primero el diagrama de fuerzas o el esquema, y revisa las unidades: una alternativa con unidades equivocadas se descarta sin calcular. Usa g = 10 m/s² salvo que digan otra cosa.</li>
      </ul>
      <h2>Las últimas semanas</h2>
      <ul>
        <li>Haz al menos un examen real completo por semana, a la misma hora que será el examen.</li>
        <li>Empieza por los temas con más probabilidad de venir: los ves en la página «Predicción ${PROX}», que además arma un simulacro con esa predicción.</li>
        <li>Repasa el formulario general y el cuaderno de errores todos los días: ahí está el puntaje que te falta.</li>
        <li>La semana previa ya no aprendas temas nuevos: repasa, haz simulacros y duerme bien.</li>
        <li>La noche anterior deja listo lo que pide el prospecto. El día del examen llega temprano.</li>
      </ul>
      <div class="fila"><a class="btn btn-primario btn-grande" href="#examenes">${ico('reloj')} Rendir un examen real</a><a class="btn btn-suave" href="#formulario">Ver el formulario</a></div></div>`;
  };
  V.temas = V.cursos;
  V.ruta = V.plan;

  // ───────────────────────── cajón de teoría ─────────────────────────
  function pintarCajon() {
    const c = $('#cajon'), v = $('#velo'); if (!c) return;
    const L = ui.cajon && leccionDe(ui.cajon.tid);
    if (!L) { c.hidden = true; v.hidden = true; document.body.classList.remove('con-cajon'); return; }
    const e = ui.cajon.conEj ? (EJ[idEnPantalla()] || null) : null;
    c.innerHTML = `<div class="cajon-cab"><div><p class="eyebrow">Lo que necesitas saber</p><h2>${esc(L.titulo)}</h2></div><button class="pl-x" data-acc="cerrar-cajon" aria-label="Cerrar la teoría">${ico('x')}</button></div><div class="cajon-c">${htmlTeoriaTema(L, e)}</div>`;
    c.hidden = false; v.hidden = false; document.body.classList.add('con-cajon');
    c.querySelector('.pl-x').focus();
  }

  // ───────────────────────── profe IA ─────────────────────────
  const GUIA_PROFE = 'Eres «el profe», docente de una academia preuniversitaria que prepara a un postulante para el examen de admisión de la UNCP (Huancayo, Perú), en Matemática, Física y Comunicación. Responde en español del Perú, tuteando, con paciencia y desde la base. Usa pasos cortos y numerados. Si resuelves un problema, muestra primero el método tradicional y luego, si existe, un método rápido. Di siempre qué teoría se está usando y qué dato del enunciado lo indica. Escribe la matemática en LaTeX entre signos de dólar ($...$ en línea, $$...$$ centrada). No uses encabezados con #. Si te pide otro ejercicio parecido, propón uno con 5 alternativas (A a E) y da la solución solo cuando responda o la pida. Sé breve: unas 200 palabras salvo que pida más detalle.';
  function ctxEj(e) {
    return `Ejercicio que el alumno tiene en pantalla (${e.src || (e.pred ? 'ejercicio de predicción ' + e.pred : 'tipo UNCP')}; tema: ${TEMAS[e.tema] ? TEMAS[e.tema].titulo : e.tema}):\n${e.q}\n${e.opts.map((o, i) => LETRAS[i] + ') ' + o).join('\n')}\nRespuesta correcta: ${LETRAS[e.ans]}.\nIdea clave: ${e.idea}\nSolución tradicional: ${e.trad.join(' ')}${e.fast ? '\nSolución rápida: ' + e.fast.join(' ') : ''}`;
  }
  function abrirProfe(e) {
    const c = ui.chat; c.abierto = true;
    if (e && e.opts && (!c.ctx || c.ctx.id !== e.id)) { c.ctx = e; c.msgs = []; }
    pintarChat(); const i = $('#chat-in'); if (i) i.focus();
  }
  function pintarChat() {
    const c = ui.chat, caja = $('#chat');
    if (!caja) return;
    caja.hidden = !c.abierto; $('#chat-fab').hidden = c.abierto || !ui.profe || ui.modoPlayer;
    if (!c.abierto) return;
    const sug = c.ctx ? ['Explícamelo más despacio, desde cero', '¿Por qué no es otra alternativa?', 'Ponme un ejercicio parecido'] : ['¿Cómo organizo mi estudio esta semana?', 'Explícame la regla de tres compuesta', 'Dame un truco para comprensión lectora'];
    $('#chat-cuerpo').innerHTML = (c.ctx ? `<p class="chat-ctx">Sobre: ${esc(c.ctx.src || (TEMAS[c.ctx.tema] || {}).titulo || 'este ejercicio')} <button class="enlace" data-acc="chat-libre">quitar</button></p>` : '') +
      (c.msgs.length ? c.msgs.map((m) => `<div class="msg ${m.role === 'user' ? 'yo' : 'profe'}">${m.role === 'user' ? esc(m.vista || m.content) : (m.content ? rico(m.content) : '<span class="pensando">Pensando…</span>')}</div>`).join('') : `<div class="msg profe"><p>Pregúntame lo que no quedó claro. Te lo explico de otra forma o te pongo otro ejercicio.</p></div>`) +
      (!c.ocupado ? `<div class="sugs">${sug.map((s) => `<button class="chip-btn" data-acc="chat-sug">${esc(s)}</button>`).join('')}</div>` : '');
    const cu = $('#chat-cuerpo'); cu.scrollTop = cu.scrollHeight;
    $('#chat-enviar').disabled = c.ocupado;
  }
  async function enviarProfe(texto) {
    const c = ui.chat; texto = (texto || '').trim();
    if (!texto || c.ocupado || !ui.profe) return;
    const primero = !c.msgs.length;
    c.msgs.push({ role: 'user', vista: texto, content: primero ? GUIA_PROFE + (c.ctx ? '\n\n' + ctxEj(c.ctx) : '') + '\n\nPregunta del alumno: ' + texto : texto });
    const resp = { role: 'assistant', content: '' }; c.msgs.push(resp);
    c.ocupado = true; c.ctl = new AbortController(); pintarChat();
    try {
      const entrada = c.msgs.slice(0, -1).map((m) => ({ role: m.role, content: m.content }));
      const r = await ui.profe(entrada, { signal: c.ctl.signal, cache: false, onText: (u) => { resp.content = u.text; pintarChat(); } });
      resp.content = (r && r.text) || resp.content || 'No recibí respuesta. Intenta otra vez.';
    } catch (err) {
      const cod = err && err.code;
      if (cod === 'not_granted') resp.content = 'Para usar al profe necesitas permitir que esta página consulte a Claude. Puedes cambiarlo en los permisos del artefacto.';
      else if (cod === 'rate_limited') resp.content = 'Estoy recibiendo muchas preguntas seguidas. Espera un momento y vuelve a preguntar.';
      else if (cod !== 'aborted') resp.content = (err && err.text) || 'No pude responder ahora. Intenta de nuevo en un momento.';
    }
    c.ocupado = false; pintarChat();
  }

  // ── «Uno igual»: el profe (IA) crea un problema del mismo tipo que el que acabas de resolver ──
  async function pedirGemelo() {
    const P = ui.pl, id = idPaso(), e = EJ[id];
    if (!P || !e || !ui.profe || !ui.profe.json || (ui.gen && ui.gen.estado === 'creando')) return;
    ui.gen = { de: id, estado: 'creando' }; repintar();
    const pedido = `Eres profesor de una academia preuniversitaria de Huancayo que prepara el examen de admisión de la UNCP. A partir de la pregunta de abajo, crea UNA pregunta nueva del mismo tipo, tema y dificultad, como las del examen de admisión: cambia los datos, los números y el contexto, pero conserva el método de solución.
Reglas:
- Español del Perú. Matemática en LaTeX entre signos de dólar ($...$). Sin figuras: si hacen falta datos de una figura o un gráfico, dalos en el enunciado o en una tabla Markdown.
- Exactamente 5 alternativas y una sola correcta. Los distractores deben salir de errores típicos.
- Resuelve tu pregunta paso a paso y comprueba el resultado reemplazándolo antes de responder. Si no cuadra, cambia los datos hasta que cuadre.
- La solución es para un alumno que puede haber olvidado la teoría: pasos cortos, una idea por paso, sin saltarse cuentas.
Responde SOLO con un objeto JSON con esta forma:
{"q": "enunciado", "opts": ["A", "B", "C", "D", "E"], "ans": 0, "idea": "qué teoría se usa y qué dato del enunciado lo indica", "trad": ["paso 1", "paso 2", "..."], "fast": ["paso del método rápido si existe"]}
"ans" es el índice (0 a 4) de la alternativa correcta. "fast" puede ser [] si no hay atajo.

Pregunta original:
${e.q}
${e.opts.map((o, i) => LETRAS[i] + ') ' + o).join('\n')}
Respuesta correcta: ${LETRAS[e.ans]}
Solución original: ${e.trad.join(' ')}`;
    try {
      const r = await ui.profe.json(pedido, { cache: false, modelTier: 'default' });
      const ok = r && typeof r.q === 'string' && Array.isArray(r.opts) && r.opts.length === 5 && r.opts.every((x) => typeof x === 'string' && x.trim()) && Number.isInteger(r.ans) && r.ans >= 0 && r.ans < 5 && Array.isArray(r.trad) && r.trad.length && r.trad.every((x) => typeof x === 'string');
      if (!ok) throw { code: 'forma' };
      const nid = 'ia-' + Date.now().toString(36);
      EJ[nid] = { id: nid, tema: e.tema, nivel: e.nivel, q: r.q, opts: r.opts.map(String), ans: r.ans, idea: typeof r.idea === 'string' ? r.idea : '', trad: r.trad, fast: Array.isArray(r.fast) && r.fast.length && r.fast.every((x) => typeof x === 'string') ? r.fast : null, ia: true };
      if (ui.pl !== P) return;
      P.pasos.splice(P.i + 1, 0, { t: 'ej', id: nid });
      ui.gen = null; avanzar();
    } catch (err) {
      const cod = err && err.code;
      ui.gen = { de: id, estado: 'error', msg: cod === 'not_granted' ? 'Para crear uno igual, permite que esta página consulte a Claude.' : cod === 'rate_limited' ? 'El profe está ocupado. Espera un momento y vuelve a intentar.' : 'No pude crear uno igual esta vez. Vuelve a intentarlo.' };
      if (ui.pl === P) repintar();
    }
  }

  // ───────────────────────── navegación y eventos ─────────────────────────
  const NAV = [['inicio', 'Hoy', 'casa'], ['plan', 'Plan', 'ruta'], ['cursos', 'Cursos', 'libro'], ['examenes', 'Exámenes', 'reloj'], ['recursos', 'Recursos', 'recursos']];
  const rutaActual = () => (location.hash || '').replace(/^#/, '') || 'inicio';
  function pintarNav() {
    const r = rutaActual(), rep = E.pendientesRepaso().length;
    const activo = (h) => r === h || (h === 'plan' && r === 'ruta') || (h === 'cursos' && (r === 'temas' || r.startsWith('tema-'))) || (h === 'examenes' && (r === 'simulacro' || r === 'prediccion')) || (h === 'recursos' && ['progreso', 'errores', 'formulario', 'guia', 'repaso', 'reto', 'diagnostico'].includes(r));
    const marca = MARCA ? `<span class="nav-marca con-logo"><img class="logo-eng" src="${MARCA.engranaje}" alt=""><img class="logo-txt" src="${MARCA.texto}" alt="${esc(NOMBRE)}"></span>`
      : `<span class="nav-marca">${buho('quieto', 'xs')}<span>Docente<br>UNCP</span></span>`;
    $('#nav').innerHTML = marca + NAV.map(([h, n, i]) => `<a href="#${h}" class="${activo(h) ? 'on' : ''}"${activo(h) ? ' aria-current="page"' : ''}>${ico(i)}<span>${n}</span>${h === 'inicio' && rep ? `<b class="globo" aria-label="${rep} en repaso">${rep}</b>` : ''}</a>`).join('') +
      btnTema('nav-tema') + `<a href="#ajustes" class="nav-aj ${r === 'ajustes' ? 'on' : ''}">${ico('ajustes')}<span>Ajustes</span></a>`;
  }
  function pintar() {
    const r = rutaActual(), v = $('#vista');
    if (r !== 'simulacro' && ui.sim && ui.sim.fin) ui.sim = null;
    if (ui.pl && ui.pl.tipo === 'errores' && r !== 'errores') ui.pl = null;
    if (ui.pl && ui.pl.tipo === 'prediccion' && r !== 'prediccion') ui.pl = null;
    ui.modoPlayer = false;
    let html;
    try {
      if (r.startsWith('tema-')) html = vistaTema(r.slice(5));
      else if (r.startsWith('clase-')) html = vistaClase(r.slice(6));
      else html = (V[r] || V.inicio)();
    } catch (err) { html = fallo('Algo falló al mostrar esta página.'); if (window.console) console.error(err); }
    const an = ui.anim;
    v.className = an ? 'anim-' + an : ''; ui.anim = null;
    v.innerHTML = html;
    HJ.montar(v);
    if (an === 'pagina' || an === 'buho') BH.escribir(v.querySelector('.dice'), v.querySelector('.saludo .buho'));
    if (an === 'pagina') BH.contar(v);
    document.body.classList.toggle('modo-player', ui.modoPlayer);
    pintarNav(); pintarChat();
    document.title = MARCA ? MARCA.titulo : 'Docente UNCP';
  }
  function repintar(arriba) { const y = window.scrollY; pintar(); window.scrollTo(0, arriba ? 0 : y); }
  let rutaPrev = '';
  function alNavegar() {
    const r = rutaActual();
    if (r !== rutaPrev) { ui.cajon = null; ui.confirmar = null; pintarCajon(); ui.anim = 'pagina'; ui.buhoEstado = null; }
    pintar();
    if (r !== rutaPrev) { window.scrollTo(0, 0); const h = $('#vista h1'); if (h && !ui.modoPlayer) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    rutaPrev = r;
  }
  function salirPlayer() { const v = (ui.pl && ui.pl.volver) || 'inicio'; ui.pl = null; ui.cajon = null; pintarCajon(); ir(v); }

  // Contexto del ejercicio que está en pantalla.
  function ctxPlayer() { const r = rutaActual(); return r === 'diagnostico' ? 'diag' : r === 'simulacro' ? 'sim' : ui.pl ? 'practica' : null; }
  function idEnPantalla() { const c = ctxPlayer(); return c === 'diag' ? idDiag() : c === 'sim' ? ui.sim && ui.sim.ids && ui.sim.ids[ui.sim.i] : idPaso(); }

  function elegir(i) {
    const c = ctxPlayer(), id = idEnPantalla(); if (!c || !id || id.startsWith('ex:')) return;
    const st = estEj(id);
    if (c === 'practica') { if (st.hecho) return; st.sel = i; }
    else if (c === 'diag') st.sel = i;
    else st.sel = st.sel === i ? -1 : i;
    repintar();
  }
  function accionEjercicio(acc, b) {
    const art = b.closest('[data-ej]'), id = art ? art.dataset.ej : idPaso();
    if (!id) return;
    const st = estEj(id), o = objeto(id);
    if (acc === 'resolver') { st.sol = !st.sol; if (st.sol && ui.pl && !st.hecho && !id.startsWith('ex:')) st.ayuda = true; }
    else if (acc === 'pista') st.pista = true;
    else if (acc === 'tab') st.tab = b.dataset.t;
    else if (acc === 'paso') st.n[clavePasos(o, st)]++;
    else if (acc === 'todo') st.n[clavePasos(o, st)] = 99;
    else if (acc === 'profe') return abrirProfe(o);
    if (art && (art.dataset.modo === 'revision' || art.dataset.modo === 'consulta')) { const tmp = document.createElement('div'); tmp.innerHTML = htmlEjCuerpo(EJ[id], art.dataset.modo); art.replaceWith(tmp.firstElementChild); return; }
    repintar();
    if (acc === 'resolver' && st.sol) { const s = $('.pl-main .solucion'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    if (acc === 'paso' || acc === 'todo') { const p = $('.pl-main .paso.nuevo'); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  }
  const ACC_EJ = new Set(['resolver', 'pista', 'tab', 'paso', 'todo', 'profe']);

  const ACC = {
    siguiente() { avanzar(); },
    continuar() { avanzar(); },
    anterior() { if (ui.pl && ui.pl.i > 0) { ui.pl.i--; ui.anim = 'paso'; repintar(true); } },
    comprobar() { comprobar(); },
    salir() { salirPlayer(); },
    otro() { ui.pl = null; repintar(true); },
    clase(b) { const volver = ui.pl && ui.pl.tipo === 'clase' ? ui.pl.volver : rutaActual(); abrirClase(b.dataset.id, b.dataset.modo, +b.dataset.n || 0, volver); },
    'plan-ir'(b) { const n = +b.dataset.n; abrirClase(b.dataset.id, n ? 'practica' : null, n || 0, rutaActual()); },
    cajon(b) { const tid = b.dataset.id; if (!tid || !TEMAS[tid]) return; ui.cajon = { tid, conEj: ui.modoPlayer }; if (!leccionDe(tid)) { cargarCurso(TEMAS[tid].curso.id).then(pintarCajon); return; } pintarCajon(); },
    'cerrar-cajon'() { ui.cajon = null; pintarCajon(); },
    'ver-curso'(b) { ui.filtro.curso = b.dataset.c; ui.filtro.q = ''; ir('cursos'); },
    'filtro-curso'(b) { ui.filtro.curso = b.dataset.c; repintar(); },
    'hoja-ver'() { E.d.perfil.hoja = E.d.perfil.hoja === false; E.guardar(); repintar(); },
    area(b) { E.d.perfil.area = b.dataset.a; E.guardar(); repintar(); },
    'dg-bloque'(b) { ui.diagBloques[b.dataset.b] = b.checked; if (!ui.diagBloques.matematica && !ui.diagBloques.comunicacion && !(ui.diagBloques.ciencias && enArea('f1'))) ui.diagBloques[b.dataset.b] = true; pintar(); },
    'diag-ini'(b) { const g = E.d.diag; g.cola = colaDiag(b.dataset.m, ui.diagBloques); g.i = 0; g.res = {}; g.fase = null; g.hecho = false; for (const it of g.cola) { delete ui.ej[it.n1]; delete ui.ej[it.n2]; } E.guardar(); repintar(true); },
    'diag-sig'() { const id = idDiag(), e = EJ[id], st = estEj(id); if (!e || st.sel < 0) return; responderDiag(st.sel === e.ans); },
    nose() { responderDiag(false); },
    'diag-pausa'() { ir('inicio'); },
    'diag-repetir'() { E.d.diag.hecho = false; E.d.diag.cola = null; E.guardar(); pintar(); },
    'sim-ini'(b) { const tipo = TIPOS_SIM.find((t) => t.id === b.dataset.t); iniciarSim(() => armarSimulacro(tipo)); },
    'real-ini'(b) { const g = (IDX.bancoExamenes || [])[+b.dataset.k]; if (g) iniciarSim(() => armarReal(g)); },
    'pred-sim'() { iniciarSim(armarPredictivo); },
    'pred-practicar'(b) { practicarPred(b.dataset.id || ''); },
    'hist-practicar'(b) { const tid = b.dataset.id, L = leccionDe(tid); if (L) practicarPred(tid, [...new Set((L.hist || []).map((h) => h[3]).filter(Boolean))]); },
    'practicar-errores'() {
      const f = ui.filtroErr, ids = listaErrores().filter((id) => !f || (TEMAS[EJ[id].tema] && TEMAS[EJ[id].tema].curso.id === f)).slice(0, 10);
      if (!ids.length) return;
      crearPlayer({ tipo: 'errores', pasos: ids.map((id) => ({ t: 'ej', id })), titulo: 'Cuaderno de errores', sub: 'vuelve a intentarlos', volver: 'errores' });
      repintar(true);
    },
    'filtro-err'(b) { ui.filtroErr = b.dataset.c; repintar(); },
    'filtro-form'(b) { ui.filtroForm.curso = b.dataset.c; repintar(); },
    'form-azar'() { const c = $('#f-azar'); if (!c) return; c.classList.remove('gira'); void c.offsetWidth; c.innerHTML = formAzar(); c.classList.add('gira'); },
    tema(b) { cambiarTema(oscuro() ? 'claro' : 'oscuro', b); },
    'tema-set'(b) { if (b.dataset.t !== (oscuro() ? 'oscuro' : 'claro')) cambiarTema(b.dataset.t, b); },
    'buho-tip'() {
      ui.tip++; ui.truco = ui.truco == null ? 0 : (ui.truco + 1) % 6;
      ui.buhoEstado = [null, null, null, 'guino', 'vamos', 'heroe'][ui.truco];
      ui.anim = 'buho'; repintar();
    },
    'guia-ok'() { E.d.perfil.vioGuia = 1; E.guardar(); repintar(); },
    gemelo() { pedirGemelo(); },
    'sim-ir'(b) { if (ui.sim) { ui.sim.i = +b.dataset.k; ui.sim.rejilla = false; ui.confirmar = null; repintar(true); } },
    'sim-sig'() { if (ui.sim && ui.sim.i < ui.sim.ids.length - 1) { ui.sim.i++; ui.anim = 'paso'; repintar(true); } },
    'sim-ant'() { if (ui.sim && ui.sim.i > 0) { ui.sim.i--; ui.anim = 'paso'; repintar(true); } },
    'sim-rejilla'() { if (ui.sim) { ui.sim.rejilla = !ui.sim.rejilla; repintar(true); } },
    'sim-fin'() { ui.confirmar = 'sim-fin'; repintar(); },
    'sim-fin-si'() { ui.confirmar = null; terminarSim(); ui.anim = 'pagina'; repintar(true); if (ui.sim && ui.sim.ok >= ui.sim.ids.length * 0.5) setTimeout(() => BH.confeti(46), 300); },
    'sim-salir'() { ui.confirmar = 'sim-salir'; repintar(); },
    'sim-salir-si'() { if (ui.sim) clearInterval(ui.sim.reloj); ui.sim = null; ui.confirmar = null; ir('examenes'); },
    'sim-nuevo'() { ui.sim = null; ir('examenes'); },
    reset() { ui.confirmar = 'reset'; repintar(); },
    'reset-si'() { ui.confirmar = null; E.reiniciar(); ui.ej = {}; ui.pl = null; ui.sim = null; ir('inicio'); },
    cancelar() { ui.confirmar = null; repintar(); },
    'plan-reiniciar'() { E.d.plan.inicio = E.hoy(); E.guardar(); pintar(); },
    'chat-abrir'() { abrirProfe(null); },
    'chat-cerrar'() { const c = ui.chat; if (c.ctl) c.ctl.abort(); c.abierto = false; pintarChat(); },
    'chat-libre'() { ui.chat.ctx = null; ui.chat.msgs = []; pintarChat(); },
    'chat-sug'(b) { enviarProfe(b.textContent); },
  };

  // Portada al abrir: el logo entra girando, el búho saluda y se va sola (o al tocarla). Una vez por sesión.
  function mostrarPortada() {
    let visto = false, quieto = false;
    try { visto = sessionStorage.getItem('portada') === '1'; sessionStorage.setItem('portada', '1'); } catch (e) { /* sin almacenamiento */ }
    try { quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* nada */ }
    if (visto || quieto) return;
    const d = document.createElement('div');
    d.id = 'portada'; d.className = 'anim-buho'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = MARCA
      ? `<div class="po-centro"><img class="po-eng" src="${MARCA.engranaje}" alt=""><img class="po-texto" src="${MARCA.texto}" alt=""><p class="po-lema">${esc(MARCA.lema)}</p><div class="po-buho">${buho('camina', 'l')}</div></div>`
      : `<div class="po-centro"><div class="po-solo">${buho('camina', 'l')}</div><p class="po-nombre">Docente UNCP</p><p class="po-lema">Matemática, Física y Comunicación para la admisión UNCP</p></div>`;
    document.body.appendChild(d);
    setTimeout(() => { const b = d.querySelector('.buho'); if (b) b.classList.replace('buho-camina', 'buho-hola'); }, MARCA ? 2000 : 1250);
    const cerrar = () => { if (d.classList.contains('sale')) return; d.classList.add('sale'); setTimeout(() => d.remove(), 500); };
    d.addEventListener('click', cerrar);
    setTimeout(cerrar, MARCA ? 3300 : 2600);
  }
  function iniciar() {
    E.alCambiar = (q) => { if (q === 'remoto') { ui.ej = {}; ui.pl = null; aplicarTema(); pintar(); } else if (rutaActual() === 'ajustes') pintar(); };
    E.cargar();
    aplicarTema();
    mostrarPortada();
    const fab = $('#chat-fab'); if (fab) fab.innerHTML = buho('quieto', 'xs') + 'Pregúntale al profe';
    const cc = $('.chat-cab strong'); if (cc) cc.innerHTML = buho('hola', 'xs') + 'El profe';
    document.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-acc]'); if (!b || b.tagName === 'INPUT' || b.disabled) return;
      const acc = b.dataset.acc;
      if (acc.startsWith('hoja-') && acc !== 'hoja-ver') { HJ.accion(acc, b); return; }
      if (acc === 'opt') return elegir(+b.dataset.i);
      if (ACC_EJ.has(acc)) return accionEjercicio(acc, b);
      const f = ACC[acc]; if (f) f(b);
    });
    document.addEventListener('change', (ev) => { const b = ev.target.closest('input[data-acc]'); if (b && ACC[b.dataset.acc]) ACC[b.dataset.acc](b); });
    document.addEventListener('input', (ev) => {
      if (ev.target.id === 'buscar') { ui.filtro.q = ev.target.value; const l = $('#lista-cursos'); if (l) l.innerHTML = htmlListaCursos(); }
      if (ev.target.id === 'buscar-form') { ui.filtroForm.q = ev.target.value; const l = $('#lista-formulas'); if (l) l.innerHTML = htmlListaFormulas(); }
    });
    document.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (ev.target.id === 'form-perfil') {
        const p = E.d.perfil; p.nombre = $('#pf-nombre').value.trim(); p.area = $('#pf-area').value; p.fecha = $('#pf-fecha').value; E.d.plan.semanas = +$('#pf-sem').value || 14; E.d.perfil.crono = $('#pf-crono').checked; E.guardar();
        $('#pf-msg').textContent = 'Guardado.';
      } else if (ev.target.id === 'chat-form') { const i = $('#chat-in'), t = i.value; i.value = ''; enviarProfe(t); }
    });
    // Teclado: 1-5 o A-E eligen; Enter comprueba o continúa; Esc cierra la teoría o el profe.
    document.addEventListener('keydown', (ev) => {
      if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const tag = (ev.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (ev.key === 'Escape') { if (ui.cajon) { ui.cajon = null; pintarCajon(); } else if (ui.chat.abierto) ACC['chat-cerrar'](); return; }
      if (!ui.modoPlayer || ui.cajon || ui.chat.abierto) return;
      const k = ev.key.toLowerCase(), i = '12345'.indexOf(k) >= 0 && k.length === 1 ? '12345'.indexOf(k) : (k.length === 1 ? 'abcde'.indexOf(k) : -1);
      if (i >= 0) { const b = $(`.pl-main .opt[data-i="${i}"]:not([disabled])`); if (b) { ev.preventDefault(); b.click(); } return; }
      if (ev.key === 'Enter' && tag !== 'button' && tag !== 'a' && tag !== 'summary') { const b = $('.pl-bar .btn-primario:not([disabled])'); if (b) { ev.preventDefault(); b.click(); } }
    });
    // Contenido que se dibuja al abrir (cuaderno de errores y formulario): así la página abre rápido.
    document.addEventListener('toggle', (ev) => {
      const d = ev.target; if (!d.open) return;
      const c = d.querySelector('.err-c, .form-c'); if (!c || c.childElementCount) return;
      if (d.dataset.ejLazy) { const e = EJ[d.dataset.ejLazy]; if (e) { c.innerHTML = htmlEjCuerpo(e, 'consulta'); HJ.montar(c); } }
      else if (d.dataset.formLazy) c.innerHTML = cuerpoFormulas(d.dataset.formLazy);
    }, true);
    setInterval(() => {
      const el = $('#crono'); if (!el || el.dataset.vivo !== '1') return;
      const seg = Math.round((Date.now() - +el.dataset.t0) / 1000);
      el.querySelector('b').textContent = tiempoTxt(seg); el.classList.toggle('lento', seg > RITMO);
    }, 1000);
    window.addEventListener('hashchange', alNavegar);
    if (window.claude && window.claude.use) window.claude.use('sample').then((s) => { if (s) { ui.profe = s; pintar(); } }, () => {});
    rutaPrev = rutaActual(); pintar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
