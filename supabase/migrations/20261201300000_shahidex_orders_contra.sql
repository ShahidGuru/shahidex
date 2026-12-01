-- Contra invoice tracking per order (filled by the scheduled invoicing task).
alter table shahidex.orders
  add column if not exists contra_draft_id text,
  add column if not exists contra_draft_url text check (char_length(contra_draft_url) <= 500),
  add column if not exists contra_invoice_url text check (char_length(contra_invoice_url) <= 500),
  add column if not exists contra_processed_at timestamptz;
create index if not exists orders_contra_pending_idx on shahidex.orders (created_at) where contra_processed_at is null;
