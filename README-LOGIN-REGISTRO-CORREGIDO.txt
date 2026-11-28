Agenda YA — Corrección de confirmación de contraseña y CTA inferior

Cambios:
- El tercer campo “Confirmar contraseña” utiliza la misma estructura/clases de entrada que el campo “Contraseña”, con altura y tipografía compactas, icono de candado y botón de ojo.
- El botón de ojo de confirmar contraseña permite alternar texto visible/oculto.
- Se eliminó el estilo anterior que expandía el campo de confirmación a una caja de 84px y mostraba iconos de ojo duplicados.
- El pie del flujo de registro ahora muestra la pregunta “¿Ya tienes cuenta?” seguida del botón azul marino “Inicio de sesión”, a ancho completo y 60px.
- En móvil, el panel de autenticación se alinea desde arriba y permite overflow/scroll, evitando que el CTA inferior quede cortado por la gran separación superior.

Archivos:
- login.html
- agenda-ya-login-crear-cuenta-cta.css

Instalación:
Reemplaza ambos archivos en la misma carpeta donde está login.html. Mantén las demás hojas de estilo y scripts. Luego invalida caché/CDN o prueba en ventana privada.
