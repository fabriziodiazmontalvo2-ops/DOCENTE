#!/usr/bin/env node
// Compila y valida el contenido de DOCENTE UNCP.
//
//   node herramientas/compilar.mjs                      compila todo → sitio/datos/*.js
//   node herramientas/compilar.mjs --validar <archivo>  valida uno o más archivos .md sin compilar
//
// El formato de los archivos está descrito en contenido/FORMATO.md.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..');
const DIR_CONT = path.join(RAIZ, 'contenido');
const DIR_SALIDA = path.join(RAIZ, 'sitio', 'datos');

const TEMARIO = JSON.parse(fs.readFileSync(path.join(DIR_CONT, 'temario.json'), 'utf8'));
const TEMAS = new Map();
for (const c of TEMARIO.cursos) for (const t of c.temas) TEMAS.set(t.id, { ...t, curso: c.id });

const TIPOS_FIG = new Set(['geo', 'venn', 'numline', 'bar', 'pie', 'hist', 'line', 'seq', 'clock', 'mapa', 'flujo', 'tiempo']);
const EN_TEXTO = new Set(['fig', 'svg', 'endsvg']);
const LETRAS = ['A', 'B', 'C', 'D', 'E'];

// ───────────────────────────── análisis sintáctico ─────────────────────────────

export function analizar(texto, archivo) {
  const lineas = texto.replace(/\r/g, '').split('\n');
  const res = { lecciones: [], ejercicios: [], lecturas: [], problemas: [] };
  const prob = (n, msg, grave = true) => res.problemas.push({ archivo, linea: n, msg, grave });

  let leccion = null;   // lección abierta
  let cont = null;      // contenedor abierto: {tipo, obj, linea}
  let campo = null;     // campo de texto abierto dentro del contenedor
  let buf = [];
  let cabecera = false; // leyendo líneas "clave: valor"
  let enSvg = false;

  const cerrarCampo = () => {
    if (cont && campo) {
      const t = buf.join('\n').replace(/^\n+|\n+$/g, '');
      if (campo === 'teoria') cont.obj.c = t;
      else cont.obj[campo] = t;
    }
    campo = null; buf = [];
  };
  const cerrarCont = () => {
    cerrarCampo();
    cont = null; cabecera = false;
  };

  lineas.forEach((ln, i) => {
    const n = i + 1;
    if (enSvg) { buf.push(ln); if (/^@endsvg\b/.test(ln)) enSvg = false; return; }
    const m = /^@([a-zñáéíóú-]+)(?:[ \t]+(.*))?$/.exec(ln);
    if (m && !EN_TEXTO.has(m[1])) {
      const d = m[1]; const arg = (m[2] || '').trim();
      switch (d) {
        case 'leccion': {
          cerrarCont();
          leccion = { id: arg, linea: n, teoria: [], ejemplos: [], ejercicios: [] };
          res.lecciones.push(leccion);
          cont = { tipo: 'leccion', obj: leccion }; cabecera = true;
          break;
        }
        case 'examen': case 'formulas': case 'errores': {
          if (!leccion) { prob(n, `@${d} fuera de una lección`); break; }
          cerrarCont(); cont = { tipo: 'leccion', obj: leccion }; campo = d;
          break;
        }
        case 'teoria': {
          if (!leccion) { prob(n, '@teoria fuera de una lección'); break; }
          cerrarCont();
          const tarjeta = { t: arg, c: '' };
          if (!arg) prob(n, '@teoria sin título');
          leccion.teoria.push(tarjeta);
          cont = { tipo: 'teoria', obj: tarjeta }; campo = 'teoria';
          break;
        }
        case 'ejemplo': {
          if (!leccion) { prob(n, '@ejemplo fuera de una lección'); break; }
          cerrarCont();
          const ej = { t: arg, linea: n };
          leccion.ejemplos.push(ej);
          cont = { tipo: 'ejemplo', obj: ej };
          break;
        }
        case 'ejercicio': {
          cerrarCont();
          const ej = { linea: n, archivo };
          if (leccion) { ej.tema = leccion.id; leccion.ejercicios.push(ej); }
          res.ejercicios.push(ej);
          cont = { tipo: 'ejercicio', obj: ej }; cabecera = true;
          break;
        }
        case 'lectura': {
          cerrarCont();
          const lec = { id: arg, linea: n, archivo };
          res.lecturas.push(lec);
          cont = { tipo: 'lectura', obj: lec }; cabecera = true;
          break;
        }
        case 'q': case 'idea': case 'pista': case 'trad': case 'fast': case 'opts': case 'texto': {
          if (!cont || !['ejercicio', 'ejemplo', 'lectura'].includes(cont.tipo)) { prob(n, `@${d} fuera de un ejercicio, ejemplo o lectura`); break; }
          cerrarCampo(); cabecera = false; campo = d;
          if (arg) buf.push(arg);
          break;
        }
        case 'ans': case 'resp': {
          if (!cont || cont.tipo !== 'ejercicio') { prob(n, '@ans fuera de un ejercicio'); break; }
          cerrarCampo(); cabecera = false; cont.obj.ans = arg;
          break;
        }
        case 'fin': cerrarCont(); break;
        default: prob(n, `Directiva desconocida: @${d}`);
      }
      return;
    }
    if (/^@svg\b/.test(ln)) { enSvg = true; buf.push(ln); return; }
    if (cabecera) {
      if (!ln.trim()) return;
      const k = /^([a-zñ_]+)\s*:\s*(.*)$/i.exec(ln);
      if (k) { cont.obj[k[1].toLowerCase()] = k[2].trim(); return; }
      prob(n, `Se esperaba "clave: valor" o una directiva, no: ${ln.slice(0, 60)}`);
      return;
    }
    if (campo) buf.push(ln);
    else if (ln.trim() && !/^(#|<!--)/.test(ln)) prob(n, `Texto fuera de un bloque: ${ln.slice(0, 60)}`, false);
  });
  cerrarCont();

  for (const e of res.ejercicios) normalizarEjercicio(e, prob);
  for (const l of res.lecciones) {
    for (const ej of l.ejemplos) {
      ej.trad = pasos(ej.trad); ej.fast = ej.fast ? pasos(ej.fast) : null;
      if (!ej.q) prob(ej.linea, 'Ejemplo sin @q');
      if (!ej.trad.length) prob(ej.linea, 'Ejemplo sin @trad');
      if (!ej.idea) prob(ej.linea, 'Ejemplo sin @idea', false);
    }
    l.prerrequisitos = (l.prerrequisitos || '').split(',').map(s => s.trim()).filter(Boolean);
  }
  return res;
}

// Divide un bloque en pasos: cada párrafo es un paso; fórmulas centradas, figuras, tablas,
// listas y recuadros se pegan al paso anterior.
export function pasos(t) {
  if (!t) return [];
  const trozos = t.split(/\n\s*\n/).map(s => s.replace(/^\n+|\s+$/g, '')).filter(Boolean);
  const out = [];
  for (let tr of trozos) {
    const ls = tr.split('\n');
    if (ls.length > 1 && ls.every(l => /^\d+[.)]\s+/.test(l))) {
      for (const l of ls) out.push(limpiarPaso(l));
      continue;
    }
    const pegado = /^(\$\$|@fig |@svg|\||> |- )/.test(tr);
    if (pegado && out.length) out[out.length - 1] += '\n\n' + tr;
    else out.push(limpiarPaso(tr));
  }
  return out;
}
function limpiarPaso(s) {
  return s.replace(/^\d+[.)]\s+/, '').replace(/^\*\*Paso\s*\d+\s*[:.]?\*\*\s*[:.]?\s*/i, '').replace(/^Paso\s*\d+\s*[:.]\s*/i, '');
}

