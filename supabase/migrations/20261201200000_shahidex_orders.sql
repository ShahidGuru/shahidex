-- Package orders from the pricing pages. The owner issues the invoice via Contra and updates status.
create table if not exists shahidex.orders (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new','contacted','invoiced','paid','cancelled')),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) <= 200),
  whatsapp text check (whatsapp ~ '^\+[0-9]{7,15}$'),
  company text check (char_length(company) <= 160),
  country text check (char_length(country) <= 80),
  service_slug text not null check (char_length(service_slug) <= 80),
  service_title text not null check (char_length(service_title) <= 120),
  package_name text not null check (char_length(package_name) <= 80),
  package_price numeric(10,2) not null check (package_price >= 0),
  billing text not null check (billing in ('one-off','monthly')),
  currency text not null default 'USD',
  notes text check (char_length(notes) <= 2000),
  consent boolean not null,
  landing_page text check (char_length(landing_page) <= 300),
  attribution jsonb,
  notified jsonb
);
alter table shahidex.orders enable row level security;
create index if not exists orders_created_idx on shahidex.orders (created_at desc);

create or replace function public.shx_submit_order(p_secret text, p_order jsonb)
returns table (order_id uuid, order_ref text) language plpgsql security definer set search_path = '' as $$
declare v_ref text; v_id uuid;
begin
  if p_secret is null or p_secret is distinct from (select value from shahidex_private.app_config where key = 'rpc_secret') then
    raise exception 'unauthorized' using errcode = '42501';
  end if;
  if coalesce((p_order->>'consent')::boolean, false) is not true then
    raise exception 'consent required' using errcode = '22023';
  end if;
  v_ref := 'SHX-' || to_char(now(), 'YYMMDD') || '-' || upper(substr(md5(gen_random_uuid()::text), 1, 4));
  insert into shahidex.orders (ref, full_name, email, whatsapp, company, country, service_slug, service_title, package_name, package_price, billing, notes, consent, landing_page, attribution)
  values (v_ref, p_order->>'full_name', lower(p_order->>'email'), nullif(p_order->>'whatsapp',''), nullif(p_order->>'company',''), nullif(p_order->>'country',''),
          p_order->>'service_slug', p_order->>'service_title', p_order->>'package_name', (p_order->>'package_price')::numeric, p_order->>'billing',
          nullif(p_order->>'notes',''), true, p_order->>'landing_page', p_order->'attribution')
  returning id into v_id;
  return query select v_id, v_ref;
end $$;
revoke all on function public.shx_submit_order(text, jsonb) from public;
grant execute on function public.shx_submit_order(text, jsonb) to anon, service_role;

create or replace function public.shx_order_notified(p_secret text, p_order_id uuid, p_notified jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_secret is null or p_secret is distinct from (select value from shahidex_private.app_config where key = 'rpc_secret') then
    raise exception 'unauthorized' using errcode = '42501';
  end if;
  update shahidex.orders set notified = p_notified where id = p_order_id;
end $$;
revoke all on function public.shx_order_notified(text, uuid, jsonb) from public;
grant execute on function public.shx_order_notified(text, uuid, jsonb) to anon, service_role;
