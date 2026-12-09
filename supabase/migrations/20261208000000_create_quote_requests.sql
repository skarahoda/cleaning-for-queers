create table public.quote_requests (
  id uuid primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  replied_at timestamptz,
  service text not null check (service in ('first-time', 'recurring', 'move-in-out', 'kitchen-bath', 'organizing')),
  frequency text not null check (frequency in ('once', 'weekly', 'biweekly', 'monthly')),
  home_type text not null check (home_type in ('apartment', 'house', 'townhouse', 'other')),
  home_condition text not null check (home_condition in ('tidy', 'lived-in', 'heavy')),
  pets text not null check (pets in ('none', 'cat', 'dog', 'other')),
  products text not null check (products in ('bring', 'use')),
  preferred_time text not null check (preferred_time in ('morning', 'afternoon', 'flexible')),
  bedrooms smallint not null check (bedrooms between 0 and 4),
  bathrooms smallint not null check (bathrooms between 1 and 4),
  preferred_dates date[] not null check (cardinality(preferred_dates) > 0),
  name text not null check (length(trim(name)) > 0),
  email text not null check (length(trim(email)) > 0),
  pronouns text,
  phone text,
  address text,
  unit text,
  allergies text,
  access_notes text,
  notes text,
  addon_oven integer not null default 0 check (addon_oven >= 0),
  addon_fridge integer not null default 0 check (addon_fridge >= 0),
  addon_windows integer not null default 0 check (addon_windows >= 0),
  addon_laundry integer not null default 0 check (addon_laundry >= 0),
  addon_organizing integer not null default 0 check (addon_organizing >= 0),
  check (service <> 'move-in-out' or (addon_oven = 0 and addon_fridge = 0 and addon_windows = 0))
);

alter table public.quote_requests enable row level security;
revoke all on public.quote_requests from public, anon, authenticated;
grant insert on public.quote_requests to service_role;
grant select (id) on public.quote_requests to service_role;

create function public.set_quote_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_quote_updated_at
before update on public.quote_requests
for each row execute function public.set_quote_updated_at();
