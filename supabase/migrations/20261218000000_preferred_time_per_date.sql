-- Rewrite the column in place so the updated_at trigger does not fire.
create function pg_temp.pair_quote_dates(days date[], preferred_time text)
returns jsonb
language sql
as $$
  select jsonb_agg(jsonb_build_object('date', day, 'time', preferred_time) order by day)
  from unnest(days) as dates(day);
$$;

alter table public.quote_requests
  drop constraint quote_requests_preferred_dates_check,
  alter column preferred_dates type jsonb
    using pg_temp.pair_quote_dates(preferred_dates, preferred_time);

alter table public.quote_requests
  drop column preferred_time,
  add constraint quote_requests_preferred_dates_check
    check (jsonb_typeof(preferred_dates) = 'array' and jsonb_array_length(preferred_dates) > 0);

drop function pg_temp.pair_quote_dates(date[], text);
