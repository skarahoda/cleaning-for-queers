-- The previous form required confirmation but did not submit it.
-- Keep old writers working until the updated server is deployed.
alter table public.quote_requests
  add column equipment boolean not null default true;