function normalizarEjercicio(e, prob) {
  const n = e.linea;
  if (e.opts !== undefined) {
    const ops = []; let act = null;
    for (const l of String(e.opts).split('\n')) {
      const m = /^\s*([A-Ea-e])\)\s*(.*)$/.exec(l);
      if (m) { act = { k: m[1].toUpperCase(), v: m[2] }; ops.push(act); }
      else if (act && l.trim()) act.v += '\n' + l;
    }
    if (ops.length !== 5 || ops.some((o, i) => o.k !== LETRAS[i])) prob(n, `Se esperan 5 alternativas A)–E) en orden; hay: ${ops.map(o => o.k).join('')}`);
    e.opts = ops.map(o => o.v.trim());
    if (new Set(e.opts).size !== e.opts.length) prob(n, 'Hay alternativas repetidas');
    if (e.opts.some(o => !o)) prob(n, 'Hay una alternativa vacía');
  } else { prob(n, 'Ejercicio sin @opts'); e.opts = []; }
  const a = LETRAS.indexOf(String(e.ans || '').trim().toUpperCase().replace(/\)$/, ''));
  if (a < 0) prob(n, `@ans debe ser una letra A–E (es "${e.ans}")`);
  e.ans = a;
  e.nivel = Number(e.nivel || 2);
  if (![1, 2, 3, 4, 5, 6].includes(e.nivel)) prob(n, 'nivel debe ser un número de 1 a 6');
  e.diag = /^s[ií]/i.test(e.diag || '');
  if (!e.id) prob(n, 'Ejercicio sin id');
  else if (!/^[a-z0-9-]+$/.test(e.id)) prob(n, `id con caracteres no permitidos: ${e.id}`);
  if (!e.tema) prob(n, 'Ejercicio sin tema');
  else if (!TEMAS.has(e.tema)) prob(n, `Tema desconocido: ${e.tema} (ver contenido/temario.json)`);
  if (!e.q) prob(n, 'Ejercicio sin @q');
  if (!e.idea) prob(n, 'Ejercicio sin @idea');
  e.trad = pasos(e.trad); e.fast = e.fast ? pasos(e.fast) : null;
  if (!e.trad.length) prob(n, 'Ejercicio sin @trad');
  if (e.fast && !e.fast.length) e.fast = null;
}

