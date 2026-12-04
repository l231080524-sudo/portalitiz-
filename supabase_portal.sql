begin;

create table if not exists public.solicitudes (
  id uuid primary key default gen_random_uuid(),
  alumno_id uuid not null references auth.users(id) on delete cascade,
  creado_en timestamptz not null default now(),
  tipo text not null,
  periodo text not null check (periodo in ('feb-jun', 'ago-dic')),
  anio integer not null check (anio between 2026 and 2100),
  carrera_id bigint references public.carreras(id),
  actividad text,
  turno text,
  materia text,
  grupo text,
  semestre integer,
  motivo text
);

alter table public.solicitudes add column if not exists nivel_ingles text;
alter table public.solicitudes add column if not exists modalidad_ingles text;
alter table public.solicitudes drop constraint if exists solicitudes_datos_por_tipo;
alter table public.solicitudes add constraint solicitudes_datos_por_tipo check (
    (tipo = 'ingles' or (nivel_ingles is null and modalidad_ingles is null))
    and
    case tipo
      when 'ingreso' then
        carrera_id is not null and actividad is null and turno is null
        and materia is null and grupo is null and semestre is null and motivo is null
      when 'actividad' then
        carrera_id is null
        and actividad is not null and actividad in ('ingles', 'arte', 'fotografia', 'cine', 'musica', 'futbol', 'voleibol', 'basquetbol', 'box', 'drones')
        and turno is not null and turno in ('matutino', 'vespertino', 'indistinto')
        and materia is null and grupo is null and semestre is null and motivo is null
      when 'recuperacion' then
        carrera_id is not null and actividad is null and turno is null
        and coalesce(char_length(btrim(materia)), 0) between 1 and 120
        and coalesce(char_length(btrim(grupo)), 0) between 1 and 30
        and coalesce(semestre, 0) between 1 and 12
        and coalesce(char_length(btrim(motivo)), 0) between 1 and 500
      when 'ingles' then
        carrera_id is null and actividad is null and turno is null
        and materia is null and grupo is null and semestre is null and motivo is null
        and nivel_ingles is not null and nivel_ingles in ('inicial', 'basico', 'intermedio', 'diagnostico')
        and modalidad_ingles is not null and modalidad_ingles in ('presencial', 'en-linea')
      else false
    end
);
alter table public.solicitudes drop constraint if exists solicitudes_semestre_recuperacion;
alter table public.solicitudes add constraint solicitudes_semestre_recuperacion
  check (tipo <> 'recuperacion' or semestre between 1 and 8) not valid;

create unique index if not exists solicitudes_ingreso_por_ciclo
  on public.solicitudes (alumno_id, periodo, anio) where tipo = 'ingreso';
create unique index if not exists solicitudes_actividad_por_ciclo
  on public.solicitudes (alumno_id, periodo, anio, actividad) where tipo = 'actividad';
create unique index if not exists solicitudes_recuperacion_por_ciclo
  on public.solicitudes (alumno_id, periodo, anio, carrera_id, lower(btrim(materia))) where tipo = 'recuperacion';
create unique index if not exists solicitudes_ingles_por_ciclo
  on public.solicitudes (alumno_id, periodo, anio)
  where tipo = 'ingles' or (tipo = 'actividad' and actividad = 'ingles');

alter table public.solicitudes enable row level security;
revoke all on table public.solicitudes from anon, authenticated;
grant select on table public.solicitudes to authenticated;
grant insert (alumno_id, tipo, periodo, anio, carrera_id, actividad, turno, materia, grupo, semestre, motivo, nivel_ingles, modalidad_ingles)
  on table public.solicitudes to authenticated;

drop policy if exists solicitudes_insert_own on public.solicitudes;
create policy solicitudes_insert_own on public.solicitudes
  for insert to authenticated with check ((select auth.uid()) = alumno_id);
drop policy if exists solicitudes_select_own on public.solicitudes;
create policy solicitudes_select_own on public.solicitudes
  for select to authenticated using ((select auth.uid()) = alumno_id);

create schema if not exists itiz_privado;
revoke all on schema itiz_privado from public, anon, authenticated;

create table if not exists itiz_privado.administradores (
  usuario_id uuid primary key references auth.users(id) on delete cascade
);
create table if not exists itiz_privado.invitaciones_admin (
  correo text primary key check (correo = lower(btrim(correo)) and correo ~ '^[^@[:space:]]+@admin[.]com$')
);
revoke all on all tables in schema itiz_privado from public, anon, authenticated;

