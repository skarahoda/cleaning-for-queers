# Supabase quote submissions

Save quote requests from the existing form so the site owner can review them and reply. Developers should be able to submit and inspect a test request using a local Supabase instance in Docker.

## In scope

- Connect the [quote form](src/features/quote/QuoteForm.tsx) to Supabase. Show confirmation after the request is saved, and preserve entered details if submission fails.
- Accept every request as a guest submission without a Supabase Auth account or session. Store name and email as contact details.
- Require the equipment checkbox in the form before sending a request. Keep the confirmation in client form state.
- Store each add-on in its own nonnegative integer column.
- Provide a Dockerized local Supabase stack and versioned database migrations.

## Suggested database schema

Use one `quote_requests` row per submission. PostgreSQL integer types are signed, so use `NOT NULL DEFAULT 0` and a separate `CHECK (column >= 0)` constraint for each add-on. The current toggle UI sends 0 or 1, including for laundry and organizing. The schema can represent larger quantities if the form later collects loads or hours. [PostgreSQL integer types](https://www.postgresql.org/docs/current/datatype-numeric.html#DATATYPE-INT)

| Columns                                                                                     | Proposed type and constraints                                                                                            |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `id`, `created_at`                                                                          | UUID primary key, also used to identify retries, and required `timestamptz DEFAULT now()`                                |
| `updated_at`                                                                                | Required `timestamptz DEFAULT now()`, maintained by a database trigger on updates                                        |
| `deleted_at`                                                                                | Nullable `timestamptz`, set when a request is soft deleted                                                               |
| `replied_at`                                                                                | Nullable `timestamptz`, set when the owner replies                                                                       |
| `service`, `frequency`, `home_type`, `home_condition`, `pets`, `products`, `preferred_time` | Required text with checks against current form option IDs                                                                |
| `bedrooms`, `bathrooms`                                                                     | Required `smallint`, checked against the form ranges of 0–4 and 1–4 respectively. A value of 4 represents the 4+ option. |
| `preferred_dates`                                                                           | Required `date[]` with at least one entry. Validate calendar dates and the Toronto tomorrow cutoff at submission time.   |
| `name`, `email`                                                                             | Required text                                                                                                            |
| `pronouns`, `phone`, `address`, `unit`, `allergies`, `access_notes`, `notes`                | Nullable text                                                                                                            |
| `addon_oven`, `addon_fridge`, `addon_windows`, `addon_laundry`, `addon_organizing`          | Separate `integer NOT NULL DEFAULT 0` columns, each with its own nonnegative check                                       |

The pricing code derives the heavy-condition surcharge from the service and home condition. Persist the selected condition and use the [pricing rules](src/features/quote/quote.ts) for that calculation. For move-in and move-out, the oven, fridge, and window add-on columns stay at zero because those extras are included in the service.

## Submission and local setup

- Keep Astro on static hosting and call a Supabase Edge Function for guest submissions. Follow Astro’s guide for installing `@supabase/supabase-js` and configuring the Supabase URL and publishable key. Place the shared client in `src/data/` to match this repository. Configure the function to accept guest calls and handle CORS for the site and local development. [Astro’s Supabase setup guide](https://docs.astro.build/en/guides/backend/supabase/#initializing-supabase-in-astro)
- Validate form values and service-specific choices in the submission handler. Keep database write credentials there and enable row-level security with direct database access closed to public clients.
- Send only the fields needed for the quote. Use the submission ID to handle retries. Return success after the quote is saved.
- Prefer the official Supabase CLI Docker stack, with a pinned CLI run through a dedicated Compose tooling container to keep Node and pnpm off the host. Check Docker networking between the browser, Astro, and Supabase. Keep migrations and local config in version control and document startup, migration, reset, and inspection in the README. [Supabase local development](https://supabase.com/docs/guides/local-development)
- Verify locally that an unchecked equipment box blocks submission, a valid guest request saves the chosen add-on counts, duplicate retries return the original result, invalid payloads create no records, and public clients cannot read quote data. Verify timestamp defaults and automatic updates. Run the existing Docker validation command.

## Deferred

- Add backend photo uploads in a later release. Keep the photo picker and file validation in the browser and exclude photos from the submission payload.