// ───────────────────────────── validación de texto ─────────────────────────────

// Devuelve las expresiones matemáticas de un texto: [{tex, display}]
export function extraerMate(t) {
  const out = []; let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === '\\' && t[i + 1] === '$') { i += 2; continue; }
    if (c === '$') {
      const doble = t[i + 1] === '$';
      const ini = i + (doble ? 2 : 1);
      let j = ini;
      for (;;) {
        j = t.indexOf(doble ? '$$' : '$', j);
        if (j < 0) return { out, error: `Falta cerrar ${doble ? '$$' : '$'} cerca de: ${t.slice(i, i + 50).replace(/\n/g, ' ')}` };
        if (t[j - 1] === '\\') { j += 1; continue; }
        break;
      }
      out.push({ tex: t.slice(ini, j), display: doble });
      i = j + (doble ? 2 : 1);
      continue;
    }
    i++;
  }
  return { out };
}

function validarTexto(t, donde, prob) {
  if (!t) return;
  const sinFig = [];
  for (const l of t.split('\n')) {
    if (l.startsWith('@fig ')) {
      try {
        const f = JSON.parse(l.slice(5));
        if (!TIPOS_FIG.has(f.t)) prob(`${donde}: figura de tipo desconocido "${f.t}"`);
        else validarFig(f, donde, prob);
      } catch (err) { prob(`${donde}: JSON de @fig inválido (${err.message})`); }
    } else if (/^@fig/.test(l)) prob(`${donde}: @fig debe ir seguido de un espacio y JSON en la misma línea`);
    else sinFig.push(l);
  }
  const cuerpo = sinFig.join('\n').replace(/@svg[\s\S]*?@endsvg/g, '');
  const { out, error } = extraerMate(cuerpo);
  if (error) prob(`${donde}: ${error}`);
  for (const m of out) {
    if (!m.tex.trim()) { prob(`${donde}: expresión matemática vacía`); continue; }
    try { katex.renderToString(m.tex, { displayMode: m.display, throwOnError: true, strict: false }); }
    catch (err) { prob(`${donde}: LaTeX inválido «${m.tex.slice(0, 70)}» → ${String(err.message).replace(/^KaTeX parse error: /, '')}`); }
  }
  if (/[\u0008\u000c]/.test(t)) prob(`${donde}: carácter de control (¿"\\f" o "\\b" mal escapado?)`);
}

