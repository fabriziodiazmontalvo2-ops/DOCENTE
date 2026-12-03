#!/usr/bin/env node
// Lista las tarjetas de teoría y los enunciados que ya existen de un tema (lección, refuerzo y banco),
// para escribir ejercicios nuevos sin repetir.   node herramientas/enunciados.mjs al-funciones [...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analizar } from './compilar.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dirs = ['lecciones', 'ejercicios', 'prediccion', 'banco'].map((d) => path.join(RAIZ, 'contenido', d));
const todo = [];
for (const d of dirs) if (fs.existsSync(d)) for (const f of fs.readdirSync(d).filter((f) => f.endsWith('.md'))) {
  const a = path.join(d, f); todo.push({ a, r: analizar(fs.readFileSync(a, 'utf8'), a) });
}
for (const tema of process.argv.slice(2)) {
  console.log(`\n== ${tema} ==`);
  for (const { r } of todo) for (const l of r.lecciones) if (l.id === tema) console.log('Tarjetas de teoría: ' + l.teoria.map((t) => t.t).join(' | '));
  for (const { a, r } of todo) for (const e of r.ejercicios) if (e.tema === tema) {
    console.log(`- [${path.basename(path.dirname(a))} · nivel ${e.nivel} · ${e.id}] ${String(e.q || '').replace(/\s+/g, ' ').slice(0, 170)}`);
  }
}
