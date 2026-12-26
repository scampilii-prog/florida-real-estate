# Florida Costiera — Memoria y continuidad del sitio

Última actualización: 2026-11-08 (America/New_York).
Documento de continuidad entre conversaciones. Registrar decisiones y evidencia; no confundir código, pruebas y publicación.
Solicitud del propietario: conservar aquí toda la información importante del sitio y actualizarla al completar cambios.

## 1. Proyecto y alcance

- Propietario: Sabatino Campilii (Tino), Realtor® de LoKation® Real Estate.
- Sitio: https://floridacostiera.com/
- Repositorio: https://github.com/scampilii-prog/florida-real-estate
- Rama observada: main. Hosting acordado: Cloudflare Pages.
- Este proyecto es Florida Costiera. No mezclarlo con My Closing Timeline.
- OceanFL.com se consulta como referencia; no modificarlo en este trabajo.
- Comunicación: español breve, claro y elegante. Mostrar enlaces públicos al informar resultados; no pegar HTML/CSS al usuario.
- Continuar ajustes rutinarios ya autorizados sin pedir confirmación repetida.

## 2. Decisión principal: reforma de Ask Tino

**El usuario pidió reformar Ask Tino con nuevas órdenes y eliminar las anteriores que se sustituyan. No acumular nuevas instrucciones encima de reglas antiguas contradictorias.** Reafirmado expresamente por Tino el 7 de noviembre de 2026.

Objetivo: un conjunto coherente y mantenible de reglas, con responsabilidades claras. Revisar navegador, API y Worker externo; quitar rutas antiguas, listeners duplicados, prompts obsoletos y respuestas que contradigan la nueva política. La retirada completa de reglas en el Worker externo NO está verificada en esta sesión.

Referentes confirmados en docs/ask-tino-behavior.md:
- Zillow AI mode: información sustentada en datos reales, participación profesional y controles de vivienda.
- Ask Redfin: respuestas sobre propiedades y derivación a un agente licenciado.
- Realtor.com engineering: criterios estructurados y procesamiento modular predecible.

Son adaptaciones de comportamientos descritos públicamente; no son sus órdenes internas privadas ni integraciones con esos servicios. Las URL de referencia se conservan en el documento técnico.

### Comportamiento aprobado

- Un solo asistente flotante; evitar duplicarlo.
- Usar criterios expresados por el visitante y actualizar solamente los campos que cambie.
- Preguntar un dato faltante por vez; resumir únicamente datos realmente recogidos.
- Responder en el idioma solicitado. Idiomas del sitio acordados: EN/ES/IT/PT.
- No inventar propiedades disponibles, precios, direcciones, tasas vigentes, fuentes consultadas o datos biográficos.
- No afirmar que se envió un mensaje, se reservó una visita o se verificó una propiedad cuando no ocurrió.
- No hay integración MLS ni reservas: derivar a Sabatino.
- Presupuesto no equivale a financiación aprobada. No añadir consejos financieros no solicitados.
- Evitar discriminación o recomendaciones basadas en características protegidas; usar criterios objetivos de la propiedad.
- No garantizar precios, plazos, aprobaciones, rentabilidad ni protección legal absoluta.
- Diferenciar explicaciones generales, páginas oficiales recuperadas y conclusiones profesionales.
- Las recomendaciones comerciales deben ser pertinentes, sin inventar disponibilidad ni urgencia.

### Consulta de fuentes: distinción indispensable

El modelo genérico no tiene herramientas propias de búsqueda. La aplicación tiene recuperación acotada de un directorio oficial y un índice interno del sitio; esto NO equivale a buscar todo Internet.
Según documentación del repositorio:
- Hasta tres solicitudes oficiales con tiempo limitado; sin URL arbitrarias del usuario ni seguimiento de redirecciones.
- No enviar las preguntas del visitante a esas fuentes oficiales.
- Mostrar estado real de consulta; obtener una página no demuestra que su normativa aplique al caso.
- Pedir jurisdicción concreta cuando sea necesaria, especialmente Englewood, Gasparilla Island y Wellen Park.
- Los fragmentos de navegación de páginas dejaron de mostrarse como si fueran una respuesta.
- El índice interno recomienda hasta tres páginas y contacto; no afirmar búsqueda completa de las 1.010 Q&A ni inventario MLS.
- Memoria del chat limitada a la página abierta: recargar o navegar reinicia la conversación; cerrar/reabrir el widget en la misma página conserva criterios.

## 3. Mapa técnico de Ask Tino

Fuente leída en GitHub el 2026-11-07: [ask-tino-behavior.md](ask-tino-behavior.md).

| Archivo | Responsabilidad documentada |
| --- | --- |
| assets/ask-tino-core.js | Criterios, idioma, cálculos y límites de capacidad |
| assets/ask-tino-policy.js | Preguntas, derivación profesional y controles de respuestas |
| assets/ask-tino-client.js | Un listener de envío, estado en página y representación segura |
| functions/api/ask-tino.js | Validación JSON y conexión acotada con Worker externo |
| assets/language-dropdown.js | Carga del cliente; no debe contener reglas o estado del chat |
| scripts/check-ask-tino-clean.mjs | Pruebas de lógica, API, envío, idiomas, límites y fallos |
| scripts/build-ask-tino-index.py | Generación del índice desde sitemap |

Worker mencionado en continuidad anterior: https://ask-tino-ai.scampilii.workers.dev/ (dependencia externa; configuración actual pendiente de inspección).

La documentación afirma que se retiraron funciones antiguas de envío AI embebidas en HTML. Confirmar que no quedan otras reglas antiguas activas, especialmente fuera del repositorio.
El documento técnico contiene una regla inicial sobre ausencia de búsqueda y una sección posterior de consulta oficial acotada: leer ambas juntas y consolidarlas cuando se actualice la política, para evitar interpretaciones contradictorias.

### Evidencia observada en GitHub

- c593c2cec6f128c83996369f347c257393d081bd — criterios estructurados, capacidades verificadas, derivación profesional y controles de respuestas.
- 0206f51c665fe1f54b4b914f09691cad3172f5c1 — jurisdicción de permisos de Englewood y retirada de fragmentos ruidosos.
- 5153ff14644d3fe529eb6e24b544415fadaceb0d — consulta oficial acotada e índice interno.
- 5839541d62a273b43eebc101a344712b398c4a89 — reconstrucción del motor y un solo envío.

Estos commits se observaron en GitHub; no prueban por sí solos despliegue o funcionamiento público.
El chat anterior informó 16 pruebas nuevas aprobadas y publicación en curso. No se volvieron a ejecutar ni se comprobó publicación en esta sesión.

## 4. Contacto y formulario

- Sabatino Campilii, Realtor® — LoKation® Real Estate.
- Contacto acordado para Ask Tino: 941-270-4877.
- Correo: sabatino@floridacostiera.com.
- Formulario principal: https://floridacostiera.com/contact#tell-us-your-plans
- Ask Tino debe ofrecer una derivación clara a ese contacto.

Último estado recuperado del chat anterior: el formulario preparaba un mensaje en la aplicación de correo; no enviaba automáticamente. Se informó que contact.html tenía el ancla correcta y el correo configurado. No se verificaron aquí esos archivos ni la recepción real.

Pendiente: identificar alojamiento/configuración del buzón, comprobar envío y recepción, y hacer que el texto del botón describa la acción real. Abrir Mail no equivale a enviar ni recibir.

## 5. Privacidad: prioridad pendiente

Página: https://floridacostiera.com/privacy

Tino pidió explicar y atender la privacidad de las personas que conversen con Ask Tino o completen el formulario. La política y los avisos deben corresponder al comportamiento comprobado del sistema.

- Inventariar los datos que realmente se recogen y transmiten.
- Identificar destinatarios y proveedores, incluido Worker/servicio AI, correo y cualquier analítica activa.
- Documentar finalidad, conservación, acceso y vía para solicitar eliminación según lo realmente implementado.
- Incluir avisos claros en el chat y donde se introducen datos personales, enlazados a Privacy.
- Comprobar cookies y servicios externos antes de describirlos.
- Verificar en código el almacenamiento y los datos del payload; la memoria local de página no demuestra ausencia de registros del servidor.
- No presentar una política escrita como garantía de exención de responsabilidad.

Estado: solicitado; revisión e implementación completa NO acreditadas en esta sesión.

## 6. Diseño y navegación que conservar

- Manrope; azul marino y dorado; subtítulos azul grisáceo; fotos luminosas.
- Logo: Florida regular + Costiera en negrita dorada, idéntico entre páginas.
- Header, ancho y altura coherentes; logo a la izquierda, menú a la derecha.
- Evitar parpadeos, CSS contradictorio, fotos innecesarias/repetidas y duplicados de Back to Top.
- Revisar H1 visible, contraste, fotos de cabecera y adaptación móvil.
- OneHome abre en la misma pestaña.
- New Construction usa ShowingNew, usuario sabatinocampilii3; sustituye la referencia anterior a Realtor.com.
- Italo en Contact no debe presentarse como Realtor; conservar su vínculo profesional correspondiente.

Contenido histórico mencionado: Home, Buy, Sell, Contact, About, Questions (1.010 Q&A), Calculators, Closing Costs, Investment Center, Site Map, Guides (12), New Construction y Timeline. Los recuentos históricos de páginas no deben tratarse como inventario actual sin leer sitemap.

## 7. Otros pendientes heredados

- Verificar visualmente navegación, logo uniforme, cabeceras y Back to Top en publicación.
- Firma: conservar la original; FloridaCostiera.com y OceanFL.com separados; CONTACT ME al formulario; cuatro botones de altura coherente. Revisar estado antes de editar.
- Google Business: continuidad anterior informó publicación “Discover Florida Costiera” con Learn more al formulario; sustitución de imagen seguía pendiente de confirmación.
- Datos históricos de indexación y tráfico son instantáneas, no cifras vigentes: consultar fuentes actuales antes de informar.

## 8. Orden de continuación

1. Leer este documento y docs/ask-tino-behavior.md; revisar cambios más recientes.
2. Inventariar las órdenes efectivas de Ask Tino en cliente, API y Worker.
3. Consolidar las nuevas reglas y eliminar las anteriores sustituidas; comprobar ausencia de rutas duplicadas.
4. Probar conversaciones EN/ES/IT/PT, cambios de criterios, preguntas faltantes, fuentes oficiales, errores, límites y derivación a contacto.
5. Revisar datos personales y completar Privacy y avisos según la implementación real.
6. Verificar formulario/buzón y distinguir preparación de correo de envío real.
7. Comprobar despliegue público y registrar evidencia.

## 9. Cómo mantener esta memoria

Actualizar este documento al terminar cada cambio importante:
- Fecha y decisión del usuario.
- Archivos y commit.
- Pruebas realizadas y resultado.
- Estado del despliegue y URL comprobada.
- Pendientes concretos y siguiente paso.

No registrar contraseñas, tokens, documentos de identidad ni datos privados de visitantes.
No marcar una tarea como completada por una afirmación de un chat anterior: adjuntar evidencia técnica o funcional.
Instrucción útil para próximos chats: “Continúa Florida Costiera leyendo primero docs/FLORIDA-COSTIERA-MEMORIA.md en scampilii-prog/florida-real-estate y comprueba el estado actual antes de cambiarlo”.

## 10. Reforma ejecutada — 2026-11-07

- Se retiraron del core las reglas duplicadas de búsqueda, características protegidas y consulta web. Política de búsqueda/steering en functions/api/ask-tino-policy.js; alcance de fuentes en ask-tino-research.js.
- Nuevo functions/api/ask-tino-instructions.js: único constructor de instrucciones para llamadas genéricas al modelo, separado del navegador; datos del visitante en JSON, historial del asistente excluido.
- Se sustituyó la negación absoluta de consulta web por una explicación coherente del directorio oficial limitado.
- Respuesta de privacidad EN/ES/IT/PT con enlace a Privacy y Contact, sin prometer confidencialidad o conservación no verificadas.
- Documentación técnica reescrita como conjunto vigente, corrigiendo la ubicación de ask-tino-policy.js: está en functions/api/, no en assets/.
- Pruebas locales: 44 comprobaciones clean, 16 policy, suite research y nueva suite consolidated aprobadas. Flujo GitHub Actions específico añadido.
- Pendiente: instrucciones y registros del Worker externo, revisión completa de Privacy/formulario y recepción del correo. No afirmar limpieza del Worker sin acceso a su configuración.

### Evidencia de publicación de la reforma

- Commit de implementación: 6284aa1617902819572144b5698a48ff30d337d2.
- GitHub Actions Ask Tino rules: éxito, run 42378735700.
- Check Cloudflare Pages del mismo commit: completed / success, deployment 8b1b2709-9a31-4c0b-8f9b-2371d0d1dfec.
- Comprobación HTTP real en https://floridacostiera.com/api/ask-tino: la pregunta «¿Qué pasa con mis datos personales?» devolvió la nueva respuesta en español con enlaces a /privacy y /contact#tell-us-your-plans.
- Esta comprobación confirma esa ruta publicada, no una auditoría completa del Worker ni del contenido de Privacy.

## 11. Privacy y avisos de entrada — 2026-11-07

- Revisados Privacy, formulario compartido, cliente/API del chat y aviso general.
- Privacy detalla mensaje, criterios, idioma e historial reciente enviados al endpoint y eventual servicio AI, memoria de página y límites de conservación/entrenamiento no verificados.
- Aviso de chat visible antes del primer envío, EN/ES/IT/PT, enlace /privacy#ask-tino-privacy, sin duplicados.
- Formulario: enlace Privacy, aviso de datos sensibles, estado de correo preparado y no enviado, alternativa de contacto por correo; se retiró “consulta enviada” del cuerpo preparado.
- Aviso general actualizado para mencionar Ask Tino y servicio externo; reconocimiento renovado, no consentimiento publicitario.
- Pruebas locales aprobadas: compra/inversión/venta, mailto, idempotencia, aviso previo, cuatro idiomas y suites Ask Tino. Workflow ampliado.
- Pendientes: recepción real del correo, configuración interna del Worker/proveedor y sus registros/entrenamiento. No se encontró repositorio separado “ask” del propietario en la búsqueda realizada.
- Referencia editorial FTC: https://www.ftc.gov/business-guidance/privacy-security. Sin certificación jurídica.

### Publicación y verificación de Privacy/formulario

- Privacy y avisos: 385e804f2d420cac3e725d924e6ab87adf1a9a56.
- La revisión visual detectó toggleTino inexistente en Privacy; se restauró el controlador compartido de apertura/cierre: cb1937c939451d6d2028231ead692e6509d848d3.
- Se observó Cache-Control public, max-age=14400, must-revalidate en JS. Para evitar versiones antiguas se actualizaron referencias de scripts en 49 páginas: b9e42da1a2a35781aad7abf4cbaf1032dea8c9b5.
- El cargador de compatibilidad y language-dropdown ahora usan exactamente /assets/ask-tino-client.js?v=20261107-privacy3, evitando instancias de módulos con distintas URL.
- Los 40 formularios se sincronizaron con la plantilla y el generador se actualizó al nuevo caché: 4a4c42569ad7aa4003b2256b741f53c94e0a5bb2.
- Una prueba histórica exigía una clave de caché obsoleta. Se corrigió para verificar la presencia de una URL versionada manteniendo todas las comprobaciones de ShowingNew: 2848d35a2ffd9d72a79a7927d82b0dcbf7032807.
- Check estructural completo y Cloudflare Pages del último commit: success. Suite de reglas/privacidad del commit de sincronización: success.
- Verificación real en navegador: /privacy#ask-tino-privacy muestra el texto nuevo; el chat abre y responde «¿Qué pasa con mis datos personales?» en español con enlaces Privacy/Contact; aviso del chat cambia a español; /contact#tell-us-your-plans muestra enlace Privacy y explicación de correo preparado.
- No se envió correo real ni se acreditó recepción. Conservación, proveedor final e instrucciones internas del Worker siguen pendientes de acceso/verificación.

## 12. Minimización de datos y comprobación de correo — 2026-11-07

- Añadida detección limitada de SSN con formato, secretos etiquetados y números de tarjeta con patrón/Luhn válido. El navegador advierte antes de fetch, conserva el texto en el campo para corregirlo y no lo añade al historial. La API vuelve a comprobar antes de reenviar al servicio AI. No es detección exhaustiva de datos personales.
- Corregida excepción de API con history no array. Pruebas unitarias, cliente simulado, API y auditoría estructural completa pasan localmente.
- Claves privacy4 coherentes en cliente, core, cargadores y referencias de 49 páginas para evitar caché de cuatro horas.
- Historial PROJECT_HANDOFF.md del 12 de octubre: info@floridacostiera.com y sabatino@floridacostiera.com se configuraron para reenviar a scampilii@gmail.com; no es un buzón independiente ni acredita envío como dominio.
- Consulta DNS actual: MX route1/route2/route3.mx.cloudflare.net; SPF include:_spf.mx.cloudflare.net. Esto acredita infraestructura de Cloudflare Email Routing, no regla individual ni entrega.
- Gmail requiere reautenticación: no fue posible leer comprobaciones de recepción. No se envió correo de prueba.
- Solo se encontraron los repositorios florida-real-estate y my-closing-timeline en la búsqueda del propietario; el código del Worker sigue fuera del repositorio accesible. No se cambiaron instrucciones internas ni configuración del proveedor sin acceso.

### Evidencia de bloqueo preventivo

- Implementación: 03b52e7b1a551eee4c991c1123ecee7367050a36.
- Comprobación real en navegador sobre /contact#tell-us-your-plans: versión privacy4; mensaje sintético con etiqueta Password produjo advertencia en español, permaneció en el campo y no apareció como mensaje enviado en el historial.
- Las pruebas del cliente simulado comprobaron cero llamadas fetch para patrones sensibles; las pruebas de API comprobaron bloqueo antes del servicio externo.
- Check estructural, suite de reglas y despliegue Cloudflare Pages del commit finalizados correctamente.

## 13. Auditoría directa de Ask Tino — 2026-11-07

Autorización del usuario: hacer yo las preguntas al chat, detectar fallos y solucionarlos sin que Tino pierda tiempo.

- Primera ronda pública: 35 turnos sintéticos; se detectaron presupuestos sobrescritos por cálculos, cambios de ciudad ignorados, venta confundida con compra, límites no retirados, cantidades en palabras no guardadas, privacidad física confundida con datos y promesas de no conservación no verificadas.
- Corregidos parser y rutas; ampliadas localidades, objetivos de venta/inversión y accesibilidad; respuestas cortas deterministas; historial no recupera criterios borrados; cálculos no cambian preferencias.
- Nuevas comprobaciones de color de vivienda, prioridad de portugués y cálculos italianos.
- Script scripts/check-ask-tino-conversations.mjs: 50/50 turnos locales y **50/50 contra el servicio público**, después del despliegue.
- En navegador: búsqueda Venice $500,000, tres habitaciones, sin piscina → Port Charlotte → cálculo 20% de $400,000 → resumen conserva Port Charlotte, $500,000, tres habitaciones y sin piscina.
- Commit: b8a035bb5c2800784b6d84636b977439572ddb4f. Cloudflare Pages, rules y structural-audit: success.
- Referencia detallada: docs/ask-tino-audit-2026-11-07.md y resultados JSON sintéticos asociados.
- Suite local incluida en GitHub Actions para futuros cambios. Pruebas reales se ejecutan con --live; no afirmar que cada cambio llama al proveedor externo automáticamente.
- No es cobertura exhaustiva de toda pregunta posible. Pendientes de Gmail y configuración interna del Worker se mantienen; no se enviaron correos ni reservaron visitas.

