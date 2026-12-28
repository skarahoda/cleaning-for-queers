alter table public.quote_requests
  add column first_time_estimate_total bigint check (first_time_estimate_total >= 0);

grant select on public.quote_requests to service_role;
