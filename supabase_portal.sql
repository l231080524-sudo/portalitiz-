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
  raise exception 'Se requiere un correo institucional.' using errcode = '23514';
end;
$$;

create or replace function public.handle_new_alumno()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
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
commit;
