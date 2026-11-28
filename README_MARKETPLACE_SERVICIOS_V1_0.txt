AGENDA YA — MARKETPLACE DE SERVICIOS V1.0
Parche sobre Agenda YA 6.0 de producción

ARCHIVOS MODIFICADOS
- explorer.html
- explorer.js
- public-platform.css
- public-profile.js

SQL NUEVO
- 010_marketplace_services_v1_0.sql

QUÉ INCORPORA
1. Selector del explorador para alternar entre Negocios y Servicios.
2. Búsqueda pública de servicios individuales por texto, categoría y comuna/ciudad.
3. Tarjetas de servicio con nombre, descripción, precio, duración, negocio y ubicación.
4. Acceso directo desde cada tarjeta al perfil público del negocio.
5. El perfil recibe el ID del servicio seleccionado, lo preselecciona en el formulario de reserva y abre el flujo de reserva existente.
6. Los resultados solo incluyen servicios activos de negocios activos con perfil público habilitado.

COMPATIBILIDAD
- No crea una segunda tabla de servicios.
- No reemplaza el motor de reservas ni modifica autenticación.
- No modifica RLS de escritura ni datos existentes.
- La vista Negocios conserva su RPC actual.

DESPLIEGUE
1. Realiza respaldo de producción antes de aplicar el parche.
2. En Supabase SQL Editor, ejecuta 010_marketplace_services_v1_0.sql después de las migraciones actuales 001–009.
3. Sube los cuatro archivos frontend a la raíz del sitio, reemplazando únicamente los mismos archivos.
4. Limpia caché del navegador/CDN y abre explorer.html.
5. Prueba Negocios y Servicios, filtra por texto/categoría/ciudad y abre un servicio para comprobar que el formulario muestra el servicio correcto.

VALIDACIÓN REALIZADA EN ESTE PAQUETE
- Sintaxis JavaScript verificada con Node.js (node --check) para explorer.js y public-profile.js.
- Revisión estática del SQL y correspondencia de columnas con el esquema services/businesses/business_public_profiles/business_categories usado por las migraciones del ZIP.
- No se ejecutó contra tu proyecto Supabase ni se desplegó en producción desde este entorno.
