#!/usr/bin/env node
// Arma el sitio en sitio/: compila el contenido y copia la aplicación.
//   sitio/docente.html  → página para publicar como Artifact (sin <html>/<head>/<body>)
//   sitio/index.html    → la misma página como documento completo (GitHub Pages o abrir en local)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..');
const APP = path.join(RAIZ, 'app'), SITIO = path.join(RAIZ, 'sitio');
const KATEX = path.join(AQUI, 'node_modules', 'katex', 'dist');

fs.mkdirSync(SITIO, { recursive: true });
console.log(execFileSync('node', [path.join(AQUI, 'compilar.mjs')], { encoding: 'utf8' }).split('\n').slice(-3).join('\n'));

for (const f of ['figuras.js', 'texto.js', 'estado.js', 'hoja.js', 'buho.js', 'app.js']) fs.copyFileSync(path.join(APP, f), path.join(SITIO, f));
fs.copyFileSync(path.join(KATEX, 'katex.min.js'), path.join(SITIO, 'katex.min.js'));

// KaTeX: hoja de estilos con las fuentes incrustadas (solo woff2) para no depender de otros servidores.
let css = fs.readFileSync(path.join(KATEX, 'katex.min.css'), 'utf8');
css = css.replace(/src:url\(fonts\/([\w-]+)\.woff2\) format\("woff2"\)(,url\([^)]*\) format\("[^"]*"\))*/g, (_, nombre) => {
  const b64 = fs.readFileSync(path.join(KATEX, 'fonts', nombre + '.woff2')).toString('base64');
  return `src:url(data:font/woff2;base64,${b64}) format("woff2")`;
});
if (/url\(fonts\//.test(css)) throw new Error('Quedaron fuentes de KaTeX sin incrustar');
fs.writeFileSync(path.join(SITIO, 'katex.css'), css);

const estilos = fs.readFileSync(path.join(APP, 'estilos.css'), 'utf8');
const pagina = fs.readFileSync(path.join(APP, 'pagina.html'), 'utf8').replace('/*ESTILOS*/', () => estilos);
fs.writeFileSync(path.join(SITIO, 'docente.html'), pagina);
const reset = ':root{color-scheme:light;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}';
fs.writeFileSync(path.join(SITIO, 'index.html'), `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>${reset}</style></head><body>${pagina}</body></html>\n`);

const peso = (f) => (fs.statSync(path.join(SITIO, f)).size / 1024).toFixed(0) + ' KB';
console.log('Sitio listo:', ['docente.html', 'app.js', 'katex.css', 'datos/indice.js'].map((f) => `${f} ${peso(f)}`).join(' · '));
