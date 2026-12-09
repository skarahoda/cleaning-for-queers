import {
  Frequency,
  HomeType,
  BedroomCount,
  AddOnId,
  ServiceId,
  BathroomCount,
  Condition,
  Pets,
  Products,
  PreferredTime,
} from "../../data/quote.options";
import { zodResolver } from "@hookform/resolvers/zod";
import { Await } from "@tanstack/react-router";
import SpiralIcon from "../../icons/spiral.svg?react";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { v7 as uuidv7 } from "uuid";
import { z } from "zod";
import { AddOnTile } from "../../core/AddOnTile";
import { button } from "../../core/button.styles";
import { dateKey, DatePicker } from "../../core/DatePicker";
import { Checkbox, ChoiceGroup, FieldError, Input, Select, Textarea } from "../../core/FormFields";
import { text } from "../../theme/text";
import { quoteSchema } from "../../data/quote.schema";
import { formatRate, services } from "../../data/services.constants";
import { trpc } from "../../data/trpc";
import { Estimate } from "./components/Estimate";
import { QuoteSection } from "./components/QuoteSection";
import QuoteSuccess from "./components/QuoteSuccess";
import {
  getFrequencyLabel,
  getHomeTypeLabel,
  getBedroomCountLabel,
  getBathroomCountLabel,
  getPetsLabel,
  getProductsLabel,
  getPreferredTimeLabel,
  getConditionLabel,
} from "./quote.labels";
import { defaults, getEstimate, tomorrowInToronto, type QuoteValues } from "./quote";

const choices = <T extends string>(options: Record<string, T>, getLabel: (value: T) => string) =>
  Object.values(options).map((value) => ({ value, label: getLabel(value) }));
const serviceOptions = services.map(({ id, title }) => ({ value: id, label: title }));
const frequencyOptions = choices(Frequency, getFrequencyLabel);
const homeOptions = choices(HomeType, getHomeTypeLabel);
const bedroomOptions = choices(BedroomCount, getBedroomCountLabel);
const bathroomOptions = choices(BathroomCount, getBathroomCountLabel);
const petOptions = choices(Pets, getPetsLabel);
const productOptions = choices(Products, getProductsLabel);
const timeOptions = choices(PreferredTime, getPreferredTimeLabel);
const twoColumns = "grid gap-4 sm:grid-cols-2";