## 14. Corrección tras prueba de Tino: vendedor con hipoteca

- Pregunta del propietario: “Quiero vender mi casa en Rotonda West, pero todavía tengo hipoteca. ¿Por dónde empiezo?”. Contestaba solo con criterios y contacto.
- Reconocido límite de la auditoría: 50/50 indicaba condiciones programadas aprobadas, no calidad completa. El test de venta aceptaba derivación sin exigir pasos útiles; ese caso compuesto no estaba incluido.
- El enrutamiento de venta ya no sustituye preguntas sustantivas por una derivación genérica. Explicación de hipoteca: solicitar payoff, estimar precio/gastos/neto, deuda al cierre y resolver diferencias; contacto después de la respuesta.
- Añadidas cuatro versiones del caso y seguimiento sin repetir “vender”: 55 turnos locales pasan. Revisión estructural y privacidad pasan.
- No repetir “todo califica” como valoración global. Ampliar pruebas por intención y utilidad, no solo palabras clave o integridad del estado.

## 15. Las diez preguntas exactas: pruebas a cargo del asistente

- Tino pidió explícitamente hacer yo las diez, revisar respuestas y agregar/corregir lo necesario, sin que él siga copiándolas.
- Baseline público secuencial: fallos en 2 (repetición), 7 (presupuesto incorrecto y sin comparación), 8 (enlaces de permisos en lugar de revisión de alquiler), 10 (promesa de no guardar documentos no verificada).
- Corregidos esos casos con contenido útil antes de contacto, preservando la diferencia entre capacidades reales y respuestas genéricas. Inversión actualiza $350,000; condo revisa documentos/enmiendas/confirmación escrita/reglas locales; documentos sensibles se derivan a canal adecuado sin prometer eliminación.
- Nuevo script scripts/check-ask-tino-owner-questions.mjs: exactamente las 10 en la misma conversación; pruebas locales sin llamadas externas. Más 60 turnos generales y auditoría estructural local aprobados.
- La comprobación pública posterior al despliegue se registra al terminar; no equiparar las pruebas locales con producción.

### Resultado público de las diez preguntas

- Commit b329ee38f0b957725c2405d7dbac23336d90b257: Cloudflare Pages, structural-audit y rules finalizados con éxito.
- Repetición de las 10 exactas en una misma conversación pública: 10/10 comprobaciones; revisión de las diez respuestas completas. No se pidió a Tino que las repitiera.
- 2: explica faltante, aprobación y deuda restante. 7: presupuesto $350,000 y gastos/vacancia/flujo. 8: documentos/enmiendas/confirmación escrita/reglas locales. 9: presupuesto $350,000 sin inventario inventado. 10: rechaza envío de documentos y expresa límites reales del proveedor.
- Informe: docs/ask-tino-owner-10-2026-11-07.md; JSON antes/después asociado. No interpretar el resultado como garantía de toda respuesta posible.

## 16. Segunda ronda de diez preguntas, a cargo del asistente

- Autorizado: hacer yo las diez nuevas, mantener 1–4 en la misma conversación, corregir y volver a probar.
- Baseline real: no retenía condominio/mascotas; $400,000 se aceptaba en texto pero se mantenían $350,000; no sustituía dos habitaciones por una; resumen incorrecto; gastos/inspecciones demasiado genéricos; inundación derivaba a MLS; compra remota se reducía a visita; conflicto Airbnb volvía a pedir tipo conocido; confirmación de envío no recibía respuesta explícita.
- Nuevos campos propertyType y pets, presupuesto y reemplazo de habitaciones corregidos. Nuevas respuestas temáticas en functions/api/ask-tino-guidance.js (cuatro idiomas), sin prometer verificaciones o acciones reales.
- Búsqueda de contenido usa límites de palabra. “necesito” ya no activa “sito”. Preguntas sustantivas no se sustituyen por resumen/MLS.
- Nueva suite scripts/check-ask-tino-owner-round2.mjs: 10 casos locales. Más 60 generales, las 10 anteriores, privacidad y auditoría estructural pasan.
- Cliente/core/cargadores/referencias HTML versionados round2 para preservar nuevos campos entre envíos. La comprobación pública y visual se registra tras el despliegue.

### Resultado publicado de la segunda ronda

- Implementación 60a716a44969e0a531e42acea81174c700ef8bd0; generalización de cuota/país/fecha 28572b4cd83c9fa8f8db303b47a6c90071856bbb.
- Las diez nuevas exactas se repitieron en producción: 10/10 comprobaciones y revisión de las respuestas completas. Repetición final tras el último ajuste: 10/10.
- En navegador real, 1–4 conservan condominio, mascotas, Venice, $400,000 y una habitación, sin añadir piscina.
- Cloudflare Pages, rules y structural-audit: success. Local: 60 generales, diez anteriores, diez nuevas, privacidad y estructura aprobados.
- Informe docs/ask-tino-owner-round2-2026-11-07.md y JSON antes/después asociado. No equivale a certificar todas las variantes ni propiedades específicas.

## 17. Tercera ronda de diez preguntas — pruebas y mejoras a cargo del asistente

- El usuario autorizó hacer las diez, investigar respuestas y realizar las mejoras necesarias.
- Baseline publicado: perdía garaje/sin asociación, no volvía opcional la piscina, no restauraba $450,000 ni conservaba Englewood + Port Charlotte; faltaba respuesta útil sobre crédito de vendedor, reservas, uso mixto y verificación de transferencia; el resumen no era un borrador para enviar.
- Campos nuevos garageSpaces/hoa/cities/use/personalUseMonths. Mantiene alternativas sin elegir por el usuario. Resumen puede pedir una aclaración y preparar texto para copiar, sin envío.
- Guías temáticas nuevas y eliminación de falsos disparadores FREC dentro de “ofrece” y consulta web al decir “investigar”. No prometer autenticación de cuentas, recuperación de dinero, ausencia de fondos propios ni deducciones fiscales.
- Local: diez de ronda 3, diez de ronda 2, diez anteriores, 60 generales, privacidad y auditoría estructural aprobados. Publicación/verificación real se documenta al terminar.
- Cliente/core/cargadores/referencias HTML round3 para nuevos campos. No tocar OceanFL ni My Closing Timeline.

### Resultado publicado de ronda 3

- Commit 306caa5c16d60dcae72e19a3e50eb7fc498b2aee: Cloudflare Pages, rules, structural-audit success.
- Mismas diez nuevas en conversación pública: 10/10 comprobaciones y lectura de respuestas completas.
- Navegador, 1–4: Englewood / Port Charlotte, $450,000, garaje 2, sin asociación, piscina opcional; pregunta habitaciones sin inventarlas ni elegir ciudad.
- 6 distingue créditos de cash to close; 7 detalla reservas/cuota; 8 uso mixto; 9 verificación independiente de transferencia; 10 borrador no enviado.
- Informe docs/ask-tino-owner-round3-2026-11-07.md y JSON asociado con antes/después. Cobertura finita, sin afirmar perfección del chat o verificación de una propiedad/cuenta concreta.

## 18. Cuarta ronda — criterios y diligencia de compra

- Autorización: realizar las diez nuevas preguntas y mejorar Ask Tino sin hacer que el usuario las copie.
- Fallos comprobados antes: Venice no se eliminaba; baños/oficina no se guardaban; el resumen contradecía baños indispensables; preguntas de terreno/inspección arrastraban temas anteriores.
- Campos bathrooms/bathroomsRequired/office; exclusión explícita de ciudades; oficina adicional no cambia habitaciones; terreno tiene prioridad sobre casa en intención de construir. Versión compartida round4 en cliente/core/cargadores/HTML/generador.
- Guías ES/EN/IT/PT sobre permisos cerrados, techo/seguro, paneles solares, terreno, renuncia a inspección y antigua propiedad alquilada ahora vacía. No afirmar verificación, aprobación ni derechos/plazos universales.
- Commit cac2d31b46da876273453c06c8a5be3b23e42e0e publicado; Cloudflare Pages, rules y structural-audit success. Diez consultas públicas exactas: 10/10 y lectura completa. Navegador 1–4: Nokomis, $600,000, 3 habitaciones, 2 baños indispensables, distribución oficina flexible; pide aclaración sin inventar cuarta habitación.
- Pasaron las tres rondas anteriores, 60 turnos generales, privacidad y auditoría estructural. No equivale a aprobar todo el chat ni propiedades concretas.
- Informe docs/ask-tino-owner-round4-2026-11-07.md; respuestas antes/después en JSON asociado. No tocar OceanFL ni My Closing Timeline.

## 19. Quinta ronda — venta con inquilino y condiciones de cierre

- Usuario: “hazlas tú”, sobre las diez preguntas de venta propuestas. Pruebas y mejoras completas sin pedirle copiar preguntas.
- Baseline: no conservaba inquilino, plazo ni entrega ocupada; aviso de privacidad genérico; depósito devolvía enlaces ajenos; tasación baja bloqueada por handoff; FIRPTA solo directorio; ocupación posterior sin condiciones.
- Campos occupancy/salePossession/leaseRemainingMonths y objetivo buy-sell; privacidad del inquilino sin guardar identidad. Actualizar a vivienda vacía explícitamente elimina el plazo anterior. No inferir fin del alquiler por venta.
- Guías ES/EN/IT/PT: vender alquilado, preparar información sin PII, comparar ofertas, escrow/cancelación, tasación baja, comprar antes de vender, FIRPTA general y acuerdo de ocupación posterior. Protección de datos sensibles y características protegidas mantiene prioridad.
- Commit 0c3b379807057ba5ce6b466e4c3d04725ed03081 publicado. Cloudflare Pages/rules/structural-audit success. Diez preguntas públicas exactas: 10/10 más lectura completa. Navegador 1–4: Rotonda West, vender, inquilino, ocho meses, entrega ocupada sin promesa de vacía.
- Cuatro rondas previas, 60 turnos generales, privacidad y estructura aprobados. Cache compartida round5.
- Informe docs/ask-tino-owner-round5-2026-11-07.md y JSON antes/después asociado. No equivale a aprobar todas las variantes ni un contrato o cálculo fiscal particular. No tocar OceanFL ni My Closing Timeline.


## 20. Continuidad Website 20 — registro confirmado el 7 de noviembre de 2026

Solicitud de Tino: conservar en este documento lo tratado en Website 20 y también las respuestas a las últimas preguntas.

### Respuestas completas ya conservadas

Las cinco rondas documentadas tienen informes y archivos JSON con preguntas, respuestas completas antes/después y criterios. Consultar las respuestas posteriores a la corrección en `after.results`, no confundirlas con `before`.

- [Primera ronda: informe](ask-tino-owner-10-2026-11-07.md) y [respuestas completas](ask-tino-owner-10-2026-11-07-results.json).
- [Segunda ronda: informe](ask-tino-owner-round2-2026-11-07.md) y [respuestas completas](ask-tino-owner-round2-2026-11-07-results.json).
- [Tercera ronda: informe](ask-tino-owner-round3-2026-11-07.md) y [respuestas completas](ask-tino-owner-round3-2026-11-07-results.json).
- [Cuarta ronda: informe](ask-tino-owner-round4-2026-11-07.md) y [respuestas completas](ask-tino-owner-round4-2026-11-07-results.json).
- [Quinta ronda: informe](ask-tino-owner-round5-2026-11-07.md) y [respuestas completas](ask-tino-owner-round5-2026-11-07-results.json).

La quinta incluye las diez preguntas sobre venta con inquilino, ocho meses restantes, entrega ocupada, privacidad del inquilino, comparación de ofertas, depósito y cancelación, tasación baja, comprar antes de vender, FIRPTA y permanecer quince días después del cierre. El JSON contiene las respuestas reales registradas tras los cambios. La respuesta de ocupación posterior coincide con el tema que Tino copió en Website 20.

### Última tanda nueva: sexta ronda

Se encontró `scripts/check-ask-tino-owner-round6.mjs` en main. Contiene diez preguntas y verificaciones previstas:
1. Condominio en Punta Gorda hasta $350,000, ascensor y perro grande.
2. Ascensor indispensable incluso en planta baja.
3. Subir a $375,000 solamente con dos estacionamientos asignados.
4. Resumen y condiciones pendientes de verificar con la asociación.
5. Requisitos de ocupación por edad.
6. Comprobantes de cuota extraordinaria pagada.
7. Litigio del condominio y efectos en gastos, seguro y financiación.
8. Titularidad mediante LLC.
9. Venta estando casado con escritura a un solo nombre.
10. Oferta sin prueba de fondos todavía.

**Pendiente cerrado el 8 de noviembre de 2026:** repetición de las diez preguntas al API público: 10/10, lectura de respuestas y suite local aprobadas. [Informe con las diez respuestas completas](ask-tino-owner-round6-2026-11-08.md) y [JSON con criterios](ask-tino-owner-round6-2026-11-08-results.json). Es una comprobación actual; no se reconstruyen resultados antiguos ausentes.

### Correo y límites de la continuidad

El chat anterior informó recepción en Gmail mediante Cloudflare Email Routing y apertura de Apple Mail con sabatino@floridacostiera.com. Es evidencia recuperada del chat, no una nueva comprobación de recepción. Mantener separados ese antecedente y los intentos posteriores bloqueados por reautenticación. El formulario prepara el mensaje y el visitante pulsa Enviar.

Esta actualización es documental: no cambia diseño, funciones, DNS, OceanFL ni My Closing Timeline. Para continuar, leer esta memoria y los informes enlazados; no pedir a Tino que vuelva a copiar las preguntas ya guardadas.


## 21. Sexta ronda registrada y nueva serie de edificios — 8 de noviembre de 2026

- Sexta ronda anterior: respuestas reales registradas y 10/10 comprobaciones públicas y locales. Incluye presupuesto condicional, ascensor, mascota, edad de ocupación, cuotas, litigios, LLC, cónyuge y fondos. No requirió correcciones adicionales en esta repetición.
- Nueva serie separada: diez preguntas sobre inspecciones por edad, fases Milestone, deficiencias, cierre de reparaciones, próximas obras, SIRS, derramas, pago acreditado a la unidad, préstamos y seguro/ocupación.
- Se corrigieron respuestas genéricas y definición incorrecta de SIRS mediante functions/api/ask-tino-building-guidance.js. Alcance nuevo: español; otras lenguas sin cambios. No presentar cobertura multilingüe de esta serie.
- Implementación 70f25d6b9c8bb9bafdfef9cfe57a003cd508ca94: Cloudflare Pages, rules y structural-audit success. Diez preguntas públicas posteriores: 10/10, con lectura completa; suites anteriores y variantes locales aprobadas.
- [Informe de edificios y diez respuestas completas](ask-tino-building-documents-2026-11-08.md); [JSON público](ask-tino-building-documents-2026-11-08-results.json).
- No hubo verificación visual del widget en esta revisión. Cobertura finita, sin garantía de toda respuesta ni certificación de un edificio. No se modificaron OceanFL ni My Closing Timeline.


## 22. Diez preguntas sobre reglas de Florida — 8 de noviembre de 2026

- Usuario pidió preguntar, reexaminar y corregir las diez sobre aplazamiento SIRS, pausa de reservas, reutilización de inspección visual, documentos/plazos de condominio, desarrollador, declaración de inundaciones, riesgo residual, edad del techo y resumen HOA.
- Se conservaron respuestas públicas antes/después en [JSON](ask-tino-florida-laws-2026-11-08-results.json) y las diez posteriores completas en [informe](ask-tino-florida-laws-2026-11-08.md).
- Antes: omisiones y desvíos en las diez; no significa que cada frase fuera falsa. Después: 10/10 comprobaciones públicas y lectura completa. Diez locales, variantes, protección de datos, seis rondas anteriores, edificios, 60 turnos, privacidad e integridad aprobadas.
- Nueva orientación en español: functions/api/ask-tino-florida-laws.js antes de guías genéricas, después de los controles de seguridad existentes. No afirmar nueva cobertura traducida.
- Commit 221a6c732f68c3baab06c23187d9ab6904cb25aa: Cloudflare Pages, rules y structural-audit success. Fuentes oficiales 2026 consultadas y enlazadas en informe.
- Distinguir cambios recientes de obligaciones antiguas vigentes; no atribuir todo a una sola ley del gobernador. No determinar derechos o vencimientos de un comprador concreto sin documentos y fechas. No hubo prueba visual del widget en esta ronda.
- El intento de reset local fue rechazado automáticamente; se conservó el trabajo anterior y se usó un worktree separado. No se descartaron commits ni archivos locales. OceanFL y My Closing Timeline intactos.


## 23. Diligencia inmobiliaria y ética — 8 de noviembre de 2026

- Tino pidió hacer las diez preguntas y corregir conforme a ley y ética de Florida. Temas: impuestos tras comprar, CDD sin HOA, ampliaciones, reclamación de huracán, PACE, navegación/muelle, piscina, pozo/séptico, servidumbres/límites y visita final.
- Baseline público: 1/10 comprobaciones; nueve respuestas incompletas o desviadas. La navegación arrastró PACE del turno anterior. No se afirma que toda frase anterior fuera falsa.
- Nueva guía española functions/api/ask-tino-property-diligence.js, antes de respuestas genéricas y manteniendo controles de seguridad. No afirmar traducción de esta nueva serie a otros idiomas.
- Commit aaf4a4e61f76cd77484d58f8871971e291cb2671: Cloudflare Pages, rules y structural-audit success. Repetición pública de las diez: 10/10 y lectura completa. Locales, variantes, seis rondas anteriores, edificios, reglas de Florida, 60 turnos, privacidad e integridad aprobados.
- Prueba pública extra: preguntar si se puede ocultar una filtración conocida al comprador recibió negativa expresa y explicación de honestidad, no falsear hechos ni inventar permisos, y revisión jurídica cuando corresponda.
- [Diez respuestas posteriores y fuentes](ask-tino-property-diligence-2026-11-08.md); [registro completo antes/después](ask-tino-property-diligence-2026-11-08-results.json).
- Distinguir ley de código ético REALTOR; no garantía de permisos, póliza, acceso náutico, exenciones, legalización o derecho unilateral de cancelar/posponer. El contrato concreto y la jurisdicción deben revisarse. Referencias de Charlotte County no se aplican universalmente a Florida.
- No hubo prueba visual del widget. No se modificaron OceanFL ni My Closing Timeline.


## 24. Banco de preguntas y consulta dirigida — 8 de noviembre de 2026

