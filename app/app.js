/* DOCENTE UNCP — aplicación. Vistas: inicio, diagnóstico, ruta, temas, lección, repaso, reto,
   simulacro, progreso y ajustes. Sin dependencias fuera de KaTeX. */
(function () {
  'use strict';
  const IDX = window.DOCENTE_INDICE || { cursos: [], diag: [], lecturas: {}, examenes: 0, recientes: 0 };
  const DATOS = (window.DOCENTE_DATOS = window.DOCENTE_DATOS || {});
  const TX = window.DocenteTexto, E = window.DocenteEstado;
  const esc = TX.esc, rico = TX.rico, linea = TX.linea;
  const $ = (s, r) => (r || document).querySelector(s);
  const LETRAS = ['A', 'B', 'C', 'D', 'E'];
  const BLOQUES = [
    { id: 'base', nombre: 'Nivelación', nota: 'La base que necesitas antes de los cursos del examen.' },
    { id: 'matematica', nombre: 'Matemática', nota: 'Aritmética, álgebra, geometría, trigonometría, estadística y razonamiento matemático.' },
    { id: 'comunicacion', nombre: 'Comunicación', nota: 'Lenguaje, literatura y razonamiento verbal.' },
  ];
  // Formato del examen UNCP (Área I, 80 preguntas): cuántas son de Matemática y Comunicación.
  const FORMATO = [
    { id: 'MAT', nombre: 'Matemática', cursos: ['ar', 'es', 'al', 'ge', 'tr'], n: 13 },
    { id: 'COM', nombre: 'Comunicación y Literatura', cursos: ['co', 'li'], n: 6 },
    { id: 'RM', nombre: 'Razonamiento matemático', cursos: ['rm'], n: 18 },
    { id: 'RV', nombre: 'Razonamiento verbal', cursos: ['rv'], n: 12 },
  ];

  const TEMAS = {};
  for (const c of IDX.cursos) for (const t of c.temas) TEMAS[t.id] = Object.assign({ curso: c }, t);
  const EJ = {}, LECT = Object.assign({}, IDX.lecturas || {});
  for (const e of IDX.diag || []) EJ[e.id] = e;

  const ui = { ej: {}, etapa: {}, rung: {}, ses: null, sim: null, profe: null, chat: { abierto: false, msgs: [], ctx: null, ocupado: false, ctl: null }, confirmar: null, diagModo: 'rapido', diagBloques: { matematica: true, comunicacion: true } };

  // ───────────────────────── utilidades ─────────────────────────
  const ICO = {
    foco: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.3 1 2.5h6c0-1.2.3-1.800 1-2.5A6 6 0 0 0 12 3z"/>',
    rayo: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    ok: '<path d="m5 12.5 4.5 4.500L19 7.500"/>',
    mal: '<path d="M6 6l12 12M18 6 6 18"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    atras: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    casa: '<path d="M4 11.500 12 4l8 7.500V20h-5.500v-5h-5v5H4z"/>',
    ruta: '<path d="M6 19V8a3 3 0 0 1 6 0v8a3 3 0 0 0 6 0V5"/><circle cx="6" cy="20" r="1.500"/><circle cx="18" cy="4" r="1.500"/>',
    libro: '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM17 20h2V7"/>',
    reloj: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
    barras: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
    llama: '<path d="M12 3c1 3.500 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.500 1.500 2 2 2 0-3-.5-5 1-8z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    ajustes: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>',
    diana: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r="1"/>',
    repetir: '<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>',
    enviar: '<path d="M4 12 20 4l-6 16-3-6.500z"/>',
  };
  const ico = (n, cls) => `<svg class="ico ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICO[n] || ''}</svg>`;
  const pct = (x) => Math.round((x || 0) * 100);
  const mezclar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const NIVEL = { 1: 'Fácil', 2: 'Medio fácil', 3: 'Medio', 4: 'Medio fuerte', 5: 'Fuerte', 6: 'Muy fuerte' };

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
    const f = Object.assign({ MAT: 13, COM: 6, RM: 18, RV: 12 }, A && A.formato);
    const letras = f.COM + f.RV;
    if (f.RV < letras * 0.25 || f.COM < letras * 0.15) { f.RV = Math.round(letras * 0.55); f.COM = letras - f.RV; }
    return FORMATO.map((b) => Object.assign({}, b, { n: f[b.id] || 0 })).filter((b) => b.n > 0);
  }
  function peso(t) {
    const f = t.frec || {}, ex = IDX.examenes || 1, A = areaInfo(), a = E.d.perfil.area;
    let w = (f.ex || 0) / ex;
    if (A && A.ex >= 2) { const wa = ((t.fa && t.fa[a]) || [0, 0])[1] / A.ex; w = A.ex >= 5 ? 0.8 * wa + 0.2 * w : 0.5 * wa + 0.5 * w; }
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
  const temasListos = () => Object.values(TEMAS).filter((t) => t.lista);
  const rutaOrdenada = () => temasListos().sort((a, b) => prioridad(b) - prioridad(a));
  const dominioCurso = (c) => { const ts = c.temas.filter((t) => t.lista); if (!ts.length) return 0; return ts.reduce((a, t) => a + (E.dominio(t.id) || 0), 0) / ts.length; };
  function diasParaExamen() {
    const f = E.d.perfil.fecha; if (!f) return null;
    const d = Math.ceil((new Date(f + 'T08:00:00') - new Date()) / 86400000);
    return isFinite(d) ? d : null;
  }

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
  const cargando = (t) => `<div class="cargando"><div class="punto"></div><p>${esc(t || 'Abriendo el cuaderno…')}</p></div>`;
  const fallo = (t) => `<div class="vacio"><p>${esc(t || 'No se pudo cargar esta parte. Revisa tu conexión y vuelve a intentar.')}</p><a class="btn" href="#inicio">Volver al inicio</a></div>`;

  // ───────────────────────── ejercicio ─────────────────────────
  function estEj(id) { return ui.ej[id] || (ui.ej[id] = { sel: -1, hecho: false, ayuda: false, sol: false, n: { trad: 1, fast: 1 }, tab: 'trad', pista: false }); }

  function htmlSolucion(o, st, conProfe) {
    const tab = st.tab === 'fast' && o.fast ? 'fast' : 'trad';
    const pasos = tab === 'fast' ? o.fast : o.trad, n = Math.min(st.n[tab], pasos.length);
    return `<div class="solucion">
      ${o.idea ? `<div class="idea"><span class="etiqueta">${ico('diana')} Idea clave: de la teoría al ejercicio</span>${rico(o.idea)}</div>` : ''}
      <div class="mtabs" role="tablist">
        <button class="mtab${tab === 'trad' ? ' on' : ''}" role="tab" aria-selected="${tab === 'trad'}" data-acc="tab" data-t="trad">Método tradicional</button>
        ${o.fast ? `<button class="mtab rapido${tab === 'fast' ? ' on' : ''}" role="tab" aria-selected="${tab === 'fast'}" data-acc="tab" data-t="fast">${ico('rayo')} Método rápido</button>` : ''}
      </div>
      <ol class="pasos${tab === 'fast' ? ' pasos-rapido' : ''}">${pasos.slice(0, n).map((p, i) => `<li class="paso${i === n - 1 ? ' nuevo' : ''}"><span class="n">${i + 1}</span><div class="paso-c">${rico(p)}</div></li>`).join('')}</ol>
      ${n < pasos.length ? `<div class="pasos-ctrl"><button class="btn" data-acc="paso">Siguiente paso ${ico('flecha')}</button><button class="btn btn-suave" data-acc="todo">Ver todos los pasos</button><span class="cuenta">${n} de ${pasos.length}</span></div>` : ''}
      ${conProfe && ui.profe ? `<button class="btn btn-suave btn-profe" data-acc="profe">${ico('chat')} No entendí: preguntar al profe</button>` : ''}
    </div>`;
  }

  // Teoría del tema dentro del ejercicio: primero las tarjetas que la idea clave menciona.
  function htmlTeoriaEj(e) {
    const t = TEMAS[e.tema], d = t && DATOS[t.curso.id], L = d && d.temas[e.tema];
    if (!L || (!L.teoria.length && !L.formulas)) return '<div class="teoria-ej"><p class="mini">La teoría de este tema todavía está en preparación.</p></div>';
    const norm = (x) => String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    // Tarjetas «clave»: las que la idea clave nombra o, si no, las que comparten más palabras con el problema.
    const idea = norm(e.idea || ''), texto = idea + ' ' + norm(e.q || '');
    const VACIAS = new Set(['para', 'como', 'con', 'los', 'las', 'del', 'una', 'uno', 'que', 'por', 'sus', 'entre', 'desde', 'sobre', 'tema', 'basica', 'basicas', 'basico']);
    const cl = L.teoria.map((c, i) => {
      const pal = norm(c.t).split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !VACIAS.has(w));
      return { c, i, exacta: idea.includes(norm(c.t)), pts: pal.length ? pal.filter((w) => texto.includes(w)).length / pal.length : 0 };
    });
    const mejor = Math.max(0, ...cl.map((x) => x.pts)), hayExacta = cl.some((x) => x.exacta);
    cl.forEach((x) => { x.clave = hayExacta ? x.exacta : (mejor >= 0.34 && x.pts === mejor); });
    if (cl.filter((x) => x.clave).length > 2) cl.forEach((x) => { x.clave = false; });
    cl.sort((a, b) => (b.clave - a.clave) || (a.i - b.i));
    return `<div class="teoria-ej"><span class="etiqueta">${ico('libro')} Lo que necesitas saber: ${esc(L.titulo)}</span>
      ${cl.map((x) => `<details class="teo-item"${x.clave ? ' open' : ''}><summary><span>${esc(x.c.t)}</span>${x.clave ? '<b class="clave">Clave para este problema</b>' : ''}</summary><div class="teo-c">${rico(x.c.c)}</div></details>`).join('')}
      ${L.formulas ? `<details class="teo-item formulario"${cl.some((x) => x.clave) ? '' : ' open'}><summary><span>Formulario del tema</span></summary><div class="teo-c">${rico(L.formulas)}</div></details>` : ''}
      <p class="mini"><a href="#tema-${e.tema}">Abrir la lección completa</a></p></div>`;
  }

  function htmlEj(e, modo) {
    const st = estEj(e.id), rev = modo === 'revision';
    const ver = rev || (modo === 'practica' && st.hecho);
    const lec = e.lectura && LECT[e.lectura];
    const conHoja = E.d.perfil.hoja !== false && !rev;
    const opts = e.opts.map((o, i) => {
      let cls = 'opt';
      if (ver) { if (i === e.ans) cls += ' ok'; else if (i === st.sel) cls += ' mal'; else cls += ' apagada'; }
      else if (i === st.sel) cls += ' sel';
      return `<button class="${cls}" data-acc="opt" data-i="${i}"${ver ? ' disabled' : ''}><span class="letra">${LETRAS[i]}</span><span class="otx">${linea(o)}</span>${ver && i === e.ans ? ico('ok', 'marca') : ''}${ver && i === st.sel && i !== e.ans ? ico('mal', 'marca') : ''}</button>`;
    }).join('');
    let msg = '';
    if (ver) {
      if (st.sel === e.ans) msg = `<p class="veredicto bien">${ico('ok')}<span>${st.ayuda ? 'Correcto, con ayuda. Volverá en tu repaso para que lo hagas sin mirar.' : '¡Correcto!'}</span></p>`;
      else if (st.sel < 0) msg = `<p class="veredicto mal"><span>Sin responder. La respuesta es <strong>${LETRAS[e.ans]}</strong>.</span></p>`;
      else msg = `<p class="veredicto mal">${ico('mal')}<span>No es la ${LETRAS[st.sel]}. La respuesta es <strong>${LETRAS[e.ans]}</strong>. Toca el foquito para ver cómo se resuelve.</span></p>`;
    }
    const puedeSol = modo === 'practica' || rev;
    return `<article class="ejercicio${conHoja ? ' con-hoja' : ''}" data-ej="${esc(e.id)}" data-modo="${modo}">
      <div class="ej-meta"><span class="chip nivel-${e.nivel}">Nivel ${e.nivel} · ${NIVEL[e.nivel] || ''}</span>${e.src ? `<span class="chip real">${esc(e.src)}</span>` : '<span class="chip tipo">Tipo UNCP</span>'}${modo !== 'diag' && TEMAS[e.tema] ? `<a class="chip tema" href="#tema-${e.tema}">${esc(TEMAS[e.tema].titulo)}</a>` : ''}</div>
      ${lec ? `<details class="lectura" open><summary>Lectura${lec.titulo ? ': ' + esc(lec.titulo) : ''}</summary><div class="lectura-c">${rico(lec.texto)}</div></details>` : ''}
      <div class="ej-q">${rico(e.q)}</div>
      ${conHoja ? window.DocenteHoja.html(e.id) : ''}
      <div class="ej-opts">${opts}</div>
      ${msg}
      <div class="ej-acc">
        ${puedeSol ? `<button class="btn-foco${st.sol ? ' on' : ''}${ver && !st.sol ? ' late' : ''}" data-acc="resolver" aria-expanded="${st.sol}">${ico('foco')}<span>${st.sol ? 'Ocultar solución' : 'Resolver'}</span></button>` : ''}
        ${puedeSol ? `<button class="btn btn-suave" data-acc="teoria" aria-expanded="${!!st.teo}">${ico('libro')} ${st.teo ? 'Ocultar teoría' : 'Teoría del tema'}</button>` : ''}
        ${puedeSol && e.pista && !st.sol ? `<button class="btn btn-suave" data-acc="pista">Dame una pista</button>` : ''}
        ${modo === 'diag' ? `<button class="btn btn-suave" data-acc="nose">No lo sé todavía</button>` : ''}
        ${rev ? '' : `<button class="btn btn-suave" data-acc="hoja-ver">${conHoja ? 'Ocultar hoja' : 'Hoja para resolver'}</button>`}
      </div>
      ${st.pista && e.pista && !st.sol ? `<div class="pista"><span class="etiqueta">Pista</span>${rico(e.pista)}</div>` : ''}
      ${st.teo && puedeSol ? htmlTeoriaEj(e) : ''}
      ${st.sol && puedeSol ? htmlSolucion(e, st, true) : ''}
    </article>`;
  }

  function htmlEjemplo(tid, i, x) {
    const id = 'ex:' + tid + ':' + i, st = estEj(id);
    return `<article class="ejercicio ejemplo" data-ej="${id}" data-modo="ejemplo">
      <div class="ej-meta"><span class="chip tipo">Ejemplo resuelto ${i + 1}</span></div>
      <h3 class="ej-titulo">${esc(x.t || 'De la teoría al ejercicio')}</h3>
      <div class="ej-q">${rico(x.q)}</div>
      <div class="ej-acc"><button class="btn-foco${st.sol ? ' on' : ''}" data-acc="resolver" aria-expanded="${st.sol}">${ico('foco')}<span>${st.sol ? 'Ocultar solución' : 'Resolver paso a paso'}</span></button></div>
      ${st.sol ? htmlSolucion(x, st, false) : ''}
    </article>`;
  }

  function repintarEj(art) {
    const id = art.dataset.ej, modo = art.dataset.modo;
    let html;
    if (modo === 'ejemplo') { const p = id.split(':'), c = TEMAS[p[1]].curso.id; html = htmlEjemplo(p[1], +p[2], DATOS[c].temas[p[1]].ejemplos[+p[2]]); }
    else html = htmlEj(EJ[id], modo);
    const tmp = document.createElement('div'); tmp.innerHTML = html;
    const nuevo = tmp.firstElementChild; art.replaceWith(nuevo); window.DocenteHoja.montar(nuevo);
  }

  function accionEj(art, acc, b) {
    const id = art.dataset.ej, modo = art.dataset.modo, st = estEj(id), e = EJ[id];
    if (acc === 'opt') {
      const i = +b.dataset.i;
      if (modo === 'practica') {
        if (st.hecho) return;
        st.sel = i; st.hecho = true;
        const ok = i === e.ans;
        E.registrar(e, ok, st.ayuda, e.tema);
        if (ui.ses) ui.ses.res[id] = ok && !st.ayuda ? 1 : ok ? 2 : 0;
        repintarEj(art); pintarNavSesion(); pintarNav();
      } else if (modo === 'simulacro') { st.sel = st.sel === i ? -1 : i; repintarEj(art); pintarNavSim(); }
      else if (modo === 'diag') responderDiag(i === e.ans);
      return;
    }
    if (acc === 'nose') return responderDiag(false);
    if (acc === 'resolver') { st.sol = !st.sol; if (st.sol && modo === 'practica' && !st.hecho) st.ayuda = true; if (st.sol && modo === 'ejemplo') marcarEjemploVisto(id); }
    else if (acc === 'pista') st.pista = true;
    else if (acc === 'teoria') st.teo = !st.teo;
    else if (acc === 'tab') st.tab = b.dataset.t;
    else if (acc === 'paso') st.n[st.tab === 'fast' ? 'fast' : 'trad']++;
    else if (acc === 'todo') st.n[st.tab === 'fast' ? 'fast' : 'trad'] = 99;
    else if (acc === 'profe') return abrirProfe(e);
    repintarEj(art);
  }
  function marcarEjemploVisto(id) { const tid = id.split(':')[1]; const T = E.tema(tid); if (!T.ej) { T.ej = 1; E.guardar(); } }

  // ───────────────────────── sesión de práctica ─────────────────────────
  function nuevaSesion(ids, o) {
    ids.forEach((id) => { delete ui.ej[id]; window.DocenteHoja.olvidar(id); });
    ui.ses = Object.assign({ ids, i: 0, res: {}, fin: false }, o);
  }
  function htmlSesion() {
    const s = ui.ses;
    if (!s || !s.ids.length) return `<div class="vacio"><p>${esc((s && s.vacio) || 'No hay ejercicios aquí todavía.')}</p></div>`;
    if (s.fin) {
      const ok = s.ids.filter((id) => s.res[id] === 1).length, n = s.ids.length;
      const fall = s.ids.filter((id) => s.res[id] !== 1), R = s.rung ? infoRung(s.rung.tid, s.rung.n) : null;
      let msg = ok === n ? 'Excelente. Este grupo ya es tuyo.' : ok >= n * 0.6 ? 'Vas bien. Los que fallaste volverán en tu repaso.' : 'Todavía cuesta. Repasa la teoría y los ejemplos, y vuelve a intentarlo.';
      if (R) msg = R.sup ? `Nivel ${s.rung.n} superado: llevas ${R.ok} de ${R.total} resueltos sin ayuda.${R.sig ? '' : ' Llegaste al peldaño más alto de este tema.'}` : `Llevas ${R.ok} de ${R.total} en este nivel; necesitas ${R.meta} sin ayuda para superarlo.`;
      return `<div class="sesion"><div class="resumen">
        <p class="eyebrow">${esc(s.titulo || 'Práctica')}</p>
        <h2>${ok} de ${n} sin ayuda</h2>
        <div class="tira">${s.ids.map((id, k) => `<span class="pt ${s.res[id] === 1 ? 'ok' : s.res[id] === 2 ? 'ayuda' : s.res[id] === 0 ? 'mal' : ''}" title="Ejercicio ${k + 1}"></span>`).join('')}</div>
        <p>${msg}</p>
        <div class="fila">${R && R.sup && R.sig ? `<button class="btn btn-primario" data-acc="rung" data-n="${R.sig}">Subir al nivel ${R.sig}: ${NIVEL[R.sig]} ${ico('flecha')}</button>` : ''}${R && R.quedan > 0 ? `<button class="btn${R.sup ? ' btn-suave' : ' btn-primario'}" data-acc="rung" data-n="${s.rung.n}">Otra tanda de este nivel (quedan ${R.quedan})</button>` : ''}${!R && fall.length ? `<button class="btn" data-acc="ses-fallados">${ico('repetir')} Reintentar los ${fall.length} pendientes</button>` : ''}<button class="btn btn-suave" data-acc="ses-repetir">Repetir esta tanda</button>${s.volver && !R ? `<a class="btn btn-suave" href="#${s.volver}">Volver</a>` : ''}</div>
      </div></div>`;
    }
    const e = EJ[s.ids[s.i]];
    return `<div class="sesion"><div class="ses-cab"><span class="eyebrow">${esc(s.titulo || 'Práctica')}</span><span class="ses-n">Ejercicio ${s.i + 1} de ${s.ids.length}</span></div>
      <div class="tira">${s.ids.map((id, k) => `<span class="pt ${s.res[id] === 1 ? 'ok' : s.res[id] === 2 ? 'ayuda' : s.res[id] === 0 ? 'mal' : ''}${k === s.i ? ' act' : ''}"></span>`).join('')}</div>
      ${e ? htmlEj(e, 'practica') : '<p>Este ejercicio ya no está disponible.</p>'}
      <div id="ses-nav">${navSesion()}</div></div>`;
  }
  function navSesion() {
    const s = ui.ses; if (!s || s.fin) return '';
    const hecho = s.res[s.ids[s.i]] != null, ult = s.i === s.ids.length - 1;
    return `<div class="ses-pie">${s.i > 0 ? `<button class="btn btn-suave" data-acc="ses-ant">${ico('atras')} Anterior</button>` : '<span></span>'}
      ${hecho ? `<button class="btn btn-primario" data-acc="ses-sig">${ult ? 'Ver resultados' : 'Siguiente ejercicio'} ${ico('flecha')}</button>` : `<button class="btn btn-suave" data-acc="ses-sig">Saltar ${ico('flecha')}</button>`}</div>`;
  }
  function pintarNavSesion() { const n = $('#ses-nav'); if (n) n.innerHTML = navSesion(); const t = $('.sesion .tira'); if (t && ui.ses) t.innerHTML = ui.ses.ids.map((id, k) => `<span class="pt ${ui.ses.res[id] === 1 ? 'ok' : ui.ses.res[id] === 2 ? 'ayuda' : ui.ses.res[id] === 0 ? 'mal' : ''}${k === ui.ses.i ? ' act' : ''}"></span>`).join(''); }
  function repintarSesion() { const c = $('#sesion-caja'); if (c) { c.innerHTML = htmlSesion(); window.DocenteHoja.montar(c); c.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }

  // ───────────────────────── vistas ─────────────────────────
  const V = {};

  V.inicio = function () {
    const d = E.d, tot = E.totales(), dias = diasParaExamen(), listos = temasListos();
    const dom = listos.filter((t) => (E.dominio(t.id) || 0) >= 0.7).length;
    const rep = E.pendientesRepaso().length, sig = rutaOrdenada()[0];
    const nReal = listos.reduce((a, t) => a + (t.nReal || 0), 0), nEj = Object.values(TEMAS).reduce((a, t) => a + (t.nEj || 0), 0);
    const AR = IDX.areas || {}, A = areaInfo(), F = formato();
    const elegirArea = d.perfil.area ? '' : `<section class="hoy"><p class="eyebrow">Tu área</p><h2>¿A qué área postulas?</h2>
        <p>El examen cambia según el área: varía cuántas preguntas trae cada curso y qué temas se repiten más. Elige la tuya y adapto tu ruta, el diagnóstico y los simulacros.</p>
        <div class="areas">${['I', 'II', 'III', 'IV', 'V'].map((a) => `<button class="tarjeta-btn" data-acc="area" data-a="${a}"><strong>Área ${a}</strong><span>${AR[a] ? AR[a].ex + ' exámenes analizados' : 'Sin exámenes analizados'}</span></button>`).join('')}</div>
        <p class="mini">Tu carrera figura con su área en el prospecto de admisión. Puedes cambiarla después en Ajustes.</p></section>`;
    const fichaArea = d.perfil.area && A ? `<p class="mini">Área ${d.perfil.area}: de las ${IDX.total || 80} preguntas del examen, ${F.map((b) => b.n + ' son de ' + b.nombre.toLowerCase()).join(', ')} (${A.estimado ? 'estimado a partir del ' + esc(A.base) + ', que tuvo ' + A.total + ' preguntas' : 'según el ' + esc(A.base)}). Tu ruta prioriza lo que más se repite en los ${A.ex} exámenes analizados de tu área. <a href="#ajustes">Cambiar</a></p>` : '';
    let paso;
    if (!d.diag.hecho) {
      const enCurso = d.diag.cola && d.diag.cola.length;
      paso = `<section class="hoy"><p class="eyebrow">Primer paso</p>
        <h2>${enCurso ? 'Termina tu diagnóstico' : 'Empecemos por saber cuánto sabes'}</h2>
        <p>Antes de enseñarte, necesito ver tu nivel en cada tema. Con eso ajusto tu plan: sabré desde qué nivel empezar cada tema y qué reforzar primero. Si no sabes una pregunta, marca «No lo sé todavía»: adivinar me confunde.</p>
        <div class="fila"><a class="btn btn-primario" href="#diagnostico">${ico('diana')} ${enCurso ? 'Continuar diagnóstico' : 'Hacer el diagnóstico'}</a><a class="btn btn-suave" href="#temas">Ver todos los temas</a></div></section>`;
    } else {
      const pl = armarPlan(), S = pl.sem[pl.actual], pend = [];
      for (const g of ['nuevos', 'examen', 'fuerte']) for (const id of S[g]) if (!TAREA[g].hecho(id)) pend.push([g, id]);
      const QUE = { nuevos: 'tema nuevo: teoría y niveles 1 a 3', examen: 'subir a nivel examen (niveles 4 y 5)', fuerte: 'los más fuertes (nivel 6)' };
      const items = pend.slice(0, 3).map(([g, id], k) => `<li><div><h3>${esc(TEMAS[id].titulo)}</h3><p>${esc(TEMAS[id].curso.nombre)} · ${QUE[g]}</p></div><button class="btn${k ? '' : ' btn-primario'}" data-acc="plan-ir" data-id="${id}" data-n="${TAREA[g].n}">Estudiar</button></li>`).join('');
      paso = `<section class="hoy"><p class="eyebrow">Semana ${S.n} de ${pl.N} · ${faseDe(pl, pl.actual)}</p><h2>Tu clase de hoy</h2><ol class="clase">
        <li class="${rep ? '' : 'listo'}"><div><h3>Repaso</h3><p>${rep ? `Tienes ${rep} ejercicio${rep > 1 ? 's' : ''} que fallaste o resolviste con ayuda. Hazlos ahora sin mirar.` : 'No tienes ejercicios pendientes de repaso. Bien.'}</p></div>${rep ? `<a class="btn" href="#repaso">Repasar</a>` : ''}</li>
        ${items || '<li class="listo"><div><h3>Semana completa</h3><p>Ya hiciste todo lo de esta semana. Adelanta la siguiente o haz un simulacro.</p></div><a class="btn" href="#plan">Ver el plan</a></li>'}
        <li><div><h3>Reto UNCP</h3><p>Cinco preguntas reales de exámenes pasados, de tus temas más flojos.</p></div><a class="btn" href="#reto">Empezar</a></li>
      </ol><p class="mini">Te quedan ${pend.length} tareas esta semana. <a href="#plan">Ver el plan completo</a></p></section>`;
    }
    const cursos = BLOQUES.map((b) => {
      const cs = IDX.cursos.filter((c) => c.bloque === b.id); if (!cs.length) return '';
      return `<section class="bloque"><h2>${b.nombre}</h2><p class="nota">${b.nota}</p><div class="cursos">${cs.map((c) => {
        const m = dominioCurso(c), n = c.temas.filter((t) => t.lista).length;
        return `<a class="curso" href="#temas" data-curso="${c.id}"><span class="curso-n">${esc(c.nombre)}</span><span class="barra"><i style="width:${pct(m)}%"></i></span><span class="curso-d">${n} de ${c.temas.length} lecciones · ${pct(m)} % dominado</span></a>`;
      }).join('')}</div></section>`;
    }).join('');
    return `<header class="portada">
        <p class="eyebrow">Docente UNCP${d.perfil.area ? ' · Área ' + d.perfil.area : ''}${dias != null && dias >= 0 ? ` · faltan ${dias} día${dias === 1 ? '' : 's'} para tu examen` : ''}</p>
        <h1>${d.perfil.nombre ? 'Hola, ' + esc(d.perfil.nombre) + '.' : 'Tu profe para ingresar a la UNCP.'}</h1>
        <p class="bajada">Matemática y Comunicación desde la base: teoría, cómo se conecta con cada ejercicio, método tradicional y método rápido. ${nEj} ejercicios resueltos paso a paso${nReal ? `, ${nReal} de exámenes reales` : ''}.</p>
        ${fichaArea}
      </header>
      ${elegirArea}
      ${paso}
      <section class="datos">
        <div><span class="num">${E.racha()}</span><span class="rot">${ico('llama')} días seguidos</span></div>
        <div><span class="num">${tot.hoy}</span><span class="rot">ejercicios hoy</span></div>
        <div><span class="num">${tot.n ? pct(tot.ok / tot.n) + ' %' : '—'}</span><span class="rot">aciertos sin ayuda</span></div>
        <div><span class="num">${dom}<small>/${listos.length}</small></span><span class="rot">temas dominados</span></div>
      </section>
      ${cursos}
      <section class="metodo"><h2>Cómo te enseño</h2><ol>
        <li><strong>Diagnóstico.</strong> Mido tu nivel tema por tema.</li>
        <li><strong>Teoría desde cero.</strong> Cada idea con su ejemplo y su figura.</li>
        <li><strong>De la teoría al ejercicio.</strong> Te muestro qué dato del enunciado te dice qué teoría usar.</li>
        <li><strong>Práctica con el foquito.</strong> Si te trabas, «Resolver» te lo explica paso a paso, con el método tradicional y el rápido.</li>
        <li><strong>Examen real y repaso.</strong> Preguntas de la UNCP; lo que fallas regresa hasta que lo domines.</li>
      </ol></section>`;
  };

  // ── diagnóstico ──
  function colaDiag(modo, bloques) {
    const cola = [], porTema = {};
    const grupos = {};
    for (const e of IDX.diag || []) (grupos[e.tema] = grupos[e.tema] || []).push(e);
    for (const tid in grupos) { const g = grupos[tid].sort((a, b) => a.nivel - b.nivel); porTema[tid] = g.length > 1 ? { n1: g[0].id, n2: g[g.length - 1].id } : { n1: null, n2: g[0].id }; }
    for (const c of IDX.cursos) {
      if (c.bloque !== 'base' && !bloques[c.bloque]) continue;
      let ts = c.temas.filter((t) => porTema[t.id] && (porTema[t.id].n1 || porTema[t.id].n2)).map((t) => TEMAS[t.id]);
      if (modo === 'rapido') ts = ts.sort((a, b) => peso(b) - peso(a)).slice(0, c.id === 'nv' ? 4 : 3);
      for (const t of c.temas) if (ts.find((x) => x.id === t.id)) cola.push({ tema: t.id, n1: porTema[t.id].n1 || null, n2: porTema[t.id].n2 || null });
    }
    return cola;
  }
  function responderDiag(ok) {
    const g = E.d.diag, it = g.cola[g.i]; if (!it) return;
    const fase = g.fase || (it.n2 ? 'n2' : 'n1');
    if (fase === 'n2') { if (ok) { g.res[it.tema] = 2; g.i++; g.fase = null; } else if (it.n1) g.fase = 'n1'; else { g.res[it.tema] = 0; g.i++; g.fase = null; } }
    else { g.res[it.tema] = ok ? 1 : 0; g.i++; g.fase = null; }
    if (g.i >= g.cola.length) terminarDiag();
    E.guardar(); pintar();
  }
  function terminarDiag() {
    const g = E.d.diag, VAL = { 2: 0.62, 1: 0.36, 0: 0.12 };
    for (const tid in g.res) E.tema(tid).m = VAL[g.res[tid]];
    g.hecho = true; g.fecha = E.hoy(); g.cola = null; g.i = 0; g.fase = null;
  }
  V.diagnostico = function () {
    const g = E.d.diag;
    if (g.cola && g.cola.length && g.i < g.cola.length) {
      const it = g.cola[g.i], fase = g.fase || (it.n2 ? 'n2' : 'n1'), e = EJ[it[fase]], t = TEMAS[it.tema];
      if (!e) { responderDiagSilencioso(); return V.diagnostico(); }
      delete ui.ej[e.id];
      return `<div class="angosto"><div class="ses-cab"><span class="eyebrow">Diagnóstico · ${esc(t.curso.nombre)}</span><span class="ses-n">Tema ${g.i + 1} de ${g.cola.length}</span></div>
        <div class="progreso"><i style="width:${pct(g.i / g.cola.length)}%"></i></div>
        ${fase === 'n1' && it.n2 ? '<p class="aviso">Probemos con una más sencilla del mismo tema.</p>' : ''}
        ${htmlEj(e, 'diag')}
        <div class="ses-pie"><a class="btn btn-suave" href="#inicio">Pausar y seguir luego</a><span class="mini">No se muestra si acertaste: es solo para medir.</span></div></div>`;
    }
    if (g.hecho) {
      const filas = IDX.cursos.map((c) => {
        const ts = c.temas.filter((t) => g.res[t.id] != null); if (!ts.length) return '';
        const m = ts.reduce((a, t) => a + g.res[t.id], 0) / (ts.length * 2);
        return `<li><span class="curso-n">${esc(c.nombre)}</span><span class="barra"><i style="width:${pct(m)}%"></i></span><span class="curso-d">${ts.filter((t) => g.res[t.id] === 2).length} de ${ts.length} temas a nivel examen</span></li>`;
      }).join('');
      const top = rutaOrdenada().slice(0, 5);
      return `<div class="angosto"><p class="eyebrow">Diagnóstico del ${esc(g.fecha)}</p><h1>Este es tu punto de partida</h1>
        <p>Con tus respuestas calculé tu nivel en cada tema. Tu ruta empieza por lo que más viene en el examen y menos dominas.</p>
        <ul class="niveles">${filas}</ul>
        <h2>Empieza por aquí</h2><ol class="lista-temas">${top.map(filaTema).join('')}</ol>
        <div class="fila"><a class="btn btn-primario" href="#plan">${ico('ruta')} Ver mi plan semanal</a><button class="btn btn-suave" data-acc="diag-repetir">Repetir el diagnóstico</button></div></div>`;
    }
    const nR = colaDiag('rapido', ui.diagBloques).length, nC = colaDiag('completo', ui.diagBloques).length;
    if (!nC) return `<div class="angosto"><h1>Diagnóstico</h1><div class="vacio"><p>Todavía no hay preguntas de diagnóstico cargadas.</p></div></div>`;
    return `<div class="angosto"><p class="eyebrow">Paso 1</p><h1>Diagnóstico de nivel</h1>
      <p>Por cada tema te hago una pregunta de nivel examen. Si la aciertas, pasamos al siguiente; si no, te hago una más sencilla para saber si empezamos desde la base. No hay nota: sirve para ordenar tu ruta.</p>
      <fieldset class="opciones"><legend>¿Qué evaluamos?</legend>
        <label><input type="checkbox" id="dg-mat" data-acc="dg-bloque" data-b="matematica"${ui.diagBloques.matematica ? ' checked' : ''}> Matemática y razonamiento matemático</label>
        <label><input type="checkbox" id="dg-com" data-acc="dg-bloque" data-b="comunicacion"${ui.diagBloques.comunicacion ? ' checked' : ''}> Comunicación y razonamiento verbal</label>
      </fieldset>
      <div class="dos">
        <button class="tarjeta-btn" data-acc="diag-ini" data-m="rapido"><strong>Rápido</strong><span>${nR} temas (los que más vienen). De ${nR} a ${nR * 2} preguntas, unos ${Math.round(nR * 1.6)} minutos.</span></button>
        <button class="tarjeta-btn" data-acc="diag-ini" data-m="completo"><strong>Completo</strong><span>${nC} temas. De ${nC} a ${nC * 2} preguntas. Puedes pausar y seguir otro día.</span></button>
      </div></div>`;
  };
  function responderDiagSilencioso() { const g = E.d.diag; g.i++; g.fase = null; if (g.i >= g.cola.length) terminarDiag(); E.guardar(); }

  function filaTema(t) {
    const m = E.dominio(t.id), es = estado(m), fn = frecNivel(t);
    return `<li><a class="tema-fila${t.lista ? '' : ' pronto'}" ${t.lista ? `href="#tema-${t.id}"` : ''}>
      <span class="tf-t"><strong>${esc(t.titulo)}</strong><small>${esc(t.curso.nombre)}${t.lista ? '' : ' · lección en preparación'}${t.nReal ? ` · ${t.nReal} de examen real` : ''}</small></span>
      <span class="tf-f" title="${esc(frecTexto(t))}">${t.curso.id === 'nv' ? '' : '<i class="f' + fn + '"></i>'.repeat(1)}<small>${t.curso.id === 'nv' ? 'Base' : ['No vino', 'Viene poco', 'Viene seguido', 'Viene casi siempre'][fn]}</small></span>
      <span class="estado ${es.c}">${es.t}${m != null ? ' · ' + pct(m) + ' %' : ''}</span></a></li>`;
  }

  // Estado de un peldaño de la escalera de un tema (el curso ya debe estar cargado).
  function infoRung(tid, n) {
    const t = TEMAS[tid], L = t && DATOS[t.curso.id] && DATOS[t.curso.id].temas[tid];
    if (!L) return null;
    const es = L.ejercicios.filter((e) => e.nivel === n), ok = es.filter((e) => (E.intento(e.id) || [])[0] === 1).length;
    const meta = Math.min(es.length, Math.max(2, Math.ceil(es.length * 0.6)));
    return { total: es.length, ok, meta, sup: es.length > 0 && ok >= meta, quedan: es.length - ok, sig: [2, 3, 4, 5, 6].find((k) => k > n && L.ejercicios.some((e) => e.nivel === k)) };
  }

  // Plan por semanas, como el ciclo de una academia: cada curso avanza un poco cada semana.
  // Lo que aprendes una semana (niveles 1-3) vuelve dos semanas después a nivel examen (4-5)
  // y cuatro semanas después en su versión más fuerte (6). Las últimas semanas son de repaso y simulacros.
  const diasEntre = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
  const masDias = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const fechaCorta = (iso) => { const d = new Date(iso + 'T12:00:00'); return d.getDate() + ' ' + ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'][d.getMonth()]; };
  function armarPlan() {
    const P = E.d.plan;
    if (!P.inicio) { P.inicio = E.hoy(); E.guardar(); }
    const f = E.d.perfil.fecha, conFecha = !!(f && diasEntre(P.inicio, f) > 6);
    const N = conFecha ? Math.min(30, Math.max(2, Math.ceil(diasEntre(P.inicio, f) / 7))) : (P.semanas || 14);
    const R = N >= 12 ? 2 : N >= 5 ? 1 : 0, W = Math.max(1, N - R), sem = [];
    for (let k = 0; k < N; k++) sem.push({ n: k + 1, desde: masDias(P.inicio, 7 * k), hasta: masDias(P.inicio, 7 * k + 6), nuevos: [], examen: [], fuerte: [], final: k >= W });
    for (const c of IDX.cursos) {
      const ts = c.temas.filter((t) => t.lista);
      ts.forEach((t, i) => {
        const w = c.id === 'nv' ? 0 : Math.min(W - 1, Math.floor(i * W / ts.length));
        sem[w].nuevos.push(t.id);
        if (c.id !== 'nv') { sem[Math.min(N - 1, w + 2)].examen.push(t.id); sem[Math.min(N - 1, w + 4)].fuerte.push(t.id); }
      });
    }
    const d = diasEntre(P.inicio, E.hoy());
    return { sem, N, W, R, conFecha, actual: Math.max(0, Math.min(N - 1, Math.floor(d / 7))) };
  }
  const nivelTema = (id) => (E.d.temas[id] && E.d.temas[id].niv) || 0;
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

  V.plan = function () {
    const pl = armarPlan(), dias = diasParaExamen(), act = pl.sem[pl.actual], av = avanceSemana(act);
    const nFund = Math.ceil(pl.W * 0.45), nEx = pl.W - nFund;
    const semanas = pl.sem.map((S, k) => {
      const a = avanceSemana(S), hecha = a.n > 0 && a.ok === a.n;
      const grupos = ['nuevos', 'examen', 'fuerte'].filter((g) => S[g].length).map((g) => `<div class="sem-g"><h3>${TAREA[g].t} <small>${TAREA[g].nota}</small></h3><ul class="tareas">${S[g].map((id) => { const h = TAREA[g].hecho(id), t = TEMAS[id]; return `<li><button class="tarea${h ? ' lista' : ''}" data-acc="plan-ir" data-id="${id}" data-n="${TAREA[g].n}"><span class="caja">${h ? ico('ok') : ''}</span><span class="tt"><span>${esc(t.titulo)}</span><small>${esc(t.curso.nombre)}${g === 'nuevos' ? '' : ' · tu nivel: ' + nivelTema(id)}</small></span></button></li>`; }).join('')}</ul></div>`).join('');
      const extra = k >= 2 || S.final ? `<div class="sem-g"><h3>Además <small>para medirte</small></h3><ul class="tareas"><li><a class="tarea${simEnSemana(S) ? ' lista' : ''}" href="#simulacro"><span class="caja">${simEnSemana(S) ? ico('ok') : ''}</span><span class="tt"><span>Simulacro de la semana</span><small>${S.final ? 'formato UNCP completo' : 'medio examen o rápido'}</small></span></a></li><li><a class="tarea" href="#repaso"><span class="caja"></span><span class="tt"><span>Repaso de lo que fallaste</span><small>todos los días, 10 minutos</small></span></a></li></ul></div>` : '';
      return `<details class="semana${k === pl.actual ? ' actual' : ''}${hecha ? ' hecha' : ''}"${k === pl.actual ? ' open' : ''}><summary><span class="sem-n">${S.n}</span><span class="sem-t">Semana ${S.n} · ${faseDe(pl, k)}${k === pl.actual ? ' · esta semana' : ''}</span><span class="sem-d">${fechaCorta(S.desde)} al ${fechaCorta(S.hasta)}</span><span class="sem-p">${a.ok} de ${a.n}</span></summary><div class="sem-c">${grupos || '<p class="mini">Semana solo de repaso y simulacros.</p>'}${extra}</div></details>`;
    }).join('');
    const top = rutaOrdenada().filter((t) => (E.dominio(t.id) || 0) < 0.7).slice(0, 5);
    return `<div class="plan-v"><p class="eyebrow">Tu plan${E.d.perfil.area ? ' · Área ' + E.d.perfil.area : ''}</p><h1>Plan de ${pl.N} semanas</h1>
      <p class="bajada">Funciona como el ciclo de una academia: cada semana avanzas un poco de cada curso. Lo que aprendes una semana (niveles 1 a 3) regresa dos semanas después a <strong>nivel examen</strong> (4 y 5, con preguntas reales de la UNCP) y cuatro semanas después en su versión <strong>más fuerte</strong> (6). ${pl.R ? 'Las ' + (pl.R === 1 ? 'última semana es' : 'dos últimas semanas son') + ' de repaso y simulacros.' : ''}</p>
      <div class="plan-cab">
        <div><span class="num">${act.n}<small> de ${pl.N}</small></span><span class="rot">semana actual</span></div>
        <div><span class="num">${dias != null && dias >= 0 ? dias : '—'}</span><span class="rot">${dias != null && dias >= 0 ? 'días para tu examen' : 'pon la fecha de tu examen'}</span></div>
        <div><span class="num">${av.ok}<small> de ${av.n}</small></span><span class="rot">tareas de esta semana</span></div>
        <div><span class="num">${temasListos().filter((t) => nivelTema(t.id) >= 4).length}</span><span class="rot">temas ya a nivel examen</span></div>
      </div>
      ${pl.conFecha ? '' : `<p class="aviso">Aún no pones la fecha de tu examen: el plan dura ${pl.N} semanas desde el ${fechaCorta(E.d.plan.inicio)}. <a href="#ajustes">Poner la fecha o cambiar la duración</a></p>`}
      <div class="fases" aria-hidden="true"><span style="--n:${nFund}" class="${pl.actual < nFund ? 'on' : ''}">Fundamentos</span>${nEx > 0 ? `<span style="--n:${nEx}" class="${pl.actual >= nFund && pl.actual < pl.W ? 'on' : ''}">Nivel examen</span>` : ''}${pl.R ? `<span style="--n:${pl.R}" class="${pl.actual >= pl.W ? 'on' : ''}">Repaso final</span>` : ''}</div>
      ${semanas}
      ${top.length ? `<h2>Lo que más puntos te da ahora</h2><p class="guia">Según tu diagnóstico y tus respuestas: los temas que más se repiten en el examen${E.d.perfil.area ? ' de tu área' : ''} y que menos dominas.</p><ol class="lista-temas">${top.map(filaTema).join('')}</ol>` : ''}</div>`;
  };
  V.ruta = function () { return V.plan(); };

  V.temas = function () {
    return `<div class="angosto"><p class="eyebrow">Temario</p><h1>Todos los temas</h1>
      <p>El temario sale de ${IDX.examenes || 'los'} exámenes de admisión UNCP analizados. La marca de frecuencia indica cuánto se repite cada tema.</p>
      ${BLOQUES.map((b) => IDX.cursos.filter((c) => c.bloque === b.id).map((c) => `<section class="curso-sec" id="c-${c.id}"><h2>${esc(c.nombre)}</h2><ol class="lista-temas">${c.temas.map((t) => filaTema(TEMAS[t.id])).join('')}</ol></section>`).join('')).join('')}</div>`;
  };

  // ── lección ──
  const ETAPAS = [['teoria', 'Teoría'], ['ejemplos', 'Ejemplos'], ['practica', 'Práctica']];
  function vistaTema(tid) {
    const t = TEMAS[tid];
    if (!t) return fallo('Ese tema no existe.');
    const d = DATOS[t.curso.id];
    if (!d) { cargarCurso(t.curso.id).then(pintar, () => { $('#vista').innerHTML = fallo(); }); return cargando('Abriendo la lección…'); }
    const L = d.temas[tid], T = E.tema(tid);
    const propios = L.ejercicios.filter((e) => !e.src), reales = L.ejercicios.filter((e) => e.src);
    let et = ui.etapa[tid];
    if (!et || et === 'examen') et = !L.teoria.length ? 'practica' : !T.teo ? 'teoria' : !T.ej && L.ejemplos.length ? 'ejemplos' : 'practica';
    ui.etapa[tid] = et;
    const m = E.dominio(tid), es = estado(m);
    const cnt = { teoria: L.teoria.length, ejemplos: L.ejemplos.length, practica: L.ejercicios.length };
    let cuerpo = '';
    if (et === 'teoria') {
      cuerpo = (L.examen ? `<section class="asi-viene"><h2>${ico('diana')} Así lo pregunta la UNCP</h2>${rico(L.examen)}${frecTexto(t) ? `<p class="mini">${esc(frecTexto(t))}.</p>` : ''}</section>` : '') +
        (L.teoria.length ? L.teoria.map((c, i) => `<article class="tarjeta" id="t${i + 1}"><h2><span class="num">${i + 1}</span>${esc(c.t)}</h2>${rico(c.c)}</article>`).join('') : '<div class="vacio"><p>La teoría de este tema está en preparación. Ya puedes practicar con las preguntas de examen.</p></div>') +
        (L.formulas ? `<article class="tarjeta formulario"><h2>Formulario del tema</h2>${rico(L.formulas)}</article>` : '') +
        (L.errores ? `<article class="tarjeta errores"><h2>Errores que el examen aprovecha</h2>${rico(L.errores)}</article>` : '') +
        (L.teoria.length ? `<div class="fila fin-etapa"><button class="btn btn-primario" data-acc="etapa" data-e="ejemplos" data-teo="1">Ya lo leí: ver ejemplos resueltos ${ico('flecha')}</button></div>` : '');
    } else if (et === 'ejemplos') {
      cuerpo = `<p class="guia">En cada ejemplo fíjate primero en la <strong>idea clave</strong>: te dice qué tarjeta de teoría se usa y qué dato del enunciado lo delata. Toca el foquito y avanza paso a paso.</p>` +
        (L.ejemplos.length ? L.ejemplos.map((x, i) => htmlEjemplo(tid, i, x)).join('') : '<div class="vacio"><p>Los ejemplos resueltos de este tema están en preparación.</p></div>') +
        `<div class="fila fin-etapa"><button class="btn btn-primario" data-acc="etapa" data-e="practica">Ahora tú: practicar ${ico('flecha')}</button></div>`;
    } else {
      const porNivel = {}; for (const e of L.ejercicios) (porNivel[e.nivel] = porNivel[e.nivel] || []).push(e);
      const niveles = [1, 2, 3, 4, 5, 6], bien = (e) => (E.intento(e.id) || [])[0] === 1;
      const conEj = niveles.filter((n) => porNivel[n]), sup = (n) => infoRung(tid, n).sup;
      let niv = 0; for (const n of conEj) { if (sup(n)) niv = n; else break; }
      if ((T.niv || 0) !== niv) { T.niv = niv; E.guardar(); }
      let nv = ui.rung[tid];
      if (!nv || !porNivel[nv]) {
        nv = conEj.find((n) => n >= (ui.rung[tid] || 0) && !sup(n)) || conEj.find((n) => !sup(n)) || conEj[conEj.length - 1] || 1;
        if (!ui.rung[tid] && (m || 0) >= 0.6 && nv < 3) { const alto = conEj.find((n) => n >= 3 && !sup(n)); if (alto) nv = alto; }
      }
      ui.rung[tid] = nv;
      const clave = tid + ':practica:' + nv;
      if (!ui.ses || ui.ses.clave !== clave) {
        // Tanda de hasta 6: primero lo que no has resuelto; dentro de eso, los propios y luego los reales.
        const orden = (e) => { const r = E.intento(e.id); return (r ? (r[0] === 1 ? 4 : 2) : 0) + (e.src ? 1 : 0); };
        const lote = (porNivel[nv] || []).slice().sort((a, b) => orden(a) - orden(b)).slice(0, 6);
        nuevaSesion(lote.map((e) => e.id), { clave, titulo: 'Nivel ' + nv + ' · ' + NIVEL[nv], volver: 'tema-' + tid, rung: { tid, n: nv }, vacio: 'Los ejercicios de práctica de este tema están en preparación.' });
      }
      cuerpo = `<div class="escalera" role="group" aria-label="Niveles de dificultad">${niveles.map((n) => { const es = porNivel[n] || [], ok = es.filter(bien).length, nr = es.filter((e) => e.src).length; return `<button class="rung${n === nv ? ' on' : ''}${es.length && infoRung(tid, n).sup ? ' sup' : ''}" data-acc="rung" data-n="${n}"${es.length ? '' : ' disabled'}><span class="r-n">${n}</span><span class="r-t">${NIVEL[n]}</span><span class="r-c">${es.length ? ok + ' de ' + es.length : 'sin ejercicios'}${nr ? '<br>' + nr + ' de examen' : ''}</span></button>`; }).join('')}</div>
        <p class="guia">Avanzas de lo fácil a lo más fuerte. Desde el nivel 3 aparecen <strong>preguntas reales de la UNCP</strong>: el nivel 4 es el del examen, el 5 son sus preguntas difíciles y el 6 va más allá. Superas un peldaño al resolver sin ayuda la mayoría de sus ejercicios; puedes tocar cualquiera para practicarlo.</p>
        <div id="sesion-caja">${htmlSesion()}</div>`;
    }
    return `<div class="leccion"><header class="lec-cab">
        <p class="eyebrow"><a href="#temas">${esc(t.curso.nombre)}</a></p>
        <h1>${esc(L.titulo)}</h1>
        ${L.resumen ? `<p class="bajada">${esc(L.resumen)}</p>` : ''}
        <div class="lec-meta"><span class="estado ${es.c}">${es.t}${m != null ? ' · ' + pct(m) + ' %' : ''}</span>${frecTexto(t) ? `<span class="mini">${esc(frecTexto(t))}</span>` : ''}</div>
        ${L.prerrequisitos && L.prerrequisitos.length ? `<p class="mini">Antes conviene saber: ${L.prerrequisitos.filter((p) => TEMAS[p]).map((p) => `<a href="#tema-${p}">${esc(TEMAS[p].titulo)}</a>`).join(', ')}.</p>` : ''}
      </header>
      <nav class="etapas" aria-label="Etapas de la lección">${ETAPAS.map(([k, n], i) => `<button class="etapa${et === k ? ' on' : ''}" data-acc="etapa" data-e="${k}"><span class="e-n">${i + 1}</span><span class="e-t">${n}</span><span class="e-c">${cnt[k]}</span></button>`).join('')}</nav>
      <div class="lec-cuerpo">${cuerpo}</div></div>`;
  }

  // ── repaso y reto ──
  V.repaso = function () {
    const ids = E.pendientesRepaso();
    if (!ui.ses || ui.ses.clave !== 'repaso') {
      const cursos = ids.map((id) => { const tid = (E.d.ej[id] || [])[5]; return TEMAS[tid] && TEMAS[tid].curso.id; }).filter(Boolean);
      if (cursos.some((c) => !DATOS[c])) { cargarCursos(cursos).then(pintar, () => { $('#vista').innerHTML = fallo(); }); return cargando('Buscando tus ejercicios pendientes…'); }
      cursos.forEach(indexar);
      nuevaSesion(ids.filter((id) => EJ[id]), { clave: 'repaso', titulo: 'Repaso', volver: 'inicio', vacio: 'No tienes ejercicios pendientes. Lo que falles o resuelvas con ayuda aparecerá aquí al día siguiente, y luego a los 3, 7 y 16 días.' });
    }
    return `<div class="angosto"><p class="eyebrow">Repaso espaciado</p><h1>Lo que todavía no es tuyo</h1><p>Aquí regresan los ejercicios que fallaste o resolviste mirando la solución. Hazlos sin ayuda: cuando los aciertes varias veces seguidas, salen de la lista. En total tienes ${E.enRepaso()} en seguimiento.</p><div id="sesion-caja">${htmlSesion()}</div></div>`;
  };
  V.reto = function () {
    if (!ui.ses || ui.ses.clave !== 'reto') {
      const cand = rutaOrdenada().filter((t) => t.nReal > 0).slice(0, 8), cursos = cand.map((t) => t.curso.id);
      if (!cand.length) return `<div class="angosto"><h1>Reto UNCP</h1><div class="vacio"><p>Todavía no hay preguntas de examen real en el banco.</p></div></div>`;
      if (cursos.some((c) => !DATOS[c])) { cargarCursos(cursos).then(pintar, () => { $('#vista').innerHTML = fallo(); }); return cargando('Eligiendo preguntas de examen…'); }
      cursos.forEach(indexar);
      const ids = [];
      for (const t of mezclar(cand)) {
        const rs = DATOS[t.curso.id].temas[t.id].ejercicios.filter((e) => e.src);
        const nuevas = rs.filter((e) => !E.intento(e.id)), pool = nuevas.length ? nuevas : rs;
        if (pool.length) ids.push(mezclar(pool)[0].id);
        if (ids.length >= 5) break;
      }
      nuevaSesion(ids, { clave: 'reto', titulo: 'Reto UNCP', volver: 'inicio' });
    }
    return `<div class="angosto"><p class="eyebrow">Examen real</p><h1>Reto UNCP</h1><p>Cinco preguntas que vinieron en exámenes de admisión, elegidas de los temas donde más puntos puedes ganar.</p><div id="sesion-caja">${htmlSesion()}</div></div>`;
  };

  // ── simulacro ──
  const TIPOS_SIM = [
    { id: 'completo', nombre: 'Formato UNCP', f: 1, nota: 'Todas las preguntas de Matemática y Comunicación del examen de tu área.' },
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
      // las preguntas de una misma lectura van juntas
      eleg.sort((a, b) => String(a.lectura || a.id).localeCompare(String(b.lectura || b.id)));
      eleg.forEach((e) => { ids.push(e.id); bloques.push(b.id); });
    }
    ids.forEach((id) => { delete ui.ej[id]; window.DocenteHoja.olvidar(id); });
    return { ids, bloques, i: 0, t0: Date.now(), dur: Math.round(ids.length * 135), fin: false, tipo: tipo.nombre };
  }
  function tiempoTxt(s) { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' : '') + String(m).padStart(h ? 2 : 1, '0') + ':' + String(x).padStart(2, '0'); }
  function navSim() {
    const s = ui.sim; if (!s) return '';
    return s.ids.map((id, k) => `<button class="sim-n${k === s.i ? ' act' : ''}${estEj(id).sel >= 0 ? ' resp' : ''}" data-acc="sim-ir" data-k="${k}" aria-label="Pregunta ${k + 1}">${k + 1}</button>`).join('');
  }
  function pintarNavSim() { const n = $('#sim-nav'); if (n) n.innerHTML = navSim(); const c = $('#sim-resp'); if (c && ui.sim) c.textContent = ui.sim.ids.filter((id) => estEj(id).sel >= 0).length + ' de ' + ui.sim.ids.length + ' respondidas'; }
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
  V.simulacro = function () {
    const s = ui.sim;
    if (!s) {
      const hist = E.d.sim.slice(-5).reverse(), F = formato(), A = areaInfo();
      return `<div class="angosto"><p class="eyebrow">Entrenamiento</p><h1>Simulacro</h1>
        <p>En el examen de la UNCP${E.d.perfil.area ? ' del Área ' + E.d.perfil.area : ''}, de las ${IDX.total || 80} preguntas, unas ${F.reduce((a, b) => a + b.n, 0)} son de Matemática y Comunicación: ${F.map((b) => `${b.n} de ${b.nombre.toLowerCase()}`).join(', ')}.${A ? (A.estimado ? ' Es una proporción estimada a partir del ' + esc(A.base) + ' (' + A.total + ' preguntas).' : ' Así vino en el ' + esc(A.base) + '.') : ''} El simulacro la respeta y usa primero preguntas reales que aún no has visto. Sin foquito hasta el final.</p>
        ${E.d.perfil.area ? '' : '<p class="aviso">Aún no eliges tu área: uso el formato del Área I. <a href="#ajustes">Elegir mi área</a></p>'}
        <div class="tres">${TIPOS_SIM.map((t) => { const n = F.reduce((a, b) => a + Math.max(1, Math.round(b.n * t.f)), 0); return `<button class="tarjeta-btn" data-acc="sim-ini" data-t="${t.id}"><strong>${t.nombre}</strong><span>${n} preguntas · ${Math.round(n * 135 / 60)} min. ${t.nota}</span></button>`; }).join('')}</div>
        ${hist.length ? `<h2>Tus últimos simulacros</h2><div class="tabla-scroll"><table><thead><tr><th>Fecha</th><th>Tipo</th><th>Aciertos</th><th>Tiempo</th></tr></thead><tbody>${hist.map((h) => `<tr><td>${esc(h.f)}</td><td>${esc(h.tipo)}</td><td>${h.ok} de ${h.n} (${pct(h.ok / h.n)} %)</td><td>${tiempoTxt(h.seg)}</td></tr>`).join('')}</tbody></table></div>` : ''}</div>`;
    }
    if (s.cargando) return cargando('Armando tu simulacro…');
    if (s.fin) {
      return `<div class="angosto"><p class="eyebrow">Simulacro · ${esc(s.tipo)}</p><h1>${s.ok} de ${s.ids.length} correctas (${pct(s.ok / s.ids.length)} %)</h1>
        <p>Tiempo usado: ${tiempoTxt(s.seg)} de ${tiempoTxt(s.dur)}. Tu ruta de estudio ya se actualizó con estos resultados.</p>
        <ul class="niveles">${FORMATO.filter((b) => s.porB[b.id]).map((b) => `<li><span class="curso-n">${b.nombre}</span><span class="barra"><i style="width:${pct(s.porB[b.id].ok / s.porB[b.id].n)}%"></i></span><span class="curso-d">${s.porB[b.id].ok} de ${s.porB[b.id].n}</span></li>`).join('')}</ul>
        <div class="fila"><button class="btn btn-primario" data-acc="sim-nuevo">Hacer otro simulacro</button><a class="btn btn-suave" href="#plan">Ver mi plan</a></div>
        <h2>Revisión pregunta por pregunta</h2><p class="guia">Abre el foquito en las que fallaste: ahí está el puntaje que te falta.</p>
        ${s.ids.map((id, k) => `<div class="rev"><p class="rev-n">Pregunta ${k + 1}</p>${htmlEj(EJ[id], 'revision')}</div>`).join('')}</div>`;
    }
    const e = EJ[s.ids[s.i]], resp = s.ids.filter((id) => estEj(id).sel >= 0).length;
    return `<div class="angosto"><div class="sim-barra"><span class="eyebrow">Simulacro · ${esc(s.tipo)}</span><span class="sim-reloj" id="sim-reloj">${ico('reloj')} ${tiempoTxt(s.dur - (Date.now() - s.t0) / 1000)}</span></div>
      <div class="sim-nav" id="sim-nav">${navSim()}</div>
      <div class="ses-cab"><span class="ses-n">Pregunta ${s.i + 1} de ${s.ids.length}</span><span class="mini" id="sim-resp">${resp} de ${s.ids.length} respondidas</span></div>
      ${htmlEj(e, 'simulacro')}
      <div class="ses-pie">${s.i > 0 ? `<button class="btn btn-suave" data-acc="sim-ir" data-k="${s.i - 1}">${ico('atras')} Anterior</button>` : '<span></span>'}
        ${s.i < s.ids.length - 1 ? `<button class="btn btn-primario" data-acc="sim-ir" data-k="${s.i + 1}">Siguiente ${ico('flecha')}</button>` : ''}</div>
      <div class="fila fin-etapa">${ui.confirmar === 'sim-fin' ? `<span class="aviso">¿Terminar y ver resultados? Dejaste ${s.ids.length - resp} sin responder.</span><button class="btn btn-primario" data-acc="sim-fin-si">Sí, terminar</button><button class="btn btn-suave" data-acc="cancelar">Seguir</button>` : `<button class="btn" data-acc="sim-fin">Terminar simulacro</button>`}</div></div>`;
  };

  // ── progreso y ajustes ──
  V.progreso = function () {
    const tot = E.totales(), dias = [];
    for (let k = 13; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); dias.push({ d: d.getDate(), n: E.d.dias[key] || 0 }); }
    const mx = Math.max(5, ...dias.map((x) => x.n));
    return `<div class="angosto"><p class="eyebrow">Tu avance</p><h1>Progreso</h1>
      <section class="datos">
        <div><span class="num">${tot.n}</span><span class="rot">ejercicios resueltos</span></div>
        <div><span class="num">${tot.n ? pct(tot.ok / tot.n) + ' %' : '—'}</span><span class="rot">aciertos sin ayuda</span></div>
        <div><span class="num">${E.racha()}</span><span class="rot">días seguidos</span></div>
        <div><span class="num">${E.enRepaso()}</span><span class="rot">en repaso</span></div>
      </section>
      <h2>Últimos 14 días</h2>
      <div class="dias" role="img" aria-label="Ejercicios resueltos por día en los últimos 14 días">${dias.map((x) => `<div class="dia"><span class="dia-n">${x.n || ''}</span><i style="height:${Math.round(x.n / mx * 100)}%"></i><span class="dia-d">${x.d}</span></div>`).join('')}</div>
      <h2>Dominio por curso</h2>
      ${IDX.cursos.map((c) => `<details class="prog-curso"><summary><span class="curso-n">${esc(c.nombre)}</span><span class="barra"><i style="width:${pct(dominioCurso(c))}%"></i></span><span class="curso-d">${pct(dominioCurso(c))} %</span></summary><ol class="lista-temas">${c.temas.map((t) => filaTema(TEMAS[t.id])).join('')}</ol></details>`).join('')}
      ${E.d.sim.length ? `<h2>Simulacros</h2><div class="tabla-scroll"><table><thead><tr><th>Fecha</th><th>Tipo</th><th>Aciertos</th><th>Tiempo</th></tr></thead><tbody>${E.d.sim.slice().reverse().map((h) => `<tr><td>${esc(h.f)}</td><td>${esc(h.tipo)}</td><td>${h.ok} de ${h.n} (${pct(h.ok / h.n)} %)</td><td>${tiempoTxt(h.seg)}</td></tr>`).join('')}</tbody></table></div>` : ''}</div>`;
  };
  V.ajustes = function () {
    const p = E.d.perfil;
    return `<div class="angosto"><p class="eyebrow">Tus datos</p><h1>Ajustes</h1>
      <form class="form" id="form-perfil">
        <label for="pf-nombre">¿Cómo te llamo?</label><input id="pf-nombre" type="text" maxlength="40" value="${esc(p.nombre)}" autocomplete="given-name">
        <label for="pf-area">Área a la que postulas</label><select id="pf-area">${['', 'I', 'II', 'III', 'IV', 'V'].map((a) => `<option value="${a}"${p.area === a ? ' selected' : ''}>${a ? 'Área ' + a : 'Aún no lo sé'}</option>`).join('')}</select>
        <label for="pf-fecha">Fecha de tu examen</label><input id="pf-fecha" type="date" value="${esc(p.fecha)}">
        <p class="mini">Con la fecha, el plan reparte todo el temario en las semanas que te quedan. La UNCP aún no publica el cronograma del examen ordinario 2027-I; el de 2026-I fue el 14 y 15 de marzo. Si todavía no tienes fecha, usa mediados de marzo como referencia y cámbiala cuando salga la oficial.</p>
        <label for="pf-sem">Duración del plan si no pones fecha</label><select id="pf-sem">${[8, 10, 12, 14, 16, 20].map((n) => `<option value="${n}"${(E.d.plan.semanas || 14) === n ? ' selected' : ''}>${n} semanas${n === 14 ? ' (como un ciclo semestral)' : ''}</option>`).join('')}</select>
        <div class="fila"><button class="btn btn-primario" type="submit">Guardar</button><span class="mini" id="pf-msg"></span></div>
      </form>
      <h2>Dónde se guarda tu avance</h2>
      <p>${E.remoto === 'cuenta' ? 'En tu cuenta de Claude: puedes seguir en otro dispositivo con la misma cuenta.' : E.remoto === 'conectando' ? 'Conectando con tu cuenta…' : 'Solo en este navegador. Si abres el programa dentro de Claude con tu sesión iniciada, se guarda también en tu cuenta.'}</p>
      <h2>Tu plan</h2>
      <p>El plan empezó el ${E.d.plan.inicio ? fechaCorta(E.d.plan.inicio) : 'día que lo abras'}. Si dejaste de estudiar unos días, puedes volver a empezar la cuenta de semanas desde hoy sin perder tu avance.</p>
      <div class="fila"><button class="btn" data-acc="plan-reiniciar">Reiniciar las semanas desde hoy</button></div>
      <h2>Empezar de cero</h2>
      <p>Borra el diagnóstico, el dominio de cada tema y el historial. No se puede deshacer.</p>
      <div class="fila">${ui.confirmar === 'reset' ? `<span class="aviso">¿Seguro?</span><button class="btn btn-peligro" data-acc="reset-si">Sí, borrar todo mi avance</button><button class="btn btn-suave" data-acc="cancelar">Cancelar</button>` : `<button class="btn" data-acc="reset">Borrar mi avance</button>`}</div></div>`;
  };

  // ───────────────────────── profe IA ─────────────────────────
  const GUIA_PROFE = 'Eres «el profe», docente de una academia preuniversitaria que prepara a un postulante para el examen de admisión de la UNCP (Huancayo, Perú), en Matemática y Comunicación. Responde en español del Perú, tuteando, con paciencia y desde la base. Usa pasos cortos y numerados. Si resuelves un problema, muestra primero el método tradicional y luego, si existe, un método rápido. Di siempre qué teoría se está usando y qué dato del enunciado lo indica. Escribe la matemática en LaTeX entre signos de dólar ($...$ en línea, $$...$$ centrada). No uses encabezados con #. Si te pide otro ejercicio parecido, propón uno con 5 alternativas (A a E) y da la solución solo cuando responda o la pida. Sé breve: unas 200 palabras salvo que pida más detalle.';
  function ctxEj(e) {
    return `Ejercicio que el alumno tiene en pantalla (${e.src || 'tipo UNCP'}; tema: ${TEMAS[e.tema] ? TEMAS[e.tema].titulo : e.tema}):\n${e.q}\n${e.opts.map((o, i) => LETRAS[i] + ') ' + o).join('\n')}\nRespuesta correcta: ${LETRAS[e.ans]}.\nIdea clave: ${e.idea}\nSolución tradicional: ${e.trad.join(' ')}${e.fast ? '\nSolución rápida: ' + e.fast.join(' ') : ''}`;
  }
  function abrirProfe(e) {
    const c = ui.chat; c.abierto = true;
    if (e && (!c.ctx || c.ctx.id !== e.id)) { c.ctx = e; c.msgs = []; }
    pintarChat(); const i = $('#chat-in'); if (i) i.focus();
  }
  function pintarChat() {
    const c = ui.chat, caja = $('#chat');
    if (!caja) return;
    caja.hidden = !c.abierto; $('#chat-fab').hidden = c.abierto || !ui.profe;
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
      if (cod === 'not_granted') { resp.content = 'Para usar al profe necesitas permitir que esta página consulte a Claude. Puedes cambiarlo en los permisos del artefacto.'; }
      else if (cod === 'rate_limited') resp.content = 'Estoy recibiendo muchas preguntas seguidas. Espera un momento y vuelve a preguntar.';
      else if (cod !== 'aborted') resp.content = (err && err.text) || 'No pude responder ahora. Intenta de nuevo en un momento.';
    }
    c.ocupado = false; pintarChat();
  }

  // ───────────────────────── navegación y eventos ─────────────────────────
  const NAV = [['inicio', 'Inicio', 'casa'], ['plan', 'Plan', 'ruta'], ['temas', 'Temas', 'libro'], ['simulacro', 'Simulacro', 'reloj'], ['progreso', 'Progreso', 'barras']];
  const rutaActual = () => (location.hash || '').replace(/^#/, '') || 'inicio';
  function pintarNav() {
    const r = rutaActual(), rep = E.pendientesRepaso().length;
    $('#nav').innerHTML = '<span class="nav-marca">Docente<br>UNCP</span>' + NAV.map(([h, n, i]) => `<a href="#${h}" class="${r === h || (h === 'plan' && r === 'ruta') || (h === 'temas' && r.startsWith('tema-')) ? 'on' : ''}"${r === h ? ' aria-current="page"' : ''}>${ico(i)}<span>${n}</span>${h === 'inicio' && rep ? `<b class="globo">${rep}</b>` : ''}</a>`).join('') +
      `<a href="#ajustes" class="nav-aj ${r === 'ajustes' ? 'on' : ''}" aria-label="Ajustes">${ico('ajustes')}<span>Ajustes</span></a>`;
  }
  function pintar() {
    const r = rutaActual(), v = $('#vista');
    if (r !== 'simulacro' && ui.sim && ui.sim.fin) ui.sim = null;
    if (ui.confirmar && !['simulacro', 'ajustes'].includes(r)) ui.confirmar = null;
    let html;
    try { html = r.startsWith('tema-') ? vistaTema(r.slice(5)) : (V[r] || V.inicio)(); }
    catch (err) { html = fallo('Algo falló al mostrar esta página.'); if (window.console) console.error(err); }
    v.innerHTML = html; window.DocenteHoja.montar(v);
    pintarNav(); pintarChat();
    document.title = 'Docente UNCP';
  }
  let rutaPrev = '';
  function alNavegar() { const r = rutaActual(); pintar(); if (r !== rutaPrev) { window.scrollTo(0, 0); const h = $('#vista h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } } rutaPrev = r; }

  const ACC = {
    etapa(b) { const tid = rutaActual().slice(5); if (b.dataset.teo) E.marcar(tid, 'teo', 1); ui.etapa[tid] = b.dataset.e; pintar(); const n = $('.etapas'); if (n) n.scrollIntoView({ block: 'start' }); },
    'ses-sig'() { const s = ui.ses; if (!s) return; if (s.i >= s.ids.length - 1) { s.fin = true; if (s.rung) { pintar(); return; } } else s.i++; repintarSesion(); },
    rung(b) { const tid = rutaActual().slice(5); ui.rung[tid] = +b.dataset.n; ui.ses = null; pintar(); const c = $('.escalera'); if (c) c.scrollIntoView({ block: 'start' }); },
    area(b) { E.d.perfil.area = b.dataset.a; E.guardar(); pintar(); },
    'plan-ir'(b) { const id = b.dataset.id, n = +b.dataset.n; if (n) { ui.etapa[id] = 'practica'; ui.rung[id] = n; ui.ses = null; } else delete ui.etapa[id]; if (rutaActual() === 'tema-' + id) pintar(); else location.hash = 'tema-' + id; },
    'plan-reiniciar'() { E.d.plan.inicio = E.hoy(); E.guardar(); pintar(); },
    'hoja-ver'() { E.d.perfil.hoja = E.d.perfil.hoja === false; E.guardar(); pintar(); },
    'ses-ant'() { const s = ui.ses; if (s && s.i > 0) { s.i--; repintarSesion(); } },
    'ses-repetir'() { const s = ui.ses; if (!s) return; s.ids.forEach((id) => delete ui.ej[id]); s.i = 0; s.res = {}; s.fin = false; repintarSesion(); },
    'ses-fallados'() { const s = ui.ses; if (!s) return; s.ids = s.ids.filter((id) => s.res[id] !== 1); s.ids.forEach((id) => delete ui.ej[id]); s.i = 0; s.res = {}; s.fin = false; repintarSesion(); },
    'dg-bloque'(b) { ui.diagBloques[b.dataset.b] = b.checked; if (!ui.diagBloques.matematica && !ui.diagBloques.comunicacion) ui.diagBloques[b.dataset.b] = true; pintar(); },
    'diag-ini'(b) { const g = E.d.diag; g.cola = colaDiag(b.dataset.m, ui.diagBloques); g.i = 0; g.res = {}; g.fase = null; g.hecho = false; E.guardar(); pintar(); window.scrollTo(0, 0); },
    'diag-repetir'() { E.d.diag.hecho = false; E.d.diag.cola = null; E.guardar(); pintar(); },
    'sim-ini'(b) {
      const tipo = TIPOS_SIM.find((t) => t.id === b.dataset.t); ui.sim = { cargando: true }; pintar();
      cargarCursos(IDX.cursos.filter((c) => c.bloque !== 'base').map((c) => c.id)).then(() => {
        ui.sim = armarSimulacro(tipo);
        if (!ui.sim.ids.length) { ui.sim = null; $('#vista').innerHTML = fallo('Todavía no hay suficientes preguntas para un simulacro.'); return; }
        ui.sim.reloj = setInterval(() => { const s = ui.sim; if (!s || s.fin) return; const q = s.dur - (Date.now() - s.t0) / 1000, el = $('#sim-reloj'); if (el) { el.lastChild.textContent = ' ' + tiempoTxt(q); el.classList.toggle('poco', q < 300); } if (q <= 0) { terminarSim(); if (rutaActual() === 'simulacro') pintar(); } }, 1000);
        pintar(); window.scrollTo(0, 0);
      }, () => { ui.sim = null; $('#vista').innerHTML = fallo(); });
    },
    'sim-ir'(b) { if (ui.sim) { ui.sim.i = +b.dataset.k; ui.confirmar = null; pintar(); const c = $('.ses-cab'); if (c) c.scrollIntoView({ block: 'start' }); } },
    'sim-fin'() { ui.confirmar = 'sim-fin'; pintar(); },
    'sim-fin-si'() { ui.confirmar = null; terminarSim(); pintar(); window.scrollTo(0, 0); },
    'sim-nuevo'() { ui.sim = null; pintar(); window.scrollTo(0, 0); },
    reset() { ui.confirmar = 'reset'; pintar(); },
    'reset-si'() { ui.confirmar = null; E.reiniciar(); ui.ej = {}; ui.ses = null; ui.sim = null; location.hash = 'inicio'; pintar(); },
    cancelar() { ui.confirmar = null; pintar(); },
    'chat-abrir'() { abrirProfe(null); },
    'chat-cerrar'() { const c = ui.chat; if (c.ctl) c.ctl.abort(); c.abierto = false; pintarChat(); },
    'chat-libre'() { ui.chat.ctx = null; ui.chat.msgs = []; pintarChat(); },
    'chat-sug'(b) { enviarProfe(b.textContent); },
  };

  function iniciar() {
    E.alCambiar = (q) => { if (q === 'remoto') { ui.ej = {}; ui.ses = null; pintar(); } else if (rutaActual() === 'ajustes') pintar(); };
    E.cargar();
    document.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-acc]'); if (!b || b.tagName === 'INPUT') return;
      if (b.dataset.acc.startsWith('hoja-') && b.dataset.acc !== 'hoja-ver') { window.DocenteHoja.accion(b.dataset.acc, b); return; }
      const art = b.closest('[data-ej]');
      if (art && !ACC[b.dataset.acc]) return accionEj(art, b.dataset.acc, b);
      const f = ACC[b.dataset.acc]; if (f) f(b);
    });
    document.addEventListener('change', (ev) => { const b = ev.target.closest('input[data-acc]'); if (b && ACC[b.dataset.acc]) ACC[b.dataset.acc](b); });
    document.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (ev.target.id === 'form-perfil') {
        const p = E.d.perfil; p.nombre = $('#pf-nombre').value.trim(); p.area = $('#pf-area').value; p.fecha = $('#pf-fecha').value; E.d.plan.semanas = +$('#pf-sem').value || 14; E.guardar();
        $('#pf-msg').textContent = 'Guardado.';
      } else if (ev.target.id === 'chat-form') { const i = $('#chat-in'), t = i.value; i.value = ''; enviarProfe(t); }
    });
    window.addEventListener('hashchange', alNavegar);
    if (window.claude && window.claude.use) window.claude.use('sample').then((s) => { if (s) { ui.profe = s; pintar(); } }, () => {});
    rutaPrev = rutaActual(); pintar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
