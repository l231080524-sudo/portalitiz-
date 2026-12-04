# ITIZ+ · Portal estudiantil

Sirve esta carpeta como sitio estático y abre `index.html`. El menú enlaza a las páginas independientes de mapa, carreras, trámites, actividades y contacto. El mapa conserva la búsqueda, los pines, el zoom y el trazado de rutas.

## Acceso estudiantil

`supabase-client.js` centraliza la URL y la clave publicable del proyecto Supabase. El formulario permite entrar con correo o número de control y carga el catálogo de carreras de la base de datos.

Si instalas el portal en otro proyecto Supabase:

1. Configura su URL y su clave publicable en `supabase-client.js`.
2. En un proyecto nuevo ejecuta `supabase_setup.sql` y después `supabase_portal.sql`. El primero crea el catálogo y los perfiles. El segundo agrega solicitudes, las reglas de registro, roles administrativos y ajustes de horario. En el proyecto ITIZ+ existente, con `carreras` y `alumnos` ya creadas, basta `supabase_portal.sql`.
3. Habilita el proveedor de correo en Auth y agrega la URL publicada de `login.html` a las URLs permitidas de redirección. Si la confirmación de correo está habilitada, el estudiante confirma su cuenta antes de ingresar.

## GitHub Pages

Publica el contenido completo de esta carpeta, incluidos el plano y los scripts, como raíz del sitio. Si publicas la raíz de este repositorio, la entrada del portal está en `itiz_github_ready/index.html`.

## Solicitudes estudiantiles

Trámites guarda las solicitudes de ingreso, actividad, recuperación e inglés en `public.solicitudes`. Cada cuenta puede crear y consultar sus propias solicitudes. La inscripción simulada y su historial de $0.00 se guardan en el navegador.

## Administración

El registro estudiantil genera el correo `l<número de control>@iztapalapa.tecnm.mx`. La cuenta se activa al verificar el correo en Supabase.

El responsable de Supabase puede asignar el primer rol administrativo a una cuenta institucional confirmada en ITIZ+. En el editor SQL, sustituye el correo del ejemplo por la dirección de la cuenta aprobada:

```sql
insert into itiz_privado.administradores (usuario_id)
select id from auth.users
where lower(email) = 'l000000000@iztapalapa.tecnm.mx'
  and email_confirmed_at is not null
on conflict (usuario_id) do nothing;
```

La persona entra a `admin.html` con su cuenta de ITIZ+. Para agregar otro administrador, busca su cuenta confirmada desde el panel, marca **Acceso de administrador** y guarda.

El panel permite buscar cuentas confirmadas por correo, cambiar sus permisos y editar el nombre, carrera o semestre del alumno. También permite guardar cambios de docente y sesiones de grupos existentes. El mapa y Mi horario consultan esos ajustes al abrir la página.