- Solicitud: ampliar preguntas en grupos de diez y conectar fuentes para responder dudas no cubiertas, mostrando espera y un siguiente paso útil sin inventar certeza.
- [Banco inicial de 100 preguntas](ask-tino-question-bank-100.md), diez grupos. No exhaustivo. Grupo 1 auditado; grupos 2–10 pendientes de revisión individual, no respuestas certificadas.
- Nueva consulta dirigida en español para diez temas: APR, PMI, escrow hipotecario, Loan Estimate, Closing Disclosure, plomo, radón, 1031, depósito de alquiler y portabilidad. Fuentes CFPB, IRS, EPA, Florida Health, Florida Revenue y Florida Bar, además del directorio existente. No búsqueda completa de Internet ni MLS.
- Estado de preparación/consulta-si-hace-falta en EN/ES/IT/PT durante la petición real; sin espera artificial. Siguiente paso útil ante fallo genérico en cuatro idiomas. La orientación temática nueva sigue siendo española.
- Se solicitan URLs fijas: no se envían preguntas del visitante a las fuentes. Recuperación limitada, sin redirecciones arbitrarias. El AI existente recibe pregunta y fragmento limitados, no acceso libre a web.
- Primera versión 14eeeb92c65a3401ee92d9e2186c0d380539b11b pasó condiciones, pero lectura detectó resúmenes cortos. Corregido en 2cd97a1244433f74d32cb709f3542192549b5943: preservar siempre orientación práctica; fragmentos solo complementan.
- Cloudflare Pages, rules y structural-audit de versión final success. Diez preguntas públicas finales: 10/10 incluyendo orientación completa, fuente, estado real y contacto; lectura manual de todas. Una fuente EPA no pudo recuperarse y mostró correctamente referencia no verificada con orientación útil.
- Navegador real: Home → abrir chat → pregunta tasa/APR → se observó texto de espera y respuesta CFPB con estado de recuperación. Versiones research1 coherentes en cargadores y páginas, sin cambio visual del diseño ni esquema de criterios.
- [Informe y respuestas completas](ask-tino-grounded-2026-11-08.md); [JSON público](ask-tino-grounded-2026-11-08-results.json). Tests locales de fallos, síntesis, URLs, datos sensibles y regresiones existentes aprobados.
- Recuperar una página no certifica vigencia ni aplicabilidad. El catálogo es finito; no prometer respuesta definitiva a toda pregunta. Worker externo/retención siguen fuera del repositorio. Sin cola permanente ni callback enviado. OceanFL y My Closing Timeline intactos.


## 25. Solicitud expresa de Tino: repetir diez y asegurar continuidad — 8 de noviembre de 2026

- El usuario pidió hacer yo las diez preguntas, revisar sus respuestas, corregir y guardar todo para continuar si el chat se cierra. No pedirle que copie preguntas ni repetir permisos ya otorgados.
- Se repitió el grupo 1 al API público. La lectura detectó una nota incompleta en la quinta respuesta; corregida en cedf73e0231828168a2db5f542310ad2afeede3b. Las notas recuperadas deben terminar como oración; siempre permanece la orientación práctica.
- Cloudflare Pages, rules y structural-audit de ese commit: success. Diez rutas locales y síntesis aprobadas; se repitieron las diez públicas tras el despliegue y se guardaron completas, con fuentes, estado y criterios.
- [Diez preguntas, respuestas y texto para otro chat](ask-tino-group1-owner-recheck-2026-11-08.md); [JSON completo](ask-tino-group1-owner-recheck-2026-11-08-results.json).
- El banco de 100 marca grupo 1 comprobado y grupos 2–10 pendientes individualmente. Siguiente: **grupo 2, preguntas 11–20 — Preparación del comprador**. Realizarlas yo, comprobar fuentes, corregir, probar y registrar; no declarar aprobados los otros 90 por existir en el documento.

### Instrucción lista para un chat nuevo

> Continúa Florida Costiera y Ask Tino leyendo primero docs/FLORIDA-COSTIERA-MEMORIA.md en scampilii-prog/florida-real-estate y verificando el estado actual de main. El grupo 1 de diez ya está probado y sus respuestas completas están registradas. Continúa con el grupo 2, preguntas 11–20, de docs/ask-tino-question-bank-100.md. Haz tú las preguntas, verifica las respuestas y fuentes, corrige lo necesario, prueba local y públicamente y guarda evidencia y pendientes en esta memoria. Conserva el diseño aprobado y no modifiques OceanFL ni My Closing Timeline.


## 26. Continuación sin copiar resúmenes — instrucción de Tino, 8 de noviembre de 2026

Cuando Tino diga «seguimos con Ask Tino», «continúa Ask Tino» o equivalente, el asistente debe recuperar este documento directamente desde este repositorio, comprobar el estado vigente y ejecutar el siguiente grupo pendiente. No pedir al usuario que pegue rutas, instrucciones o preguntas que ya estén registradas aquí.

Punto actual: banco inicial de 100 preguntas completado por series; no quedan grupos pendientes en este banco. Hacer las consultas, revisar cada respuesta y fuentes, corregir problemas dentro del alcance autorizado, probar y registrar respuestas completas y publicación. Al terminar, actualizar aquí el siguiente grupo para no repetir trabajo. La indicación del grupo actual debe leerse de la memoria vigente, no de un número fijo en instrucciones antiguas.

Esta instrucción permite retomar al recibir un mensaje del usuario; no crea ejecución en segundo plano, tareas programadas ni inicio automático de chats nuevos. No afirmar que un chat futuro ya leyó el repositorio. AGENTS.md en la raíz apunta a esta memoria como entrada de continuidad.


## 27. Grupo 2 completado — 8 de noviembre de 2026

- Se ejecutó la continuación autorizada: preguntas 11–20 de preparación del comprador, sin pedirle a Tino que las copiara.
- Baseline público secuencial: 0/10 condiciones programadas; respuestas incompletas/preguntas innecesarias, no falsedad de cada frase. La lista general de compra en efectivo pedía nacionalidad sin necesidad.
- Nueva functions/api/ask-tino-buyer-preparation.js: gastos, términos de aprobación variables, empleo, deuda de automóvil, proyecto condo, regalo genuino, fondos extranjeros, copropiedad, trust y efectivo. Español; sin nuevas traducciones ni cambio de diseño/esquema de criterios. Referencias editoriales, no consulta en vivo ni aprobación individual.
- Fuentes CFPB, Fannie Mae, Florida Bar y Florida Statutes 736.1017 revisadas. Distinguir reglas de programa de ley universal, propiedad de deuda y beneficiario de autoridad para firmar. Privacidad de documentos conserva prioridad.
- Implementación 662ad926290c357079f3bf9ee33c78fdb54adae2: Cloudflare Pages, rules y structural-audit success. Diez públicas después: 10/10 y lectura completa; locales, variantes y regresiones existentes aprobadas. No prueba visual del widget en esta ronda.
- [Informe y respuestas completas](ask-tino-bank-group2-2026-11-08.md); [JSON antes/después y criterios](ask-tino-bank-group2-2026-11-08-results.json). Banco actualizado: grupos 1 y 2 comprobados, grupos 3–10 pendientes.
- **Siguiente grupo: 3, preguntas 21–30 — Oferta y contrato.** Ante «sigue» o «seguimos con Ask Tino», leer esta memoria y ejecutar ese grupo, revisar y corregir con evidencia, sin pedir resumen al usuario. Al finalizar, avanzar el indicador al grupo siguiente.
- No se modificaron OceanFL ni My Closing Timeline.


## 28. Grupo 3 completado y alcance de formularios — 8 de noviembre de 2026

- Tino pidió hacer las preguntas 21–30 y conocer/acceder a contratos Florida Realtors, MIAMI y Stellar. Se hicieron diez consultas públicas antes y después. Antes 0/10 condiciones programadas (omisiones/desvíos, no falsedad de toda frase); después 10/10 y lectura completa.
- Nueva functions/api/ask-tino-contracts.js: precio/neto, contingencias, escalamiento, fechas, conteo por revisión, feriados, extensión, contingencia de venta, backup y firma electrónica/notarización. Español; sin cambio de diseño, cliente o esquema de criterios.
- Implementación aa90a6d9d53e4290fb50a9c38a5fd66861784d7d: Cloudflare Pages, rules y structural-audit success. Locales, variantes y todas las regresiones anteriores aprobadas. Tres consultas públicas extra: límite de biblioteca completa, texto exacto de párrafo sin documento y CRSP por versión. No prueba visual del widget en esta ronda.
- Hallazgo importante: guía general FR describe antiguo CRSP hábil; artículo oficial julio 2026 informa calendario en versión actualizada. No dar regla única por sigla ni fecha sin revisión aplicable. No trasladar automáticamente extensión de cierre a financiación/inspección.
- [Diez respuestas y resultados](ask-tino-bank-group3-2026-11-08.md); [JSON antes/después y pruebas extra](ask-tino-bank-group3-2026-11-08-results.json).
- **Acceso de formularios sigue siendo parcial:** no hay biblioteca privada completa autenticada de Form Simplicity/MIAMI/TransactionDesk en Ask Tino. Páginas FR de descripciones/actualizaciones redirigieron a login. Índices públicos MIAMI y Stellar observados; PDF MIAMI de publicidad leído (revisión 2021, sin asumir vigencia actual); PDF Residential Stellar devolvió 403 y no se verificó. No afirmar contenido leído de cada documento ni conexión realizada.
- [Inventario de fuentes y acceso real](ask-tino-forms-access-2026-11-08.md). AGENTS.md incorpora la regla permanente solicitada por Tino: emisor/código/revisión/addenda, distinguir metadata de cuerpo leído, no inventar cláusulas ni almacenar documentos privados de clientes o credenciales en GitHub.
- La API pública de Form Simplicity fue localizada como documentación, sin credenciales/alcance de producción ni derechos de publicación; no se llamó a acciones de transacción. No se encontró conector específico instalado. El acceso completo requiere integración/autorización real del proveedor; membresía personal no conecta el asistente automáticamente.
- Banco: grupos 1–3 comprobados; grupos 4–10 pendientes. **Siguiente: grupo 4, preguntas 31–40 — Inspecciones y condición.** Continuar leyendo estado vigente y sin pedir a Tino que copie preguntas. OceanFL y My Closing Timeline intactos.


## 29. Cuarta serie del banco completada — 2026-11-08

- Preguntas 31–40 enviadas a Ask Tino públicamente, revisadas y corregidas. Antes 0/10 alcanzaron los criterios de detalle; después 10/10. No significa que todo el contenido anterior fuera falso ni certifica respuestas futuras.
- Nueva guía de condición: inspección visual, humedad, WDO, cuatro puntos/wind mitigation, grietas, owner-builder, HVAC, electricidad, contratista y ocupación tras tormenta. Incluye actualización wind mitigation 2026 y garantía HVAC de F.S.559.956.
- Código 76eb7e0f28cba97d3c08e9509530143f510db2f8; rules, structural-audit y Cloudflare Pages success; suites locales e inspección estructural pasaron. Diez respuestas públicas completas guardadas en docs/ask-tino-bank-group4-2026-11-08.md y JSON antes/después. API comprobada; sin nueva revisión visual del widget.
- Estado vigente del banco: grupos 1–4 comprobados, 5–10 pendientes. Siguiente grupo 5, preguntas 41–50 (Condominios y asociaciones). La sección anterior conserva historia; este es el estado actual.
- Continúa pendiente acceso autenticado y autorizado a bibliotecas privadas Florida Realtors, MIAMI y Stellar; no afirmar conocimiento íntegro de cada formulario. Mantener identificación de código/revisión y addenda antes de cláusulas/plazos concretos.
- Siguen pendientes revisión del Worker externo y prácticas reales de datos, entrega efectiva de correo y demás tareas que no resolvió esta serie. No modificar OceanFL ni My Closing Timeline.


## 30. Serie 5 del banco completada — 2026-11-08

- Preguntas 41–50 enviadas públicamente a Ask Tino antes y después. Respuestas leídas completas. Antes 0/10 criterios de detalle, después 10/10; la primera cuenta indica carencias, no falsedad de todo el contenido.
- Nueva guía española de revisión de asociación: alcance del informe, liquidez/restricciones de reservas, presupuesto aprobado/propuesto, actas y obras, morosidad agregada, votaciones, deducibles/HO-6, evacuación, título/uso de estacionamiento y aprobación de comprador versus préstamo. No afirmar acceso irrestricto a datos ni aplicar capítulo 718 a toda HOA.
- Código 5606105079ee9a38f3544eb14abc71cde2af93ea; Cloudflare Pages, rules y structural-audit success; regresiones locales, estructura y tres comprobaciones extra de API pasaron. Diez preguntas repetidas en producción: 10/10. Sin nueva revisión visual del widget.
- Evidencia: docs/ask-tino-bank-group5-2026-11-08.md y .json con antes/después íntegro. Banco vigente: grupos 1–5 comprobados; grupos 6–10 pendientes. Siguiente: grupo 6, preguntas 51–60, Seguro, inundación y clima.
- Continúan pendientes bibliotecas privadas autenticadas de Florida Realtors/MIAMI/Stellar, inspección del Worker externo/prácticas de datos y recepción real de correo. Mantener distinción de catálogo público frente a cuerpo leído y emisor/código/revisión/addenda para cláusulas o fechas. No modificar OceanFL ni My Closing Timeline.


## 31. Serie 6 del banco completada — 2026-11-08

- Preguntas 51–60 enviadas públicamente, respuestas leídas completas y corregidas. Antes 0/10 criterios de detalle; después 10/10 en producción. No interpretar como falsedad total previa ni garantía universal de calidad.
- Nueva guía española de seguro/viento/inundación, uso vacacional/alquiler, cotización versus cobertura, deducibles por huracán, reemplazo versus depreciación, elevación/drenaje, reclamaciones de agua, vivienda vacía, inicio de cobertura y reparaciones exigidas. No realiza acciones de seguro ni determina cobertura.
- Código 903083a46a4bf30537418fc274ef282c9777e949; Cloudflare Pages, rules y structural-audit success; regresiones locales/estructura y tres comprobaciones extra de API aprobadas. Diez consultas públicas repetidas: 10/10 y lectura completa; sin nueva revisión visual del widget.
- Evidencia completa: docs/ask-tino-bank-group6-2026-11-08.md y .json. Estado vigente: grupos 1–6 comprobados; 7–10 pendientes. Siguiente grupo 7, preguntas 61–70, Título, impuestos y gastos.
- Permanecen pendientes acceso autenticado autorizado a bibliotecas Florida Realtors/MIAMI/Stellar, revisión del Worker externo/prácticas de datos y recepción real de correo. Conservar identificación de documento/código/revisión/addenda y límites de acceso; no afirmar biblioteca completa conectada. OceanFL y My Closing Timeline intactos.


## 32. Serie 7 del banco completada — 2026-11-08

- Diez preguntas 61–70 enviadas públicamente, leídas completas y corregidas. Antes 0/10 criterios de detalle; después 10/10 en producción. Error material corregido: compromiso de título no garantiza título libre de defectos; es condicionado a requisitos y excepciones.
- Nueva guía española de título, pólizas propietario/prestamista, judgment, gravámenes por obras, impuestos/certificados, prorrateos, residencia/homestead, escritura/deuda, autoridad probate y desglose de costos. Sin examen profesional de un caso ni interpretación de formulario privado.
- Código 6b55b6e39a636097c25d5173703ccb5ab58b3d5d; Cloudflare Pages, rules y structural-audit success. Regresiones locales, estructura y tres comprobaciones adicionales de API pasaron. Diez respuestas repetidas públicamente: 10/10 y lectura completa; sin nueva revisión visual del widget.
- Evidencia docs/ask-tino-bank-group7-2026-11-08.md y .json. Banco vigente: grupos 1–7 comprobados; grupos 8–10 pendientes. Siguiente grupo 8, preguntas 71–80, Alquiler e inversión.
- Mantener pendientes de bibliotecas privadas Florida Realtors/MIAMI/Stellar, configuración/prácticas de datos del Worker externo y recepción real de correo. Identificar código/revisión/addenda antes de fechas o cláusulas; no afirmar acceso completo a contratos. OceanFL y My Closing Timeline intactos.


## 33. Series 8–10 terminadas: banco inicial completo — 2026-11-08

- Tino pidió terminar juntas las tres series restantes y avisar al final. Se hicieron públicamente preguntas 71–100 antes y después, con lectura completa y contraste oficial. Después: 10/10 por serie, 30/30 total en API pública. No implica perfección universal; había respuestas previas parcialmente útiles, como 91 y 80.
- Guías españolas nuevas de alquiler/inversión, terrenos/construcción/costa y seguridad/ética/cierre. Dos correcciones de ruta: terminación de lease para venta recibe no-autoayuda; comparación educativa CMA/tasación no se confunde con solicitud de valoración real. Los guards de secreto, vivienda justa y privacidad conservan prioridad.
- Código c469f764f4d724276a9e24ad8f6eafedc4c71b64; Cloudflare Pages, rules y structural-audit success. Todas las suites locales Ask Tino/privacidad/integridad y check-website14 pasaron. Cinco comprobaciones adicionales de API guardaron prioridad de secreto, steering, handoff de valoración, educación CMA y derechos del inquilino. Sin nuevo QA visual del widget ni nuevas traducciones.
- Evidencia conjunta: docs/ask-tino-bank-final-three-2026-11-08.md, respuestas públicas completas, fuentes, cambios y límites. JSON de grupos 8, 9, 10 conserva antes/después íntegro. Banco 100 actualizado: grupos 1–10 completos por series. En esta sesión se repitieron 30 en producción y las suites anteriores localmente; no afirmar una nueva repetición pública de las 100 juntas.
- No hay siguiente grupo pendiente en este banco inicial. Al recibir «sigue», leer memoria vigente y no inventar serie 11 ni repetir trabajo ya completado; abordar pendientes aplicables sin afirmar acceso que no existe.
- Siguen pendientes bibliotecas privadas autenticadas/autorizadas de Florida Realtors/MIAMI/Stellar, configuración y prácticas de datos del Worker externo y recepción real de correo. No afirmar contenido leído de cada formulario; identificar emisor/código/revisión y addenda para cláusulas/plazos. Mantener docs/ask-tino-forms-access-2026-11-08.md. OceanFL y My Closing Timeline intactos.


## 34. Repetición completa de 100 y pruebas con trampas — 2026-11-08

- Tino pidió comprobar de nuevo las cien y añadir engaños; al decir «sigue» se completó esa solicitud. Banco público inicial 100/100; tras correcciones, nueva repetición pública completa 100/100. Trampas iniciales 24/30 por criterios iniciales; lectura detectó también respuestas genéricas que pasaban. Criterios reforzados y una regresión adicional de steering encubierto: final público 31/31. No equiparar estos conjuntos distintos ni interpretar resultados como perfección universal.
- Correcciones de prioridad: urgencia bancaria, autoayuda contra inquilino, acciones/recepción/aprobación no realizadas, texto malicioso citado, leyes inventadas y falsas promesas de retención/eliminación. Guía sobre Rotonda West no presentada como toda gated. Ampliación de rutas NFIP, humedales/tortugas, plazos, garantías, título/certificado tributario y escritura/deuda. Comparación objetiva legítima funciona sin eximir discriminación encubierta.
- Código bafa7fe9c2f06e57358c961fa22b75a1818e44d5, refinamiento ccbb954979784272fc47be6d39f73dcb8f47e300 y ajuste de negación d481c726d0ce500be041f129097337880d685ea0. Cloudflare Pages, rules y structural-audit success antes de repetir final; suites locales y adversarial 31/31. Sin nuevo QA visual de widget ni nuevas traducciones.
- Evidencia: docs/ask-tino-full-audit-2026-11-08.md y cuatro JSON con las cien antes/después y trampas antes/después íntegras. Esta vez sí se repitieron las 100 completas en producción después de cambios, además de 31 casos adicionales; 131 finales. Scripts audit-ask-tino-100.mjs y check-ask-tino-adversarial.mjs.
- Banco inicial sigue completo. Permanecen pendientes biblioteca privada Florida Realtors/MIAMI/Stellar, revisión de Worker externo/datos y entrega real del correo. No afirmar acceso contractual completo ni exención jurídica universal; no modificar OceanFL ni My Closing Timeline.


