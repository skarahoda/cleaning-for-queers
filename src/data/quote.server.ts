import { AddOnId, ServiceId } from "./quote.options";
import "@tanstack/react-start/server-only";
import { createClient, StorageApiError, type SupabaseClient } from "@supabase/supabase-js";
import { retry } from "#utils";
import { quotePhotoFilename, type SavedQuoteDetails } from "./quote.schema";

const torontoDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return;
  return { url, key };
}

export function quoteSubmissionAvailable() {
  return Boolean(getSupabaseConfig());
}

async function storeQuotePhotos(supabase: SupabaseClient, quoteId: string, photos: File[]) {
  if (!photos.length) return;

  const bucket = supabase.storage.from("quote_requests");
  await Promise.all(
    photos.map(async (photo, index) => {
      const filename = quotePhotoFilename(photo, index);
      const path = `${quoteId}/${filename}`;
      const options = { contentType: photo.type, upsert: false };

      try {
        await retry(
          async (attemptCount) => {
            const { error } = await bucket.upload(path, photo, options);
            if (!error) return;

            // An earlier attempt may have stored the object before its response failed.
            if (attemptCount > 1 && (error.status === 409 || error.statusCode === "409")) return;
            throw error;
          },
          { delaysMs: 250, maxAttempt: 2 },
        );
      } catch (error) {
        const status = error instanceof StorageApiError ? error.status : undefined;
        const name = error instanceof Error ? error.name : "unexpected_error";
        console.error("Quote photo upload failed", quoteId, filename, status ?? name);
      }
    }),
  );
}

export async function sendQuote(quote: SavedQuoteDetails, photos: File[]) {
  const addOns = new Set(quote.addOns);
  if (
    quote.service === ServiceId.moveInOut &&
    (addOns.has(AddOnId.oven) || addOns.has(AddOnId.fridge) || addOns.has(AddOnId.windows))
  ) {
    throw new Error("Invalid add-ons for this service.");
  }

  const config = getSupabaseConfig();
  if (!config) {
    throw new Error("Quote submission is unavailable.");
  }

  const supabase = createClient(config.url, config.key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  const today = torontoDate.format(new Date());
  if (quote.dates.some((date) => date <= today)) {
    // A retry after midnight can refer to a request that was already saved.
    const { data, error } = await supabase
      .from("quote_requests")
      .select("id")
      .eq("id", quote.id)
      .maybeSingle();
    if (error) {
      console.error("Quote database lookup failed", error.code);
      throw new Error("Quote submission is unavailable.");
    }
    if (data) return { id: quote.id };
    throw new Error("Select dates starting tomorrow.");
  }

  const preferredDates = [...new Set(quote.dates)].sort();
  const { data, error } = await supabase
    .from("quote_requests")
    .upsert(
      {
        id: quote.id,
        service: quote.service,
        frequency: quote.frequency,
        home_type: quote.home,
        home_condition: quote.condition,
        pets: quote.pets,
        products: quote.products,
        preferred_time: quote.time,
        bedrooms: Number(quote.bedrooms),
        bathrooms: Number(quote.bathrooms),
        preferred_dates: preferredDates,
        name: quote.name,
        email: quote.email,
        pronouns: quote.pronouns,
        phone: quote.phone,
        address: quote.address,
        unit: quote.unit,
        allergies: quote.allergies,
        access_notes: quote.access,
        notes: quote.notes,
        addon_oven: Number(addOns.has(AddOnId.oven)),
        addon_fridge: Number(addOns.has(AddOnId.fridge)),
        addon_windows: Number(addOns.has(AddOnId.windows)),
        addon_laundry: Number(addOns.has(AddOnId.laundry)),
        addon_organizing: Number(addOns.has(AddOnId.organizing)),
      },
      { onConflict: "id", ignoreDuplicates: true },
    )
    .select("id");

  if (error) {
    console.error("Quote database write failed", error.code);
    throw new Error("Quote submission is unavailable.");
  }

  if (data?.length) {
    const { sendQuoteEmails } = await import("./quote-email.server");
    await Promise.all([
      storeQuotePhotos(supabase, quote.id, photos),
      sendQuoteEmails({ ...quote, dates: preferredDates }, photos),
    ]);
  }
  return { id: quote.id };
}
