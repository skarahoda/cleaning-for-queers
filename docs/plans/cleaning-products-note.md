# Cleaning products note

Let customers add an optional free text note about cleaning products in the quote request’s “Products & equipment” section, so product-specific details have a clear place.

## In scope

- Add an optional free text box under the cleaning products choices in “Products & equipment.”
- Save the note with the quote request and show it to the cleaner in request details and the notification email.
- Keep the new note separate from “Allergies or scent sensitivities” and the general “Anything else I should know?” field.

## Current behavior

The quote form already collects allergies or scent sensitivities and a general note. Both fields are saved with the quote request and appear in request details and the notification email. A separate products note needs form and schema wiring plus a database column and migration. Optional text fields currently allow up to 4,000 characters.

## Proposed form

```text
Products & equipment
  [existing cleaning products choices]
  Product note (optional)
  [Tell me anything else about the products…]
```

The note is blank by default and does not add a required step to the form.

## Implementation plan

1. Add an optional product note field to the quote form and quote schema, following the existing optional text handling.
2. Add a database column and migration, then include the value in quote save and read paths.
3. Display a non-empty product note in quote request details and the notification email.

## How to verify

Submit a quote with a product note and confirm it is saved and visible in request details and the notification email. Submit without a note and confirm the form still works and no empty note is displayed.

## Implementation status

Implemented the optional field, persistence, and display in request details and the notification email. The database migration is `supabase/migrations/20261230000000_add_quote_product_notes.sql`.

Type checking, linting, changed-file formatting, and the production build pass. The full `pnpm validate` command stops at the repository-wide formatting check because the existing `src/features/quote/components/Estimate.tsx` is not formatted; it is outside this change. A live quote submission was not exercised.