create or replace function itiz_privado.validar_dominio()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.email is not distinct from old.email then
    return new;
  end if;
  if lower(coalesce(new.email, '')) ~ '^[^@[:space:]]+@iztapalapa[.]tecnm[.]mx$' then
    if tg_op = 'INSERT' and (
      coalesce(new.raw_user_meta_data->>'matricula', '') !~ '^[0-9]{1,20}$'
      or lower(new.email) <> 'l' || (new.raw_user_meta_data->>'matricula') || '@iztapalapa.tecnm.mx'
    ) then
      raise exception 'El correo institucional debe corresponder al número de control.' using errcode = '23514';
    end if;
    return new;
  end if;
  if tg_op = 'INSERT' and coalesce(new.encrypted_password, '') = '' and new.email_confirmed_at is null
    and exists (select 1 from itiz_privado.invitaciones_admin where correo = lower(new.email)) then
    return new;
  end if;
  raise exception 'Se requiere un correo institucional o una invitación administrativa.' using errcode = '23514';
end;
$$;

create or replace function itiz_privado.activar_invitacion()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.email_confirmed_at is not null and new.invited_at is not null then
    delete from itiz_privado.invitaciones_admin where correo = lower(new.email);
    if found then
      insert into itiz_privado.administradores (usuario_id) values (new.id) on conflict do nothing;
    end if;
  end if;
  return new;
end;
$$;

-- Supabase crea la cuenta administrativa invitada sin matrícula ni perfil de alumno.
create or replace function public.handle_new_alumno()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if lower(new.email) ~ '^[^@[:space:]]+@admin[.]com$' then
    return new;
  end if;
  insert into public.alumnos (id, matricula, nombre, apellido_paterno, apellido_materno, correo, carrera_id, semestre_actual)
  values (new.id, new.raw_user_meta_data->>'matricula', new.raw_user_meta_data->>'nombre',
    new.raw_user_meta_data->>'apellido_paterno', new.raw_user_meta_data->>'apellido_materno', new.email,
    nullif(new.raw_user_meta_data->>'carrera_id', '')::bigint,
    nullif(new.raw_user_meta_data->>'semestre_actual', '')::integer);
  return new;
end;
$$;

drop trigger if exists itiz_dominio_auth on auth.users;
create trigger itiz_dominio_auth before insert or update of email on auth.users
  for each row execute function itiz_privado.validar_dominio();
drop trigger if exists on_auth_user_created_alumno on auth.users;
create trigger on_auth_user_created_alumno after insert on auth.users
  for each row execute function public.handle_new_alumno();
drop trigger if exists itiz_activar_invitacion on auth.users;
create trigger itiz_activar_invitacion after insert or update of email_confirmed_at on auth.users
  for each row execute function itiz_privado.activar_invitacion();

create or replace function public.itiz_es_administrador()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from itiz_privado.administradores where usuario_id = (select auth.uid()));
$$;

create or replace function public.itiz_buscar_cuenta(p_correo text)
returns table (correo text, nombre text, carrera_id bigint, semestre integer, administrador boolean, perfil_alumno boolean)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.itiz_es_administrador() then
    raise exception 'Se requiere acceso administrativo.' using errcode = '42501';
  end if;
  return query select u.email::text, a.nombre, a.carrera_id, a.semestre_actual, adm.usuario_id is not null, a.id is not null
    from auth.users u
    left join public.alumnos a on a.id = u.id
    left join itiz_privado.administradores adm on adm.usuario_id = u.id
    where lower(u.email) = lower(btrim(p_correo)) and u.email_confirmed_at is not null
      and (lower(u.email) ~ '^[^@[:space:]]+@iztapalapa[.]tecnm[.]mx$' or adm.usuario_id is not null);
end;
$$;

