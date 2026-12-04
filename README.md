# ITIZ+ · Portal estudiantil

Sirve esta carpeta como sitio estático y abre `index.html`. El menú enlaza a las páginas independientes de mapa, carreras, trámites, actividades y contacto. El mapa conserva la búsqueda, los pines, el zoom y el trazado de rutas.

## Acceso estudiantil

`supabase-client.js` centraliza la URL y la clave publicable del proyecto Supabase. El formulario permite entrar con correo o número de control y carga el catálogo de carreras de la base de datos.

Si instalas el portal en otro proyecto Supabase:

1. Configura su URL y su clave publicable en `supabase-client.js`.
2. En un proyecto nuevo ejecuta `supabase_setup.sql` y después `supabase_portal.sql`. El primero crea el catálogo y los perfiles. El segundo agrega las solicitudes y las reglas de registro institucional. Si una instalación anterior tenía el panel administrativo, ejecuta `supabase_retirar_admin.sql` para retirar sus tablas y funciones. La consulta se detiene si todavía hay ajustes de horario guardados.
3. Habilita el proveedor de correo en Auth y agrega la URL publicada de `login.html` a las URLs permitidas de redirección. Si la confirmación de correo está habilitada, el estudiante confirma su cuenta antes de ingresar.

## GitHub Pages

Publica el contenido completo de esta carpeta, incluidos el plano y los scripts, como raíz del sitio. Si publicas la raíz de este repositorio, la entrada del portal está en `itiz_github_ready/index.html`.

## Solicitudes estudiantiles

Trámites guarda las solicitudes de ingreso, actividad, recuperación e inglés en `public.solicitudes`. Cada cuenta puede crear y consultar sus propias solicitudes. La inscripción simulada y su historial de $0.00 se guardan en el navegador.

El registro estudiantil genera el correo `l<número de control>@iztapalapa.tecnm.mx`. La cuenta se activa al verificar el correo en Supabase.