function validarFig(f, donde, prob) {
  const P = f.pts || {};
  const ref = (k) => { if (typeof k === 'string' && !(k in P)) prob(`${donde}: la figura usa el punto "${k}" que no está en pts`); };
  if (f.t === 'geo') {
    for (const [k, v] of Object.entries(P)) if (!Array.isArray(v) || v.length !== 2 || v.some(x => typeof x !== 'number')) prob(`${donde}: pts.${k} debe ser [x, y]`);
    for (const s of f.seg || []) { ref(s[0]); ref(s[1]); if (s[2] && !['dash', 'bold', 'accent', 'arrow', 'force', 'spring', 'ground'].includes(s[2])) prob(`${donde}: estilo de segmento desconocido "${s[2]}"`); }
    for (const e of f.el || []) { ref(e[0]); ref(e[1]); if (!['w', 'R', 'bat', 'C', 'A', 'V', 'L', 'S'].includes(e[2] || 'w')) prob(`${donde}: elemento de circuito desconocido "${e[2]}"`); }
    for (const pl of [...(f.fill || []), ...(f.shade || [])]) for (const k of pl) ref(k);
    for (const c of f.circ || []) { ref(c.c); if (c.thru) ref(c.thru); if (c.r == null && !c.thru) prob(`${donde}: circ necesita r o thru`); }
    for (const a of f.arc || []) ref(a.c);
    for (const a of f.ang || []) { ref(a.v); ref(a.a); ref(a.b); }
    for (const t of f.tick || []) { ref(t[0]); ref(t[1]); }
    for (const l of f.len || []) { ref(l[0]); ref(l[1]); }
    for (const d of f.dots || []) ref(d);
    for (const fn of f.fn || []) {
      try { new Function('x', 'with(Math){return (' + fn.f + ')}')(1); } catch (err) { prob(`${donde}: fn "${fn.f}" no es una expresión válida`); }
      if (!Array.isArray(fn.dom)) prob(`${donde}: fn necesita dom:[a,b]`);
    }
    if (!Object.keys(P).length && !(f.fn || []).length && !f.axes) prob(`${donde}: figura geo vacía`);
  } else if (f.t === 'venn') {
    if (!Array.isArray(f.sets) || f.sets.length < 2 || f.sets.length > 3) prob(`${donde}: venn necesita 2 o 3 sets`);
  } else if (['bar', 'pie'].includes(f.t)) {
    if (!Array.isArray(f.cats) || !Array.isArray(f.vals) || f.cats.length !== f.vals.length) prob(`${donde}: ${f.t} necesita cats y vals del mismo tamaño`);
  } else if (f.t === 'hist') {
    if (!Array.isArray(f.bins) || !Array.isArray(f.vals) || f.bins.length !== f.vals.length) prob(`${donde}: hist necesita bins y vals del mismo tamaño`);
  } else if (f.t === 'line') {
    if (!Array.isArray(f.xs) || !Array.isArray(f.ys) || f.xs.length !== f.ys.length) prob(`${donde}: line necesita xs e ys del mismo tamaño`);
  } else if (f.t === 'seq') {
    if (!Array.isArray(f.items)) prob(`${donde}: seq necesita items`);
  } else if (f.t === 'numline') {
    if (typeof f.min !== 'number' || typeof f.max !== 'number') prob(`${donde}: numline necesita min y max`);
  } else if (f.t === 'clock') {
    if (typeof f.h !== 'number' || typeof f.m !== 'number') prob(`${donde}: clock necesita h y m`);
  } else if (f.t === 'mapa') {
    if (!f.root || !Array.isArray(f.kids)) prob(`${donde}: mapa necesita root y kids`);
  } else if (f.t === 'flujo' || f.t === 'tiempo') {
    if (!Array.isArray(f.items)) prob(`${donde}: ${f.t} necesita items`);
  }
}

export function validar(res, ctx = {}) {
  const P = (archivo, linea) => (msg, grave = true) => res.problemas.push({ archivo, linea, msg, grave });
  const lecturas = new Set([...(ctx.lecturas || []), ...res.lecturas.map(l => l.id)]);
  for (const e of res.ejercicios) {
    const p = P(e.archivo, e.linea); const d = `ejercicio ${e.id || '(sin id)'}`;
    validarTexto(e.q, `${d} @q`, p);
    e.opts.forEach((o, i) => validarTexto(o, `${d} alternativa ${LETRAS[i]}`, p));
    validarTexto(e.idea, `${d} @idea`, p); validarTexto(e.pista, `${d} @pista`, p);
    e.trad.forEach((s, i) => validarTexto(s, `${d} @trad paso ${i + 1}`, p));
    (e.fast || []).forEach((s, i) => validarTexto(s, `${d} @fast paso ${i + 1}`, p));
    if (e.lectura && !lecturas.has(e.lectura)) p(`${d}: lectura "${e.lectura}" no definida`);
    if (e.trad.length < 2) p(`${d}: @trad tiene un solo paso; desarróllalo paso a paso`, false);
  }
  for (const l of res.lecturas) {
    const p = P(l.archivo, l.linea);
    if (!l.id) p('Lectura sin id');
    if (!l.texto) p(`Lectura ${l.id} sin @texto`);
    validarTexto(l.texto, `lectura ${l.id}`, p);
  }
  for (const l of res.lecciones) {
    const p = P(ctx.archivo, l.linea); const d = `lección ${l.id}`;
    if (!TEMAS.has(l.id)) p(`${d}: id de lección desconocido (ver temario.json)`);
    if (!l.titulo) p(`${d}: falta titulo`);
    if (!l.resumen) p(`${d}: falta resumen`);
    if (!l.examen) p(`${d}: falta @examen`, false);
    if (!l.teoria.length) p(`${d}: no tiene tarjetas @teoria`);
    if (!l.ejemplos.length) p(`${d}: no tiene @ejemplo resuelto`);
    if (!l.formulas) p(`${d}: falta @formulas`, false);
    for (const pr of l.prerrequisitos) if (!TEMAS.has(pr)) p(`${d}: prerrequisito desconocido ${pr}`);
    validarTexto(l.examen, `${d} @examen`, p); validarTexto(l.formulas, `${d} @formulas`, p); validarTexto(l.errores, `${d} @errores`, p);
    l.teoria.forEach(t => { if (!t.c) p(`${d}: tarjeta "${t.t}" vacía`); validarTexto(t.c, `${d} tarjeta "${t.t}"`, p); });
    l.ejemplos.forEach((ej, i) => {
      const de = `${d} ejemplo ${i + 1}`;
      validarTexto(ej.q, `${de} @q`, p); validarTexto(ej.idea, `${de} @idea`, p);
      ej.trad.forEach((s, k) => validarTexto(s, `${de} @trad paso ${k + 1}`, p));
      (ej.fast || []).forEach((s, k) => validarTexto(s, `${de} @fast paso ${k + 1}`, p));
    });
    const nd = l.ejercicios.filter(e => e.diag).length;
    if (nd < 2) p(`${d}: marca 2 ejercicios con "diag: si" (tiene ${nd})`, false);
  }
  return res;
}

