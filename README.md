# crucerosWeb
Página web de Cruisely, la app de precios de cruceros: presentación de la app, documentos legales y material para App Store y Google Play.

- `datos.json`: tus datos y los enlaces a las tiendas. Es lo único que hay que rellenar.
- `src/`: textos en español (`es.mjs`) e inglés (`en.mjs`), estilos e imágenes.
- Los `.html` de la carpeta principal, `en/`, `img/` y `fuentes/`: la web generada. No los edites a mano.
- `tiendas/`: fichas, formularios, capturas y la lista [PUBLICAR.md](tiendas/PUBLICAR.md).

## Cambiar algo
1. Edita `datos.json` o los textos de `src/`.
2. Ejecuta `node build.mjs` (solo necesita Node, sin instalar nada).
3. Sube los cambios a `main`. GitHub publica la web en uno o dos minutos.

Cuando pongas `appStore` y `googlePlay` en `datos.json`, los botones «Próximamente» pasan a ser enlaces.

**Este repositorio es público:** no guardes aquí claves ni contraseñas. Lo que pongas en `datos.json` se verá en la web.
