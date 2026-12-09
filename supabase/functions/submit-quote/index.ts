import { createClient } from "npm:@supabase/supabase-js@2.120.0";
import { corsHeaders } from "npm:@supabase/supabase-js@2.120.0/cors";
import { z } from "npm:zod@4.1.12";

const responseHeaders = {
  ...corsHeaders,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const optionalText = z
  .string()
  .trim()
  .max(4000)
  .transform((value) => value || null);

const quoteSchema = z.strictObject({
  id: z.uuidv4(),
  service: z.enum(["first-time", "recurring", "move-in-out", "kitchen-bath", "organizing"]),
  frequency: z.enum(["once", "weekly", "biweekly", "monthly"]),
  home: z.enum(["apartment", "house", "townhouse", "other"]),
  bedrooms: z.enum(["0", "1", "2", "3", "4"]),
  bathrooms: z.enum(["1", "2", "3", "4"]),
  condition: z.enum(["tidy", "lived-in", "heavy"]),
  pets: z.enum(["none", "cat", "dog", "other"]),
  addOns: z.array(z.enum(["oven", "fridge", "windows", "laundry", "organizing"])).max(5),
  products: z.enum(["bring", "use"]),
  allergies: optionalText,
  access: optionalText,
  dates: z.array(z.iso.date()).min(1),
  time: z.enum(["morning", "afternoon", "flexible"]),
  name: z.string().trim().min(1).max(4000),
  email: z
    .string()
    .trim()
    .max(254)
    .pipe(z.email({ pattern: z.regexes.html5Email })),
  pronouns: optionalText,
  phone: optionalText,
  address: optionalText,
  unit: optionalText,
  notes: optionalText,
});

const torontoDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function reply(body: { id: string } | { error: string }, status: number) {
  return Response.json(body, { status, headers: responseHeaders });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: responseHeaders });
  }
  if (request.method !== "POST") return reply({ error: "Method not allowed." }, 405);

  const parsed = quoteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return reply({ error: "Invalid quote details." }, 400);

  const quote = parsed.data;
  const addOns = new Set(quote.addOns);
  if (
    quote.service === "move-in-out" &&
    (addOns.has("oven") || addOns.has("fridge") || addOns.has("windows"))
  ) {
    return reply({ error: "Invalid add-ons for this service." }, 400);
  }

  const url = Deno.env.get("SUPABASE_URL");
  const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}") as Record<string, string>;
  const key =
    keys.default ??
    Deno.env.get("SUPABASE_SECRET_KEY") ??
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return reply({ error: "Quote submission is unavailable." }, 500);

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const today = torontoDate.format(new Date());
  if (quote.dates.some((date) => date <= today)) {
    // A retry after midnight can refer to a request that was already saved.
    const { data, error } = await supabase
      .from("quote_requests")
      .select("id")
      .eq("id", quote.id)
      .maybeSingle();
    if (error) return reply({ error: "Quote submission is unavailable." }, 500);
    if (data) return reply({ id: quote.id }, 200);
    return reply({ error: "Select dates starting tomorrow." }, 400);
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
      preferred_dates: [...new Set(quote.dates)].sort((left, right) => left.localeCompare(right)),
      name: quote.name,
      email: quote.email,
      pronouns: quote.pronouns,
      phone: quote.phone,
      address: quote.address,
      unit: quote.unit,
      allergies: quote.allergies,
      access_notes: quote.access,
      notes: quote.notes,
      addon_oven: Number(addOns.has("oven")),
      addon_fridge: Number(addOns.has("fridge")),
      addon_windows: Number(addOns.has("windows")),
      addon_laundry: Number(addOns.has("laundry")),
      addon_organizing: Number(addOns.has("organizing")),
    },
    { onConflict: "id", ignoreDuplicates: true },
  );

  if (error) {
    console.error("Quote database write failed", error.code);
    return reply({ error: "Quote submission is unavailable." }, 500);
  }

  return reply({ id: quote.id }, 200);
});
