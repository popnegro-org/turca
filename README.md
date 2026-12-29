# La Turca · Landing institucional

Landing page institucional de Ana Laura “La Turca” Nicoletti, implementada como sitio estático sin dependencias de ejecución.

## Secciones

- Portada, historia y trayectoria.
- Queen Disco: bloque de presentación, página editorial y demo de compra de entradas en `/queen-disco/comprar/`.
- Prensa con enlaces a publicaciones originales.
- Contacto y redes con CTA desde portada y prensa.
- Datos estructurados Schema.org `Person` y metadatos Open Graph/Twitter.

## Desarrollo local

Abrir `index.html` o servir el directorio con cualquier servidor estático. La página de Queen Disco se sirve desde `queen-disco/index.html`; en hosting estático, la ruta canónica es `/queen-disco/`.

## Criterios editoriales y publicación

- No se reutilizaron imágenes del repositorio externo `queen-disco`: no se identificó una licencia pública de reutilización. Las composiciones gráficas de esta implementación son CSS y tipografía, no fotografías del establecimiento.
- Incorporar retrato y fotografías de escena/local suministradas por Ana Laura o con autorización verificable del titular de derechos. Añadir textos alternativos específicos.
- Los datos biográficos se contrastaron con entrevistas y fuentes institucionales; la validación personal final de citas y datos sigue recomendada antes de publicar.
- La demo `/queen-disco/comprar/` presenta catálogo ficticio, carrito en memoria, resumen, formulario de muestra y confirmación simulada. No procesa pagos, no crea órdenes, no realiza peticiones de red ni persiste datos. Los precios y categorías son ilustrativos y no comerciales. No se copió el backend ni la lógica transaccional del repositorio de referencia.
- Confirmar canales oficiales de contacto y redes vinculadas específicamente al local antes de añadirlos.
- Definir dominio y alojamiento definitivos. No se modificó infraestructura ni producción.

## Captación y límites de integración

- La portada prioriza consultas y propuestas profesionales y dirige al canal público de Instagram actualmente presente en el sitio.
- No se publicó un formulario HTML que simule un envío: falta definir y autorizar un receptor real, el responsable de los datos y la política de privacidad. No hay endpoint `/api/contact` implementado.
- No se incorporaron datos comerciales, fechas de eventos, precios reales, pasarelas ni órdenes.

## Accesibilidad

Incluye HTML semántico, enlace para saltar al contenido, navegación móvil con estado ARIA, cierre con Escape, foco visible y objetivos táctiles mínimos de 48 px. Respeta la preferencia de movimiento reducido. Los checks estáticos de landing y demo se ejecutan en GitHub Actions.