function informe(problemas) {
  const graves = problemas.filter(p => p.grave), avisos = problemas.filter(p => !p.grave);
  for (const p of problemas) console.log(`${p.grave ? 'ERROR' : 'aviso'}  ${path.relative(RAIZ, p.archivo || '')}:${p.linea || 0}  ${p.msg}`);
  return { graves: graves.length, avisos: avisos.length };
}

function listar(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort().map(f => path.join(dir, f));
}

// ───────────────────────────── programa principal ─────────────────────────────

const args = process.argv.slice(2);

if (args[0] === '--validar') {
  let total = 0;
  for (const a of args.slice(1)) {
    const archivo = path.resolve(a);
    const res = analizar(fs.readFileSync(archivo, 'utf8'), archivo);
    // las lecturas de otros archivos del banco también valen
    const otras = listar(path.join(DIR_CONT, 'banco')).filter(f => f !== archivo)
      .flatMap(f => [...fs.readFileSync(f, 'utf8').matchAll(/^@lectura[ \t]+(\S+)/gm)].map(m => m[1]));
    validar(res, { archivo, lecturas: otras });
    const ids = new Set();
    for (const e of res.ejercicios) { if (ids.has(e.id)) res.problemas.push({ archivo, linea: e.linea, msg: `id repetido: ${e.id}`, grave: true }); ids.add(e.id); }
    const r = informe(res.problemas);
    total += r.graves;
    console.log(`${path.basename(archivo)}: ${res.lecciones.length} lección(es), ${res.ejercicios.length} ejercicio(s), ${res.lecturas.length} lectura(s) — ${r.graves} error(es), ${r.avisos} aviso(s)`);
  }
  process.exit(total ? 1 : 0);
} else if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  compilar();
}