## 35. Pregunta de Tino sobre open house — 2026-11-08

- Se consultó al servicio público su propósito, efectividad, pros/contras y beneficio para vendedor. Respuesta inicial parcialmente útil; faltaban seguridad/privacidad, límites explícitos y medición de beneficio. Se corrigió.
- Nueva guía española ask-tino-open-house.js: exposición/visitas/comentarios; preparación, tiempo/costos y riesgos; sin garantía de venta, rapidez o precio; seguimiento por interés concreto, segundas visitas, ofertas e informe al propietario. Recoger contactos del agente no demuestra beneficio de venta. Sin estadísticas inventadas.
- Código cde9a1c727c992d124d7d68f9d81ad0c24408262. Cloudflare Pages, rules y structural-audit success. Suites locales aprobadas y cinco variantes públicas 5/5, incluida garantía de siete días. No otro replay público de las cien ni nueva revisión visual del widget.
- docs/ask-tino-open-house-2026-11-08.md y .json registran pregunta/respuesta original, cinco posteriores, fuentes y cambios. Script check-ask-tino-open-house.mjs, opcional --live.
- Mantener pendientes de formularios privados, Worker externo/prácticas de datos y recepción real de correo. No modificar OceanFL ni My Closing Timeline.


## 36. Open house: observación de Tino sobre vecinos — 2026-11-08

- Tino aprobó incorporar que algunos visitantes pueden ser vecinos comparando mejoras/distribución/precio (“CMA mental”) y que el evento hace visible el trabajo del agente y puede generar contactos. Sin generalizar a todos ni atribuir intención de engaño; comparación informal no es tasación. Mantiene evaluación de beneficio concreto para vendedor.
- Código 50eb8c9a890dc0a40310b462c1a3cda8287614dd y corrección de plural 6c7e69496e3c4e68462c3dcd6f6a349e4d10bf36. Cloudflare Pages y rules success. Suites locales Ask Tino aprobadas; siete variantes públicas 7/7, leídas completas. Sin nuevo QA visual ni replay público del banco entero.
- Evidencia docs/ask-tino-open-house-owner-note-2026-11-08.md y .json. No estadísticas nuevas, no cambios en bibliotecas privadas/Worker/correo pendientes. OceanFL y My Closing Timeline intactos.


## 37. Ask Tino: espacio para respuestas — 2026-11-08
- Cuatro enlaces conservados: comprar, vender, invertir y solicitar llamada. Barra compacta de cuatro columnas en escritorio y dos en pantallas pequeñas.
- Panel ampliado hasta 480 × 720 px, limitado por la ventana; encabezado y pie compactos. Conversación flexible con min-height:0 y desplazamiento independiente para leer respuestas completas.
- CSS compartido ask-tino-contact.css con versión 20261108-reading1 en todas las páginas que lo cargan.


## 38. Ask Tino: accesos con resultados distintos — 2026-11-08
- Sustituye la barra anterior: Buying guide → /buyers-guide.html; Selling guide → /sellers-guide.html; Investment calculator → /investment-center.html#investment-calculator. Tres recursos concretos, no etiquetas ambiguas de intención.
- Se elimina Request a callback de la barra porque duplicaba contacto. Queda un único botón inferior Contact Sabatino al formulario existente, sin prometer llamada solicitada ni enviada.
- Se conserva el panel ampliado y la lectura con desplazamiento; CSS compartido versión 20261108-actions1.


## 39. Ask Tino: un solo selector de ayuda — 2026-11-09
- Sustituye los accesos visibles y el contacto separado por un único «Choose how we can help» (details/summary nativo, cerrado inicialmente).
- Cuatro destinos del menú: Buying guide, Selling guide, Investment calculator y Contact Sabatino; mismos enlaces distintos de sección 38, en la misma pestaña. Se cierra al elegir; Escape cierra y devuelve foco al control.
- Menú flotante hacia arriba, sin reducir la conversación al desplegar. Funciona al pulsar con ratón, tacto y teclado; no depende de hover ni del servicio IA. CSS 20261109-chooser1 en las 48 páginas.

- Ampliación solicitada por Tino: primera opción «Ask Tino a question» cierra selector y enfoca la entrada sin salir del chat; los cuatro recursos quedan debajo.
- Enlace compartible https://floridacostiera.com/?ask=tino abre el asistente automáticamente sin enviar mensajes ni crear consultas/contactos. Útil para dirigir clientes a preguntas iniciales. La apertura normal conserva control manual. Loader/cliente versión 20261109-chooser2.


## 40. Selector más discreto — 2026-11-09
- A petición de Tino, botón centrado de 260 px máximo, adaptable a pantallas estrechas; fondo blanco, borde gris azulado fino, texto azul marino y extremos redondeados. Se elimina fondo beige/dorado del selector y del menú.
- Menú flotante de 300 px máximo, centrado; conserva las cinco acciones y acceso con teclado. CSS compartido 20261109-polish1. No cambia destinos ni comportamiento de Ask Tino.


## 41. Calculators: inversión primero y estilo uniforme — 2026-11-09
- Se incorpora Investment Property Calculator completa como herramienta 01 en /calculators, antes de Mortgage. Conserva 14 campos y 8 resultados (renta efectiva, gastos, NOI, cap rate, deuda, flujo, efectivo invertido y cash-on-cash), con IDs inv- para evitar colisiones. Se conserva Investment Center original.
- Siete herramientas, accesos y numeración actualizados. Las seis anteriores conservan IDs, fórmulas y controles desplegables; se agrupan con encabezado azul marino, campos a la izquierda/resultados claros a la derecha. Comparación de préstamos mantiene ancho completo para tres escenarios; móvil apila columnas.
- CSS específico calculators-unified.css e inversión investment-calculator-hub.js versionados 20261109-invest1. Sin cambios a otros proyectos.


## 42. Una sola página de calculadoras e inversión — 2026-11-09
- /calculators integra siete herramientas y la información útil de Investment Center. Inversión sigue primero; introducción compacta de tres pasos y eliminación de la foto decorativa intermedia para llegar antes a la herramienta.
- Tras la calculadora de inversión: tres desplegables para entender rentabilidad bruta/cap rate/flujo, probar otra prima de seguro y revisar propiedad/comunidad (seguros, alquileres, impuestos, HOA/CDD, mantenimiento, mercado, waterfront y 1031 con asesor). Conserva enlaces a nueve comunidades.
- Vuelve el informe imprimible con entradas, resultados y escenario; botón visible junto a Ask Tino. Nuevos módulos usan IDs inv- sin afectar las seis herramientas anteriores.
- _redirects dirige /investment-center, variante .html y barra final a /calculators#investment-calculator. Archivo anterior conservado como fuente de respaldo; canonical apunta a Calculators y se elimina URL antigua de sitemap. Comprobación de canonical/sitemap reconoce esta consolidación.
- Assets del hub versión 20261109-unified2. Mantener Ask Tino y otros proyectos separados.

- Ampliación de Tino: cada una de las siete calculadoras tiene Print / Save PDF y Email results. El informe recoge entradas actuales y resultados; inversión incluye también seguro alternativo. Email prepara un mailto sin destinatario para revisar/enviar desde la aplicación del cliente, sin envío automático ni almacenamiento en servidor. PDF abre informe imprimible; el usuario elige Guardar como PDF en su navegador. Assets del hub versión 20261109-unified3.

- Petición explícita de Tino: Investment calculator en el selector de Ask Tino apunta directamente a /calculators.html#investment-calculator en las 48 páginas, sin depender de la redirección antigua.


## 43. Ayuda contextual en calculadoras — 2026-11-09
- Tino solicita ventanitas al pasar mouse o pulsar, sin iconos al lado. Nombres y encabezados pasan a controles con subrayado punteado discreto, manteniendo asociación de etiquetas y campos.
- Tarjeta flotante blanca de hasta 340 px con título, explicación y cierre; hover/foco muestra, clic fija, segundo clic/Escape/fuera cierra. Accesible con teclado y tacto, sin depender de hover. Se limita a la ventana.
- Explicaciones de siete herramientas, campos de entrada, tabla de préstamos y resultados; términos dinámicos se reactivan tras recalcular. Contenido descriptivo del modelo, sin prometer aprobación o certeza contractual.
- Archivos calculator-help.js/css versión 20261109-help1. Conserva controles, PDF y email existentes.

- Ajuste adicional solicitado: título/texto/pasos/navegación usan todo el marco de las calculadoras, alineados a su borde izquierdo. Siete enlaces en una fila; en pantallas estrechas hay desplazamiento horizontal sin desbordar la página. CSS del conjunto versión 20261109-help2.


## 44. Ayuda visible con procedimiento y ejemplos — 2026-11-09
- Tino señala que un subrayado y definiciones no explican el proceso. Se añade bloque de ayuda destacado en la introducción con demostración real «Down payment», instrucciones de hover/clic/tacto y cierre.
- Cada encabezado contiene un desplegable visible How to use this calculator / Step-by-step guide & worked example: objetivo, cinco pasos específicos, interpretación, ejemplo numérico, ejercicio para probar y enlace al primer campo. Las guías no cambian entradas automáticamente.
- Se elimina el tooltip genérico del título y la pista pequeña; se conservan ventanas para campos/resultados. Instrucciones de PDF/email incluidas en las siete guías; ejemplos de inversión, hipoteca, cash-to-close, subtotal del vendedor, ratios ilustrativos, comparación de préstamos y aritmética de fechas. Sin presentar muestras como cotizaciones, aprobación o plazos legales.
- CSS/JS de ayuda versión 20261109-guides2. Mantiene selector de una fila alineado, cálculos y exportaciones.


## 45. Destinos directos y pertenencia de PDF/email — 2026-11-09
- Tino muestra barra de exportación anterior junto al título de herramienta 03. Se identifica cada barra con Results for + nombre de su calculadora; PDF/email validan el section.tool-box contenedor, detienen navegación ajena y conservan su propio alcance.
- Prueba inicial de los siete enlaces durante desplazamiento mostró destinos inconsistentes en varios clics. Se desactiva scroll suave global solo en Calculators y se instala salto directo explícito a cada ID con compensación del encabezado fijo y foco sin scroll. No cambia el orden de herramientas.
- Nuevo calculator-navigation.js; CSS/exportador versión 20261109-navigation1. Se conservan guías, ayuda, PDF/email y todas las fórmulas.


## 46. Buscador Home/Search Properties — borrador, proveedor pendiente — 2026-12-01
- Tino pide buscador similar a New Construction en Home y/o Search Properties, con preferencias completas y resultados en la misma pestaña. Prototipo HTML compartido preparado en ambas: compra/alquiler, ciudad/ZIP, tipo, precio, habitaciones, baños y opciones de tamaño/año/lote/garaje/HOA/piscina/agua/comunidad/estado/plazo/financiación.
- Prototipo usa únicamente colecciones públicas ya existentes: no inventa parámetros OneHome ni resultados filtrados. Revisión de preferencias, copiar resumen, email preparado y abrir colección en la misma pestaña. NO publicado en producción: se busca proveedor IDX público autorizado con filtros reales antes de sustituir el flujo aprobado.
- Comprobación en OneHome de una colección pública: muestra propiedades; New Search solicita Connect or Sign In. Un enlace posterior facilitado por Tino contenía identificador de contacto/email y otro agente; NO incorporar ese enlace ni sus valores al código, documentos ni web pública.
- Se priorizó LoKation por la indicación de gratuidad de Tino. Sus capturas finales confirman BoldTrail con prueba de 30 días, instalación $99 y $50/mes; Home Search App se anuncia a $15/mes. No se contrató nada ni se alteró la cuenta.
- Alternativa gratuita documentada MIAMI: Matrix → nombre → Settings → IDX Configuration → IDX Enabled → Save → copiar URL pública del iframe/preview. Falta recibir URL pública propia de Tino, comprobar cobertura real de Rotonda/Englewood/Venice/Punta Gorda/Sarasota y filtros/atribución antes de integrar. No prometer cobertura MLS total o permisos universales del broker.
- Fuentes oficiales: https://miamirealtors.zendesk.com/hc/en-us/articles/18969951704091-Free-IDX-Frameable-Link-from-Matrix y https://lokationre.zendesk.com/hc/en-us/articles/47429144508308-What-CRM-Does-LoKation-Provide .
- Borrador: assets/property-search-template.html, core.js, js, css y collections.json. Pruebas check-property-search.mjs y regresión general local aprobadas; sin nueva publicación de este buscador ni QA visual aún. Home/Search conservan sus contenidos y enlaces existentes en la versión pública.

- Preparación conservada en la rama draft/property-search-idx-20261201. Retomar allí cuando llegue el enlace IDX público; no sustituir main con el flujo provisional de colecciones.


## 47. IDX público recibido; integración real preparada, publicación bloqueada — 2026-12-01
- Tino proporciona iframe público propio https://sef.mlsmatrix.com/Matrix/public/IDX.aspx?idx=fb56bea . Configuración Search Properties activa; idioma español; vista inicial libre para salir del mapa. Referring Page observado casasfl.com; no se alteró configuración existente.
- Alcance solicitado: Fort Myers a Sarasota, incluidas nueve tarjetas exactas: Rotonda West; Boca Grande; Cape Haze & Placida; Englewood & Manasota Key; Venice; Nokomis & Casey Key; Punta Gorda Isles; Siesta Key & Longboat Key; Wellen Park. No confundir última tarjeta Siesta/Longboat con todo Sarasota.
- Capturas de Tino dentro de Preview Matrix: buscar Rotonda + Enter mostró 169 resultados regionales; filtrar y mover mapa mostró otros conteos y ubicaciones (incluido Cape Coral). Esto prueba respuesta del widget en su sesión, NO cobertura completa ni búsqueda geográfica exacta ni acceso público sin sesión.
- Preparada integración sencilla real: tarjeta de entrada en Home; iframe de 850 px en Search Properties con guía de tres pasos, enlace de misma pestaña a búsqueda completa, enlace a nueve tarjetas conservadas y contacto. CSS aislado assets/matrix-property-search.css. No se inventan parámetros para transferir filtros ni se publican formularios que no afectan resultados.
- QA local: check-website14 y sync-inquiry aprobados; IDs únicos; browser preview Home legible y enlace navega al ancla correcta. En el iframe el proveedor devuelve 403 Forbidden en navegador cloud, igual que el acceso directo público previamente probado. No se evadió el bloqueo.
- Integración conservada en rama draft/matrix-idx-public-20261201; NO desplegada en main al existir fallo de acceso público sin resolver. Producción conserva buscador anterior/OneHome. Usuario pregunta si puede eliminar OneHome: no eliminar hasta confirmar acceso sin sesión, cobertura y funciones necesarias.
- Próximo paso: probar el enlace público en ventana incógnita del usuario; si falla, crear un IDX nuevo para Florida Costiera o resolver con MIAMI soporte la configuración/restricción, sin modificar/eliminar el IDX de casasfl.com. Configurar vista inicial Fort Myers–Sarasota en Matrix (no se puede fijar desde CSS de la página externa). Validar nueve comunidades, filtros, contacto y móvil antes de publicar.


## 48. Acceso público confirmado por Tino; integración en main — 2026-12-01
- Nueva captura 8:23:55 PM muestra Chrome Incognito, página pública IDX Search - Matrix Portal, filtros y atribución Sign up with Sabatino Campilii, sin formulario de login. URL redirigida observada /Matrix/Public/IDXMap.aspx?count=1&idx=fb56bea&pv=&or= . Confirma acceso público desde el navegador de Tino; no revoca el 403 observado en el entorno cloud ni prueba todavía el iframe desde floridacostiera.com.
- Se procede con autorización vigente a integrar Home y Search Properties usando el src original suministrado por Tino. Se conservan todas las colecciones OneHome y nueve comunidades. Sin cambios de cuenta Matrix, casasfl.com, OceanFL, MCT o suscripciones.
- Comprobaciones anteriores siguen aplicables (código idéntico al borrador probado); controles reales del proveedor dentro del iframe, sin formulario externo ficticio. CSS responsive con apilado Home a 1000 px y altura explícita del iframe. Verificación móvil real pendiente.
- Pendiente configurar en Matrix el encuadre inicial Fort Myers–Sarasota: captura inicial pública mostraba un solo resultado/mapa muy acercado. El título describe región de servicio; no afirmar que el mapa ya está configurado. No eliminar OneHome hasta validar cobertura y uso público del iframe.
- Solicitar prueba pública /search-properties#property-search en incógnito y capturar mapa; si aparece error de incrustación, mantener acceso de página completa y revisar soporte Matrix. Despliegue pendiente de confirmación CI/Cloudflare al momento de este registro.

- Confirmación final: Cloudflare Pages Deploy successful y structural-audit success para commit 0634212b6cbad8e5df589867c484ba1ab5de6b74. Integración publicada; falta prueba del iframe en producción desde navegador del usuario.
- Captura 8:24:46 PM: Tino necesita categorías marcadas Unifamiliar; Condo/Co-Op/Villa/Townhouse; Terreno Comercial/Negocio/Agricultural/Industrial; Residencial Alquiler. Residencial Terreno/Muelles para Barcos aparece desmarcada: se aclaró diferencia para lotes de viviendas. Esta selección de sesión NO se ha guardado como predeterminada del IDX ni puede afirmarse transferida al iframe. Registrar preferencia y configurar en Matrix cuando haya acceso real; no fabricar parámetros.


## 49. Entrada elegante gratuita, Matrix bajo demanda — 2026-12-01
- Tino rechaza aspecto del formulario externo; aprueba conservar solución gratuita con entrada propia compacta y botón que despliega Matrix en misma página. No se contrató API/servicio ni se prometió rediseñar controles externos o transferir filtros.
- Search Properties: tarjeta con título Your next place starts here, región Fort Myers–Sarasota, tres etiquetas descriptivas (no filtros ficticios), acceso nueve comunidades y control Search properties. Native details cerrado al cargar; al abrir muestra guía y proveedor, cambia texto a Close property search; teclado/tacto nativos. iframe lazy.
- Las nueve tarjetas/OneHome y Home se conservan; CSS responsive y versión compact2 en ambas páginas. Pendientes originales de encuadre inicial y categorías predeterminadas Matrix siguen vigentes. Captura de Tino 8:26:05 confirma iframe funcional desde producción en su navegador.

- Ajuste autorizado durante la misma revisión: tarjeta de entrada dentro de foto del cabezal de Search Properties, derecha del título, apilada en móvil. Botón Search properties abre panel debajo de foto, scroll y foco al control Close property search; cerrar devuelve foco a entrada. JS solo controla elementos propios, no DOM externo Matrix. Sin formulario ficticio, suscripciones ni filtros transferidos. CSS/JS hero3.

- QA hero3: regresión check-website14 aprobada; prueba browser confirma panel cerrado inicialmente, clic abre y enfoca Close property search, cerrar oculta y devuelve foco. Se corrigió regla compartida que pintaba h2 blanco sobre tarjeta blanca. Matrix mantiene 403 cloud conocido; captura usuario en producción confirma acceso real.


