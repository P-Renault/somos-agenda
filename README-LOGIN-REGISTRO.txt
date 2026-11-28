AGENDA YA — CTA LOGIN/REGISTRO Y CONFIRMAR CONTRASEÑA

Archivos:
- login.html (actualizado)
- agenda-ya-login-crear-cuenta-cta.css (actualizado, estilos de alta especificidad)

Cambios:
1. En login, el botón inferior “Crear cuenta” queda full-width, 64px de alto y azul marino.
2. En registro, la acción inferior muestra “¿Ya tienes cuenta?” y un botón full-width “Inicio de sesión”, azul marino, 64px.
3. El botón principal “Iniciar sesión” / “Crear cuenta” conserva azul brillante y queda a 64px, igual tamaño en ambos estados.
4. “Confirmar contraseña” usa el mismo control visual que “Contraseña”, con candado, input y botón de ojo para mostrar/ocultar.
5. Se conserva la lógica existente de auth y validación de coincidencia de contraseñas.

Instalación:
Sube/reemplaza login.html y agenda-ya-login-crear-cuenta-cta.css en la misma carpeta de producción. Conserva el resto de archivos y scripts. Limpia caché CDN/navegador o prueba una recarga forzada.

Nota: no se publicó en producción ni se modificó Supabase.