function compilar() {
  const todo = { lecciones: [], ejercicios: [], lecturas: [], problemas: [] };
  const archivos = [...listar(path.join(DIR_CONT, 'lecciones')), ...listar(path.join(DIR_CONT, 'ejercicios')), ...listar(path.join(DIR_CONT, 'prediccion')), ...listar(path.join(DIR_CONT, 'banco'))];
  const partes = archivos.map(archivo => ({ archivo, res: analizar(fs.readFileSync(archivo, 'utf8'), archivo) }));
  const lecturas = partes.flatMap(p => p.res.lecturas.map(l => l.id));
  for (const { archivo, res } of partes) {
    validar(res, { archivo, lecturas });
    todo.lecciones.push(...res.lecciones); todo.ejercicios.push(...res.ejercicios);
    todo.lecturas.push(...res.lecturas); todo.problemas.push(...res.problemas);
  }
  const vistos = new Map();
  for (const e of todo.ejercicios) {
    if (vistos.has(e.id)) todo.problemas.push({ archivo: e.archivo, linea: e.linea, msg: `id repetido: ${e.id} (también en ${path.basename(vistos.get(e.id))})`, grave: true });
    vistos.set(e.id, e.archivo);
  }
  const r = informe(todo.problemas);

  // Escala de dificultad de 6 niveles (1 fácil … 6 muy fuerte).
  // · Lecciones escritas con la escala antigua (1-3): se reparten del 1 al 5 según su orden.
  // · Banco de examen real (1 base, 2 examen, 3 difícil): pasa a 3, 4 y 5.
  // · contenido/ejercicios/ y lecciones con «niveles: 6» ya vienen en la escala nueva.
  for (const l of todo.lecciones) {
    if (String(l.niveles || '') === '6') continue;
    const ord = l.ejercicios.map((e, i) => [e, i]).sort((a, b) => a[0].nivel - b[0].nivel || a[1] - b[1]);
    ord.forEach(([e], k) => { e.nivel = 1 + Math.floor(k * 5 / ord.length); });
  }
  const DIR_BANCO = path.join(DIR_CONT, 'banco') + path.sep;
  for (const e of todo.ejercicios) if (e.archivo.startsWith(DIR_BANCO)) e.nivel = { 1: 3, 2: 4, 3: 5 }[e.nivel] || e.nivel;

  // Los ejercicios con errores graves no se publican.
  const malos = new Set(todo.problemas.filter(p => p.grave).map(p => `${p.archivo}:${p.linea}`));
  const buenos = todo.ejercicios.filter(e => !malos.has(`${e.archivo}:${e.linea}`) && TEMAS.has(e.tema) && e.ans >= 0 && e.opts.length === 5);

  // Frecuencia de cada tema en los exámenes analizados.
  const frec = frecuencias();

  const limpio = (e) => {
    const o = { id: e.id, tema: e.tema, nivel: e.nivel, q: e.q, opts: e.opts, ans: e.ans, idea: e.idea || '', trad: e.trad };
    if (e.fast) o.fast = e.fast;
    if (e.pista) o.pista = e.pista;
    if (e.src) o.src = e.src;
    if (e.lectura) o.lectura = e.lectura;
    if (e.diag) o.diag = 1;
    if (e.pred) o.pred = e.pred;
    return o;
  };

  fs.mkdirSync(DIR_SALIDA, { recursive: true });
  const lecPorId = new Map(todo.lecciones.map(l => [l.id, l]));
  const lecturaPorId = new Map(todo.lecturas.map(l => [l.id, { id: l.id, titulo: l.titulo || '', texto: l.texto || '' }]));
  const indice = { generado: new Date().toISOString().slice(0, 10), examenes: frec.examenes, recientes: frec.recientes || 0, areas: frec.areas || {}, total: frec.total || 80, prediccion: frec.prediccion || {}, cursos: [], diag: [], lecturas: {} };
  let nEj = 0, nLec = 0, nReal = 0;

  for (const c of TEMARIO.cursos) {
    const datos = { curso: c.id, temas: {}, lecturas: {} };
    const cursoIdx = { id: c.id, nombre: c.nombre, bloque: c.bloque, temas: [] };
    for (const t of c.temas) {
      const l = lecPorId.get(t.id);
      const ejs = buenos.filter(e => e.tema === t.id).map(limpio);
      for (const e of ejs) if (e.lectura && lecturaPorId.has(e.lectura)) datos.lecturas[e.lectura] = lecturaPorId.get(e.lectura);
      datos.temas[t.id] = {
        id: t.id,
        titulo: l?.titulo || t.titulo,
        resumen: l?.resumen || '',
        prerrequisitos: l?.prerrequisitos || [],
        examen: l?.examen || '',
        teoria: l?.teoria || [],
        formulas: l?.formulas || '',
        errores: l?.errores || '',
        ejemplos: (l?.ejemplos || []).map(x => ({ t: x.t, q: x.q, idea: x.idea || '', trad: x.trad, ...(x.fast ? { fast: x.fast } : {}) })),
        ejercicios: ejs,
        hist: ((frec.hist || {})[t.id] || []).map(([ex, a, pat, id]) => [ex, a, pat, ejs.some(e => e.id === id) ? id : '']),
      };
      const f = frec.porTema[t.id] || { n: 0, ex: 0, rec: 0, exRec: 0 };
      cursoIdx.temas.push({
        id: t.id, titulo: l?.titulo || t.titulo, resumen: l?.resumen || '',
        prerrequisitos: l?.prerrequisitos || [],
        lista: !!l, nTeoria: l?.teoria.length || 0, nEjemplos: l?.ejemplos.length || 0,
        nEj: ejs.length, nReal: ejs.filter(e => e.src).length,
        frec: f, fa: (frec.porArea || {})[t.id] || {}, pr: (frec.pred || {})[t.id] || {},
        nPred: ejs.filter(e => e.pred).length,
      });
      for (const e of ejs.filter(e => e.diag)) {
        indice.diag.push(e);
        if (e.lectura && lecturaPorId.has(e.lectura)) indice.lecturas[e.lectura] = lecturaPorId.get(e.lectura);
      }
      nEj += ejs.length; nReal += ejs.filter(e => e.src).length; if (l) nLec++;
    }
    indice.cursos.push(cursoIdx);
    fs.writeFileSync(path.join(DIR_SALIDA, `${c.id}.js`), `window.DOCENTE_DATOS=window.DOCENTE_DATOS||{};window.DOCENTE_DATOS[${JSON.stringify(c.id)}]=${JSON.stringify(datos)};\n`);
  }
  indice.bancoExamenes = examenesDelBanco(buenos);
  fs.writeFileSync(path.join(DIR_SALIDA, 'indice.js'), `window.DOCENTE_INDICE=${JSON.stringify(indice)};\n`);
  console.log(`\nCompilado: ${nLec} lecciones, ${nEj} ejercicios (${nReal} de examen real), ${indice.diag.length} de diagnóstico — ${r.graves} error(es), ${r.avisos} aviso(s)`);
  if (args.includes('--estricto') && r.graves) process.exit(1);
}

