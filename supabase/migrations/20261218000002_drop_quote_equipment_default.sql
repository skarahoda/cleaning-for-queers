-- Apply after all quote writers send the equipment answer.
alter table public.quote_requests
  alter column equipment drop default;
