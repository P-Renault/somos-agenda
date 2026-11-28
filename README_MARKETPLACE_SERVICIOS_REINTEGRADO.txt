AGENDA YA — MARKETPLACE DE SERVICIOS REINTEGRADO
Parche para Agenda YA 6.0 de producción.

Incluye:
- explorer.html: mantiene el icono superior de “Publica tu negocio” y añade selector Negocios / Servicios.
- explorer.js: alterna el modo, ejecuta RPC search_public_services y renderiza tarjetas individuales de servicios.
- public-platform.css: estilos adaptables del selector y las tarjetas de servicios.
- public-profile.js: admite ?service=<uuid>&book=1, preselecciona el servicio y abre la reserva existente.
- 010_marketplace_services_v1_0.sql: función RPC de búsqueda pública.

Instalación:
1. En Supabase SQL Editor ejecuta el contenido de 010_marketplace_services_v1_0.sql.
2. Reemplaza los cuatro archivos frontend en la raíz del sitio por los incluidos.
3. Limpia caché del navegador/CDN.
4. Abre explorer.html y selecciona “Servicios”. Comprueba búsqueda por texto, categoría y comuna/ciudad.
5. Pulsa una tarjeta y confirma que el perfil abre con el servicio preseleccionado y el panel de reserva.

No se ha ejecutado el SQL en tu proyecto Supabase ni se ha desplegado a producción desde este entorno.
