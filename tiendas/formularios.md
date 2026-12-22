# Respuestas para los formularios de las tiendas

Describen la app que se publicará: con tu servidor, avisos push y RevenueCat. La APK de prueba guarda casi todo en el móvil. Si cambias algo (por ejemplo, añades estadísticas o publicidad), cambia también estas respuestas y la política de privacidad.

## Direcciones

| Casilla | Español | Inglés |
|---|---|---|
| Política de privacidad | `/privacidad.html` | `/en/privacy.html` |
| Asistencia (Support URL) | `/soporte.html` | `/en/support.html` |
| Términos de uso | `/terminos.html` | `/en/terms.html` |
| Eliminación de datos (Google) | `/eliminar-datos.html` | `/en/delete-data.html` |

Todas van detrás de `https://aruxo02.github.io/crucerosWeb`.

## Apple: privacidad de la app

- ¿Recoges datos? **Sí.** ¿Se usan para rastrear al usuario? **No.**

| Tipo | Vinculado al usuario | Uso |
|---|---|---|
| Identificadores → ID de usuario (el código aleatorio) | Sí | Funcionalidad de la app |
| Identificadores → ID de dispositivo (código de notificaciones) | Sí | Funcionalidad de la app |
| Compras → Historial de compras | Sí | Funcionalidad de la app |
| Otros datos (cruceros que sigue) | Sí | Funcionalidad de la app |

## Google: seguridad de los datos

- ¿Recoge o comparte datos? **Sí.** ¿Van cifrados en tránsito? **Sí.** ¿Se puede pedir que se borren? **Sí**, con la dirección de arriba.
- ¿Se puede crear una cuenta? La app crea una anónima, sin que la persona se registre. Declara el borrado igualmente.

| Tipo | Recogido | Compartido | Obligatorio | Finalidad |
|---|---|---|---|---|
| IDs de usuario | Sí | No | Sí | Funciones de la app |
| IDs de dispositivo o de otro tipo | Sí | No | No | Funciones de la app |
| Historial de compras | Sí | No | No | Funciones de la app |
| Otras acciones (cruceros que sigue) | Sí | No | No | Funciones de la app |

RevenueCat, Expo y el alojamiento trabajan por encargo tuyo; Google no cuenta eso como «compartir». Compruébalo con la guía de cada uno antes de enviar.

## Clasificación por edad

En los dos cuestionarios: sin violencia, sexo, drogas, apuestas, lenguaje ofensivo, chat ni contenido de usuarios. Tiene compras y enlaces a webs externas. Contesta también lo que salga nuevo en el cuestionario.

## Google: contenido de la app

- Anuncios: **No**
- Público objetivo: **18 años o más** (es quien reserva cruceros)
- Acceso a la app: **sin registro.** Explica al revisor cómo probar Premium
- App de noticias, de salud, financiera o de un gobierno: **No**
- ID de publicidad: **No**
- Categoría: **Viajes y guías**

## Apple: resto de casillas

- Categoría: **Viajes**
- Cifrado: solo HTTPS estándar. Ya está declarado en la app
- Derechos de contenido: muestra contenido de terceros (precios, nombres y fotos de navieras). Apple te pide confirmar que tienes permiso
- Licencia (EULA): deja la estándar de Apple. Los términos propios van enlazados en la descripción
- Ley de Servicios Digitales (UE): declara si eres comerciante. Si lo eres, Apple publica tu dirección, teléfono y correo

## Suscripción

| Campo | Valor |
|---|---|
| ID del producto | `premium_monthly` |
| Duración | 1 mes, renovable |
| Precio base | 2,99 $ o 3,00 $, según lo que ofrezca la tienda |
| Nombre | Cruceros Premium / Cruises Premium |
| Descripción | Sigue cruceros sin límite y recibe avisos / Unlimited tracking and price alerts |
| Derecho en RevenueCat | `premium` |

## Notas para quien revisa la app (en inglés)

```
The app needs no login. It shows cruise prices published by cruise lines and tracks changes.
To test: open Deals, open any cruise and tap the heart to follow it. Following a second option opens the Premium screen, where the monthly subscription can be bought with a sandbox account.
Bookings are not made in the app. "Go to cruise line" opens the cruise line's website, where a real-world travel service is sold, so in-app purchase does not apply to it.
Data deletion: Profile > Delete my data.
```
