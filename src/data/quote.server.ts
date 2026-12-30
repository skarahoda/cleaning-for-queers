import { getEstimate } from "./quote.estimate";
import { AddOnId, ServiceId } from "./quote.options";
import "@tanstack/react-start/server-only";
import { createClient, StorageApiError, type SupabaseClient } from "@supabase/supabase-js";
import { retry } from "#utils";
import { quoteRequestPhotoName } from "./quote-request-detail.schema";
import type { QuoteRequestsSearch } from "./quote-requests.search";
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

function getQuoteClient() {
  const config = getSupabaseConfig();
  if (!config) return;
  return createClient(config.url, config.key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

type QuoteRequestSummary = {
  id: string;
  name: string;
  email: string;
  address: string | null;
  unit: string | null;
  created_at: string;
  estimate_total: number;
  first_time_estimate_total: number | null;
};

export async function readQuoteRequests({ page, size }: QuoteRequestsSearch): Promise<{
  requests: QuoteRequestSummary[];
  total: number;
} | null> {
  const supabase = getQuoteClient();
  if (!supabase) return null;

  const offset = (page - 1) * size;
  const { data, count, error } = await supabase
    .from("quote_requests")
    .select(
      "id, name, email, address, unit, created_at, estimate_total, first_time_estimate_total",
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(offset, offset + size - 1);

  if (!error && count !== null) return { requests: data, total: count };

  if (error?.code === "PGRST103") {
    // Supabase drops the count from responses for out-of-range pages.
    const result = await supabase
      .from("quote_requests")
      .select("id", { count: "exact", head: true });
    if (!result.error && result.count !== null) return { requests: [], total: result.count };
    console.error("Quote requests count failed", result.error?.code);
    return null;
  }

  console.error("Quote requests lookup failed", error?.code);
  return null;
}

type QuoteRequestDetails = QuoteRequestSummary &
  Pick<
    SavedQuoteDetails,
    | "service"
    | "frequency"
    | "pets"
    | "equipment"
    | "products"
    | "product_notes"
    | "pronouns"
    | "phone"
    | "allergies"
    | "notes"
  > & {
    home_type: SavedQuoteDetails["home"];
    home_condition: SavedQuoteDetails["condition"];
    preferred_dates: SavedQuoteDetails["dates"];
    bedrooms: number;
    bathrooms: number;
    access_notes: string | null;
    addon_oven: number;
    addon_fridge: number;
    addon_windows: number;
    addon_laundry: number;
    addon_organizing: number;
  };

export async function readQuoteRequest(id: string) {
  const supabase = getQuoteClient();
  if (!supabase) throw new Error("Quote request lookup is unavailable.");

  const { data: request, error } = await supabase
    .from("quote_requests")
    .select(
      "id, created_at, estimate_total, first_time_estimate_total, name, email, pronouns, phone, address, unit, service, frequency, home_type, home_condition, bedrooms, bathrooms, pets, equipment, products, product_notes, preferred_dates, allergies, access_notes, notes, addon_oven, addon_fridge, addon_windows, addon_laundry, addon_organizing",
    )
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<QuoteRequestDetails, { merge: false }>();

  if (error) {
    console.error("Quote request lookup failed", error.code);
    throw new Error("Couldn’t load the quote request.");
  }
  if (!request) return null;

  const { data, error: photoError } = await supabase.storage.from("quote_requests").list(id, {
    sortBy: { column: "name", order: "asc" },
  });
  if (photoError) console.error("Quote request photo list failed", photoError.name);

  return {
    request,
    photos:
      data
        ?.map(({ name }) => name)
        .filter((name) => quoteRequestPhotoName.safeParse(name).success) ?? null,
  };
}

export async function downloadQuoteRequestPhoto(id: string, filename: string) {
  const supabase = getQuoteClient();
  if (!supabase) throw new Error("Quote request photo storage is unavailable.");

  const { data, error } = await supabase.storage
    .from("quote_requests")
    .download(`${id}/${filename}`);
  if (error instanceof StorageApiError && (error.status === 404 || error.statusCode === "404"))
    return null;
  if (error) {
    console.error("Quote request photo download failed", error.name);
    throw new Error("Couldn’t load the photo.");
  }
  return data;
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
  const addOns = quote.addOns;
  if (
    quote.service === ServiceId.moveInOut &&
    (addOns[AddOnId.oven] || addOns[AddOnId.fridge] || addOns[AddOnId.windows])
  ) {
    throw new Error("Invalid add-ons for this service.");
  }

  const supabase = getQuoteClient();
  if (!supabase) throw new Error("Quote submission is unavailable.");

  const today = torontoDate.format(new Date());
  if (quote.dates.some(({ date }) => date <= today)) {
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

  const estimateTotal = getEstimate(quote).total;
  const estimate = getEstimate(quote);
  const firstVisitEstimateTotal =
    quote.frequency === "once" ? null : (estimate.firstVisitTotal ?? null);
  const preferredDates = [...quote.dates].sort((a, b) => a.date.localeCompare(b.date));
  const { data, error } = await supabase
    .from("quote_requests")
    .upsert(
      {
        id: quote.id,
        estimate_total: estimate.total,
        first_time_estimate_total: firstVisitEstimateTotal,
        service: quote.service,
        frequency: quote.frequency,
        home_type: quote.home,
        home_condition: quote.condition,
        pets: quote.pets,
        equipment: quote.equipment,
        products: quote.products,
        product_notes: quote.product_notes,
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
        addon_oven: addOns[AddOnId.oven],
        addon_fridge: addOns[AddOnId.fridge],
        addon_windows: addOns[AddOnId.windows],
        addon_laundry: addOns[AddOnId.laundry],
        addon_organizing: addOns[AddOnId.organizing],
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
      sendQuoteEmails({ ...quote, dates: preferredDates }, photos, estimateTotal),
    ]);
  }
  return { id: quote.id };
}
