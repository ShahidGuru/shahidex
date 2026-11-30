-- DEMONSTRATION records only. Do not run against production.
insert into shahidex.leads (full_name, email, company, country, industry, service_interest, budget_range, project_description, source, status, consent_status, consent_timestamp)
values
  ('[DEMO] Alex Example', 'demo.alex@example.com', '[DEMO] Example Plumbing', 'United States', 'Plumbing', 'AI Chatbot Development', '$500 – $1,000', 'Demo record: misses calls after hours.', 'contact_form', 'new', 'granted', now()),
  ('[DEMO] Sam Sample', 'demo.sam@example.com', '[DEMO] Sample Salon', 'United Kingdom', 'Beauty Salons', 'GoHighLevel Automation', '$1,000 – $2,500', 'Demo record: wants rebooking reminders.', 'chatbot', 'qualified', 'granted', now())
on conflict do nothing;

-- After running the migration, set the website's shared secret:
-- insert into shahidex_private.app_config (key, value) values ('rpc_secret', '<same value as SUPABASE_RPC_SECRET>');
