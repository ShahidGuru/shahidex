-- Shahidex schema. Everything lives in the `shahidex` schema so it can share a
-- Supabase project with other apps without touching their tables.
-- The website never gets direct table access. It calls two SECURITY DEFINER
-- functions (public.shx_submit_lead / public.shx_log_automation) that require a
-- server-only shared secret stored in shahidex_private.app_config.

create schema if not exists shahidex;
create schema if not exists shahidex_private;
revoke all on schema shahidex, shahidex_private from public, anon, authenticated;

create or replace function shahidex.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

create type shahidex.app_role as enum ('owner', 'admin', 'editor', 'sales', 'support');
create type shahidex.lead_status as enum ('new', 'contacted', 'qualified', 'discovery_booked', 'proposal_sent', 'negotiation', 'won', 'lost', 'spam');
create type shahidex.deal_stage as enum ('new_enquiry', 'contacted', 'qualified', 'discovery_booked', 'proposal_sent', 'negotiation', 'won', 'lost');

-- ───────── private config (shared secret for the website server) ─────────
create table shahidex_private.app_config (key text primary key, value text not null);
alter table shahidex_private.app_config enable row level security;

-- ───────── profiles (1:1 with auth.users) ─────────
create table shahidex.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text not null,
  role shahidex.app_role not null default 'support',
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index profiles_email_unique on shahidex.profiles (lower(email));
create trigger profiles_updated before update on shahidex.profiles for each row execute function shahidex.set_updated_at();

create or replace function shahidex.current_role_is(roles shahidex.app_role[]) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from shahidex.profiles p where p.id = auth.uid() and p.is_active and p.role = any(roles));
$$;

-- ───────── companies / contacts ─────────
create table shahidex.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null, website text, industry text, country text, size text, notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger companies_updated before update on shahidex.companies for each row execute function shahidex.set_updated_at();

create table shahidex.contacts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references shahidex.companies(id) on delete set null,
  full_name text not null,
  email text,
  phone text, country text, notes text,
  lifecycle_stage text not null default 'lead',
  marketing_opt_out boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index contacts_email_unique on shahidex.contacts (lower(email));
create index contacts_company_idx on shahidex.contacts (company_id);
create trigger contacts_updated before update on shahidex.contacts for each row execute function shahidex.set_updated_at();

-- ───────── leads ─────────
create table shahidex.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text, company text, website text, country text, industry text,
  service_interest text, budget_range text,
  project_description text check (char_length(project_description) <= 4000),
  source text not null default 'contact_form',
  landing_page text, utm_source text, utm_medium text, utm_campaign text,
  status shahidex.lead_status not null default 'new',
  score smallint check (score between 0 and 100),
  score_reasons text[],
  assigned_to uuid references shahidex.profiles(id) on delete set null,
  contact_id uuid references shahidex.contacts(id) on delete set null,
  consent_status text not null default 'unknown',
  consent_timestamp timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index leads_email_unique on shahidex.leads (lower(email));
create index leads_status_idx on shahidex.leads (status);
create index leads_created_idx on shahidex.leads (created_at desc);
create index leads_assigned_idx on shahidex.leads (assigned_to);
create index leads_contact_idx on shahidex.leads (contact_id);
create trigger leads_updated before update on shahidex.leads for each row execute function shahidex.set_updated_at();