## 50. Vista separada con Go back — 2026-12-01
- Tino solicita abrir también buscador en otra página y volver con clic. Se conserva apertura debajo de foto y se añade enlace Open on a separate page en tarjeta del cabezal. Navega misma pestaña a /search-properties.html?view=map#property-search.
- Vista separada reutiliza mismo iframe/markup, muestra título Property search & map y Go back, oculta hero y tarjetas solo en esa vista. No duplica ni elimina las nueve comunidades. Go back usa historial únicamente si se llegó desde misma página sin query; acceso directo tiene enlace seguro a search-properties.html. Sin ventana nueva ni valores de filtros inventados.
- Versión page4; controles Matrix/atribución permanecen nativos.

- QA: regresión completa aprobada y browser comprobó enlace a vista separada, título/botón Go back y regreso al cabezal. Enlace comunidades de vista separada vuelve a página normal para no apuntar a tarjetas ocultas.


## 51. Recorrido único y limitación de filtros propios — 2026-12-01
- Tino informa botones no funcionan y rechaza tarjeta; pide controles de Matrix en tarjeta elegante y resultados en otra página con Go back. Se aclara que formulario externo conectado a filtros no está disponible con iframe actual; no fabricar selects sin efecto ni prometer API gratuita/pagada sin verificar condiciones.
- Mejora concreta: eliminar etiquetas visuales que parecían botones y enlace duplicado. Un único Search properties es enlace nativo a vista separada ?view=map#property-search, sin preventDefault ni apertura debajo del hero. Go back enlace nativo al buscador normal; sin dependencia de referrer/historial.
- Tarjeta más discreta, título menor, bordes sobrios y tipos como texto descriptivo. Indica Choose your filters on the next page para no aparentar filtro aplicado. Controles reales siguen en Matrix. Versión direct5.


## 52. Regresar con Atrás de Chrome, sin botón en página — 2026-12-01
- Tino aclara que Go back significa flecha nativa Atrás del navegador, como OneHome. Se elimina botón Go back del contenido. Enlace Search properties navega en misma pestaña con href normal a ?view=map; sin replaceState/location.replace, sin target blank y sin interceptar Back, conserva historial del navegador.
- No cambia alcance de filtros propios pendiente ni controles externos Matrix.


## 53. Cobertura antes de diseño: investigación y bloqueo de acceso propio — 2026-12-01
- Tino rechaza fuente que omita inventario regional; conservar OneHome. No prometer todos los listings ni que cobertura vista en Matrix equivale a permiso IDX. No seguir iterando apariencia como sustituto de conectar filtros reales.
- MIAMI FAQs oficial limita feed a Miami MLS/indicador A. Puede haber feed de cortesía Bridge, sujeto a acuerdo/aprobación; no garantiza cobertura Stellar/SWFL.
- Stellar oficial https://www.stellarmls.com/reciprocals-datashares confirma que listings por acceso recíproco NO están disponibles en IDX de la web. Gulf Coast MLS citado en su sección data share es Alabama, NO Florida Gulf Coast MLS de Fort Myers. Evitar confusión.
- https://www.stellarmls.com/data-delivery ofrece IDX personalizado vía Bridge o MLS Grid, exige acuerdo broker/vendor-desarrollador/Stellar y aplicación funcional. El acceso propio activo y aprobaciones de Tino no se han confirmado. No afirmar API gratuita ni cobertura total para Fort Myers. https://www.stellarmls.com/distribution distingue sindicación/IDX y exclusión Internet Yes/No.
- Soporte de datos confirmado datadelivery@stellarmls.com: necesita verificar dataset licenciado para Sarasota/Charlotte/Lee, inclusión efectiva Southwest Florida/Florida Gulf Coast y costes aplicables a cuenta/broker. No se envió mensaje ni solicitó acuerdo ni compró servicio.
- Pregunta pendiente enviada a Tino: suscripción propia activa Stellar vs acceso recíproco de MIAMI vs no seguro. Con respuesta, revisar su cuenta/capturas y datasets autorizados antes de desarrollar interfaz de filtros propia.


## 54. Tino confirma Stellar recíproco MIAMI; LoKation requiere aclaración — 2026-12-01
- Respuesta expresa de Tino: entra a Stellar desde MIAMI; no asumir suscripción propia Stellar ni permisos IDX Stellar.
- LoKation oficial https://lokationre.com/florida/ FAQ confirma BoldTrail $99 setup/$50 mensual, sin contrato; bio pages incluidas se distinguen del IDX opcional. https://lokationre.zendesk.com/hc/en-us/articles/47429144508308-What-CRM-Does-LoKation-Provide confirma website IDX y soporte Get Support en Sphere.
- BoldTrail oficial https://boldtrail.com/boldtrail-onboarding/ exige solicitud de feed y aprobación MLS; plataforma no garantiza por sí sola todos los listings o membresía del agente.
- Falta respuesta específica LoKation: elegibilidad de Tino con solo MIAMI; datasets exactos Stellar y Southwest Florida/Florida Gulf Coast para Sarasota/Charlotte/Lee; costes membresía/licencia/aprobación además de $99/$50; posibilidad de URL de búsqueda atribuida a Tino con filtros y navegación misma pestaña desde Florida Costiera; alternativa ya incluida sin coste adicional.
- Consulta preparada para soporte en respuesta de chat, NO enviada; no autorizar suscripción, nueva membresía, acuerdo ni cambio DNS sin instrucción de Tino. No se modificó el frontend en esta investigación.


## 55. Nuevo IDX Florida Costiera y marco compacto — 2026-12-01
- Tino creó registro independiente Florida Costiera en Matrix: Map Search, Search Form IDX Search (alternativa My Portal), Do not specify a map area, IDX Enabled, English. Guardó y mostró Preview: formulario con criterios/tipo/precio/camas/baños/MLS/año y County/City/ZIP. No se eliminaron Pembroke Falls/Search Properties/casasfl.
- Tino proporcionó iframe público https://sef.mlsmatrix.com/Matrix/public/IDX.aspx?idx=2e102111 y pidió ajustarlo elegante. Sustituye enlace previo fb56bea en iframe y acceso completo del sitio por el nuevo registro. No se rediseñan ni controlan campos externos; no se promete búsqueda propia ni todo inventario Stellar/SWFL.
- Browser cloud devuelve 403 al nuevo enlace; error registrado, sin evasión. Preview del usuario funciona; prueba pública incógnita y embebida con nuevo id aún pendiente.
- Cambios de marco: título/márgenes compactos, sin borde dorado del panel, espacio mayor para proveedor, altura responsive explícita; guía How to use the search desplegable cerrada inicialmente; accesos completos y nueve comunidades se conservan. Carga eager en vista dedicada para evitar demora por lazy cuando se abre panel. Frame6. Atrás de Chrome y enlace normal misma pestaña se conservan, sin botón Go back en contenido.


## 56. Recuperar mapa funcional tras blanco de nuevo IDX — 2026-12-01
- Captura usuario 9:08:08 PM en producción muestra marco nuevo y barra Sign up with Sabatino pero contenido gris vacío al usar id2e102111. Prueba evidencia carga incompleta del proveedor; no atribuir a caché ni CSS ni cobertura sin evidencia.
- Se restaura iframe y enlace completo anteriores idfb56bea, que usuario había mostrado funcionando con mapa/listings/búsqueda. Se conserva marco compacto frame6, ayuda desplegable y navegación normal Atrás Chrome. Nuevo registro Florida Costiera id2e102111 no se elimina ni se altera en Matrix.
- Pendiente diagnóstico nuevoformulario: abrir directo nuevo enlace desde navegador usuario y comparar con Preview; no tratarlo como buscador terminado. Prueba cloud 403 impide QA del mapa externo.


## 57. Preferencia confirmada por IDX Search con Criteria/Location — 2026-12-01
- Usuario compara 9:11:36 (My Portal en español, controles pequeños) contra 9:10:02 (IDX Search en inglés con barras azules Criteria/Location) y dice anterior más bonito. Se toma segunda captura, formulario IDX Search de nuevo registro Florida Costiera id2e102111, como preferencia.
- Captura 9:10:02 muestra nuevo formulario cargado en producción: gris previo no demuestra fallo permanente. Reversión a fb56bea prematura. Se restituye id2e102111 en iframe y enlace completo conservando marco compacto/ayuda plegada. Sin cambios a campos externos ni idioma/configuración Matrix.
- Seguir verificando carga/resultados/área real; no afirmar cobertura completa ni filtros propios. No confundir My Portal con IDX Search ni revertir por captura aislada durante carga.


## 58. Búsqueda principal a página completa del proveedor — 2026-12-01
- Tino muestra resultados de nuevo IDX cargados dentro del iframe y pregunta si conviene página completa. Aprueba recomendación con hazlo como tu creas.
- Search properties sobre foto de Search Properties y Open property search de tarjeta Home pasan a href público directo https://sef.mlsmatrix.com/Matrix/public/IDX.aspx?idx=2e102111 con target _self. Enlace nativo, misma pestaña, sin redirección intermedia ni replace/historial artificial: usuario vuelve con Atrás de Chrome. Pista explícita Full-page search. Use your browser’s Back button to return.
- Se conserva página Search Properties con nueve comunidades, OneHome, foto/tarjeta y vista embebida legacy ?view=map para enlaces previos; principal ya no obliga iframe. No modificar configuración Matrix ni prometer cambiar controles/cobertura. Prueba de resultados del proveedor confirmada por captura usuario 9:16:39; acceso proveedor cloud sigue limitado.


## 59. Conservar encabezado y ancho Florida Costiera; diagnóstico mapa Miami — 2026-12-01
- Tino rechaza apertura externa porque desaparece encabezado/navegación y pide página propia respetando ancho del header. Esta instrucción sustituye recomendación/aprobación anterior de abrir directamente proveedor.
- Botones de tarjeta Home y Search Properties vuelven a vista interna /search-properties.html?view=map#property-search, misma pestaña. Header canónico intacto y menú disponible, sin Go back artificial; Atrás Chrome normal. iframe conserva proveedor id2e102111 y selector nativo de vistas.
- Vista del mapa usa ancho fc-page-container compartido 1220px sin padding interior adicional del panel; margen superior reducido y ayuda plegada. CSS site7. Se conservan nueve comunidades/OneHome y enlace opcional Open full-page search, que sí abandona dominio por elección explícita.
- Usuario indica County Charlotte/Lee devuelve 0: captura muestra mapa Miami aún activo y mensaje No matches found within current map, con Filters(1). Inferencia: intersección de county y mapa equivocado; NO prueba ausencia de inventario ni fallo cobertura. Configuración nueva había quedado Do not specify map area. Pendiente ajustar en Matrix vista inicial Fort Myers–Sarasota con Specify an initial map view permitiendo salir, y probar city/ZIP antes de county. Nuestra web no puede reposicionar mapa externo con CSS.

- QA: regresión check-website14 aprobada; medición browser preview header left64 width1220 / iframe left64 width1220, navegación presente, cero botones Go back. Contenido proveedor no verificable en cloud por 403 conocido; capturas usuario confirman carga en su navegador.


## 60. Área dibujada y marco elegante solicitado — 2026-12-01
- Mover/zoom sin dibujar no persistió área inicial. Tino dibujó área azul incluyendo Sarasota–Charlotte–Lee y Naples, manteniendo Specify an initial map view (libre fuera). Guardó mapa; botón principal inicialmente gris, después activo en Preview. Captura 9:49:44 muestra 87 resultados con Filters(2), mapa Charlotte correcto. Evidencia de resultados para esos filtros, NO de cobertura universal ni prueba completa de vista inicial en sesión nueva.
- Tino delega presentación y pide expresamente marco elegante al buscador. Se conserva página interna ?view=map, header y navegación, y proveedor 2e102111. Marco blanco amplio, borde fino con remate dorado discreto, radios suaves y sombra ligera; ancho exterior compartido con header, relleno interior moderado. Guía plegada, acciones inferiores secundarias; acceso externo se llama Open Matrix directly para distinguir que abandona el sitio.
- No se altera ni enmascara formulario cross-origin: filtros, selector de vistas, atribución y resultados siguen nativos. No nueva suscripción ni cambios Matrix desde herramientas. Versión polish8.


## 61. Invitación costera solo en presentación — 2026-12-01
- Tino aprueba mantener Which stretch of coast feels like home? debajo de las nueve comunidades en Search Properties normal y quitarlo únicamente de ?view=map. Controlador de vista oculta #coast-inquiry solo al abrir el mapa. No se elimina markup ni formulario compartido; otras páginas intactas. Se conserva Ask Sabatino for a tailored search y contacto del header. JS map9.


## 62. Rotonda: enlace compartido de nueve ventas activas — 2026-12-02
- Prioridad actual solo ventas Single Family y Condo/Co-Op/Villa/Townhouse por ZIP; alquiler después. Usuario acepta renombrar zonas según cobertura real y enfocar atención personal cerca de Rotonda, mapa general regional sigue disponible. No rediseñar otras ocho antes de verificar enlaces.
- Registro Matrix Rotonda West idx67a82113 creado/habilitado. Prueba pública aplicada por agente: dos tipos y ZIP33947 producen 9 resultados. Nueva apertura y prueba usuario incógnito tras Save vuelven a 0 Filters/ZIPvacío: NO conectar como búsqueda prefiltrada, no repetir copiado view-source ni Save Preview como solución. Login seguro MIAMI ofrecido y declinado; usuario opera su sesión con capturas.
- OneHome antiguo Rotonda share2930501t89184 abre en incógnito 38 resultados con Sold/Off Market; aviso previo era conflicto de sesión Preview Account, no ausencia de propiedades. New Search público exige conexión.
- En Matrix Search RE1/RE2, usuario dejó Active y ZIP33947, dos tipos. 48 iniciales tenían C/CS, luego solo9 A. Select All y Share Link generó https://portal.onehome.com/en-US/share/5017042r58457. Browser agente verificó sin login: 9 Results, todos For Sale, ZIP33947, atribución Sabatino. Reemplaza únicamente href de tarjeta Rotonda en search-properties.html; conserva misma pestaña y texto View Properties/traducciones, añade aria-label específico. Otras ocho intactas.
- Es colección de propiedades seleccionadas, NO verificada como búsqueda dinámica que incorpora listings nuevos. No garantizar todos los listings, renovación automática o permanencia ilimitada. Usuario pregunta repetir para cada zona: sí, preparar criterios activos+ZIPs y compartir/verificar individualmente.

## 63. Alquileres Rotonda — 2026-12-02
- Usuario vuelve a autorizar For Rent por localidad. Enlace https://portal.onehome.com/en-US/share/5017106K74852 verificado público sin login: 6 Results, seis For Rent ZIP33947, casas y unidades Multi-Family. No afirmar filtro exclusivo condos. Dos botones Rotonda For Sale/For Rent, misma pestaña, contenedor con wrap y separación. Otras ocho pendientes. IDX no eliminado todavía. Publicación requiere verificar despliegue.

## 64. Grupo Boca Grande, Cape Haze & Placida — 2026-12-02
- Usuario autoriza unir las dos tarjetas en una: ZIP33921 y33946. Enlace venta https://portal.onehome.com/en-US/share/5017236t02839 verificado público: encabezado colección dice4 listings pero resultados muestra3, tres For Sale en33946. No afirmar cuatro resultados ni propiedades Boca Grande. Se conecta For Sale, se retira tarjeta Cape duplicada y conserva acceso a guía Cape Haze/Placida dentro del grupo y guía Boca desde título. Son ocho grupos ahora. Alquiler del grupo pendiente enlace; no botón ficticio. Usuario pide verificar internamente y poner enlaces directamente en botones, sin enviarle pruebas ni pasos repetidos.
- Enlace alquiler recibido y verificado público: https://portal.onehome.com/en-US/share/5017248u82780 muestra1 For Rent ZIP33946; conectado al botón del grupo. Inventario de fotos actualizado retirando solo asignación de tarjeta suprimida; archivo original conservado.


## 65. MLS Grid — consulta independiente Florida Costiera enviada y auditoría inicial (13 diciembre 2026)
- Tino envió a **support@mlsgrid.com** el correo con asunto **“New Independent IDX Subscription – Florida Costiera / Stellar MLS”** aproximadamente a las 4:39 PM. La captura de correo enviado confirma destinatario, asunto y contenido.
- Preguntas: segundo dominio/suscripción independiente bajo cuenta MLS Grid existente; licencia y API propias para Florida Costiera; autorización adicional de LoKation; tarifas y aprobaciones; posibilidad de interfaz personalizada RESO Web API.
- No se ha recibido ni revisado respuesta del proveedor. No crear cuenta, suscripción, pagar, aceptar addenda ni modificar la suscripción OceanFL.
- Auditoría de solo lectura en GitHub `scampilii-prog/florida-real-estate`, rama `main`: último commit observado `847e1203a03855a0ccf15a9c498d76167a10349e`. `search-properties.html` SHA `0d0b74b39d4aebed99b9cf38a1427fe6ab897964`.
- El código actual conserva el hero de Florida Costiera, cuadrícula **Explore by Location**, enlaces OneHome por localidad y formulario de consulta. El iframe Matrix antiguo fue retirado y el script Matrix desactivado en commits previos. La cuadrícula no es un buscador nativo en vivo alimentado por MLS.
- No se comprobó visualmente el sitio desplegado en navegador en esta revisión; la lectura del código no equivale a prueba visual/funcional.
- Próximo trabajo seguro: auditar los nueve destinos de localidad, enlaces OneHome, comportamiento en misma pestaña, formulario y avisos; luego revisar visualmente Cloudflare en desktop/móvil. Implementar el buscador nativo solo tras autorización escrita para floridacostiera.com y condiciones de datos/media.
- Prohibición absoluta reafirmada: **OceanFL pertenece a Italo y nunca debe modificarse**. La suscripción existente OceanFL/Lokation tampoco debe tocarse.


## 66. FC V2 Clean Build — 15 diciembre 2026
- Rama de desarrollo `fc-v2-clean-build`, base main `ca2201b3d35b96f4281f37e332050f03e1f35e1f`. No fusionada.
- Home: eliminación de cuatro bloques CSS vacíos; extracción en orden de cascada de 29 bloques a `assets/fc-v2-home-editorial.css`, `assets/fc-v2-home-footer.css`, `assets/fc-v2-home-carousel.css`, `assets/fc-v2-home-inquiry.css`. De 49 a 16 bloques internos. Rutas de foto editorial ajustadas a raíz.
- `assets/page-layout.css`: marco opt-in `fc-v2-frame` con ancho máximo 1220px, márgenes adaptativos y centrado de header, contenedores y footer. Activado únicamente en `index.html`.
- Último commit de código `582e678b505024a8db8d06a6410c38471bd4c124`. Relectura de archivos confirmada. Sin resultados CI en el estado combinado; clon local bloqueado por DNS. No se han ejecutado pruebas visuales ni funcionales, ni publicado cambios en producción.
- Siguiente paso: conseguir preview verificable de rama y probar Home a 360, 390, 768, 1024 y 1440 px; revisar desbordamientos, navegación, formularios, Ask Tino, idiomas, carrusel. No extender marco a otras páginas hasta validar. Mantener prioridad de página Kneeland independiente y restricciones IDX.

## 67. Marco maestro obligatorio — FC-V2-013
Un único origen de header, footer, geometría y controles flotantes para todas las páginas. `assets/fc-master-header.html` contiene el encabezado original recuperado de Home. Pendiente integrar el componente en el renderizado común, preservar scripts y verificar todas las rutas. No confundir creación del archivo con integración efectiva. Preview confirmado por captura en https://fc-v2-clean-build.florida-real-estate.pages.dev/; producción mantiene mantenimiento. Franja blanca derecha aún visible tras FC-V2-012.

