#!/usr/bin/env node
// Predicción del próximo examen (Ordinario 2027-I) a partir de los exámenes analizados.
//   node herramientas/prediccion.mjs ar            → temas del curso ordenados por probabilidad
//   node herramientas/prediccion.mjs ar-mezcla ... → además, cómo vino el tema en los exámenes recientes
// Probabilidad: presencia del tema en los 12 exámenes más recientes de cada área, pesando más los
// últimos (ver frecuencias() en compilar.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { frecuencias } from './compilar.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEMARIO = JSON.parse(fs.readFileSync(path.join(RAIZ, 'contenido', 'temario.json'), 'utf8'));
const F = frecuencias();
const filas = [];
for (const f of fs.readdirSync(path.join(RAIZ, 'analisis')).filter((f) => f.endsWith('.jsonl'))) {
  for (const l of fs.readFileSync(path.join(RAIZ, 'analisis', f), 'utf8').split('\n')) if (l.trim()) try { filas.push(JSON.parse(l)); } catch { /* línea dañada */ }
}
const anio = (x) => { const a = /20(\d\d)/.exec(x.examen || ''); return a ? 2000 + Number(a[1]) : 0; };
const pc = (v) => (v == null ? '  — ' : String(Math.round(v * 100)).padStart(3) + ' %');
const fila = (t) => {
  const p = F.pred[t.id] || {};
  const a1 = p.I || [0, 0], a2 = p.II || [0, 0];
  return `${t.id.padEnd(26)} Área I ${pc(a1[0])} (${a1[1]} preg.)   Área II ${pc(a2[0])} (${a2[1]} preg.)   ${t.titulo}`;
};
console.log(`Exámenes usados: ${Object.entries(F.prediccion).map(([a, x]) => `Área ${a}: ${x.ex} (de ${x.desde} a ${x.hasta})`).join(' · ')}`);
for (const arg of process.argv.slice(2)) {
  const curso = TEMARIO.cursos.find((c) => c.id === arg);
  if (curso) {
    console.log(`\n== ${curso.nombre}: probabilidad de venir en el próximo examen ==`);
    const ts = curso.temas.slice().sort((a, b) => Math.max(...Object.values(F.pred[b.id] || { x: [0] }).map((v) => v[0] || 0)) - Math.max(...Object.values(F.pred[a.id] || { x: [0] }).map((v) => v[0] || 0)));
    for (const t of ts) console.log('  ' + fila(t));
    continue;
  }
  const t = TEMARIO.cursos.flatMap((c) => c.temas).find((x) => x.id === arg);
  if (!t) { console.log(`\n(no existe el curso o tema ${arg})`); continue; }
  console.log('\n' + fila(t));
  const rec = filas.filter((r) => r.tema === arg && anio(r) >= 2023).sort((a, b) => String(b.examen).localeCompare(String(a.examen)));
  for (const r of rec) console.log(`    [${r.examen} · Área ${r.area} · P${r.n}] ${r.patron}`);
}