-- ───────── deals ─────────
create table shahidex.deals (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references shahidex.contacts(id) on delete set null,
  company_id uuid references shahidex.companies(id) on delete set null,
  lead_id uuid references shahidex.leads(id) on delete set null,
  title text not null, service text,
  deal_value numeric(12,2) check (deal_value >= 0),
  currency char(3) not null default 'USD',
  stage shahidex.deal_stage not null default 'new_enquiry',
  expected_close_date date,
  assigned_to uuid references shahidex.profiles(id) on delete set null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index deals_stage_idx on shahidex.deals (stage);
create index deals_contact_idx on shahidex.deals (contact_id);
create index deals_company_idx on shahidex.deals (company_id);
create index deals_lead_idx on shahidex.deals (lead_id);
create index deals_assigned_idx on shahidex.deals (assigned_to);
create trigger deals_updated before update on shahidex.deals for each row execute function shahidex.set_updated_at();

-- ───────── activities ─────────
create table shahidex.activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references shahidex.leads(id) on delete cascade,
  contact_id uuid references shahidex.contacts(id) on delete cascade,
  deal_id uuid references shahidex.deals(id) on delete cascade,
  activity_type text not null, description text,
  due_at timestamptz, completed_at timestamptz,
  created_by uuid references shahidex.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index activities_lead_idx on shahidex.activities (lead_id);
create index activities_contact_idx on shahidex.activities (contact_id);
create index activities_deal_idx on shahidex.activities (deal_id);
create index activities_created_by_idx on shahidex.activities (created_by);
create index activities_due_idx on shahidex.activities (due_at) where completed_at is null;

-- ───────── conversations / chat ─────────
create table shahidex.conversations (
  id uuid primary key default gen_random_uuid(),
  visitor_id text,
  contact_id uuid references shahidex.contacts(id) on delete set null,
  channel text not null default 'website',
  status text not null default 'open',
  consent_status text not null default 'unknown',
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  created_at timestamptz not null default now()
);
create index conversations_contact_idx on shahidex.conversations (contact_id);
create table shahidex.chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references shahidex.conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null check (char_length(content) <= 4000),
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index chat_messages_conv_idx on shahidex.chat_messages (conversation_id, created_at);

-- ───────── bookings / projects ─────────
create table shahidex.bookings (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references shahidex.contacts(id) on delete set null,
  name text not null, email text not null,
  scheduled_at timestamptz not null,
  timezone text not null,
  duration_minutes int not null default 30 check (duration_minutes between 5 and 480),
  meeting_type text not null default 'discovery',
  status text not null default 'confirmed',
  external_event_id text unique,
  notes text,
  created_at timestamptz not null default now()
);
create index bookings_contact_idx on shahidex.bookings (contact_id);
create table shahidex.projects (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references shahidex.contacts(id) on delete set null,
  company_id uuid references shahidex.companies(id) on delete set null,
  title text not null, description text, service text,
  status text not null default 'planned',
  start_date date, due_date date,
  budget numeric(12,2), currency char(3) not null default 'USD',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index projects_contact_idx on shahidex.projects (contact_id);
create index projects_company_idx on shahidex.projects (company_id);
create trigger projects_updated before update on shahidex.projects for each row execute function shahidex.set_updated_at();

-- ───────── logs / integrations / consent ─────────
create table shahidex.email_logs (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references shahidex.contacts(id) on delete set null,
  recipient text not null, subject text, template text,
  status text not null, provider_message_id text,
  sent_at timestamptz, created_at timestamptz not null default now()
);
create index email_logs_contact_idx on shahidex.email_logs (contact_id);
create table shahidex.automation_logs (
  id uuid primary key default gen_random_uuid(),
  workflow_name text not null, trigger_source text, event_id text,
  status text not null, execution_reference text, error_message text,
  executed_at timestamptz not null default now()
);
create index automation_logs_event_idx on shahidex.automation_logs (event_id);
create table shahidex.integrations (
  id uuid primary key default gen_random_uuid(),
  provider text unique not null,
  display_name text not null,
  is_enabled boolean not null default false,
  connection_status text not null default 'not_configured',
  configuration_metadata jsonb not null default '{}', -- NEVER store secrets here
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger integrations_updated before update on shahidex.integrations for each row execute function shahidex.set_updated_at();
create table shahidex.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references shahidex.profiles(id) on delete set null,
  action text not null, entity_type text not null, entity_id uuid,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index audit_logs_actor_idx on shahidex.audit_logs (actor_id);
create table shahidex.consent_records (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references shahidex.contacts(id) on delete cascade,
  lead_id uuid references shahidex.leads(id) on delete cascade,
  consent_type text not null, purpose text not null,
  status text not null check (status in ('granted', 'withdrawn')),
  source text, consent_text_version text not null,
  recorded_at timestamptz not null default now(),
  withdrawn_at timestamptz
);
create index consent_contact_idx on shahidex.consent_records (contact_id);
create index consent_lead_idx on shahidex.consent_records (lead_id);

-- ───────── Row Level Security (for the future admin dashboard) ─────────
do $$
declare t text;
begin
  foreach t in array array['profiles','companies','contacts','leads','deals','activities','conversations','chat_messages','bookings','projects','email_logs','automation_logs','integrations','audit_logs','consent_records']
  loop execute format('alter table shahidex.%I enable row level security', t); end loop;
end $$;

create policy "own profile" on shahidex.profiles for select to authenticated using (id = (select auth.uid()));
create policy "admins manage profiles" on shahidex.profiles for all to authenticated
  using (shahidex.current_role_is(array['owner','admin']::shahidex.app_role[]))
  with check (shahidex.current_role_is(array['owner','admin']::shahidex.app_role[]));

do $$
declare t text;
begin
  foreach t in array array['companies','contacts','leads','deals','activities','bookings','projects','consent_records']
  loop
    execute format($p$create policy "crm read" on shahidex.%I for select to authenticated using (shahidex.current_role_is(array['owner','admin','sales','support']::shahidex.app_role[]))$p$, t);
    execute format($p$create policy "crm insert" on shahidex.%I for insert to authenticated with check (shahidex.current_role_is(array['owner','admin','sales']::shahidex.app_role[]))$p$, t);
    execute format($p$create policy "crm update" on shahidex.%I for update to authenticated using (shahidex.current_role_is(array['owner','admin','sales']::shahidex.app_role[])) with check (shahidex.current_role_is(array['owner','admin','sales']::shahidex.app_role[]))$p$, t);
    execute format($p$create policy "crm delete" on shahidex.%I for delete to authenticated using (shahidex.current_role_is(array['owner','admin']::shahidex.app_role[]))$p$, t);
  end loop;
end $$;

create policy "conv staff" on shahidex.conversations for select to authenticated using (shahidex.current_role_is(array['owner','admin','support','sales']::shahidex.app_role[]));
create policy "msg staff" on shahidex.chat_messages for select to authenticated using (shahidex.current_role_is(array['owner','admin','support','sales']::shahidex.app_role[]));
create policy "logs admin" on shahidex.automation_logs for select to authenticated using (shahidex.current_role_is(array['owner','admin']::shahidex.app_role[]));
create policy "email logs admin" on shahidex.email_logs for select to authenticated using (shahidex.current_role_is(array['owner','admin']::shahidex.app_role[]));
create policy "audit admin" on shahidex.audit_logs for select to authenticated using (shahidex.current_role_is(array['owner','admin']::shahidex.app_role[]));
create policy "integrations admin" on shahidex.integrations for all to authenticated
  using (shahidex.current_role_is(array['owner','admin']::shahidex.app_role[]))
  with check (shahidex.current_role_is(array['owner','admin']::shahidex.app_role[]));

-- ───────── Website entry points (secret-gated) ─────────
create or replace function public.shx_submit_lead(p_secret text, p_lead jsonb, p_marketing boolean default false, p_consent_version text default 'v1')
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_dup boolean := false;
  v_email text := lower(trim(p_lead->>'email'));
begin
  if p_secret is null or p_secret is distinct from (select value from shahidex_private.app_config where key = 'rpc_secret') then
    raise exception 'unauthorized' using errcode = '42501';
  end if;

  select id into v_id from shahidex.leads where lower(email) = v_email;
  if v_id is not null then
    v_dup := true;
    -- Fill in new details only; never overwrite status/assignment set by the team.
    update shahidex.leads set
      full_name = coalesce(p_lead->>'full_name', full_name),
      phone = coalesce(p_lead->>'phone', phone),
      company = coalesce(p_lead->>'company', company),
      website = coalesce(p_lead->>'website', website),
      country = coalesce(p_lead->>'country', country),
      industry = coalesce(p_lead->>'industry', industry),
      service_interest = coalesce(p_lead->>'service_interest', service_interest),
      budget_range = coalesce(p_lead->>'budget_range', budget_range),
      project_description = coalesce(p_lead->>'project_description', project_description),
      score = greatest(coalesce(score, 0), coalesce((p_lead->>'score')::smallint, 0)),
      consent_timestamp = now()
    where id = v_id;
  else
    insert into shahidex.leads (full_name, email, phone, company, website, country, industry, service_interest, budget_range,
      project_description, source, landing_page, utm_source, utm_medium, utm_campaign, score, score_reasons, consent_status, consent_timestamp)
    values (p_lead->>'full_name', v_email, p_lead->>'phone', p_lead->>'company', p_lead->>'website', p_lead->>'country',
      p_lead->>'industry', p_lead->>'service_interest', p_lead->>'budget_range', p_lead->>'project_description',
      coalesce(p_lead->>'source', 'contact_form'), p_lead->>'landing_page', p_lead->>'utm_source', p_lead->>'utm_medium',
      p_lead->>'utm_campaign', (p_lead->>'score')::smallint,
      array(select jsonb_array_elements_text(coalesce(p_lead->'score_reasons', '[]'::jsonb))), 'granted', now())
    returning id into v_id;
  end if;

  insert into shahidex.consent_records (lead_id, consent_type, purpose, status, source, consent_text_version)
  values (v_id, 'contact', 'Respond to enquiry', 'granted', p_lead->>'source', p_consent_version);
  if p_marketing then
    insert into shahidex.consent_records (lead_id, consent_type, purpose, status, source, consent_text_version)
    values (v_id, 'marketing', 'Marketing emails', 'granted', p_lead->>'source', p_consent_version);
  end if;

  insert into shahidex.activities (lead_id, activity_type, description)
  values (v_id, case when v_dup then 'enquiry_repeat' else 'enquiry_created' end,
          'New ' || replace(coalesce(p_lead->>'source', 'website'), '_', ' ') || ' enquiry' ||
          coalesce(' — ' || (p_lead->>'service_interest'), ''));

  return jsonb_build_object('lead_id', v_id, 'duplicate', v_dup);
end $$;

create or replace function public.shx_log_automation(p_secret text, p_workflow text, p_trigger text, p_event text, p_status text, p_reference text default null, p_error text default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_secret is null or p_secret is distinct from (select value from shahidex_private.app_config where key = 'rpc_secret') then
    raise exception 'unauthorized' using errcode = '42501';
  end if;
  insert into shahidex.automation_logs (workflow_name, trigger_source, event_id, status, execution_reference, error_message)
  values (left(p_workflow, 100), left(p_trigger, 100), left(p_event, 100), left(p_status, 40), left(p_reference, 200), left(p_error, 1000));
end $$;

revoke all on function public.shx_submit_lead(text, jsonb, boolean, text) from public;
revoke all on function public.shx_log_automation(text, text, text, text, text, text, text) from public;
grant execute on function public.shx_submit_lead(text, jsonb, boolean, text) to anon, service_role;
grant execute on function public.shx_log_automation(text, text, text, text, text, text, text) to anon, service_role;
