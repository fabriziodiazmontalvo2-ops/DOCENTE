#!/usr/bin/env node
// Muestra cómo se ha preguntado un tema en los exámenes UNCP analizados.
//   node herramientas/patrones.mjs ar-conjuntos [otro-tema ...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'analisis');
const filas = [];
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.jsonl'))) {
  for (const l of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
    if (l.trim()) try { filas.push(JSON.parse(l)); } catch { /* línea dañada */ }
  }
}
const examenes = new Set(filas.map(r => `${r.examen}|${r.area}`)).size;
for (const tema of process.argv.slice(2)) {
  const fs_ = filas.filter(r => r.tema === tema);
  const ex = new Set(fs_.map(r => `${r.examen}|${r.area}`)).size;
  console.log(`\n== ${tema}: ${fs_.length} preguntas en ${ex} de ${examenes} exámenes ==`);
  for (const r of fs_.sort((a, b) => String(b.examen).localeCompare(String(a.examen)))) {
    console.log(`  [${r.examen} · Área ${r.area} · P${r.n} · ${r.bloque}] ${r.patron}`);
  }
}
