# ITIZ+ · Portal estudiantil

Sirve esta carpeta como sitio estático y abre `index.html`. El menú enlaza a las páginas independientes de mapa, carreras, trámites, actividades y contacto. El mapa conserva la búsqueda, los pines, el zoom y el trazado de rutas.

## Acceso estudiantil

`supabase-client.js` centraliza la URL y la clave publicable del proyecto Supabase. El formulario permite entrar con correo o número de control y carga el catálogo de carreras de la base de datos.

Si instalas el portal en otro proyecto Supabase:

1. Configura su URL y su clave publicable en `supabase-client.js`.
2. Ejecuta `supabase_setup.sql` en el editor SQL. El script prepara las tablas, los permisos de acceso, el trigger que crea el perfil del alumno al registrarse y la función de acceso por número de control. Carga el catálogo inicial cuando la tabla de carreras está vacía.
3. Habilita el proveedor de correo en Auth y agrega la URL publicada de `login.html` a las URLs permitidas de redirección. Si la confirmación de correo está habilitada, el estudiante confirma su cuenta antes de ingresar.

## GitHub Pages

Publica el contenido completo de esta carpeta, incluidos el plano y los scripts, como raíz del sitio. Si publicas la raíz de este repositorio, la entrada del portal está en `itiz_github_ready/index.html`.

## Solicitudes estudiantiles

Ejecuta la versión actualizada de `supabase_setup.sql` en el proyecto Supabase configurado, incluso si las tablas ya existen. Trámites guarda las solicitudes de ingreso, actividad, recuperación e inglés en `public.solicitudes`. Cada cuenta puede crear y consultar sus propias solicitudes. El folio identifica el envío registrado para que Servicios Escolares pueda consultarlo en Supabase.
