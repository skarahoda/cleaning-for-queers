-- Freeze the current CAD rates for requests submitted before estimates were saved.
-- Use bigint because add-on quantities can be any nonnegative int32.
alter table public.quote_requests
  add column estimate_total bigint check (estimate_total >= 0),
  disable trigger set_quote_updated_at;

update public.quote_requests
set estimate_total =
  case service
    when 'recurring' then case
      when bedrooms > 2 or bathrooms > 2 then 240
      when bathrooms = 2 then 180
      else 160 end
    when 'kitchen-bath' then case when home_condition = 'heavy' then 220 else 180 end
    when 'organizing' then 60 * 3
    when 'first-time' then case when bedrooms >= 3 then 320 when bedrooms = 2 then 280 else 230 end
    when 'move-in-out' then 50 + case when bedrooms >= 3 then 320 when bedrooms = 2 then 280 else 230 end
  end
  + case when home_condition = 'heavy' and service not in ('organizing', 'kitchen-bath')
      then 50 else 0 end
  + 30::bigint * (addon_oven::bigint + addon_fridge + addon_windows)
  + 25::bigint * addon_laundry
  + 60::bigint * addon_organizing
where estimate_total is null;

alter table public.quote_requests
  enable trigger set_quote_updated_at,
  alter column estimate_total set not null;

grant select on public.quote_requests to service_role;
