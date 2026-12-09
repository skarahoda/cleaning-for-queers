import { AddOnId, ServiceId } from "./quote.options";
import "@tanstack/react-start/server-only";
import { createClient } from "@supabase/supabase-js";
import { TRPCError } from "@trpc/server";
import type { z } from "zod";
import type { quoteSchema } from "./quote.schema";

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

export async function sendQuote(quote: z.output<typeof quoteSchema>) {
  const addOns = new Set(quote.addOns);
  if (
    quote.service === ServiceId.moveInOut &&
    (addOns.has(AddOnId.oven) || addOns.has(AddOnId.fridge) || addOns.has(AddOnId.windows))
  ) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid add-ons for this service." });
  }

  const config = getSupabaseConfig();
  if (!config) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Quote submission is unavailable.",
    });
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
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Quote submission is unavailable.",
      });
    }
    if (data) return { id: quote.id };
    throw new TRPCError({ code: "BAD_REQUEST", message: "Select dates starting tomorrow." });
  }

  const { error } = await supabase.from("quote_requests").upsert(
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
      preferred_dates: [...new Set(quote.dates)].sort(),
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
  );

  if (error) {
    console.error("Quote database write failed", error.code);
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Quote submission is unavailable.",
    });
  }

  return { id: quote.id };
}