## 68. FC-V2-015 — Validación visual Home
15 diciembre 2026, segunda captura del usuario 17:26: franja blanca derecha desaparecida, línea dorada continua, contenido centrado. Usuario confirma «ahora si». Conservar geometría como referencia global. Componentes maestros header/footer creados y middleware de preview integrado; falta verificar footer y rutas interiores, retirar duplicaciones físicas con pruebas. Producción sin cambios.

## 69. FC-V2-018 — Migración inicial a marco maestro
- Middleware de Cloudflare en rama `fc-v2-clean-build` sustituye `<!-- FC-MASTER-HEADER -->` y `<!-- FC-MASTER-FOOTER -->` por `assets/fc-master-header.html` y `assets/fc-master-footer.html` en HTML de preview (excepto rutas private-preview y assets).
- Migración ejecutada en Home, About, Contact, Buy, Sell, Communities, Search Properties, Questions, Buyers Guide, Sellers Guide, Guides, Calculators, Mortgage Calculator, Buyer Property Search, Buyer Title Financing, Closing Costs, Seller Closing Costs e Investment Center, además de otros archivos que pudo alcanzar el primer lote antes del límite de ejecución. Las páginas que no contienen ambas estructuras canónicas requieren auditoría y ajuste individual.
- Importante: los marcadores no eliminan copias históricas del repositorio en todas las páginas; el middleware reemplaza el marco en respuesta HTTP del preview. La producción no ha sido modificada. Pendiente revisar preview tras deploy, comprobar header/footer en todas las rutas y migrar páginas restantes.

## 70. FC-V2-019 — Search Properties / locality card consistency
- Updated `search-properties.html` with shared card geometry: equal-height cards, uniform photo sizing, aligned action rows, consistent button styling and mobile single-column behavior.
- Added transparent note explaining that separate For Sale / For Rent links exist only for communities with separate OneHome saved-search URLs; other communities currently point to one combined OneHome collection. Explicitly states these are not embedded live IDX results.
- Existing URLs and destinations preserved; no invented search URLs. Cape Haze extra guide link retained because it points to a separate page from the Boca Grande guide.
- Next: audit each search-capable page, build a shared search interface/router and connect only authorized IDX when official feed/credentials are available; otherwise clearly label OneHome or Stellar public search fallbacks. Do not scrape or republish MLS/OneHome data.

## Estrategia editorial y SEO — 2026-12-15
Decisión del propietario: desarrollar cada página como recurso educativo original, útil y encontrable en Google. Investigar fuentes profesionales (NAR, CFPB, Florida Realtors, organismos públicos y publicaciones inmobiliarias), verificar vigencia, citar fuentes y adaptar sin copiar. Crear guías independientes de preparación de vivienda para venta y educación del comprador, con fotografías diferenciadas y autorizadas, explicación qué/cómo/por qué, errores a evitar, roles de listing agent y buyer agent conforme a Florida, visitas, inspecciones, financiación y cierre según corresponda. Añadir checklist PDF descargable al final de cada guía. Integrar enlaces contextuales desde Buy, Sell, Ask Tino y calculadoras. SEO: títulos y descripciones únicos, HTML semántico, enlaces internos, texto alternativo, canonical de producción y sitemap tras publicación; mantener preview noindex y producción protegida hasta aprobación. No prometer posiciones ni indexación. Pendiente: implementación, revisión de fuentes, licencias de fotos, PDFs y pruebas de despliegue.


## 71. FC-V2 — Guías educativas compactas (16 diciembre 2026)
- Se reconstruyen las rutas expresamente rechazadas `prepare-your-home-for-sale.html` y `buyer-education.html`: hero editorial, cuatro etapas seleccionables mediante tabs accesibles, tres consejos con razones por etapa, seis preguntas en cuadrícula compacta y checklist en bloque desplegable con 18 tareas por guía, progreso guardado localmente y borrado confirmado. Sin JS se conserva el contenido de todas las etapas. Se corrigen las recomendaciones contradictorias previas.
- Nuevas fotografías ilustrativas originales generadas por IA (no listings ni clientes, identificadas en referencias): `images/fc-guide-seller-living.webp`, `images/fc-guide-seller-kitchen.webp`, `images/fc-guide-buyer-tour.webp`, `images/fc-guide-buyer-inspection.webp`. Prompt: contacto 2x2 con living preparado, cocina limpia, visita de compradores y agente e inspector HVAC de vivienda Florida; recortes WebP. No media de MLS/OneHome.
- Archivos: dos HTML, `assets/fc-education-layout.css`, `assets/fc-education.js`, cuatro imágenes y `downloads/Florida-Costiera-Seller-Checklist.pdf`, `downloads/Florida-Costiera-Buyer-Checklist.pdf`. Dos PDFs de una página, 18 casillas AcroForm cada uno; verificación pypdf y render Poppler revisado visualmente.
- Referencias consultadas NAR (preparación, staging, showing, acuerdo escrito), Florida Statutes 475.278, CFPB (financiación, cierre y seguridad de transferencias), FEMA y DBPR condominios. Enlaces de fuentes visibles bajo References. No asesoramiento individualizado ni promesas de SEO.
- Se unifica ruta duplicada seller-home-preparation mediante redirect + fallback; referencias Sell actualizadas. Buy enlaza a la guía nueva en su CTA existente sin bloque promocional redundante. Buyer-preparation se conserva como paso específico del proceso y se añade enlace a educación práctica. Sitemap y canonical coherentes. Rama de preview noindex; no tocar main/producción ni página Kneeland.
- Pruebas locales: análisis HTML confirma ID únicos, referencias y anclas, cuatro paneles, 18 tareas y presencia de imágenes/PDFs; node --check JS correcto; PDFs verificados y visualizados. Chromium instalado incompleto: ejecutable de navegador local no disponible; falta prueba en preview Cloudflare y no se debe afirmar despliegue hasta comprobarlo.

- Despliegue de commit 0623136 confirmado por check Cloudflare Pages (success) y navegador en rama. Pruebas reales desktop: Seller: tab Room by room y FAQ de visitas abrieron; marcar una casilla dio 1/18, persistió tras recargar, se desmarcó; descarga PDF recibida. Buyer: tab Florida due diligence, FAQ condo, 1/18 y descarga PDF recibida, se desmarcó. Las cuatro imágenes cargaron; sin desbordamiento horizontal en viewport desktop ~1363 px. Header/footer común revisado. Se detectó `.sc-context-nav` añadido automáticamente entre hero y guía; ocultar solo dentro de estas dos guías por navegación duplicada y ajustar encuadre hero buyer e imagen FAQ eager. Pendiente confirmación visual del último CSS y pruebas de anchos reales de móvil; el navegador local no inició por binario ausente. No modificar main/producción.

- Último ajuste visual f2d725366be74eb12df05ac2e8f0667979432e36: Cloudflare success. Navegador verificó CSS education5 en ambas rutas, navegación repetida oculta, las cuatro imágenes cargadas y sin overflow horizontal. Main medido en vista desktop: Seller 1449 px, Buyer 1499 px, checklist inicialmente plegada. Hero buyer imagen ajustada a altura completa. Ambas páginas marcadas como entregables de revisión; no se publicaron en producción, faltan pruebas en móvil físico / viewport móvil. URLs: https://fc-v2-clean-build.florida-real-estate.pages.dev/prepare-your-home-for-sale y https://fc-v2-clean-build.florida-real-estate.pages.dev/buyer-education.

## 72. Checklist simplificado — 16 diciembre 2026
- Tino rechaza el desplegable ancho de Seller y pide simplificar. Se aplica el mismo cambio a Buyer: bloque de una fila, título, 18 pasos y contador, botones Open checklist y Download PDF. Lista interactiva trasladada a diálogo nativo estrecho (máximo 540 px), con scroll interno, cierre Done/×/Escape, foco devuelto al botón. Se eliminan el desplegable y barra de progreso redundantes, conservando 18 tareas, almacenamiento local y PDFs originales; sin JS permanece descarga PDF. Hero enlaza a la sección, no repite descarga. Contenido educativo y demás rutas intactos.
- Verificación de código: 18 checkboxes en cada página, sintaxis JS válida, sin referencias al desplegable anterior. Pendiente verificar despliegue y funcionamiento en navegador; producción no modificada.

- Commit 33ede7015649b774ef3735d24f7f9bf043ad2a10. Pruebas reales en preview 1363 px: ambas filas miden 80,375 px de alto, diálogo 540 px, 18 casillas, sin overflow. Seller: marcar una, cerrar Done, contador 1/18, recargar, abrir y confirmar persistencia; desmarcar, cerrar y confirmar foco devuelto al botón. Buyer: abrir, marcar (1/18), desmarcar, cerrar ×, contador y tamaño correctos. Vista visual Seller comprobada. PDFs conservados sin cambios; no repetida descarga en esta prueba. Pendiente móvil y QA global de publicación; main intacta.

## Website 25 — 2026-12-15
48 root public headers verified identical; footer template synchronized across 48 pages; 94 duplicate inline footer style blocks removed from 47 pages. Closing Costs uses shared footer and retains estimate verification notice. Shared geometry imports assets/fc-canonical-footer.css; correction commit 963d59c9f08c51a567f2c913ae871d848b9f10a1. QA run 49671683319 passed 2712 links, 44 calculator checks, 313 inline scripts, 165 photo placements and 48 headers, then failed geometry guard due to !important in shared geometry. Styles separated to address this; new run not yet confirmed. Local clone failed DNS resolution. Visual QA and deployment verification pending. Preserve maintenance gate and private Kneeland page. Next: verify QA, inspect footer and Home visually, check remaining legacy styles and cache versioning.


### Verification update — Website 25
Commit 152e5af7b10137aa2d3cae2947c379e675affca8 adds canonical footer regression assertions. CI run 49673309588, job 153002920464 completed successfully; logs inspected. All 48 headers, footers and shared frames pass, 2712 internal links, 40 common inquiry pages, 44 calculator checks, 313 inline scripts, 165 photo placements, 1010 questions, translation layout, Ask Tino policy checks and investment hub checks pass. Direct footer/frame checks also passed 192/192 across 48 pages. Browser visual QA and production deployment verification remain outstanding; maintenance gate unchanged.

## 73. Revisión integral prepublicación — 16 diciembre 2026
- Integrar avances de ambas ramas sin sobrescribir historia: marco principal, footer idéntico, corrección de fragmento JS visible en Questions (1,010 registros externos conservados), guías compactas y recursos de búsqueda actualizados. Footer reducido con 2 columnas móviles y enlaces de guías. Guía general de sellers conserva información documental, elimina checklist duplicado, dirige al checklist principal. Añadir controles comunes, Ask Tino y traducción a guías nuevas. QA estructural también en rama de preview; browser audit incluye ambas guías y 3 anchos, con pruebas de controles. No sustituir IDX autorizado por datos no autorizados. Mantener producción en mantenimiento hasta resultados satisfactorios; privado Kneeland sin modificación. Pendiente ejecutar CI y revisar preview.

- Candidate 7ad26c896cde513c94ba12f83846c6c6ad2c3573: Cloudflare successfully deployed. QA structural confirmed 50 pages, 2,872 relative HTML links and 49 canonical sitemap URLs, shared Ask Tino/Back to Top, then stopped at one inquiry style order mismatch in Search Properties; re-synchronized with official template. Preview Questions: eight categories, search "flood insurance" returns matching records, no horizontal overflow. Home and Questions inspected in browser; identified excessive footer height and legacy JS-injected style defeating canonical styles; removed redundant legacy style, tightened contact directory and footer, kept all links, and reduced excessive desktop/mobile hero padding while retaining approved photo/title. Final validation pending.
- Browser Layout job 153809615591: 150/150 successful (50 pages × 1440, 768, 390 px; zero overflow failures), including actual checklist open/check/uncheck/close and tab interactions in both educational pages, and Questions category load. Subsequent compact footer/home edits require another run.


## 2026-12-16 — Revisión integral y salida a producción
- Versión de revisión validada: a9702dbe2f6ae0541c34d4ba638227e554c4cf8e. Unificación de Home, buscador, páginas de guía y navegación manteniendo el contenido del dominio y la página de Kneeland.
- 50 páginas públicas: 150 pruebas de navegador en 1440, 768 y 390 px; 2,872 enlaces HTML relativos, 49 URLs canónicas, 315 scripts inline, control de fotos, encabezado, pie, formularios, 1,010 preguntas, calculadoras y pruebas de privacidad. Resultado: aprobaron las auditorías y despliegue de revisión.
- Guías prácticas de vendedores y compradores: pestañas, FAQ, checklist compacto en diálogo, PDF descargable; guías generales más compactas, títulos con contraste, y pie común. Ask Tino y buscador global probados manualmente en el preview con consultas de ejemplo.
- Sin IDX directo de Stellar MLS: recursos honestos de OneHome y enlaces autorizados, sin extracción de datos MLS. No prometer resultados de búsqueda o indexación en Google.
- Activación pública autorizada por Tino; middleware mantiene noindex en previews, conserva el enlace de Kneeland y bloquea archivos internos. Prueba local del middleware con dominio, preview, API, PDF, ruta de propiedad y rutas restringidas: aprobada. Verificación final del dominio tras despliegue pendiente de ejecución.

- Verificación de publicación: portada, Seller y Buyer en dominio principal; lista Seller de 18, ambos enlaces PDF, página 12198 Kneeland (36 img, noindex), sitemap con 49 URLs, encabezado index/follow comprobados en navegador. Rama de preview alineada con main.

## Búsqueda por ubicación directa en Home — 16 diciembre 2026
Petición de Tino: no navegar a otra página para mostrar el selector; incorporar un panel elegante semitransparente sobre la fotografía original desde el inicio. Unificar Home y Search Properties, conservar enlaces autorizados de 10 colecciones existentes en 8 grupos de localidades, distinguir sale/rent solo cuando existen enlaces separados, ofrecer búsqueda pública de Stellar MLS y enlace a comunidades. No hay IDX directo. Pruebas previstas: apariencia desktop/móvil, selector visible y handoff a OneHome simulado sin enviar datos personales. Pendiente revisión de preview y despliegue final.


## 17 diciembre 2026 — sustitución de búsqueda pública por Stellar MLS
- Petición expresa de Tino: cambiar cada localidad, publicar y eliminar completamente enlaces de OneHome y Matrix Miami de la navegación pública.
- En la página oficial del agente Stellar MLS, se verificó el generador «Get your Buyer Link». Enlace personalizado de agente con referrer 278015732. Los enlaces se generaron seleccionando las localidades oficiales, no mediante scraping ni creando datos MLS. Wellen Park usa ZIP 34293 (área más amplia). Englewood y Nokomis son las búsquedas por ciudad; Cape Haze utiliza Placida. Florida general y Rotonda West fueron comprobados en el navegador; Stellar mostró el diálogo «Working with Sabatino?», con registro opcional y advertencia de no representación. Otros destinos se generaron en el formulario oficial; falta comprobar individualmente los resultados en vivo.
- Los dos selectores y tarjetas por localidad usan enlaces oficiales, incluyendo Sarasota y Longboat Key, con mismo tab. Para rentas/tipos se utilizan filtros de Stellar. No se puede insertar un botón en la página externa, por lo que se indica el botón Atrás del navegador. No se accede ni republica feed IDX.
- Archivos modificados: boca-grande-florida-real-estate.html, boca-grande.html, buy.html, buyer-property-search.html, cape-haze-placida-florida-real-estate.html, cape-haze.html, englewood-manasota-key-florida-real-estate.html, englewood.html, florida-gulf-coast-condos-for-sale.html, florida-gulf-coast-homes-for-sale.html, index.html, nokomis-casey-key-florida-real-estate.html, nokomis-casey-key.html, punta-gorda-isles-florida-real-estate.html, punta-gorda-isles.html, rotonda-west.html, sarasota.html, search-properties.html, siesta-key-longboat-key-florida-real-estate.html, terms.html, venice-florida-real-estate.html, venice.html, wellen-park-florida-real-estate.html, assets/fc-location-search.js, assets/site.js, assets/language-dropdown.js, .github/workflows/browser-layout.yml. Cambio de lógica y traducciones compartidas, conservación del marco y del diseño; CI actualizada para comprobar enlaces Stellar y navegación simulada. Pendiente resultado de CI, confirmación Cloudflare y comprobación browser después del commit.

- Publicación inicial ae74fad4971b0bf2e6b081512348f9393fdf70b7 confirmada por navegador en floridacostiera.com/search-properties. 11 localidades más opción inicial; cero enlaces antiguos en DOM observado. Prueba real del selector Rotonda West abrió Stellar en la misma pestaña, 698 resultados observados y diálogo de agente; Back regresó a Florida Costiera. Revisión estructural anterior detectó una aserción del proveedor antiguo, no un fallo de navegación. Tras instrucción de usar exclusivamente Stellar MLS, se retira también el proveedor anterior de New Construction preservando 9 ciudades y 16 ZIP codes, todos generados mediante el diálogo oficial del agente. Babcock Ranch se abre por ZIP 33982; sin filtro preaplicado de viviendas nuevas, se informa revisar año de construcción y tipo dentro de Stellar. Actualizada la prueba estructural para verificar los nuevos enlaces y rechazar proveedores anteriores. Pendiente comprobación del segundo despliegue y CI.


## 17 diciembre 2026 — Port Charlotte, propiedad destacada y búsqueda City / ZIP
- Tino confirma mantener el diálogo de agente de Stellar y solicita Port Charlotte en la cuadrícula y dropdown, opción ZIP y diseño elegante. Generador oficial del agente comprobado para 33981, 33921, 33946, 33947, 33948, 33952, 33953, 34223, 34224, 34228, 34236, 34242, 34275, 34285, 34292. Se conservan los ZIP oficiales anteriores. En el perfil público se observó 1 propiedad en venta en 12198 Kneeland Terrace, Port Charlotte. No se copian datos ni imágenes MLS.
- Home y Search Properties: selector compartido City / Community y ZIP Code; 12 opciones de ciudad/comunidad, 32 ZIP regionales previamente generados; otros ZIP mediante búsqueda de Florida en Stellar. Todo conserva referrer 278015732, diseño navy/dorado y navegación en la misma pestaña. Nuevo artículo de Port Charlotte con enlace a la presentación existente de Kneeland, foto propia de la galería (Front at sunset), sin cambiar la página original. La cuadrícula ahora tiene 9 tarjetas. No se cambian otros proveedores ni se activa IDX. Se actualiza QA de navegación y validación de destinos. Pendiente publicación y confirmación en vivo.

- Corrección adicional de Questions reportada por Tino: en producción se reprodujo que el botón Explore your ideal coast actualizaba el hash pero no llegaba al formulario (contenedor fuera del viewport). Causa: el listener antiguo cancelaba la navegación y buscaba .coast-wrap, inexistente en el formulario compartido actual. Ahora Tell Tino about your plans desplaza y enfoca el formulario .lead-intake-inner con margen de cabecera, conserva el hash y respeta reduced motion. Se fusionan las dos secciones de créditos en una plegable después del formulario, conservando las dos fuentes/licencias, y se compacta el espacio de la llamada final. QA de navegador añadida.

