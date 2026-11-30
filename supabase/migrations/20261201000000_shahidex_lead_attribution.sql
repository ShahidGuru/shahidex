-- Lead attribution for SEO measurement (master prompt §15): first-touch landing page, referrer,
-- full UTM set, the page the form was submitted on, and the visitor's current tools.
alter table shahidex.leads
  add column if not exists first_landing_page text check (char_length(first_landing_page) <= 500),
  add column if not exists referrer text check (char_length(referrer) <= 300),
  add column if not exists utm_term text check (char_length(utm_term) <= 120),
  add column if not exists utm_content text check (char_length(utm_content) <= 120),
  add column if not exists conversion_page text check (char_length(conversion_page) <= 300),
  add column if not exists current_tools text check (char_length(current_tools) <= 500);

-- First-touch fields are only written when empty (never overwritten by later visits).
create or replace function public.shx_lead_attribution(p_secret text, p_lead_id uuid, p_attr jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_secret is null or p_secret is distinct from (select value from shahidex_private.app_config where key = 'rpc_secret') then
    raise exception 'unauthorized' using errcode = '42501';
  end if;
  update shahidex.leads set
    first_landing_page = coalesce(first_landing_page, left(p_attr->>'first_landing_page', 500)),
    referrer = coalesce(referrer, left(p_attr->>'referrer', 300)),
    utm_term = coalesce(utm_term, left(p_attr->>'utm_term', 120)),
    utm_content = coalesce(utm_content, left(p_attr->>'utm_content', 120)),
    conversion_page = left(coalesce(p_attr->>'conversion_page', conversion_page), 300),
    current_tools = coalesce(left(p_attr->>'current_tools', 500), current_tools)
  where id = p_lead_id;
end $$;
revoke all on function public.shx_lead_attribution(text, uuid, jsonb) from public;
grant execute on function public.shx_lead_attribution(text, uuid, jsonb) to anon, service_role;
