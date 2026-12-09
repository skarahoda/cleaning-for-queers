import SpiralIcon from "../../icons/spiral.svg?react";
import { useEffect, useRef, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import { AddOnTile } from "../../core/AddOnTile";
import { button } from "../../core/button";
import { dateKey, DatePicker } from "../../core/DatePicker";
import { Checkbox, ChoiceGroup, FieldError, Input, Select, Textarea } from "../../core/FormFields";
import { text } from "../../theme/text";
import { formatRate, services } from "../../data/services.constants";
import { supabase } from "../../data/supabase";
import { Estimate } from "./components/Estimate";
import { QuoteSection } from "./components/QuoteSection";
import { defaults, getEstimate, tomorrowInToronto, type QuoteValues } from "./quote";

const choices = (entries: [string, string][]) =>
  entries.map(([value, label]) => ({ value, label }));
const serviceOptions = services.map(({ id, title }) => ({ value: id, label: title }));
const frequencyOptions = choices([
  ["once", "Just once"],
  ["weekly", "Weekly"],
  ["biweekly", "Every 2 weeks"],
  ["monthly", "Monthly"],
]);
const homeOptions = choices([
  ["apartment", "Apartment / condo"],
  ["house", "House"],
  ["townhouse", "Townhouse"],
  ["other", "Other"],
]);
const bedroomOptions = choices([
  ["0", "Studio"],
  ["1", "1 bedroom"],
  ["2", "2 bedrooms"],
  ["3", "3 bedrooms"],
  ["4", "4+ bedrooms"],
]);
const bathroomOptions = choices([
  ["1", "1 bathroom"],
  ["2", "2 bathrooms"],
  ["3", "3 bathrooms"],
  ["4", "4+ bathrooms"],
]);
const petOptions = choices([
  ["none", "No pets"],
  ["cat", "Cat(s)"],
  ["dog", "Dog(s)"],
  ["other", "Other"],
]);
const productOptions = choices([
  ["bring", "Bring your products"],
  ["use", "Use my products"],
]);
const timeOptions = choices([
  ["morning", "Morning · 9–12"],
  ["afternoon", "Afternoon · 12–4"],
  ["flexible", "Flexible"],
]);
const twoColumns = "grid gap-4 sm:grid-cols-2";

function validatePhotos(files: FileList | null) {
  if (!files?.length) return true;
  if (files.length > 5) return "Choose up to five photos.";
  return (
    Array.from(files).every((file) => ["image/jpeg", "image/png"].includes(file.type)) ||
    "Choose JPG or PNG photos."
  );
}

export default function QuoteForm({ children }: { children: ReactNode }) {
  const {
    control,
    register,
    handleSubmit,
    watch,
    getValues,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<QuoteValues>({ defaultValues: defaults });
  const values = watch();
  const estimate = getEstimate(values);
  const { availableAddOns, service, conditionPriceDifference } = estimate;
  const submitButton = useRef<HTMLButtonElement>(null);
  const dateField = useRef<HTMLDivElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const attempt = useRef<{ body: string; id: string }>(null);
  const tomorrow = tomorrowInToronto();
  const conditionOptions = choices([
    ["tidy", "Pretty tidy"],
    ["lived-in", "Lived-in"],
    [
      "heavy",
      conditionPriceDifference
        ? `Needs extra love (${formatRate({ amount: conditionPriceDifference, kind: "surcharge" })})`
        : "Needs extra love",
    ],
  ]);

  useEffect(() => {
    if (!isSubmitSuccessful) return;
    confirmation.current?.focus({ preventScroll: true });
    document.body.scrollTo(0, 0);
  }, [isSubmitSuccessful]);

  if (isSubmitSuccessful) {
    return (
      <div
        ref={confirmation}
        tabIndex={-1}
        data-quote-success
        aria-label="Request sent"
        onClick={(event) => {
          if (
            event.target instanceof Element &&
            event.target.closest("[data-close-quote-success]")
          ) {
            attempt.current = null;
            reset();
          }
        }}
      >
        {children}
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-[1440px] gap-5 px-5 pt-8 pb-28 sm:grid-cols-[minmax(0,1fr)_minmax(220px,31%)] sm:gap-x-[clamp(1rem,3.4vw,3rem)] sm:px-[clamp(1.25rem,4.45vw,4rem)] sm:pt-7 sm:pb-26">
      <div className="grid min-w-0 gap-5">
        <header className="grid gap-3 sm:pt-8 sm:pb-1">
          <p className={text({ variant: "label-caps" })}>Get a quote</p>
          <h1 className={text({ variant: "display-l" })}>Let’s get your home sorted.</h1>
          <p className={text({ variant: "body-l" }) + " text-charcoal"}>
            Answer a few questions and see your estimate update as you go. I’ll confirm the final
            price within 24 hours. No payment needed.
          </p>
        </header>
        <form
          className="grid gap-5"
          method="post"
          noValidate
          onSubmit={handleSubmit(
            async ({ equipment, photos: _photos, ...details }) => {
              if (!supabase || !equipment) {
                setError("root.submission", {
                  message: "Online submission is currently unavailable.",
                });
                return;
              }

              try {
                const body = JSON.stringify(details);
                if (attempt.current?.body !== body) {
                  attempt.current = { body, id: crypto.randomUUID() };
                }
                const { data, error } = await supabase.functions.invoke<{ id: string }>(
                  "submit-quote",
                  {
                    body: { ...details, id: attempt.current.id },
                  },
                );
                if (!error && data?.id === attempt.current.id) return;
              } catch {
                // Keep the same ID when retrying the same details.
              }
              setError("root.submission", {
                message: "We couldn’t send your quote request. Please try again.",
              });
            },
            (invalid) => {
              if (invalid.dates && !invalid.equipment) dateField.current?.focus();
            },
          )}
        >
          <QuoteSection number={1} title="Your clean" description="What kind of help do you need?">
            <Controller
              control={control}
              name="service"
              render={({ field }) => (
                <ChoiceGroup
                  label="Kind of clean"
                  name={field.name}
                  options={serviceOptions}
                  value={field.value}
                  onChange={(next) => {
                    field.onChange(next);
                    if (next === "move-in-out")
                      setValue(
                        "addOns",
                        getValues("addOns").filter(
                          (id) => id !== "oven" && id !== "fridge" && id !== "windows",
                        ),
                      );
                  }}
                />
              )}
            />
            <Controller
              control={control}
              name="frequency"
              render={({ field }) => (
                <ChoiceGroup label="How often?" options={frequencyOptions} {...field} />
              )}
            />
            {service.id === "first-time" && (
              <p className="flex items-start gap-2 rounded-xl bg-mint px-4 py-3 text-sm font-bold">
                <SpiralIcon
                  aria-hidden="true"
                  focusable="false"
                  className="size-[18px] shrink-0 text-charcoal"
                />
                Tip: book recurring after your first reset. Regular cleans start at{" "}
                {formatRate(services[0].prices[0])}.
              </p>
            )}
          </QuoteSection>
          <QuoteSection
            number={2}
            title="Your home"
            description="Helps me estimate time and price."
          >
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              <div className="col-span-2 lg:col-span-1">
                <Controller
                  control={control}
                  name="home"
                  render={({ field }) => (
                    <Select label="Home type" options={homeOptions} {...field} />
                  )}
                />
              </div>
              <Controller
                control={control}
                name="bedrooms"
                render={({ field }) => (
                  <Select label="Bedrooms" options={bedroomOptions} {...field} />
                )}
              />
              <Controller
                control={control}
                name="bathrooms"
                render={({ field }) => (
                  <Select label="Bathrooms" options={bathroomOptions} {...field} />
                )}
              />
            </div>
            <Controller
              control={control}
              name="condition"
              render={({ field }) => (
                <ChoiceGroup
                  label="How does it look right now?"
                  options={conditionOptions}
                  {...field}
                />
              )}
            />
            <Controller
              control={control}
              name="pets"
              render={({ field }) => (
                <ChoiceGroup label="Any pets?" options={petOptions} {...field} />
              )}
            />
          </QuoteSection>
          <QuoteSection number={3} title="Add-ons" description="Optional. Tap to add.">
            <Controller
              control={control}
              name="addOns"
              render={({ field }) => (
                <div
                  role="group"
                  aria-label="Add-ons"
                  className="grid grid-cols-2 gap-3 lg:grid-cols-5"
                >
                  {availableAddOns.map((addOn) => {
                    const selected = field.value.includes(addOn.id);
                    return (
                      <AddOnTile
                        key={addOn.id}
                        name={addOn.name}
                        price={formatRate(addOn)}
                        selected={selected}
                        onClick={() =>
                          field.onChange(
                            selected
                              ? field.value.filter((id) => id !== addOn.id)
                              : [...field.value, addOn.id],
                          )
                        }
                      />
                    );
                  })}
                </div>
              )}
            />
          </QuoteSection>
          <QuoteSection number={4} title="Logistics" description="So I show up prepared.">
            <div className="grid gap-2 rounded-xl bg-mint p-4 text-sm">
              <p className="font-extrabold">Required · Vacuum &amp; mop</p>
              <p>
                Every clean needs a working vacuum (emptied and charged) and a mop at your place. I
                bring all the cleaning products, cloths and brushes.
              </p>
            </div>
            <Checkbox
              label="I’ll have a working vacuum (emptied and charged) and a mop ready."
              error={errors.equipment?.message}
              {...register("equipment", {
                required: "Please confirm you have a working vacuum and mop",
              })}
            />
            <Controller
              control={control}
              name="products"
              render={({ field }) => (
                <ChoiceGroup label="Cleaning products" options={productOptions} {...field} />
              )}
            />
            <div className={twoColumns}>
              <Input
                label="Allergies or scent sensitivities"
                placeholder="e.g. fragrance-free please"
                {...register("allergies")}
              />
              <Input
                label="How do I get in?"
                placeholder="Buzzer code, key, I’ll be home…"
                {...register("access")}
              />
            </div>
          </QuoteSection>
          <QuoteSection
            number={5}
            title="Date & time"
            description="Pick any dates that work for you, starting tomorrow. I’ll confirm."
          >
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,350px)_minmax(0,1fr)] lg:gap-7">
              <div ref={dateField} tabIndex={-1} className="grid gap-2">
                <Controller
                  control={control}
                  name="dates"
                  rules={{
                    validate: (dates) =>
                      (dates.length > 0 &&
                        dates.every((date) => date >= dateKey(tomorrowInToronto()))) ||
                      "Select at least one date starting tomorrow.",
                  }}
                  render={({ field }) =>
                    tomorrow ? (
                      <DatePicker
                        minDate={tomorrow}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="min-h-64 rounded-xl border border-line bg-[#fafbf8]"
                      />
                    )
                  }
                />
                {errors.dates && <FieldError>{errors.dates.message}</FieldError>}
              </div>
              <div className="grid gap-5">
                <Controller
                  control={control}
                  name="time"
                  render={({ field }) => (
                    <ChoiceGroup label="Preferred time" options={timeOptions} {...field} />
                  )}
                />
              </div>
            </div>
            {!!values.dates.length && (
              <div className="flex flex-wrap gap-2" aria-label="Selected dates">
                {values.dates.map((date) => (
                  <button
                    type="button"
                    key={date}
                    aria-label={"Remove " + date}
                    className="min-h-9 cursor-pointer rounded-full bg-sage px-3 text-sm font-bold hover:bg-line"
                    onClick={() =>
                      setValue(
                        "dates",
                        values.dates.filter((item) => item !== date),
                        { shouldValidate: Boolean(errors.dates) },
                      )
                    }
                  >
                    {date} ×
                  </button>
                ))}
              </div>
            )}
          </QuoteSection>
          <QuoteSection
            number={6}
            title="About you"
            description="How to reach you with your quote."
          >
            <div className={twoColumns}>
              <Input
                label="Name"
                autoComplete="name"
                placeholder="First name is fine"
                error={errors.name?.message}
                required
                {...register("name", { validate: (name) => !!name.trim() || "Enter your name." })}
              />
              <Input label="Pronouns" placeholder="e.g. they/them" {...register("pronouns")} />
              <Input
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                error={errors.email?.message}
                required
                {...register("email", {
                  required: "Enter your email address.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address.",
                  },
                })}
              />
              <Input
                label="Phone"
                type="tel"
                autoComplete="tel"
                placeholder="(416) 555-0123"
                {...register("phone")}
              />
              <Input
                label="Street address"
                autoComplete="address-line1"
                placeholder="123 Queen St W"
                {...register("address")}
              />
              <Input
                label="Unit / apt"
                autoComplete="address-line2"
                placeholder="Optional"
                {...register("unit")}
              />
            </div>
            <Textarea
              label="Anything else I should know?"
              rows={3}
              placeholder="Priorities, rooms to skip, or anything you’re anxious about."
              {...register("notes")}
            />
            <div>
              <label className="relative flex cursor-pointer flex-wrap items-center gap-3 rounded-xl border-[1.5px] border-dashed border-forest bg-cream p-4 focus-within:outline-2 focus-within:outline-offset-2 sm:p-5">
                <SpiralIcon
                  aria-hidden="true"
                  focusable="false"
                  className="size-6 shrink-0 text-charcoal sm:size-7"
                />
                <span className="grid gap-1">
                  <strong className="text-sm">Add photos (optional)</strong>
                  <span className="text-xs text-charcoal">
                    A few pics help me quote more accurately. JPG or PNG, up to 5.
                  </span>
                  {!!values.photos?.length && (
                    <span className="text-xs font-bold">{values.photos.length} selected</span>
                  )}
                </span>
                <input
                  className="sr-only"
                  type="file"
                  accept="image/jpeg,image/png"
                  multiple
                  aria-invalid={Boolean(errors.photos)}
                  aria-describedby={errors.photos ? "quote-photo-error" : undefined}
                  {...register("photos", { validate: validatePhotos })}
                />
              </label>
              {errors.photos && (
                <FieldError id="quote-photo-error">{errors.photos.message}</FieldError>
              )}
            </div>
          </QuoteSection>
          <div className="grid gap-3">
            <button
              type="submit"
              ref={submitButton}
              disabled={!supabase || !tomorrow || isSubmitting}
              className={button() + " w-full whitespace-normal text-center"}
            >
              {isSubmitting ? "Sending…" : "Send my quote request"}
            </button>
            <p className="text-sm text-charcoal" role="status">
              {errors.root?.submission?.message ??
                (!supabase ? "Online submission is currently unavailable." : "")}
            </p>
          </div>
        </form>
      </div>
      <Estimate
        values={values}
        estimate={estimate}
        frequency={frequencyOptions.find((option) => option.value === values.frequency)?.label}
        preferredTime={timeOptions.find((option) => option.value === values.time)?.label}
        condition={
          conditionOptions.find((option) => option.value === values.condition)?.label.split(" (")[0]
        }
        pets={
          values.pets === "none"
            ? undefined
            : petOptions.find((option) => option.value === values.pets)?.label
        }
        submitButton={submitButton}
      />
    </div>
  );
}
