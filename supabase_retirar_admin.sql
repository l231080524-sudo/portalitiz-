begin;

-- Si hay cambios de horario, consérvalos antes de retirar esta tabla.
do $$
begin
  if to_regclass('public.itiz_ajustes_horario') is not null then
    lock table public.itiz_ajustes_horario in access exclusive mode;
    if exists (select 1 from public.itiz_ajustes_horario) then
      raise exception 'Hay ajustes de horarios guardados. Exporta esos datos antes de retirar la tabla.';
    end if;
  end if;
end;
$$;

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

drop trigger if exists itiz_activar_invitacion on auth.users;
drop function if exists itiz_privado.activar_invitacion();
drop function if exists public.itiz_editar_horario(text, integer, text, text, text, jsonb);
drop function if exists public.itiz_editar_cuenta(text, text, bigint, integer, boolean);
drop function if exists public.itiz_buscar_cuenta(text);
drop function if exists public.itiz_es_administrador();
drop table if exists public.itiz_ajustes_horario;
drop table if exists itiz_privado.invitaciones_admin;
drop table if exists itiz_privado.administradores;

commit;
