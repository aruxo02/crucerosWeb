# Qué falta para publicar

## 1. Rellenar y publicar esta web
- [x] Titular, país, correo y alojamiento, tomados de la web de Biblia de Jerusalén y del servidor de la API.
- [ ] NIF y dirección en `datos.json`: pregunta a tu abogado o gestor si debes publicarlos al cobrar una suscripción. Después, `node build.mjs`.
- [x] Web publicada en https://aruxo02.github.io/crucerosWeb/ (rama `main`, carpeta principal).
- [ ] Pide a un abogado que revise la privacidad y los términos.

## 2. Terminar la app
- [x] Enlaces a Privacidad y Términos dentro de la app: en Perfil y en la pantalla de Premium. Lo exigen Apple y Google.
- [ ] Botón «Eliminar mis datos» y código de usuario en Perfil. La web ya los explica, pero **la app todavía no los tiene**.
- [x] Compra directa con Google Play y App Store, sin RevenueCat. Falta crear la suscripción `premium_monthly` en cada tienda y probar un cobro.
- [x] El bloque «Versión de prueba» no sale si se compila sin `EXPO_PUBLIC_TEST_TOOLS`.
- [ ] Sacar la clave de la API de la app, guardarla en el servidor y cambiarla.
- [ ] Publicar el servidor de avisos.
- [ ] Generar el `.aab` para Google Play y la versión de iPhone. La APK solo sirve para probar.
- [ ] Probar en un Android y en un iPhone reales.

## 3. Nombre y permisos
- [ ] **Marca «Cruisely»:** búscala en [TMview](https://www.tmdn.org/tmview/). Existe una web de cruceros llamada Cruisely.net.
- [ ] **Precios, nombres y fotos de las navieras.** Apple puede pedir la autorización por escrito (norma 5.2.2). Es el mayor riesgo de rechazo. Sin permiso para las fotos, la app puede usar solo sus dibujos, como en estas capturas.

## 4. Apple
- [ ] Cuenta de Apple Developer: vale la de Biblia de Jerusalén, si sigue activa (99 $ al año). Revisa el contrato de apps de pago y los datos fiscales y bancarios.
- [ ] Ficha: `ficha-es.md` y `ficha-en.md`. Formularios: `formularios.md`.
- [ ] Capturas: `*-iphone-*` (1320 × 2868) y `*-ipad-*` (2064 × 2752). Las de iPad hacen falta porque la app admite iPad.
- [ ] Crear la suscripción y enviarla a revisión junto con la primera versión.

## 5. Google
- [ ] Cuenta de Play Console: vale la que ya tengas (una nueva cuesta 25 $, pago único). Revisa la identidad y el perfil de pagos.
- [ ] **Si la cuenta es personal y posterior al 13 de noviembre de 2023:** prueba cerrada con 12 personas durante 14 días seguidos antes de poder publicar.
- [ ] Capturas `*-android-*` (1080 × 1920), icono `icono-google-512.png` y `portada-google-*.png` (1024 × 500).
- [ ] Rellenar «Contenido de la app» con `formularios.md`.

## Normas consultadas el 22 de diciembre de 2026
- [Normas de revisión de Apple](https://developer.apple.com/app-store/review/guidelines/) (3.1.2, 5.1.1 y 5.2.2)
- [Suscripciones en el App Store](https://developer.apple.com/app-store/subscriptions/)
- [Tamaños de captura de Apple](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)
- [Datos de usuario en Google Play](https://support.google.com/googleplay/android-developer/answer/10144311)
- [Eliminación de cuentas en Google Play](https://support.google.com/googleplay/android-developer/answer/13327111)
- [Gráficos de la ficha de Google Play](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Prueba cerrada de Google Play](https://support.google.com/googleplay/android-developer/answer/14151465)