create or replace function public.itiz_editar_cuenta(p_correo text, p_nombre text, p_carrera bigint, p_semestre integer, p_admin boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare
  objetivo uuid;
begin
  if not public.itiz_es_administrador() then
    raise exception 'Se requiere acceso administrativo.' using errcode = '42501';
  end if;
  lock table itiz_privado.administradores in share row exclusive mode;
  if not exists (select 1 from itiz_privado.administradores where usuario_id = auth.uid()) then
    raise exception 'Se requiere acceso administrativo.' using errcode = '42501';
  end if;
  select u.id into objetivo from auth.users u
    where lower(u.email) = lower(btrim(p_correo)) and u.email_confirmed_at is not null
      and (lower(u.email) ~ '^[^@[:space:]]+@iztapalapa[.]tecnm[.]mx$'
        or exists (select 1 from itiz_privado.administradores where usuario_id = u.id));
  if objetivo is null or p_admin is null then
    raise exception 'Selecciona una cuenta confirmada y un rol.' using errcode = '22023';
  end if;
  if objetivo = auth.uid() and not p_admin then
    raise exception 'Tu propio acceso administrativo no puede modificarse.' using errcode = '22023';
  end if;
  if exists (select 1 from public.alumnos where id = objetivo) then
    if coalesce(char_length(btrim(p_nombre)), 0) not between 2 and 120 or p_carrera is null
      or coalesce(p_semestre, 0) not between 1 and 9 then
      raise exception 'Revisa el nombre, la carrera y el semestre.' using errcode = '22023';
    end if;
    update public.alumnos set nombre = btrim(p_nombre), carrera_id = p_carrera, semestre_actual = p_semestre where id = objetivo;
  end if;
  if p_admin then
    insert into itiz_privado.administradores (usuario_id) values (objetivo) on conflict do nothing;
  else
    delete from itiz_privado.administradores where usuario_id = objetivo;
  end if;
end;
$$;

create table if not exists public.itiz_ajustes_horario (
  carrera text not null check (carrera in ('sistemas', 'mecatronica', 'gestion', 'industrial')),
  semestre integer not null check (semestre between 1 and 9),
  codigo text not null check (codigo ~ '^[A-Z0-9-]{1,20}$'),
  grupo text not null check (grupo ~ '^[A-Z0-9-]{1,20}$'),
  docente text not null check (char_length(btrim(docente)) between 1 and 120),
  sesiones jsonb not null,
  primary key (carrera, semestre, codigo, grupo)
);
alter table public.itiz_ajustes_horario enable row level security;
revoke all on public.itiz_ajustes_horario from public, anon, authenticated;
grant select on public.itiz_ajustes_horario to anon, authenticated;
drop policy if exists itiz_horario_lectura on public.itiz_ajustes_horario;
create policy itiz_horario_lectura on public.itiz_ajustes_horario for select to anon, authenticated using (true);

create or replace function public.itiz_editar_horario(p_carrera text, p_semestre integer, p_codigo text, p_grupo text, p_docente text, p_sesiones jsonb)
returns void language plpgsql security definer set search_path = '' as $$
declare
  sesion jsonb;
begin
  if not public.itiz_es_administrador() then
    raise exception 'Se requiere acceso administrativo.' using errcode = '42501';
  end if;
  if jsonb_typeof(p_sesiones) is distinct from 'array' then
    raise exception 'El horario debe ser una lista de sesiones.' using errcode = '22023';
  end if;
  if jsonb_array_length(p_sesiones) > 21 then
    raise exception 'El horario admite hasta 21 sesiones.' using errcode = '22023';
  end if;
  for sesion in select value from jsonb_array_elements(p_sesiones) loop
    if coalesce(sesion->>'dia','') not in ('lu','ma','mi','ju','vi','sa','do')
      or coalesce(sesion->>'inicio','') !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
      or coalesce(sesion->>'fin','') !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
      or sesion->>'inicio' >= sesion->>'fin'
      or coalesce(sesion->>'aula','') !~ '^[A-Z0-9-]{1,16}$' then
      raise exception 'Revisa los días, las horas y las aulas.' using errcode = '22023';
    end if;
  end loop;
  if exists (
    select 1 from jsonb_array_elements(p_sesiones) with ordinality as a(s, posicion)
    join jsonb_array_elements(p_sesiones) with ordinality as b(s, posicion) on a.posicion < b.posicion
      and a.s->>'dia' = b.s->>'dia' and a.s->>'inicio' < b.s->>'fin' and b.s->>'inicio' < a.s->>'fin'
  ) then
    raise exception 'Dos sesiones del grupo se cruzan.' using errcode = '22023';
  end if;
  insert into public.itiz_ajustes_horario (carrera, semestre, codigo, grupo, docente, sesiones)
    values (p_carrera, p_semestre, p_codigo, p_grupo, btrim(p_docente), p_sesiones)
    on conflict (carrera, semestre, codigo, grupo) do update set docente = excluded.docente, sesiones = excluded.sesiones;
end;
$$;

revoke all on function public.itiz_es_administrador(), public.itiz_buscar_cuenta(text),
  public.itiz_editar_cuenta(text,text,bigint,integer,boolean), public.itiz_editar_horario(text,integer,text,text,text,jsonb)
  from public, anon, authenticated;
grant execute on function public.itiz_es_administrador(), public.itiz_buscar_cuenta(text),
  public.itiz_editar_cuenta(text,text,bigint,integer,boolean), public.itiz_editar_horario(text,integer,text,text,text,jsonb)
  to authenticated;

commit;