export function frecuencias() {
  const dir = path.join(RAIZ, 'analisis');
  const porTema = {}, porArea = {}, areas = {}; const examenes = new Set(); const recientes = new Set();
  if (!fs.existsSync(dir)) return { porTema, porArea, areas, examenes: 0, recientes: 0 };
  const filas = [];
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.jsonl'))) {
    for (const l of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
      if (!l.trim()) continue;
      try { filas.push(JSON.parse(l)); } catch { /* línea dañada: se ignora */ }
    }
  }
  const anio = (x) => { const a = /20(\d\d)/.exec(x.examen || ''); return a ? 2000 + Number(a[1]) : 0; };
  const esRec = (x) => anio(x) >= 2024;
  // "I y IV", "III-IV", "I-II" → ['I','IV'], …
  const areasDe = (x) => [...new Set(String(x.area || '').toUpperCase().match(/\b(III|II|IV|I|V)\b/g) || [])];
  const vistosEx = {}, vistosA = {}, exArea = {}, cuenta = {};
  for (const x of filas) {
    if (!x.tema || !TEMAS.has(x.tema)) continue;
    const ex = `${x.examen}|${x.area}`;
    examenes.add(ex); if (esRec(x)) recientes.add(ex);
    const p = porTema[x.tema] ||= { n: 0, ex: 0, rec: 0, exRec: 0 };
    p.n++; if (esRec(x)) p.rec++;
    const k = `${x.tema}|${ex}`;
    if (!vistosEx[k]) { vistosEx[k] = 1; p.ex++; if (esRec(x)) p.exRec++; }
    const bloque = x.bloque === 'LIT' ? 'COM' : x.bloque;
    (cuenta[ex] ||= { MAT: 0, COM: 0, RM: 0, RV: 0, FIS: 0, examen: x.examen, orden: anio(x) * 10 + (/20\d\d-II/.test(x.examen) ? 2 : /20\d\d-I\b/.test(x.examen) ? 1 : 0), anio: anio(x), maxN: 0 })[bloque] = (cuenta[ex][bloque] || 0) + 1;
    cuenta[ex].maxN = Math.max(cuenta[ex].maxN, Number(x.n) || 0);
    for (const a of areasDe(x)) {
      (exArea[a] ||= new Set()).add(ex);
      const pa = (porArea[x.tema] ||= {})[a] ||= [0, 0];
      pa[0]++;
      if (!vistosA[`${k}|${a}`]) { vistosA[`${k}|${a}`] = 1; pa[1]++; }
    }
  }
  // Formato del examen por área: bloques del examen más reciente de esa área.
  // El examen ha tenido 50 u 80 preguntas según el proceso: si la numeración de sus preguntas de
  // los cursos del programa pasa de 50, era de 80. Cuando el último examen de un área es de otro
  // tamaño que el examen más reciente de todos, se lleva a ese tamaño y se marca como estimado.
  const total = (c) => (c.maxN > 50 ? 80 : 50);
  const ultimoGlobal = Object.values(cuenta).sort((p, q) => q.orden - p.orden)[0];
  const actual = ultimoGlobal ? total(ultimoGlobal) : 80;
  for (const a of Object.keys(exArea)) {
    const ult = [...exArea[a]].map(ex => cuenta[ex]).sort((p, q) => q.orden - p.orden)[0];
    const f = actual / total(ult);
    areas[a] = { ex: exArea[a].size, base: ult.examen, total: total(ult), estimado: f !== 1, formato: { MAT: Math.round(ult.MAT * f), COM: Math.round(ult.COM * f), RM: Math.round(ult.RM * f), RV: Math.round(ult.RV * f), FIS: Math.round((ult.FIS || 0) * f) } };
  }
  // Predicción del próximo examen (Ordinario 2027-I): para cada área se toman sus 12 exámenes más
  // recientes y se pesa cada uno por su cercanía (0,8 elevado a su antigüedad). La probabilidad de un
  // tema es la suma de los pesos de los exámenes en que vino, entre la suma de todos los pesos; también
  // se estima cuántas preguntas trae cuando viene.
  const pred = {}, prediccion = {};
  const deTema = {};
  for (const x of filas) {
    if (!x.tema || !TEMAS.has(x.tema)) continue;
    const ex = `${x.examen}|${x.area}`;
    ((deTema[ex] ||= {})[x.tema] = (deTema[ex][x.tema] || 0) + 1);
  }
  for (const a of Object.keys(exArea)) {
    const lista = [...exArea[a]].map(ex => [ex, cuenta[ex]]).sort((p, q) => q[1].orden - p[1].orden).slice(0, 12);
    if (lista.length < 3) continue;
    const pesos = lista.map((_, k) => Math.pow(0.8, k)), suma = pesos.reduce((s, w) => s + w, 0);
    prediccion[a] = { ex: lista.length, desde: lista[lista.length - 1][1].examen, hasta: lista[0][1].examen };
    const temas = new Set(lista.flatMap(([ex]) => Object.keys(deTema[ex] || {})));
    for (const t of temas) {
      let p = 0, n = 0, w = 0;
      lista.forEach(([ex], k) => { const c = (deTema[ex] || {})[t] || 0; if (c) { p += pesos[k]; n += pesos[k] * c; w += pesos[k]; } });
      (pred[t] ||= {})[a] = [Math.round(p / suma * 100) / 100, Math.round((w ? n / w : 0) * 10) / 10];
    }
  }
  // Cómo vino cada tema desde 2023: examen, área, patrón de la pregunta e id en el banco (de lo más nuevo
  // a lo más viejo). La portada del tema lo muestra como evidencia de la predicción.
  const hist = {};
  const ordenEx = (x) => anio(x) * 10 + (/20\d\d-II/.test(x.examen) ? 2 : /20\d\d-I\b/.test(x.examen) ? 1 : 0);
  for (const x of filas) {
    if (!x.tema || !TEMAS.has(x.tema) || anio(x) < 2023 || !x.patron) continue;
    (hist[x.tema] ||= []).push([ordenEx(x), Number(x.n) || 0, String(x.examen).replace(/^UNCP /, ''), String(x.area || ''), x.patron, x.id || '']);
  }
  for (const t in hist) hist[t] = hist[t].sort((p, q) => q[0] - p[0] || p[1] - q[1]).slice(0, 10).map((h) => h.slice(2));
  return { porTema, porArea, areas, total: actual, examenes: examenes.size, recientes: recientes.size, pred, prediccion, hist };
}

