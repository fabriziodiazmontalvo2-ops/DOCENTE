#!/usr/bin/env node
// Arma una versión personalizada con la marca de una academia, en UN solo archivo HTML que se abre
// con doble clic (todo va adentro: la app, los cursos, KaTeX y el logo). No es la versión publicada.
//   node herramientas/demo.mjs academia-ingenieria   →   entregas/<archivo de marca.json>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..'), SITIO = path.join(RAIZ, 'sitio');
const slug = process.argv[2];
if (!slug) { console.error('Uso: node herramientas/demo.mjs <marca>'); process.exit(1); }
const DIR = path.join(RAIZ, 'marcas', slug);
const M = JSON.parse(fs.readFileSync(path.join(DIR, 'marca.json'), 'utf8'));
const png = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join(DIR, f)).toString('base64');

console.log(execFileSync('node', [path.join(AQUI, 'construir.mjs')], { encoding: 'utf8' }).trim().split('\n').slice(-1)[0]);

const leer = (f) => fs.readFileSync(path.join(SITIO, f), 'utf8');
const enLinea = (codigo) => `<script>${codigo.replace(/<\/script/gi, '<\\/script')}</script>`;
const marca = { nombre: M.nombre, titulo: M.titulo, lema: M.lema, engranaje: png('engranaje.png'), texto: png('texto.png') };
const cursos = fs.readdirSync(path.join(SITIO, 'datos')).filter((f) => f.endsWith('.js') && f !== 'indice.js').sort();

let pag = leer('docente.html');
pag = pag.replace(/<title>[^<]*<\/title>/, () => `<title>${M.titulo}</title><link rel="icon" href="${marca.engranaje}">`);
const buhoCss = fs.existsSync(path.join(DIR, 'buho.css')) ? fs.readFileSync(path.join(DIR, 'buho.css'), 'utf8') : '';
// la marca va al final de los estilos de la app (antes de incrustar KaTeX, que trae su propio <style>)
pag = pag.replace('</style>', () => `:root:not([data-theme="dark"]){--azul:${M.color}}\n${buhoCss}\n</style>`);
pag = pag.replace('<link rel="stylesheet" href="katex.css">', () => `<style>${leer('katex.css')}</style>`);
pag = pag.replace(/<script src="([^"]+)"><\/script>/g, (_, f) => {
  if (f === 'app.js') return enLinea(`window.DOCENTE_MARCA = ${JSON.stringify(marca)};`) + cursos.map((c) => enLinea(leer('datos/' + c))).join('\n') + '\n' + enLinea(leer(f));
  return enLinea(leer(f));
});
if (/<script src=|href="katex\.css"/.test(pag)) throw new Error('Quedó un archivo sin incrustar');

const reset = ':root{color-scheme:light;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}';
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>${reset}</style></head><body>${pag}</body></html>\n`;
fs.mkdirSync(path.join(RAIZ, 'entregas'), { recursive: true });
const salida = path.join(RAIZ, 'entregas', M.archivo);
fs.writeFileSync(salida, html);
console.log(`Versión «${M.nombre}» lista: ${path.relative(RAIZ, salida)} (${(fs.statSync(salida).size / 1048576).toFixed(1)} MB)`);
