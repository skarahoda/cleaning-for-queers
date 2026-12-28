alter table public.quote_requests disable trigger set_quote_updated_at;

update public.quote_requests
set service = $$recurring$$
where service = $$first-time$$;

alter table public.quote_requests enable trigger set_quote_updated_at;

alter table public.quote_requests
  drop constraint if exists quote_requests_service_check;

alter table public.quote_requests
  add constraint quote_requests_service_check
  check (service in ($$recurring$$, $$move-in-out$$, $$kitchen-bath$$, $$organizing$$));