// Exámenes reales del banco, agrupados por proceso y área, con sus preguntas en el orden del examen.
// El número de pregunta sale del id (…-pNN), que ya trae la numeración continua de las dos partes.
function examenesDelBanco(ejercicios) {
  const grupos = new Map();
  const orden = (ex) => { const a = /20(\d\d)/.exec(ex); const y = a ? 2000 + Number(a[1]) : 0; return y * 10 + (/Primera Selecci/.test(ex) ? -5 : /-II\b/.test(ex) ? 2 : /-I\b/.test(ex) ? 1 : 0); };
  for (const e of ejercicios) {
    if (!e.src) continue;
    const partes = e.src.split(' · ');
    const k = partes.findIndex((x) => /^Áreas?\s/.test(x));
    if (k < 1) continue;
    const ex = partes.slice(0, k).join(' · ');
    const areas = partes[k].replace(/^Áreas?\s/, '').match(/\b(III|II|IV|I|V)\b/g) || [];
    const n = Number((/-p(\d+)$/.exec(e.id) || [])[1] || 0);
    for (const ar of areas) {
      const clave = ex + '|' + ar;
      if (!grupos.has(clave)) grupos.set(clave, { ex, area: ar, o: orden(ex), lista: [] });
      grupos.get(clave).lista.push([n, e.id]);
    }
  }
  return [...grupos.values()]
    .sort((a, b) => b.o - a.o || a.ex.localeCompare(b.ex) || a.area.localeCompare(b.area))
    .map((g) => ({ ex: g.ex, area: g.area, ids: g.lista.sort((x, y) => x[0] - y[0]).map((x) => x[1]) }));
}
