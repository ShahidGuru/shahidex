-- Advanced contact form: WhatsApp number, preferred contact channel, company size, timeline, services needed.
alter table shahidex.leads
  add column if not exists whatsapp text check (whatsapp ~ '^\+[0-9]{7,15}$'),
  add column if not exists preferred_contact text check (preferred_contact in ('email','phone','whatsapp')),
  add column if not exists company_size text check (char_length(company_size) <= 40),
  add column if not exists timeline text check (char_length(timeline) <= 60),
  add column if not exists services_needed text[] check (coalesce(array_length(services_needed, 1), 0) <= 20);

create or replace function public.shx_lead_attribution(p_secret text, p_lead_id uuid, p_attr jsonb)
returns void language plpgsql security definer set search_path = '' as $$
declare v_services text[];
begin
  if p_secret is null or p_secret is distinct from (select value from shahidex_private.app_config where key = 'rpc_secret') then
    raise exception 'unauthorized' using errcode = '42501';
  end if;
  if jsonb_typeof(p_attr->'services_needed') = 'array' then
    select array_agg(left(x, 120)) into v_services from (select jsonb_array_elements_text(p_attr->'services_needed') x limit 20) s;
  end if;
  update shahidex.leads set
    first_landing_page = coalesce(first_landing_page, left(p_attr->>'first_landing_page', 500)),
    referrer = coalesce(referrer, left(p_attr->>'referrer', 300)),
    utm_term = coalesce(utm_term, left(p_attr->>'utm_term', 120)),
    utm_content = coalesce(utm_content, left(p_attr->>'utm_content', 120)),
    conversion_page = left(coalesce(p_attr->>'conversion_page', conversion_page), 300),
    current_tools = coalesce(left(p_attr->>'current_tools', 500), current_tools),
    whatsapp = coalesce(case when p_attr->>'whatsapp' ~ '^\+[0-9]{7,15}$' then p_attr->>'whatsapp' end, whatsapp),
    preferred_contact = coalesce(case when p_attr->>'preferred_contact' in ('email','phone','whatsapp') then p_attr->>'preferred_contact' end, preferred_contact),
    company_size = coalesce(left(p_attr->>'company_size', 40), company_size),
    timeline = coalesce(left(p_attr->>'timeline', 60), timeline),
    services_needed = coalesce(v_services, services_needed)
  where id = p_lead_id;
end $$;