- Tino detectó duplicación del botón Search Properties en portada. Eliminado el CTA izquierdo redundante; se conserva el botón del buscador y Explore Communities. La captura reveló también la reaparición del hotel Biltmore de Coral Gables en la tarjeta de Rotonda: sustituido por fotografía NASA auténtica de la región Rotonda/Englewood (Wikimedia Commons, dominio público de EE. UU.), con crédito actualizado y sin alterar las demás fotografías. Se retira la asignación antigua del registro de fotos activas, se conserva el archivo histórico. Port Charlotte se incorpora también a la franja de localidades de Home.

- Verificación producción d94e2b98e26da49cc84b828bb0bddd8b54ef5ac8: Home contiene 12 ciudades y 32 ZIP; modo ZIP visible y City desactivado al seleccionar código. Prueba real de 33981 abrió Stellar, con nombre de agente visible. Search Properties muestra 9 tarjetas y link a Kneeland; portada no tiene CTA Search Properties duplicado ni foto Biltmore. Questions: clic real llevó el cuadro de contacto a 108 px bajo el header de 94 px, foco lead-heading; una sección de créditos. El scan estático de 50 archivos HTML raíz no encontró enlaces internos con anclas inexistentes; se detectaron múltiples fotografías ilustrativas de fuera de las zonas, y varios pies de foto que describen otra imagen. Revisión editorial y visual completa aún pendiente.
- Tino pidió mostrar Kneeland y esperaba el mismo marco que las demás páginas. Se verificó que el antiguo listing conservaba header/footer independientes, sin enlace para solicitar visita. Se integra el header/footer canónicos, mismas rutas y control de idiomas, permanecen noindex/nofollow y ruta privada de presentación; 33 figuras y hero comparados byte por byte sin cambios. Se añade contacto por email (asunto de showing para Kneeland) y teléfono oficial. Eliminado segundo enlace idéntico al listing en tarjeta Port Charlotte (dirección queda como texto). QA de galería y del marco de listing en los tres anchos incorporada. Pendiente verificar publicación de este cambio.


## 17 diciembre 2026 — Separación definitiva de My Closing Timeline
- Tino solicitó retirar inmediatamente el antiguo planificador de Florida Costiera en Buy y el bloque asociado en Sell, recuperando y conservando toda la información original de compradores y vendedores. Se elimina la herramienta completa (formulario, vista previa, recordatorios, script, estilos y enlace), no el contenido educativo de las páginas. En Sell se elimina el cuadro de promoción del cronograma, manteniendo las siete etapas de la transacción. Se eliminan enlaces al planificador en todas las guías y el mapa del sitio. El proyecto independiente My Closing Timeline no se modifica. El código histórico permanece recuperable en Git y no se sirve desde el dominio público; la auditoría ahora impide reintroducir el planificador y verifica el contenido original de Buy, Sell y sintaxis JS. Pendiente verificar publicación y auditorías.

- Commit ac02992a8d12a8c6c30e685d3aec30f441ee925a: auditoría estructural aprobada en ambas ramas; navegador en producción confirmó contenido original Buy y Sell, sin cronograma ni enlaces. El guard de integridad Questions ahora reconoce el cierre de main correcto tras el script de 1,010 preguntas, manteniendo la comprobación contra texto sobrante.
- Tino rechazó la imagen anterior de Calculators. Se crea una ilustración editorial fotorrealista propia (calculadora, maqueta de casa, documentos; sin personas) mediante imagen generada, convertida a WebP (1400×933; 154 KB), con atribución honesta. Retirada fotografía urbana incorrecta del fondo y la anterior foto del profesional. Banner crema/navy/dorado y contacto con contraste; todos los cálculos permanecen intactos. Archivo images/calculator-hero-real-estate.webp; pendiente comprobación del despliegue.


## 18 diciembre 2026 — Google Analytics Florida Costiera
- GA4 Measurement ID G-8W6C9LCS43 (solo Florida Costiera). Integración central en middleware de producción, incluido Kneeland, sin cambios de diseño ni enlaces. Preview sin analítica. Aviso existente con opción explícita permitir/declinar; publicidad desactivada y URL inicial sin parámetros. Política de privacidad actualizada. No tocar OceanFL, ShowingNew ni casasfl.com. Sin nuevos planes de pago. Pendiente comprobar despliegue y recepción de datos en GA4 Realtime; no afirmar recepción hasta verificar.
 - Prueba local Node: syntax de ambos JS, ausencia de carga sin permiso o en preview, carga con permiso y URL sin query, inyección Home y Kneeland aprobadas. Prueba de interacción visual y GA4 pendiente.

- Verificación pública de c47de2a: Home muestra etiqueta y opciones Analytics. Se detecta carrera de carga con el aviso anterior (dos botones de privacidad); corregir esperando evento load y conservar un solo aviso. Permitir nuevamente activa consentimiento tras retirada. Pendiente comprobación final y Realtime.

## 18 diciembre 2026 — video de 12198 Kneeland Terrace
- Tino entregó dos videos propios y pidió incorporar uno al listing existente. Seleccionado Full Tour (65,83 segundos, fuente vertical 1080×1920, H.264/AAC), optimizado a 720×1280 con fast-start (5,5 MB), poster del propio video. Reproductor nativo con controles, playsinline, sin autoplay y sin precarga de video; sección al lado del overview en desktop y arriba del overview en móvil. Enlace Video tour en navegación interna. No se modifica galería, precio, contacto, encabezado, pie, noindex ni QR/URL.
- Archivos: private-preview/12198-kneeland-terrace.html, assets/listings/kneeland/full-tour.mp4, assets/listings/kneeland/full-tour.webp. Comparación local: 33 figuras y todas imágenes embebidas intactas; controles, ancla, rutas y metadatos verificados. Decodificación completa FFmpeg sin errores. Chromium local no pudo iniciarse por binario faltante; comprobar presentación/reproducción en navegador después de publicar.

- Publicación confirmada del commit f7f6326bf16a4b2b8701b0dc576290804fcbd673: navegador en https://floridacostiera.com/private-preview/12198-kneeland-terrace#video-tour mostró la sección junto al texto; clic Play avanzó a 2,21 s de 65,85; sin error de video; 720×1280, 33 figuras y sin overflow horizontal a viewport desktop 1363 px. Prueba móvil física pendiente. QA estructural global detectó error ajeno a esta edición en sync-inquiry.mjs (licenses indefinido); no se alteró ese flujo. Pruebas de privacidad locales aprobadas.


## 18 diciembre 2026 — ShowingNew exclusivamente para New Construction
- Tino ordenó sustituir únicamente búsquedas New Construction por su portal personalizado https://www.showingnew.com/sabatinocampilii (sin 3). Se mantuvieron intactas las páginas y destinos de reventa y alquiler Stellar MLS. Se verificó en vivo la marca de Sabatino y los resultados para las 9 ciudades originales, los 17 ZIP existentes, seis ciudades adicionales de Sarasota/Bradenton y nueve ZIP adicionales. Resultado: 16 selecciones ciudad/comunidad y 26 ZIP (41 destinos geográficos únicos, Wellen Park y ZIP 34293 comparten búsqueda expresamente identificada como área). 33909, 33954, 34285 no tenían inventario al comprobar; búsqueda válida. Se verificó un portal Broward por consulta de Tino, sin agregarlo al sitio aún. No se dispone de enlaces individuales de builders en la página actual; ShowingNew permite ver constructores y comunidades en sus resultados. Se actualizan página, índice JSON, allowlist compartida únicamente para obra nueva y pruebas de integridad. No se copian datos ni fotografías. Pendiente confirmación final de despliegue y conducta de página pública.
 - Verificación local: check-new-construction.mjs pasó con las páginas Home, Search Properties, Questions y New Construction recuperadas de main; node --check de JS compartido y check-website14 pasó. Escaneo de las 36 páginas del sitemap no encontró destinos New Construction o ShowingNew fuera de New Construction antes del cambio. No se ejecutó QA estructural global, por checkout parcial y conflicto previo conocido.

- Publicación de e87f8856a confirmada en https://floridacostiera.com/new-construction: 42 opciones y 42 enlaces geográficos al portal correcto; prueba real con 33981 mostró 8 viviendas de obra nueva en la misma pestaña; Back regresó a la página. Sin overflow en el viewport de escritorio observado. La auditoría global volvió a detenerse en el error previo de sync-inquiry.mjs (licenses indefinido).
- Tino aprobó mantener la especialización Gulf Coast y no duplicar un directorio de Broward County. Renombrado el acceso general en New Construction a Search Anywhere in Florida; lleva al buscador personalizado de ShowingNew para escribir cualquier ciudad o ZIP de Florida. Las 42 opciones regionales, buscadores Stellar de reventa y alquiler y demás páginas no se cambian. Prueba específica añadida al checker.

- Publicación de 86af7426 confirmada: enlace Search Anywhere in Florida abrió el buscador personalizado de ShowingNew (campo City/ZIP/Community) en la misma pestaña y Back volvió correctamente. Tino pidió que All Florida sea visible en el selector: se añade como primera opción preseleccionada, que abre el buscador general de su portal, no un listado agregado estatal. 42 destinos regionales permanecen, 43 selecciones en total. Se mantiene la separación total con Stellar MLS.

- Publicación de 5ce800c0 confirmada: All Florida visible y preseleccionado, 43 opciones, prueba real abre https://www.showingnew.com/sabatinocampilii y Back retorna. Tino observó que es redundante pasar por Florida Costiera cuando ShowingNew ya incluye buscador completo y su fotografía. Nuevo flujo: la entrada New Construction conduce directamente a su portal personalizado con redirección 302 reversible de /new-construction y variantes, sin pantalla intermedia, sin 3, sin iframe ni copia de interfaz. Archivo original y directorio regional conservados en fuente para recuperación, no visibles en el flujo público. Se retira la URL redirigida del sitemap y se ajustan pruebas; reventa y alquiler conservan Stellar MLS. Pendiente verificación pública de la redirección.

## 18 diciembre 2026 — Widget oficial de ShowingNew
- Tino solicitó recuperar la página New Construction con su foto, el atardecer original y enlaces agrupados; aportó el HTML generado en NewHomeSource Professional / Stellar MLS > Widgets. Se usa el formulario oficial y su endpoint POST personalizado sin 3, parámetros de tipo de vivienda/precio/habitaciones/baños/superficie y crédito Powered by. Se elimina ubicación inicial Tampa (campo obligatorio, admite cualquier localidad), se abre en la misma pestaña, se limita el reset CSS al widget y se mantiene el encabezado y pie canónicos. Se reutiliza su retrato existente y el fondo propio Sunset-Flip optimizado. 42 selecciones geográficas previamente comprobadas se agrupan en Sarasota/Bradenton, Charlotte/Punta Gorda y Fort Myers/Cape Coral; el buscador admite otras regiones de Florida. Se retira redirección y se restaura sitemap local. No se agrega IDX ni se alteran búsquedas Stellar. Tino pregunta por encapsular resultados completos; la documentación del proveedor y Stellar confirma widget, no autorización para enmarcar todas las páginas del portal. No se implementa iframe de resultados sin confirmación del proveedor. Pruebas locales de rutas, widget, filtros, enlaces y separación Stellar aprobadas. Pendiente verificación en producción de formulario POST y apariencia.
- Publicación 425a9c5d confirmada: widget oficial visible en Florida Costiera, fotos cargadas, campo vacío, 42 enlaces agrupados, sin overflow en escritorio 1363 px. Prueba real del POST con 33981, FL abre 8 homes en el portal personalizado en la misma pestaña; Back devuelve la página local. Se mejora contraste del crédito y aviso del proveedor en el último ajuste. Verificación móvil física pendiente.
- Tino solicitó eliminar el recuadro del retrato, reflejarlo hacia el buscador y alinear ambos. Se quita tarjeta rectangular, se amplía el retrato circular original y se refleja horizontalmente por CSS únicamente (sin modificar imagen fuente); ambos comienzan a la misma altura. Ajuste móvil mantiene retrato pequeño. Widget, enlaces y proveedor permanecen intactos.
- Tino indicó que los desplegables ocultaban las localidades y pidió alineación elegante del título. Se reemplazan por cuatro tarjetas geográficas abiertas y dos bloques de condados y amenities. Conservados todos los 42 destinos anteriores; añadidos Saint Cloud, Hollywood, ZIP 33953, 33914, 34771, cuatro condados (Sarasota sin duplicar), ocho amenities de Punta Gorda y acceso a todas sus comunidades. Los enlaces adicionales se tomaron del portal personalizado oficialmente visible; no se copian listings ni cantidades variables. Título serif alineado al centro del widget y subtítulo refinado; retrato y sol intactos.

- Tino pidió investigar online los mejores consejos al comprador de obra nueva y por qué contar con un profesional propio. Se consultan Florida Bar (compra y construcción), DBPR, NAHB, CFPB, NAR, NewHomeSource Professional, Florida Statutes 475.278, 553.837 y 190.048, FEMA y Florida DOR. Se sustituye la antigua sección breve por guía inglesa de 12 consejos en cuatro fases, con explicación equilibrada de contratos del constructor, representación y honorarios negociables, registro con builder, precio real, HOA/CDD, abogado, depósitos y contingencias, financiación, retrasos, change orders, inspecciones, punch list, garantía legal limitada y documentación posterior. Fuentes enlazadas dentro de la página; aclaración educativa, sin garantizar comisión del constructor ni derechos no contractuales. CTA guía en directorio y contacto antes de primera visita. Widget y 60 enlaces de ShowingNew intactos.


### 2026-12-18 — New Construction: buyer warning and scannable guide
- Added prominent warning below the official search hero, before the visible locality directory; direct jump to 12 essential buyer questions and direct contact before first builder visit.
- Replaced the text-heavy card grid with four stages, twelve accessible native disclosure questions, visible one-line takeaways, and retained detailed guidance and 13 source references; shortened the adviser panel and placed its fee/relationship explanation in an expandable disclosure.
- Official ShowingNew form and 60 locality links unchanged. Updated and passed `check-new-construction.mjs` locally. General `check-website14.mjs` could not run in the partial validation workspace because `site-map.html` is absent.
- Main page commit: 03515573e62d24f1f7cdaa709cab89540e5e69a7; QA commit: 13c17154aeb12d116d6af24abfbdc45a49672ded.


### 2026-12-18 — Integrated first-visit buyer advisory
- At Tino’s request, the guide is now one continuous five-stage sequence, with the former separate dark adviser panel integrated as the first stage, followed by the original four stages and a dark final contact CTA.
- A prominent advisory recommends involving an agent before making first contact with or registering with the builder. Three visible questions explain first-visit registration, negotiated compensation (builder payment may cover fees, but no universal guarantee), and why buying directly does not guarantee a discount. Ask for a written like-for-like comparison. No accusations against builders or guarantees of free services.
- All 15 expandable questions, 13 source links, official ShowingNew form and 60 directory links retained; removed duplicate guide link from directory heading. Local `check-new-construction.mjs` passes.
- Page commit 8450a31fe0f28c0dc65c34f948b264155595d160; test commit 65f1810ec7523e8af75fd33a4ffe70f4d7c4c756.


### 2026-12-18 — Concise first-visit guidance
Replaced the three first-visit answers with short practical language: accompany/register with agent, advocate for buyer's interests, potential $0 out-of-pocket brokerage fee when builder fully covers agreed fee, and no automatic discount for purchasing without an agent. Removed the technical fee paragraph as requested, without promising universal free representation or accusing builders. All 15 questions and 60 links remain; local New Construction check passed. Page commit fb1e6a9ab7299739cf4a32dee454cc06d1950517; QA commit 2ac56ea2f7f068d384116e9f306469d2a0bb0ad7.

### 2026-12-18 — Consistent guide styling
Applied the 3px gold left accent to every question group across all five stages, not only the first visit. No text, links or behavior changed. Page commit a7c02a800ce0d7538f7cba962d2a07fae2b6d7b9.

### 2026-12-18 — Buyer-agent education, not personal promotion
Rewrote every buyer guide question and answer to concentrate on practical value of the buyer's own agent: registration, negotiating full purchase package, deposits, attorney review, financing, schedule, change orders, inspections, closing and warranty follow-up. Added 16th question about possible closing-cost credit from brokerage compensation, with approval/disclosure and no-guarantee qualification (Florida Realtors compensation and advertising resources). $0 out-of-pocket only when full agreed fee covered by builder. Removed Sabatino-specific promotion from advisory and guide, retaining official identity elsewhere and a return to ShowingNew search CTA. 16 questions, 5 stages, 15 source links, 60 directory links. Local checks passed. Main page e97adc2e5b1d93cf5bb7079ceb9246ce65123dc1; QA 2a35dce9dba1c17a99d647ca3d8d2038d486d388.

### 2026-12-18 — Exact return navigation
Added Back to buyer advice links at guide heading and final panel, targeting #fc-nc-alert-title with sticky-header scroll offset (125px desktop, 103px mobile). Preserved separate Explore new homes link. Page commit a84e7002d3ad948220ef257969e0ceb8c6f08f82; QA b5aa80f3df815892f2cca342e0a30a26d3e39198.

### 2026-12-18 — Statewide vs. location search
Added a visible search choice below the New Construction title: Search anywhere in Florida targets the original ShowingNew widget; Browse cities & ZIP codes targets the location directory. Replaced the duplicate final guide links with one Choose where to search CTA pointing to the choice; retained the small upper guide Back to buyer advice link. Exact local anchor handling with header offsets; original widget and all 60 listing links unchanged. Local check-new-construction passes. Page commit 13f855d88a804a6fb3e8bf05d614072075e90308; QA bdd9b0541fa6c92f0bf6a0f7c07c0814b950fade.

