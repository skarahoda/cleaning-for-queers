alter table public.quote_requests
  drop constraint quote_requests_frequency_check,
  add constraint quote_requests_frequency_check
    check (frequency in ('once', 'weekly', 'biweekly', 'monthly', 'unsure'));
