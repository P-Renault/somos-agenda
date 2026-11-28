Agenda YA — ajuste final de botones en login y registro

Se corrige el botón principal #ayAuthSubmit:
- alto fijo y máximo de 64px, ancho 100%;
- elimina padding/line-height que provocaban que Crear cuenta creciera verticalmente;
- fondo azul marino con degradado, igual al botón “Regístrate / Inicia sesión” de referencia;
- texto centrado y flecha posicionada sin aumentar la altura;
- se aplica tanto a Crear cuenta como al botón final Iniciar sesión del flujo de registro/login.

Archivos:
- login.html (mantiene el enlace al stylesheet del parche)
- agenda-ya-login-crear-cuenta-cta.css (CSS actualizado)
- README-CTA-FINAL-64PX.txt

Despliegue: sustituir estos archivos en la misma carpeta del login.html en producción. Después purgar caché CDN/navegador o probar con recarga forzada.
