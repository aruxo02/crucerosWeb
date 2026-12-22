// Genera la web en la carpeta principal (la que publica GitHub Pages) a partir de datos.json y src/. Sin dependencias: node build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import es from './src/es.mjs';
import en from './src/en.mjs';

const d = JSON.parse(readFileSync('datos.json', 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const FALTA = { titular: ['nombre del titular', 'owner name'], pais: ['país', 'country'], email: ['correo de contacto', 'contact email'], alojamiento: ['empresa que aloja el servidor', 'server hosting company'] };
// El NIF y la dirección solo salen si están rellenos.
const faltan = Object.keys(FALTA).filter(k => !d[k]);
const barco = readFileSync('src/img/barco.svg', 'utf8');
const L = { es, en };

for (const x of ['en', 'fuentes', 'img']) rmSync(x, { recursive: true, force: true });
mkdirSync('en');
for (const x of ['estilos.css', 'fuentes', 'img']) cpSync(`src/${x}`, x, { recursive: true });
writeFileSync('.nojekyll', '');

for (const [lang, t] of Object.entries(L)) {
  const i = lang === 'es' ? 0 : 1, raiz = i ? '../' : '', otro = L[i ? 'es' : 'en'];
  // Un dato sin rellenar se ve marcado en la página: así no se publica un hueco sin querer.
  const v = k => d[k] ? esc((i && d[k + '_en']) || d[k]) : `<mark>[${i ? 'missing' : 'falta'}: ${FALTA[k][i]}]</mark>`;
  const correo = d.email ? `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>` : v('email');
  const fecha = new Date(d.actualizado + 'T12:00:00Z').toLocaleDateString(i ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const tienda = (url, nombre) => url ? `<a class="btn" href="${esc(url)}">${t.descargar} ${nombre}</a>` : `<span class="btn pronto">${nombre}<small>${t.pronto}</small></span>`;
  const quien = [v('titular'), d.nif && `${i ? 'tax ID' : 'NIF'} ${esc(d.nif)}`, esc(d.direccion), v('pais')].filter(Boolean).join(', ');
  const ctx = { v, d, esc, quien, correo, fecha, raiz, barco, tiendas: `<div class="tiendas">${tienda(d.appStore, 'App Store')}${tienda(d.googlePlay, 'Google Play')}</div>`, eliminar: t.paginas.eliminar.archivo };

  for (const [id, p] of Object.entries(t.paginas)) {
    const url = (l, f) => `${d.web}/${l === 'en' ? 'en/' : ''}${f === 'index.html' ? '' : f}`;
    const legal = id !== 'inicio';
    const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.titulo}${legal ? ` · ${t.marca}` : ''}</title>
<meta name="description" content="${esc(p.resumen)}">
${legal && faltan.length ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${url(lang, p.archivo)}">
<link rel="alternate" hreflang="es" href="${url('es', es.paginas[id].archivo)}">
<link rel="alternate" hreflang="en" href="${url('en', en.paginas[id].archivo)}">
<meta property="og:title" content="${esc(p.titulo)}">
<meta property="og:description" content="${esc(p.resumen)}">
<meta property="og:image" content="${d.web}/img/portada-${lang}.png">
<meta name="theme-color" content="#D3E1ED">
<link rel="icon" href="${raiz}img/favicon.png">
<link rel="apple-touch-icon" href="${raiz}img/icono-180.png">
<link rel="stylesheet" href="${raiz}estilos.css">
</head>
<body>
<a class="saltar" href="#contenido">${t.saltar}</a>
<header class="barra"><a class="marca" href="index.html"><img src="${raiz}img/icono-180.png" alt="" width="36" height="36">${t.marca}</a>
<nav><a href="${t.paginas.soporte.archivo}">${t.ayuda}</a><a href="${i ? '../' + otro.paginas[id].archivo : 'en/' + otro.paginas[id].archivo}" lang="${i ? 'es' : 'en'}" hreflang="${i ? 'es' : 'en'}">${i ? 'Español' : 'English'}</a></nav></header>
<main id="contenido"${legal ? ' class="texto"' : ''}>
${legal ? `<h1>${p.titulo}</h1>\n${p.fecha ? `<p class="fecha">${t.actualizado} ${fecha}</p>\n` : ''}` : ''}${p.html(ctx)}
</main>
<footer><nav>${Object.entries(t.paginas).filter(([k]) => k !== 'inicio').map(([, q]) => `<a href="${q.archivo}">${q.corto ?? q.titulo}</a>`).join('')}</nav>
<p>${t.pie}</p></footer>
</body>
</html>
`;
    const f = `${i ? 'en/' : ''}${p.archivo}`;
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, html);
  }
}
console.log('Web generada.');
for (const k of ['nif', 'direccion']) if (!d[k]) console.log(`Sin ${k}: no saldrá en el aviso legal.`);
if (faltan.length) console.log('Faltan datos en datos.json:', faltan.join(', '));
