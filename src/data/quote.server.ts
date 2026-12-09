import { createClient } from "@supabase/supabase-js";
import { quoteSchema, type QuoteSubmission } from "../../supabase/functions/_shared/quote-schema";

function getSupabaseConfig() {
  const url = process.env.PUBLIC_SUPABASE_URL;
  const key = process.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return;
  return { url, key };
}

export function quoteSubmissionAvailable() {
  return Boolean(getSupabaseConfig());
}

export function validateQuote(input: QuoteSubmission) {
  if (!quoteSchema.safeParse(input).success) throw new Error("Invalid quote details.");
  return input;
}

export async function sendQuote(input: QuoteSubmission) {
  const config = getSupabaseConfig();
  if (!config) throw new Error("Quote submission is unavailable.");

  const supabase = createClient(config.url, config.key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data, error } = await supabase.functions.invoke<{ id: string }>("submit-quote", {
    body: input,
  });
  if (error || data?.id !== input.id) throw new Error("Quote submission failed.");
  return { id: data.id };
}
