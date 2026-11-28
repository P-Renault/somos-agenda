-- AGENDA YA · MARKETPLACE DE SERVICIOS V1.0
-- Búsqueda pública de servicios individuales. Usa negocios, perfiles y servicios existentes.
-- No crea un segundo motor de reservas ni altera las políticas de escritura.

begin;

create or replace function public.search_public_services(
  p_query text default null,
  p_category_slug text default null,
  p_city text default null,
  p_limit integer default 36,
  p_offset integer default 0
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_limit integer := least(greatest(coalesce(p_limit,36),1),100);
  v_offset integer := greatest(coalesce(p_offset,0),0);
  v_rows jsonb;
  v_total integer;
begin
  select count(*) into v_total
  from public.services s
  join public.businesses b on b.id=s.business_id
  join public.business_public_profiles pp on pp.business_id=b.id
  left join public.business_categories c on c.id=pp.category_id
  where s.active=true
    and b.active=true
    and pp.public_enabled=true
    and (
      nullif(btrim(p_query),'') is null
      or lower(s.name) like '%'||lower(btrim(p_query))||'%'
      or lower(coalesce(s.description,'')) like '%'||lower(btrim(p_query))||'%'
      or lower(coalesce(pp.display_name,b.name)) like '%'||lower(btrim(p_query))||'%'
      or lower(coalesce(c.name,'')) like '%'||lower(btrim(p_query))||'%'
    )
    and (nullif(btrim(p_category_slug),'') is null or c.slug=lower(btrim(p_category_slug)))
    and (
      nullif(btrim(p_city),'') is null
      or lower(coalesce(pp.city,''))=lower(btrim(p_city))
      or lower(coalesce(pp.comuna,''))=lower(btrim(p_city))
    );

  select coalesce(jsonb_agg(row_to_json(x)::jsonb), '[]'::jsonb)
    into v_rows
  from (
    select
      s.id as service_id,
      s.business_id,
      s.name as service_name,
      s.description,
      s.duration_minutes,
      s.price,
      b.slug,
      coalesce(pp.display_name,b.name) as business_name,
      b.logo_url,
      pp.cover_url,
      pp.comuna,
      pp.city,
      c.slug as category_slug,
      c.name as category_name
    from public.services s
    join public.businesses b on b.id=s.business_id
    join public.business_public_profiles pp on pp.business_id=b.id
    left join public.business_categories c on c.id=pp.category_id
    where s.active=true
      and b.active=true
      and pp.public_enabled=true
      and (
        nullif(btrim(p_query),'') is null
        or lower(s.name) like '%'||lower(btrim(p_query))||'%'
        or lower(coalesce(s.description,'')) like '%'||lower(btrim(p_query))||'%'
        or lower(coalesce(pp.display_name,b.name)) like '%'||lower(btrim(p_query))||'%'
        or lower(coalesce(c.name,'')) like '%'||lower(btrim(p_query))||'%'
      )
      and (nullif(btrim(p_category_slug),'') is null or c.slug=lower(btrim(p_category_slug)))
      and (
        nullif(btrim(p_city),'') is null
        or lower(coalesce(pp.city,''))=lower(btrim(p_city))
        or lower(coalesce(pp.comuna,''))=lower(btrim(p_city))
      )
    order by s.name, business_name
    limit v_limit offset v_offset
  ) x;

  return jsonb_build_object('total',v_total,'items',v_rows);
end;
$$;

revoke all on function public.search_public_services(text,text,text,integer,integer) from public;
grant execute on function public.search_public_services(text,text,text,integer,integer) to anon, authenticated;

commit;