const quoteFormSchema = quoteSchema.omit({ id: true }).extend({
  email: quoteSchema.shape.email.refine(
    (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    "Enter a valid email address.",
  ),
  equipment: z
    .boolean()
    .refine((value) => value, "Please confirm you have a working vacuum and mop"),
  dates: quoteSchema.shape.dates.refine(
    (dates) => dates.every((date) => date >= dateKey(tomorrowInToronto())),
    "Select at least one date starting tomorrow.",
  ),
  photos: z
    .custom<FileList>((value) => typeof FileList !== "undefined" && value instanceof FileList)
    .refine((files) => files.length <= 5, "Choose up to five photos.")
    .refine(
      (files) => Array.from(files).every((file) => ["image/jpeg", "image/png"].includes(file.type)),
      "Choose JPG or PNG photos.",
    )
    .nullable(),
});

export default function QuoteForm({
  service: defaultService,
  earliestDate,
  availability,
}: {
  service: QuoteValues["service"];
  earliestDate: string;
  availability: Promise<boolean>;
}) {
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
  } = useForm<QuoteValues>({
    defaultValues: { ...defaults, service: defaultService },
    resolver: zodResolver(quoteFormSchema, undefined, { raw: true }),
  });
  const values = watch();
  const estimate = getEstimate(values);
  const { availableAddOns, service, conditionPriceDifference } = estimate;
  // Keep submission disabled until React attaches the form handler.
  const [submitButton, setSubmitButton] = useState<HTMLButtonElement | null>(null);
  const dateField = useRef<HTMLDivElement>(null);
  const attempt = useRef<{ body: string; id: string }>(null);
  const tomorrow = new Date(earliestDate + "T00:00");
  const conditionOptions = choices(Condition, (condition) => {
    const label = getConditionLabel(condition);
    if (condition === Condition.heavy && conditionPriceDifference) {
      return (
        label + " (" + formatRate({ amount: conditionPriceDifference, kind: "surcharge" }) + ")"
      );
    }
    return label;
  });

  if (isSubmitSuccessful) {
    return (
      <div tabIndex={-1} data-quote-success aria-label="Request sent">
        <QuoteSuccess
          onClose={() => {
            attempt.current = null;
            reset();
          }}
        />
      </div>
    );
  }

  function submitControls(available?: boolean) {
    return (
      <div className="grid gap-3">
        <button
          type="submit"
          ref={setSubmitButton}
          disabled={!available || !submitButton || isSubmitting}
          className={button() + " w-full whitespace-normal text-center"}
        >
          {isSubmitting ? "Sending…" : "Send my quote request"}
        </button>
        <p className="text-sm text-charcoal" role="status">
          {errors.root?.submission?.message ??
            (available === false ? "Online submission is currently unavailable." : "")}
        </p>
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
            async ({ equipment: _equipment, photos: _photos, ...details }) => {
              if (!(await availability)) {
                setError("root.submission", {
                  message: "Online submission is currently unavailable.",
                });
                return;
              }

              try {
                const body = JSON.stringify(details);
                if (attempt.current?.body !== body) {
                  attempt.current = { body, id: uuidv7() };
                }
                const { id } = await trpc.quote.submit.mutate({
                  ...details,
                  id: attempt.current.id,
                });
                if (id === attempt.current.id) return;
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
                    if (next === ServiceId.moveInOut)
                      setValue(
                        "addOns",
                        getValues("addOns").filter(
                          (id) =>
                            id !== AddOnId.oven && id !== AddOnId.fridge && id !== AddOnId.windows,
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
            {service.id === ServiceId.firstTime && (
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
              {...register("equipment")}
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
                error={errors.allergies?.message}
                {...register("allergies")}
              />
              <Input
                label="How do I get in?"
                placeholder="Buzzer code, key, I’ll be home…"
                error={errors.access?.message}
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
                  render={({ field }) => (
                    <DatePicker minDate={tomorrow} value={field.value} onChange={field.onChange} />
                  )}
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
                {...register("name")}
              />
              <Input
                label="Pronouns"
                placeholder="e.g. they/them"
                error={errors.pronouns?.message}
                {...register("pronouns")}
              />
              <Input
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                error={errors.email?.message}
                required
                {...register("email")}
              />
              <Input
                label="Phone"
                type="tel"
                autoComplete="tel"
                placeholder="(416) 555-0123"
                error={errors.phone?.message}
                {...register("phone")}
              />
              <Input
                label="Street address"
                autoComplete="address-line1"
                placeholder="123 Queen St W"
                error={errors.address?.message}
                {...register("address")}
              />
              <Input
                label="Unit / apt"
                autoComplete="address-line2"
                placeholder="Optional"
                error={errors.unit?.message}
                {...register("unit")}
              />
            </div>
            <Textarea
              label="Anything else I should know?"
              rows={3}
              placeholder="Priorities, rooms to skip, or anything you’re anxious about."
              error={errors.notes?.message}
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
                  {...register("photos")}
                />
              </label>
              {errors.photos && (
                <FieldError id="quote-photo-error">{errors.photos.message}</FieldError>
              )}
            </div>
          </QuoteSection>
          <Await promise={availability} fallback={submitControls()}>
            {submitControls}
          </Await>
        </form>
      </div>
      <Estimate
        values={values}
        estimate={estimate}
        frequency={getFrequencyLabel(values.frequency)}
        preferredTime={getPreferredTimeLabel(values.time)}
        condition={getConditionLabel(values.condition)}
        pets={values.pets === Pets.none ? undefined : getPetsLabel(values.pets)}
        submitButton={submitButton}
      />
    </div>
  );
}
