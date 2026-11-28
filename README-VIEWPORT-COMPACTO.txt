Agenda YA — Ajuste responsive para que el CTA se vea dentro del viewport móvil

Incluye login.html y la hoja CSS de overrides.

En móviles se compactan márgenes, títulos, inputs, consentimientos, botones sociales y separaciones. El contenedor deja de centrar verticalmente el formulario y comienza cerca de la parte superior del viewport. Los botones principales y el botón inferior de cambio de flujo se mantienen visibles y a ancho completo; el CSS también conserva el scroll si la pantalla es más baja.

Instalación: reemplaza login.html y agenda-ya-login-crear-cuenta-cta.css en la misma ubicación de producción. Luego invalida la caché del navegador/CDN. No cambia lógica de Supabase ni credenciales.