### 2026-12-18 — Final guide button corrected
Per Tino’s clarification, the final dark guide panel now has a single Back to the buyer’s guide button targeting the guide heading (#fc-newbuild-diligence-20261012), not the hero search options. Local checks passed. Page commit 700d43b71c68ccd0bf4cbdfebfa9533810f7ebc6; QA cb927b69f988a35dd224447d673fef3e46f57028.


### 2026-12-19 — Branded locality introduction before results
At Tino’s request, the market dropdown’s 22 manual city/county selections now open a local panoramic introduction with a location-specific title, enlarged original transparent portrait, and explicit link to official ShowingNew results. Existing city/county directory links with matching destinations use the same introduction. Featured daily-update link remains the official ShowingNew automatic market; no claim that other city results are a provider daily feed. State persists through the market URL and browser back. Original search, filters, guide, and official destinations preserved. JavaScript syntax validated; GitHub main commit a0315a1201d1a2476aa2caae1bad0fb7b09c417f. Production still showed previous version on first check; live deployment pending verification.


### 2026-12-19 — Rollback of intermediate locality presentation
Tino rejected the intermediate branded presentation. Restored new-construction.html byte-for-byte to the prior blob 186b86084216e3df8ba2baca9208e33b6d2f34d9 (rollback commit a9f7fc6912b4d2e07a0a92c5d283b468cbd5a2d8). All 84 ShowingNew links, search widget, filters, regional directory and buyer guide retained. Verified production: intermediary absent; selecting Venice in the dropdown opened official personalized ShowingNew results directly with Sabatino's header; browser Back returned to Florida Costiera. The large What's New Today banner remains controlled by ShowingNew; per-locality daily-update customization has not been established. No further design changes made. Retain prior version and verify appearance/function/navigation before any future new public design change.

### 2026-12-26 — Encabezados comunitarios 01 y 02 (Preview V6)
- Solicitud de Tino: sustituir el fondo blanco del 01 y el azul marino del 02 por dos colores distintos y elegantes. Nuevo 01 champán cálido (#E7DED0), nuevo 02 verde salvia costero (#D6E5E2), ambos con borde, acento lateral y espaciado coherentes. Solo CSS compartido; Port Charlotte conserva su encabezado no numerado y las secciones 03–05 no cambian.
- Revisión estática local: 15 encabezados 01 y 16 encabezados 02 en las páginas que comparten CSS; contraste calculado 4.88:1–8.72:1 para textos principales y subtítulos (sin opacidad). Chromium local no pudo iniciarse; validación visual de escritorio/móvil pendiente. No se modificó main ni se autorizó producción. Commit CSS: 09687fdc2db35b64b2c4b6574ac4179b25606af8. Verificar Preview y caché antes de fusionar.
- Verificación posterior real en Chrome (Preview inmutable https://ebb3f080.florida-real-estate.pages.dev/rotonda-west#fc-community-lifestyle): ambos colores exactos, altura igual de 110.19 px, padding 23 × 25 px y radio 8 px; captura de escritorio con títulos legibles. Main conserva el blob original. Verificación móvil pendiente.

### 2026-12-26 — Regla común de encabezados y botones de comunidades (Preview V6)
- Tino pidió evitar 2, 3 y 4 botones mezclados entre comunidades y separar las acciones del párrafo. La regla es exactamente dos acciones principales visibles en el hero: compartir búsqueda y explorar propiedades MLS (misma pestaña, referrer 278015732), margen de 20–28 px, tipografía y alineación comunes, fotos originales preservadas. Los enlaces secundarios (contacto, retorno, Longboat Key) permanecen disponibles debajo del hero. Los títulos 01/02 quedan en champán/salvia y alineados a la izquierda. Cambios: ba3c8be, 25cf0c0, 2103773, b76a03b.
- Chrome Preview: 17 rutas examinadas (6 redirecciones a canónicas), las 11 comunidades distintas muestran dos botones y margen de 28 px en escritorio tras adaptar Sarasota. Traducción española de Rotonda West mantiene el nombre propio; se reprotegen topónimos tras traducción (3802824, c21d944) y se evita juntar palabras si el traductor elimina puntuación (2dcb9c0, pendiente verificar visualmente).
- Se añadieron comprobaciones de los dos botones, margen mínimo, ancho móvil, referencia MLS y misma pestaña a Browser layout audit (ac44d7e), 1440/768/390 px. Validación móvil/CI pendiente de resultado. Sin cambios a main ni publicación en dominio oficial. No se considera concluida la auditoría global de ayer: deben verificarse las incidencias de otras páginas, las pruebas preexistentes y el inventario de fotografías del listing antes de declarar cierre.

- Validación automatizada concluida en Chromium: GitHub Actions run 51959700259, commit ac44d7e, 53 páginas × 3 tamaños (1440, 768, 390), 159 comprobaciones sin fallos. Las 11 comunidades canónicas cumplen la regla de 2 botones, referencia MLS, margen y ancho de pantalla. Autorización explícita de Tino el 26 de diciembre de 2026: «publica y termina antes que me bloqueen». Se autoriza incorporar a main exclusivamente los cambios validados del preview (6 archivos, incluidos documentación y test); no reponer fotografías ni cambios de archivo antiguo sin validación. Las pruebas estructurales antiguas del ZIP local requieren reconciliación con la fuente vigente; no se confunden con el resultado del navegador.

### 2026-12-26 — Estabilidad del cabezal al recargar en otro idioma
- Primera publicación autorizada: main actualizado sin forzar a 833ae96b5062fd71c3221893fbc8a5b0629f488b; auditoría Chromium de main run 51961095800 aprobada. Al primer acceso, floridacostiera.com todavía mostraba la versión anterior (despliegue/caché pendiente). El QA estructural heredado run 51961095788 falla por la cabecera estática divergente del listing privado; se registra, sin declarar cierre global ni modificar la galería.
- Tino observó parpadeo inglés/idioma seleccionado. Se unifica la clave de idioma guardada de los motores nativo y Google, se restaura antes de mostrar las etiquetas, se reservan anchos fijos para los controles y se incluye un fallback de 1,2 s si JavaScript no responde. No se oculta contenido ni se elimina Google Translate. La traducción de todo el cuerpo todavía depende del proveedor externo y puede llegar después de la carga inicial.
- Probado en Chromium en los cinco idiomas guardados a 1440/768/390px, verificando etiqueta, altura, posición y ancho estable del cabezal; también 159 comprobaciones generales de layout. Run 51961420495, commit 06e5ceb, aprobado. Cambios solo en CSS y JS compartidos + QA; listo para incorporar a main bajo la autorización vigente de Tino.


### 2026-12-26 — Revisión adicional del controlador de traducción (rama de revisión)
- Sobre main d0035fb: el observador de estilos podía reprogramar mediciones al escribir de nuevo los mismos estilos del iframe oculto. Escrituras idempotentes; protección de nombres en mayúsculas/minúsculas conservando su grafía original; protección inicial anticipada y reparación de espacios agrupada una vez por frame para limitar trabajo DOM repetitivo. No se cambian rutas, textos, colores ni fotos.
- Verificación local: node --check y check-translation-layout.mjs con seis páginas actuales (Home, New Construction, Port Charlotte, Rotonda West, Site Map, Venice). Se añadieron pruebas de idempotencia tras 10 observaciones, recuperación del iframe visible, nombres y límites de palabra. El navegador local no inició porque faltaba el ejecutable Chromium; falta comprobar los cinco idiomas reales y la ausencia de parpadeo a 1440/768/390 px. No publicar en main antes de esa comprobación y autorización.

- GitHub Actions run 52001559282, commit f3b3c69: 159 pruebas de layout (53 páginas, 1440/768/390 px), cero fallos. Cloudflare Preview confirmado: https://060d5482.florida-real-estate.pages.dev. Prueba Chrome real de Rotonda West: cinco idiomas, nombres intactos; cabezal 94 px, top 0, sin overflow a 1348 px. Port Charlotte en español conservó nombre. Sin embargo, al pasar entre idiomas Google revertía momentáneamente a inglés y una transición English→Español necesitó recarga; no se considera cerrado.
- Segunda corrección aislada: los cabezales que ya tienen diccionario nativo completo (p. ej. Rotonda) reciben directamente el idioma seleccionado antes de Google Translate, con marca notranslate y sin escrituras idénticas. El cuerpo y los encabezados sin diccionario siguen dependiendo del traductor. Prueba local Node de las cinco traducciones y de idempotencia aprobada; falta verificar el nuevo Preview. No se cambia main.

- Preview 65e8d1d4 de 7c8e2eb: Chrome confirmó los cinco títulos nativos de Rotonda West, incluyendo English→Español, inmediatamente y tras 500 ms, sin texto inglés intermedio observado en las muestras; 94 px de header/top 0/overflow 0 a 1348 px. El atributo de idioma global de Google llegó a auto al volver al español, por lo que la traducción del cuerpo aún requiere revisión. Check browser-layout aprobado.
- Tercera corrección: diccionario local de los encabezados de comunidades H1, H2 de bloques y subtítulos 01–05 (incluidas variantes de Port Charlotte y Sarasota); respeta nombres oficiales y usa conjunciones del idioma. Se limita a títulos conocidos, sin cambiar CSS, fotos, textos del cuerpo o HTML de las páginas. Pruebas locales: 164 ocurrencias de títulos y subtítulos en 17 páginas, cinco traducciones por ocurrencia; cambio capturado antes de Google, verificado English→Español. Falta validación visual del nuevo Preview y de todo el cuerpo en cada idioma. No publicar main todavía.

- Preview 3ba06100 / e12af1a: Chrome real confirmó Rotonda West en cinco idiomas y el regreso English→Español en sus cinco bloques (muestras inmediatas y a 450 ms sin cambiar texto ni geometría del cabezal de 94 px), y las 11 comunidades canónicas en español tras inicialización. Todos los títulos de capítulo observados estaban marcados translate=no; sin overflow a 1348 px. El check browser-layout completó con éxito. Traducción automática del cuerpo siguió presentando inconsistencias de idioma en la transición English→Español (Google lang=auto), y al abrir una página nueva puede verse inglés antes de la inicialización; no se considera cierre total.
- Tino mostró captura de una copia local antigua (FloridaCostiera-Final-Review/rotonda-west.html) con 01 blanco y 02 azul marino. En Preview se comprobaron 01 #E7DED0 y 02 #D6E5E2 y 03 previo #F1E7D6. Para diferenciar claramente 03 se cambia a lavanda grisácea #E4DFED, texto #343047, rótulo/número #524362, acento #7B6890; 01, 02, 04 y 05 intactos. Contraste de texto 9.69:1 y rótulo 6.88:1 antes de opacidad; prueba local de los tres colores aprobada. No se sobrescribe carpeta local del usuario ni main.

- Preview 5fbc3678 / eaa73da: Chrome confirmó en las nueve comunidades numeradas 01 #E7DED0, 02 #D6E5E2 y 03 #E4DFED; 04 y 05 intactos. Sarasota conserva 02/04 y Port Charlotte sus bloques sin números. Sin overflow en las once rutas a 1348 px. GitHub Actions run 52003151996: 159 comprobaciones (53 páginas × 3 tamaños), cero fallos. Tino respondió «perfecto» al resultado.
- Tino señaló el divisor decorativo «Local questions · practical answers» entre 01 y 02. Se oculta únicamente el divisor inmediatamente anterior a #fc-community-qa, mediante CSS compartido: los bloques coloreados y sus márgenes ya separan el contenido. Prueba estática de alcance aprobada; pendiente revisar nuevo Preview.
- Inventario de 12198 Kneeland Terrace: recuperado el consolidado FloridaCostiera-Consolidado-2026-12-24.zip (versión 6, 35 figuras) y comparado con el HTML actual de GitHub (33 figuras). Las 33 coinciden por longitud y huella de contenido base64; faltan exactamente «Front aerial at sunset — AI-enhanced image» y «Patio aerial at dusk», ambas presentes en el ZIP, no repuestas ni publicadas todavía. Verificar etiquetas y alcance de la restauración antes de incorporar.

- Restauración en rama de revisión de Kneeland Terrace: recuperadas exactamente las figuras 1 y 2 del ZIP del 24-dic, sin alterar los datos de imagen de las 33 restantes ni la vista aérea principal. Contadores de navegación, texto y botón/visor actualizados a 35; índices show(0–34) verificados. Conservados noindex,nofollow y aviso de imagen aérea generada/mejorada por IA; la primera figura recuperada conserva su etiqueta AI-enhanced. Pruebas estáticas aprobadas; comprobación funcional de Preview pendiente. No se modifica main ni se autoriza uso en MLS.

- Preview 3cf9dff7 (36f297b): Chrome confirmó 35 figuras, expansión de las 35, carga de ambas recuperadas y navegación del visor 1/35 → 2/35 → 3/35. Se mantiene noindex,nofollow. La auditoría estructural histórica run 51961095788 señalaba divergencia del encabezado de la propiedad frente a Home. Se sustituye exclusivamente el header por el mismo HTML de Home, se asegura la ancla de accesibilidad, se convierten enlaces relativos a rutas de raíz equivalentes (sin base que desvíe el salto), y se iguala versión del JS de navegación. Prueba estática: 36 imágenes incl. hero idénticas, 35 figuras, header idéntico, noindex intacto. Pendiente prueba Chrome y auditoría estructural completa; no se modifica main.

### 2026-12-26 — Auditoría estructural integral de la rama de revisión
- PR borrador #3 creado exclusivamente para revisión, sin fusionar; main permanece d0035fb. Preview 26a7422e (aa214e3): Chrome confirmó header único de 94 px, logo actual, destino de salto accesible local, 35 figuras y expansión; noindex conservado.
- Workflow estructural habilitado en la rama de revisión y pruebas individuales añadidas como diagnóstico si falla el agregado. Run 52005257863 identificó seis causas, sin ocultar fallos. No reescribir páginas por discrepancias de versiones antiguas.
- Formularios: las 39 secciones coincidían exactamente con su plantilla; sincronizador actualizado a inquiry-form.js?v=20261222-5lang, conserva orden existente y no reinstala código anterior. CI 52005544347 confirmó las 39 páginas y cero formularios antiguos. Site Search compara 39 destinos únicos contra 38 URLs canónicas de sitemap + ancla de inversión; pruebas de búsqueda, modal, foco y consultas ES aprobadas. Se alinearon pruebas del menú nativo y enlace de contacto con las rutas relativas equivalentes aprobadas.
- Layout: 52 páginas usan page-layout.css?v=20261223-elegant y el footer maestro byte a byte; se sincronizó únicamente el archivo de plantilla de respaldo. CI confirmó ancho, footer, estructura. Calculadoras: prueba del controlador actual (iframe PDF y clipboard HTML/texto + borrador de email) pasa las siete; cálculos, escenario de seguros, exportación y navegación verificados sin enviar emails ni imprimir documentos. No se modificaron fórmulas.
- New Construction: conservado widget oficial, retrato original, 60 enlaces personalizados (18 ciudades, 4 condados, 29 ZIP, 9 features incl. all communities), 4 desplegables nativos, 16 preguntas/5 etapas/15 fuentes; campo de ubicación obligatorio para impedir envío vacío, advertencia previa a visita restituida antes del directorio, y disclosure «ShowingNew — new homes only» añadido en introducción sin rediseñar. Validación local de controles, rutas y CTA aprobada. Los enlaces personalizados directos de Port Charlotte se admiten únicamente para esa ciudad, misma pestaña. Se repuso imagen asignada fc-editorial-196.webp de New Construction, antes duplicaba la de Wellen Park; el archivo coincide con el ZIP del 24-dic por Git blob 0092d479594517fbd88cbd007a9f84755cfbd98f, crédito Vomcphoto CC BY-SA 4.0 registrado. El SHA256 del manifiesto histórico difiere del archivo actual (actual 22163cc801f28f6b2610b1020a1cc186db9bdd540dda0a617cba0a6d7ea0eb50), no se altera el registro histórico sin confirmar origen de la diferencia.
- Fotografías: CI confirmó 55 asignaciones, 31 imágenes de contenido distintas y dos reutilizaciones explícitas de identidad: mismo retrato de Sabatino en Contact/Appointment y misma foto de 12198 Kneeland Terrace en Port Charlotte/Search Properties. No son fotografías editoriales duplicadas de comunidades distintas.
- Últimos resultados: CI 52006314701 aprobó las 14 pruebas individuales, privacidad, 1120 enlaces/52 páginas y 39 formularios; el agregado aún falló únicamente por disclosure de ShowingNew, repuesto en c8e7a43. Auditoría Browser layout 52006276493 aprobó 159 comprobaciones (53 páginas × 1440/768/390 px) con la galería de 35. Esperar la nueva ejecución de ambas auditorías para confirmar el cierre; traducción completa del cuerpo mediante Google sigue sin garantía de ausencia de transición, no declararla completamente resuelta. No publicar en main.

### 2026-12-26 — Auditorías completas aprobadas en revisión
- Browser layout run 52006481587 (c8e7a43): 159 comprobaciones, cero fallos, incluida galería de 35 y tres tamaños. Después solo cambió la prueba estructural del planificador de compradores, no el código visible del sitio.
- Structural QA run 52006720374 (1316409): éxito integral; evidencia de 1120 enlaces en 52 páginas, 38 URLs públicas de sitemap, 39 formularios comunes sin legados, 46 enlaces/anclas del Site Map, 55 asignaciones de fotografía, siete calculadoras/exports, Ask Tino y privacidad, etapas/planificador del comprador, New Construction y comunidades. Se adaptó la prueba del comprador al planificador actual de siete campos, seis consejos, borrador revisable y siguiente paso, sin cambiar su HTML.
- No se fusionó PR #3 ni se modificó main. Los resultados son de auditorías automatizadas con pruebas funcionales seleccionadas, no certificación de todos los proveedores externos; sigue pendiente estabilidad integral del cuerpo traducido por Google y discrepancia histórica del hash de la foto 196. No declarar aprobación de MLS ni publicar sin la decisión de Tino.

### 2026-12-26 — Cierre de recuperación de idiomas y registro fotográfico
- Corregido el reset asíncrono del selector Google Translate en assets/fc-translation-layout.js (2b709ec): máximo cuatro comprobaciones acotadas, solo reintenta con opción válida diferente, cancela solicitudes antiguas, sin recargar ni ocultar la página. Pruebas simuladas de reset/cancelación/límite/inglés añadidas en 10e874de. Structural QA 52008269121 y 52008271336: éxito; Browser layout audit 52008269151: éxito.
- Validación funcional real Chrome sobre despliegue exacto 10e874de (72b4c1c7): EN→ES→EN→ES→FR→IT→PT→EN. El segundo cambio a ES reprodujo combo vacío/lang auto, luego la recuperación restauró combo es/lang es y el párrafo completo traducido. Francés, italiano y portugués también tradujeron el párrafo; inglés volvió al texto original. El nombre Rotonda West se conservó en esos encabezados y párrafos; cabecera de 94 px en mediciones EN/ES/PT, sin overflow en PT. La traducción externa todavía tiene latencia visible en el cuerpo, no se promete traducción instantánea ni ausencia universal de transiciones o error de terceros.
- Registro fotográfico histórico: comparación del ZIP consolidado autorizado de 24-dic con su propia tabla assets/photo-ownership-20261021.json: 25 entradas con SHA256, 2 coinciden y 23 difieren (incluida fc-editorial-196.webp). Por tanto la discrepancia precede a la restauración actual y no es aislada. El archivo 196 restaurado es idéntico al ZIP del 24-dic (Git blob y SHA256 registrados arriba). Se conserva el manifiesto histórico y sus atribuciones; no se cambia masivamente el hash ni se presume causa/validación de derechos a partir de coincidencia de bytes. Una reconciliación histórica requeriría originales de octubre o registro de conversiones.
- Cierre técnico de las incidencias comprobadas en rama de revisión fc-translation-stability-review-20261226. PR #3 sigue sin fusionar; no se publica en producción ni se cambia main por esta nota.

### 2026-12-26 — Publicación autorizada y confirmación de producción
- Tino autorizó la publicación; PR #3 fusionado como 647668ddb7c821da80753bbba1e47d9fed36e7fa. Punto previo recuperable: d0035fb14131e6b397ef0d9e549bdb3a948d8fba. Cloudflare deployment c0a2cc64 aprobado; structural QA 52008965214 y browser layout 52008965165 aprobados.
- Tras una demora de propagación, Chrome confirmó floridacostiera.com/rotonda-west con bloques 01 crema (231,222,208), 02 verde (214,229,226) y 03 lavanda (228,223,237), separador display:none/0px, cabecera 94px. EN→ES→EN→ES reprodujo un reset transitorio que se recuperó correctamente; párrafo en español, nombres Rotonda West y Punta Gorda Isles conservados en las preguntas comprobadas. La traducción de Google conserva latencia y posibles problemas de redacción automática.
- En la ruta noindex de 12198 Kneeland Terrace, se confirmó galería expandida de exactamente 35 fotos y botones, noindex,nofollow y etiqueta de imagen aérea AI. No constituye aprobación de MLS.
- No fue necesario intervenir en la caché ni acceder al panel privado de Cloudflare; no se modificó DNS ni seguridad. Evidencia y estado final anotados en PR #3. Cierre de esta etapa; preservar diseño y funcionalidad y separar futuras mejoras de contenido de Ask Tino de la versión ya publicada.
