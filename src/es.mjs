const mar = '<svg class="mar" viewBox="0 0 1200 104" preserveAspectRatio="none" aria-hidden="true"><path fill="#A9C6DC" d="M0 22Q150 0 300 22T600 22T900 22T1200 22V104H0Z"/><path fill="#7FA9C8" d="M0 46Q150 66 300 46T600 46T900 46T1200 46V104H0Z"/><path fill="#5C8FB5" d="M0 76Q150 60 300 76T600 76T900 76T1200 76V104H0Z"/></svg>';

export default {
  marca: 'Cruisely', ayuda: 'Ayuda', saltar: 'Ir al contenido', descargar: 'Descargar en', pronto: 'Próximamente', actualizado: 'Última actualización:',
  pie: 'Cruisely es una app independiente. No es una naviera ni una agencia de viajes, y no tiene relación con las compañías que aparecen en ella. Las marcas pertenecen a sus propietarios.',
  paginas: {
    inicio: {
      archivo: 'index.html', titulo: 'Cruisely: sigue el precio de tu crucero', resumen: 'Busca entre miles de salidas, sigue el camarote que te gusta y entérate cuando cambie de precio. Para iPhone y Android.',
      html: c => `<div class="portada"><div class="dentro"><div class="izq">
<h1>Sigue el precio de tu crucero</h1>
<p class="lema">Elige el crucero y el camarote. Cuando suba o baje de precio, te avisamos.</p>
${c.tiendas}
<div class="barco">${c.barco}</div></div>
<div class="movil"><img src="${c.raiz}img/es-2.webp" width="600" height="1304" alt="Pantalla de seguimiento: tres cruceros con su precio actual y cuánto han bajado"></div></div>${mar}</div>

<section class="bloque"><h2>Más de 35.000 salidas de 20 navieras</h2>
<div class="fila"><div><h3>Busca a tu manera</h3><p>Filtra por destino, fechas, naviera y número de personas. Los precios vienen de las webs de las navieras, y cada ficha te lleva a la suya para reservar.</p></div><div class="toma"><img loading="lazy" src="${c.raiz}img/es-1.webp" width="600" height="1304" alt="Buscador con destino, fechas, pasajeros y naviera"></div></div>
<div class="fila"><div><h3>Cada camarote, con su precio</h3><p>Compara interior, vista al mar, balcón y suite. Puedes juntar varios camarotes en un mismo viaje y seguir varias opciones del mismo barco.</p></div><div class="toma abajo"><img loading="lazy" src="${c.raiz}img/es-4.webp" width="600" height="1304" alt="Selector de camarotes y personas con el total del viaje"></div></div>
<div class="fila"><div><h3>Mira cómo se mueve el precio</h3><p>La gráfica enseña cómo ha cambiado el total de tu viaje, con tus camarotes y tus acompañantes. También indica si las tasas están incluidas.</p></div><div class="toma abajo"><img loading="lazy" src="${c.raiz}img/es-3.webp" width="600" height="1304" alt="Ficha de un crucero con la gráfica de evolución del precio"></div></div>
</section>

<section class="bloque"><h2>Gratis, o Premium por 3 $ al mes</h2>
<div class="tabla"><table><thead><tr><td></td><th scope="col">Gratis</th><th scope="col">Premium</th></tr></thead><tbody>
<tr><th scope="row">Buscar y ver precios</th><td>Sí</td><td>Sí</td></tr>
<tr><th scope="row">Opciones que puedes seguir</th><td>1</td><td>Sin límite</td></tr>
<tr><th scope="row">Avisos de cambio de precio</th><td>Dentro de la app</td><td>Notificación en el móvil</td></tr>
<tr><th scope="row">Gráfica de precios</th><td>1 mes</td><td>Hasta 6 meses</td></tr>
<tr><th scope="row">Consejo «¿Reservo ya o espero?»</th><td>No</td><td>Sí</td></tr>
<tr><th scope="row">Comparar hasta 3 cruceros</th><td>No</td><td>Sí</td></tr>
</tbody></table></div>
<p class="nota">Premium se renueva cada mes hasta que lo canceles en tu tienda de apps. El precio exacto en tu moneda aparece antes de pagar.</p></section>

<section class="bloque"><h2>Preguntas frecuentes</h2>
<details><summary>¿Puedo reservar desde la app?</summary><p>No. La app te lleva a la web de la naviera y allí haces la reserva. El precio que vale es el que te enseña la naviera al reservar.</p></details>
<details><summary>¿Tengo que crear una cuenta?</summary><p>No. No pedimos nombre, correo ni contraseña.</p></details>
<details><summary>¿Los precios incluyen las tasas?</summary><p>Cuando la naviera las publica, las sumamos al total. Si no, la app pone «Tasas no incluidas».</p></details>
<details><summary>¿En qué idiomas está?</summary><p>En 26, entre ellos español, inglés, francés, alemán, italiano, portugués, polaco, neerlandés, árabe, chino y japonés. La app usa el idioma de tu móvil.</p></details>
</section>
<div class="cierre"><h2>Tu próximo viaje, al precio que esperabas</h2>${c.tiendas}</div>`,
    },
    privacidad: {
      archivo: 'privacidad.html', titulo: 'Política de privacidad', corto: 'Privacidad', fecha: true, resumen: 'Qué datos usa la app Cruisely, para qué, con quién se comparten y cómo borrarlos.',
      html: c => `<p>Esta política explica qué datos trata la app Cruisely para iPhone y Android, y esta web.</p>
<div class="caja"><p><strong>En pocas palabras:</strong> no te pedimos nombre, correo ni teléfono. No hay publicidad ni herramientas de análisis, y no vendemos datos. Guardamos lo necesario para seguir tus cruceros, enviarte avisos y comprobar tu suscripción.</p></div>
<h2>Quién es responsable</h2>
<p>${c.quien}. Para cualquier asunto de privacidad: ${c.correo}.</p>
<h2>Qué datos usamos y para qué</h2>
<div class="tabla"><table><thead><tr><th>Dato</th><th>Para qué</th><th>Base legal</th></tr></thead><tbody>
<tr><td>Identificador aleatorio que la app crea al abrirse por primera vez, y si tu móvil es iPhone o Android</td><td>Reconocer tu instalación sin pedirte una cuenta</td><td>Prestar el servicio</td></tr>
<tr><td>Cruceros, camarotes y número de personas que sigues, y los avisos generados</td><td>Vigilar los precios y enseñarte los cambios</td><td>Prestar el servicio</td></tr>
<tr><td>Código de notificaciones del móvil e idioma</td><td>Enviarte los avisos en tu idioma</td><td>Tu permiso, que puedes retirar en los ajustes del móvil</td></tr>
<tr><td>Estado e historial de la suscripción Premium</td><td>Activar Premium y recuperar tu compra</td><td>Cumplir el contrato</td></tr>
<tr><td>Dirección IP y datos técnicos de la conexión</td><td>Responder a la app y proteger el servidor</td><td>Interés legítimo en la seguridad</td></tr>
<tr><td>Lo que nos escribas por correo</td><td>Contestarte</td><td>Interés legítimo en atender tu consulta</td></tr>
</tbody></table></div>
<p>No accedemos a tu ubicación, contactos, fotos, cámara ni micrófono. No vemos los datos de tu tarjeta: el pago lo gestionan Apple o Google. No tomamos decisiones automatizadas que te afecten legalmente.</p>
<h2>Con quién se comparten</h2>
<ul><li><strong>Apple y Google:</strong> cobran la suscripción y entregan las notificaciones.</li>
<li><strong>RevenueCat:</strong> comprueba si tu suscripción está activa. Recibe tu identificador aleatorio y los datos de la compra.</li>
<li><strong>Expo:</strong> envía las notificaciones. Recibe el código de notificaciones y el texto del aviso.</li>
<li><strong>${c.v('alojamiento')}:</strong> aloja nuestro servidor.</li>
<li><strong>Navieras:</strong> las fotos de los cruceros se cargan desde sus servidores, que reciben tu dirección IP. Si pulsas «Ir a la naviera», se abre su web y se aplica su política.</li></ul>
<p>También podemos entregar datos cuando la ley lo exija.</p>
<h2>Datos fuera de tu país</h2>
<p>Algunas de estas empresas están en Estados Unidos. Cuando se envían datos fuera del Espacio Económico Europeo, nos apoyamos en las garantías que prevé la ley, como las cláusulas contractuales tipo o las decisiones de adecuación de la Comisión Europea.</p>
<h2>Cuánto tiempo los guardamos</h2>
<p>Tus seguimientos y tu identificador se guardan mientras uses la app o hasta que pidas borrarlos. Desinstalar la app borra lo que hay en el móvil, pero no lo del servidor: para eso, sigue los pasos de <a href="${c.eliminar}">Eliminar mis datos</a>. Podemos conservar los datos de compra que exijan las normas fiscales.</p>
<h2>Cómo los protegemos</h2>
<p>La app y el servidor se comunican con conexión cifrada (HTTPS). La clave de tu instalación se guarda en el almacén seguro del móvil, y en el servidor solo queda una huella que no permite recuperarla.</p>
<h2>Tus derechos</h2>
<p>Puedes pedir acceso a tus datos, corregirlos, borrarlos, llevártelos, limitar su uso u oponerte. Escríbenos a ${c.correo}; contestamos en un plazo máximo de un mes. Si crees que no lo hemos hecho bien, puedes reclamar ante la autoridad de protección de datos de tu país (en España, la <a href="https://www.aepd.es">Agencia Española de Protección de Datos</a>).</p>
<h2>Menores</h2><p>La app no está dirigida a menores de 16 años y no recogemos sus datos a sabiendas. Si crees que tenemos datos de un menor, escríbenos y los borraremos.</p>
<h2>Esta web</h2><p>Esta web no usa cookies ni herramientas de análisis. La empresa que la aloja puede registrar tu dirección IP por seguridad.</p>
<h2>Cambios</h2><p>Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha. Si el cambio es importante, te avisaremos en la app.</p>`,
    },
    terminos: {
      archivo: 'terminos.html', titulo: 'Términos de uso', corto: 'Términos', fecha: true, resumen: 'Condiciones de uso de la app Cruisely y de la suscripción Premium.',
      html: c => `<p>Estos términos son un acuerdo entre tú y ${c.v('titular')} (${c.v('pais')}) sobre el uso de la app Cruisely. Al usarla, los aceptas.</p>
<h2>Qué hace la app</h2><p>Cruisely reúne precios publicados por las navieras, te deja seguirlos y te avisa cuando cambian. No es una naviera ni una agencia de viajes, no vende cruceros y no cobra comisión por ellos. La reserva la haces con la naviera, con sus condiciones.</p>
<h2>Los precios son orientativos</h2>
<ul><li>Pueden cambiar o agotarse entre una comprobación y la siguiente. Vale el que te enseñe la naviera al reservar.</li>
<li>Se muestran por persona en camarote para dos. El total para una persona, o para tres o más, es una estimación.</li>
<li>La app indica si las tasas están incluidas. Las propinas, los extras y el transporte no lo están.</li>
<li>El consejo «¿Reservo ya o espero?» se basa en precios anteriores y no garantiza lo que pasará.</li>
<li>Los avisos pueden retrasarse o no llegar por causas ajenas a nosotros, como la conexión o los ajustes del móvil.</li></ul>
<h2>Suscripción Premium</h2>
<ul><li><strong>Qué es:</strong> Cruisely Premium, una suscripción de un mes que se renueva sola.</li>
<li><strong>Qué incluye:</strong> seguir opciones sin límite, notificaciones en el móvil, hasta 6 meses de gráfica, consejo de reserva y comparador de hasta 3 cruceros.</li>
<li><strong>Precio:</strong> 3 $ al mes o su equivalente. El importe exacto, en tu moneda, aparece antes de confirmar.</li>
<li><strong>Cobro:</strong> se carga en tu cuenta de Apple o Google al confirmar la compra.</li>
<li><strong>Renovación:</strong> se renueva cada mes por el mismo precio, salvo que la canceles al menos 24 horas antes de que acabe el periodo.</li>
<li><strong>Cancelar:</strong> en los ajustes de suscripciones del <a href="https://apps.apple.com/account/subscriptions">App Store</a> o de <a href="https://play.google.com/store/account/subscriptions">Google Play</a>. Conservas Premium hasta el final del periodo pagado. Desinstalar la app no cancela la suscripción.</li>
<li><strong>Reembolsos:</strong> los tramita la tienda donde compraste. Esto no limita el derecho de desistimiento ni otros derechos que te dé la ley.</li></ul>
<h2>Uso correcto</h2><p>Puedes usar la app para fines personales. No puedes extraer sus datos de forma masiva, intentar entrar en el servidor sin permiso, saltarte los límites del plan ni usarla para algo ilegal.</p>
<h2>Propiedad intelectual</h2><p>La app, sus textos y sus dibujos son nuestros o los usamos con licencia. Los nombres, las marcas y las fotos de las navieras pertenecen a sus propietarios y se usan para identificar cada crucero.</p>
<h2>Responsabilidad</h2><p>Trabajamos para que la app funcione bien, pero no podemos garantizar que esté siempre disponible ni que todos los datos sean exactos. No respondemos de las reservas que hagas con terceros. Nada de esto limita los derechos que la ley te reconoce como consumidor ni nuestra responsabilidad cuando la ley no permite limitarla.</p>
<h2>Si descargas la app del App Store</h2><p>Este acuerdo es entre tú y nosotros, no con Apple. Apple no tiene obligación de dar mantenimiento ni soporte, ni responde de reclamaciones sobre la app. Tienes una licencia no transferible para usarla en los dispositivos Apple que controles, según las normas del App Store. Si la app no cumple una garantía aplicable, puedes avisar a Apple para que te devuelva el precio de compra. Apple y sus filiales son terceros beneficiarios de este acuerdo y pueden exigir su cumplimiento. Declaras que no estás en un país embargado por Estados Unidos ni en sus listas de personas restringidas.</p>
<h2>Cambios y fin del servicio</h2><p>Podemos actualizar estos términos; publicaremos aquí la nueva versión y avisaremos en la app si el cambio es importante. Puedes dejar de usar la app cuando quieras. Si cerramos el servicio, lo anunciaremos con antelación.</p>
<h2>Ley aplicable</h2><p>Se aplica la ley de ${c.v('pais')}. Si eres consumidor, conservas la protección de las normas obligatorias del país donde vives y puedes acudir a sus tribunales.</p>
<h2>Contacto</h2><p>${c.quien}. ${c.correo}.</p>`,
    },
    aviso: {
      archivo: 'aviso-legal.html', titulo: 'Aviso legal', resumen: 'Datos del titular de la app Cruisely y de esta web.',
      html: c => `<ul><li><strong>Titular:</strong> ${c.v('titular')}</li>${c.d.nif ? `<li><strong>NIF:</strong> ${c.esc(c.d.nif)}</li>` : ''}<li><strong>País:</strong> ${c.v('pais')}</li>${c.d.direccion ? `<li><strong>Dirección:</strong> ${c.esc(c.d.direccion)}</li>` : ''}<li><strong>Correo:</strong> ${c.correo}</li></ul>
<p>Esta web presenta la app Cruisely y publica sus documentos legales. Los precios de las capturas eran reales el día en que se hicieron y pueden haber cambiado.</p>
<p>App Store y iPhone son marcas de Apple Inc. Google Play y Android son marcas de Google LLC. Las marcas de las navieras pertenecen a sus propietarios. Ninguna de estas empresas patrocina la app.</p>`,
    },
    soporte: {
      archivo: 'soporte.html', titulo: 'Ayuda y contacto', corto: 'Ayuda', resumen: 'Ayuda con los avisos, la suscripción Premium y los precios de la app Cruisely.',
      html: c => `<p>Escríbenos a ${c.correo}. Cuéntanos qué móvil tienes y en qué pantalla estabas; una captura ayuda mucho.</p>
<h2>No me llegan los avisos</h2><p>Las notificaciones son parte de Premium. Comprueba en Perfil que están activadas y, en los ajustes del móvil, que Cruisely tiene permiso para enviarlas. En Android, quita la app del ahorro de batería.</p>
<h2>El precio no coincide con el de la naviera</h2><p>El precio puede cambiar entre dos comprobaciones. Mira también si la app dice «Tasas no incluidas» y si la web de la naviera está en la misma moneda. Vale el precio de la naviera.</p>
<h2>He pagado y no tengo Premium</h2><p>Abre Premium y pulsa «Restaurar compra», con la misma cuenta de Apple o Google con la que pagaste. Si sigue igual, escríbenos.</p>
<h2>Quiero cancelar Premium</h2><p>Se cancela en la tienda: <a href="https://apps.apple.com/account/subscriptions">suscripciones del App Store</a> o <a href="https://play.google.com/store/account/subscriptions">suscripciones de Google Play</a>. Desinstalar la app no la cancela.</p>
<h2>Quiero que me devuelvan el dinero</h2><p>Lo tramita la tienda: <a href="https://reportaproblem.apple.com">Apple</a> o <a href="https://support.google.com/googleplay/answer/2479637">Google Play</a>.</p>
<h2>Quiero borrar mis datos</h2><p>Sigue los pasos de <a href="${c.eliminar}">Eliminar mis datos</a>.</p>`,
    },
    eliminar: {
      archivo: 'eliminar-datos.html', titulo: 'Eliminar mis datos', resumen: 'Cómo borrar tu cuenta anónima y los datos de la app Cruisely.',
      html: c => `<p>Cruisely crea una cuenta anónima en tu móvil, sin nombre ni correo. Puedes borrarla, con todos sus datos, de dos formas.</p>
<h2>Desde la app</h2><ol><li>Abre Cruisely y entra en <strong>Perfil</strong>.</li><li>Pulsa <strong>Eliminar mis datos</strong>.</li><li>Confirma. El borrado es inmediato y no se puede deshacer.</li></ol>
<h2>Por correo</h2><p>Escribe a ${c.correo} con el asunto «Eliminar mis datos» e incluye el <strong>código de usuario</strong> que aparece en Perfil. Lo necesitamos para saber qué datos son tuyos, porque no guardamos tu nombre. Lo haremos en un máximo de 30 días y te lo confirmaremos.</p>
<h2>Qué se borra</h2><ul><li>Tu identificador y la clave de la instalación.</li><li>Los cruceros que sigues y tus avisos.</li><li>El código de notificaciones y el idioma.</li></ul>
<h2>Qué puede conservarse</h2><p>Los registros de compra que tengan Apple, Google o RevenueCat, y los que nos exijan las normas fiscales, durante el plazo que marque la ley.</p>
<h2>Si tienes Premium</h2><p>Borrar tus datos <strong>no cancela la suscripción</strong>. Cancélala antes en el <a href="https://apps.apple.com/account/subscriptions">App Store</a> o en <a href="https://play.google.com/store/account/subscriptions">Google Play</a>.</p>`,
    },
  },
};
export { mar };
