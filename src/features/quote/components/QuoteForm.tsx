import {
  Frequency,
  HomeType,
  BedroomCount,
  ServiceId,
  BathroomCount,
  Condition,
  Pets,
  Products,
  getEstimate,
  getFrequencyLabel,
  getHomeTypeLabel,
  getBedroomCountLabel,
  getBathroomCountLabel,
  getPetsLabel,
  getProductsLabel,
  getConditionLabel,
  quotePhotosSchema,
  quoteSchema,
  formatRate,
  addOns,
  services,
  submitQuote,
} from "#data";
import { zodResolver } from "@hookform/resolvers/zod";
import { Await } from "@tanstack/react-router";
import { Spiral as SpiralIcon } from "#icons";
import { useRef, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { v7 as uuidv7 } from "uuid";
import {
  AddOnTile,
  button,
  dateKey,
  Checkbox,
  Choice,
  Field,
  FieldError,
  Input,
  Textarea,
  Select,
} from "#core";
import { text } from "#theme";
import { tomorrowInToronto } from "#utils";
import { Estimate } from "./Estimate";
import { QuoteDates } from "./QuoteDates";
import { QuotePhotos } from "./QuotePhotos";
import { QuoteSection } from "./QuoteSection";
import { QuoteSuccess } from "./QuoteSuccess";
import { defaults, type QuoteValues } from "./quote";

const choices = <T extends string>(options: Record<string, T>, getLabel: (value: T) => string) =>
  Object.values(options).map((value) => ({ value, label: getLabel(value) }));
const serviceOptions = services.map(({ id, title }) => ({ value: id, label: title }));
const frequencyOptions = choices(Frequency, getFrequencyLabel);
const homeOptions = choices(HomeType, getHomeTypeLabel);
const bedroomOptions = choices(BedroomCount, getBedroomCountLabel);
const bathroomOptions = choices(BathroomCount, getBathroomCountLabel);
const petOptions = choices(Pets, getPetsLabel);
const productOptions = choices(Products, getProductsLabel);
const twoColumns = "grid items-start gap-4 sm:grid-cols-2";

const quoteFormSchema = quoteSchema
  .omit({ id: true })
  .extend({
    email: quoteSchema.shape.email.refine(
      (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      "Enter a valid email address.",
    ),
    dates: quoteSchema.shape.dates.refine(
      (dates) => dates.every(({ date }) => date >= dateKey(tomorrowInToronto())),
      "Select dates starting tomorrow.",
    ),
    photos: quotePhotosSchema,
  })
  .refine(({ service, equipment }) => service === ServiceId.moveInOut || equipment, {
    path: ["equipment"],
    message: "Please confirm you have a working vacuum and mop",
  });

export function QuoteForm({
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
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<QuoteValues>({
    defaultValues: {
      ...defaults,
      service: defaultService,
      frequency: defaultService === ServiceId.recurring ? Frequency.unsure : defaults.frequency,
    },
    resolver: zodResolver(quoteFormSchema, undefined, { raw: true }),
  });
  const estimate = useWatch({ control, compute: getEstimate });
  const [dates, condition, pets] = useWatch({
    control,
    name: ["dates", "condition", "pets"],
  });
  const { availableAddOns, service, minBase } = estimate;
  const isMoveInOut = service.id === ServiceId.moveInOut;
  // Keep submission disabled until React attaches the form handler.
  const [submitButton, setSubmitButton] = useState<HTMLButtonElement | null>(null);
  const dateField = useRef<HTMLDivElement>(null);
  const attempt = useRef<{ body: string; id: string; photos: File[] }>(null);
  const tomorrow = new Date(earliestDate + "T00:00");
  const conditionOptions = choices(Condition, getConditionLabel);

  if (isSubmitSuccessful) {
    return <QuoteSuccess />;
  }

  function submitControls(available?: boolean) {
    return (
      <div className="grid gap-3">
        <button
          type="submit"
          ref={setSubmitButton}
          disabled={!available || !submitButton || isSubmitting}
          className={button() + " w-full whitespace-normal! text-center"}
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
            price within 48 hours. No payment needed.
          </p>
        </header>
        <form
          className="grid gap-5"
          method="post"
          noValidate
          onSubmit={handleSubmit(
            async ({ photos, ...details }) => {
              if (!(await availability)) {
                setError("root.submission", {
                  message: "Online submission is currently unavailable.",
                });
                return;
              }

              try {
                const body = JSON.stringify(details);
                const previous = attempt.current;
                const sameAttempt =
                  previous?.body === body &&
                  previous.photos.length === photos.length &&
                  photos.every((photo, index) => photo === previous.photos[index]);
                const id = sameAttempt ? previous.id : uuidv7();
                attempt.current = { body, id, photos };
                const data = new FormData();
                data.set("details", JSON.stringify({ ...details, id }));
                photos.forEach((photo) => data.append("photos", photo));
                const { id: savedId } = await submitQuote({ data });
                if (savedId === id) return;
              } catch {
                // Keep the same ID when retrying the same details and photos.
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
            <Field
              control={control}
              name="service"
              label="Kind of clean"
              layout="group"
              render={({ field }) => (
                <>
                  {serviceOptions.map((option) => (
                    <Choice
                      key={option.value}
                      {...option}
                      name={field.name}
                      checked={field.value === option.value}
                      onChange={() => {
                        field.onChange(option.value);
                        if (option.value === ServiceId.moveInOut) {
                          setValue("frequency", Frequency.once);
                          setValue("addOns.oven", 0);
                          setValue("addOns.fridge", 0);
                          setValue("addOns.windows", 0);
                          clearErrors("equipment");
                        }
                      }}
                    />
                  ))}
                </>
              )}
            />
            {!isMoveInOut && (
              <Field
                control={control}
                name="frequency"
                label="How often?"
                layout="group"
                render={({ field }) => (
                  <>
                    {frequencyOptions.map((option) => (
                      <Choice
                        key={option.value}
                        {...option}
                        name={field.name}
                        checked={field.value === option.value}
                        onChange={() => field.onChange(option.value)}
                      />
                    ))}
                  </>
                )}
              />
            )}
            {minBase !== undefined && (
              <p className="flex items-start gap-2 rounded-xl bg-mint px-4 py-3 text-sm font-bold">
                <SpiralIcon
                  aria-hidden="true"
                  focusable="false"
                  className="size-[18px] shrink-0 text-charcoal"
                />
                Tip: Start with one clean, then switch to regular cleaning anytime. Recurring cleans
                start at {formatRate({ amount: minBase })}.
              </p>
            )}
          </QuoteSection>
          <QuoteSection
            number={2}
            title="Your home"
            description={
              service.id === ServiceId.organizing
                ? "Helps me plan your visit."
                : "Estimates assume one medium kitchen and full bathrooms. Mention other rooms or unusual sizes in the notes."
            }
          >
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              <div className="col-span-2 lg:col-span-1">
                <Field
                  control={control}
                  name="home"
                  label="Home type"
                  render={({ field }) => <Select options={homeOptions} {...field} />}
                />
              </div>
              <Field
                control={control}
                name="bedrooms"
                label="Bedrooms"
                render={({ field }) => <Select options={bedroomOptions} {...field} />}
              />
              <Field
                control={control}
                name="bathrooms"
                label="Bathrooms"
                render={({ field }) => <Select options={bathroomOptions} {...field} />}
              />
            </div>
            <Field
              control={control}
              name="condition"
              label="How does it look right now?"
              layout="group"
              render={({ field }) => (
                <>
                  {conditionOptions.map((option) => (
                    <Choice
                      key={option.value}
                      {...option}
                      name={field.name}
                      checked={field.value === option.value}
                      onChange={() => field.onChange(option.value)}
                    />
                  ))}
                </>
              )}
            />
            <Field
              control={control}
              name="pets"
              label="Any pets?"
              layout="group"
              render={({ field }) => (
                <>
                  {petOptions.map((option) => (
                    <Choice
                      key={option.value}
                      {...option}
                      name={field.name}
                      checked={field.value === option.value}
                      onChange={() => field.onChange(option.value)}
                    />
                  ))}
                </>
              )}
            />
          </QuoteSection>
          <QuoteSection number={3} title="Add-ons" description="Optional. Tap to add.">
            <div
              role="group"
              aria-label="Add-ons"
              className="grid grid-cols-2 gap-3 lg:grid-cols-5"
            >
              {addOns.map((addOn) =>
                availableAddOns.includes(addOn) ? (
                  <Controller
                    key={addOn.id}
                    control={control}
                    name={`addOns.${addOn.id}`}
                    render={({ field }) => (
                      <AddOnTile
                        name={addOn.name}
                        price={formatRate(addOn)}
                        quantity={field.value}
                        max={addOn.max}
                        onChange={field.onChange}
                      />
                    )}
                  />
                ) : (
                  <AddOnTile
                    key={addOn.id}
                    name={addOn.name}
                    disabled
                    quantity={1}
                    max={1}
                    price={undefined}
                  />
                ),
              )}
            </div>
          </QuoteSection>
          <QuoteSection
            number={4}
            title="Products & equipment"
            description="So I show up prepared."
          >
            <div className="grid gap-2 rounded-xl bg-mint p-4 text-sm">
              <p className="font-extrabold">
                {isMoveInOut ? "Preferred" : "Required"} · Vacuum &amp; mop
              </p>
              <p>
                {isMoveInOut
                  ? "Please have your vacuum and mop ready if you can. If they’re already packed or unavailable, I can bring mine."
                  : "Please have a working vacuum (emptied and charged) and a mop ready."}{" "}
                I bring all the cleaning products, cloths and brushes.
              </p>
            </div>
            <Field
              control={control}
              name="equipment"
              label="I’ll have a working vacuum (emptied and charged) and a mop ready."
              layout="inline"
              render={({ field }) => (
                <Checkbox {...field} value={undefined} checked={field.value} />
              )}
            />
            <Field
              control={control}
              name="products"
              label="Cleaning products"
              layout="group"
              render={({ field }) => (
                <>
                  {productOptions.map((option) => (
                    <Choice
                      key={option.value}
                      {...option}
                      name={field.name}
                      checked={field.value === option.value}
                      onChange={() => field.onChange(option.value)}
                    />
                  ))}
                </>
              )}
            />
            <Field
              control={control}
              name="product_notes"
              label="Product note (optional)"
              render={({ field }) => (
                <Textarea
                  rows={3}
                  placeholder="Tell me anything else about the products…"
                  {...field}
                />
              )}
            />
          </QuoteSection>
          <QuoteSection
            number={5}
            title="Date & time"
            description="Pick at least two dates starting tomorrow and choose a preferred time for each. I’ll confirm."
          >
            <div ref={dateField} tabIndex={-1} className="grid min-w-0 gap-2">
              <Controller
                control={control}
                name="dates"
                render={({ field, fieldState }) => (
                  <>
                    <QuoteDates minDate={tomorrow} value={field.value} onChange={field.onChange} />
                    {fieldState.error?.message && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </>
                )}
              />
            </div>
          </QuoteSection>
          <QuoteSection
            number={6}
            title="About you"
            description="How to reach you with your quote."
          >
            <div className={twoColumns}>
              <Field
                control={control}
                name="name"
                label="Name"
                render={({ field }) => (
                  <Input autoComplete="name" placeholder="First name is fine" required {...field} />
                )}
              />
              <Field
                control={control}
                name="pronouns"
                label="Pronouns"
                render={({ field }) => <Input placeholder="e.g. they/them" {...field} />}
              />
              <Field
                control={control}
                name="email"
                label="Email"
                render={({ field }) => (
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    required
                    {...field}
                  />
                )}
              />
              <Field
                control={control}
                name="phone"
                label="Phone"
                render={({ field }) => (
                  <Input type="tel" autoComplete="tel" placeholder="(416) 555-0123" {...field} />
                )}
              />
              <Field
                control={control}
                name="address"
                label="Street address"
                render={({ field }) => (
                  <Input autoComplete="address-line1" placeholder="123 Queen St W" {...field} />
                )}
              />
              <Field
                control={control}
                name="unit"
                label="Unit / apt"
                render={({ field }) => (
                  <Input autoComplete="address-line2" placeholder="Optional" {...field} />
                )}
              />
              <Field
                control={control}
                name="allergies"
                label="Allergies or scent sensitivities"
                render={({ field }) => (
                  <Input placeholder="e.g. fragrance-free please" {...field} />
                )}
              />
              <Field
                control={control}
                name="access"
                label="How do I get in?"
                render={({ field }) => (
                  <Input placeholder="Buzzer code, key, I’ll be home…" {...field} />
                )}
              />
            </div>
            <Field
              control={control}
              name="notes"
              label="Anything else I should know?"
              render={({ field }) => (
                <Textarea
                  rows={3}
                  placeholder="Priorities, rooms to skip, or anything you’re anxious about."
                  {...field}
                />
              )}
            />
            <QuotePhotos control={control} disabled={isSubmitting} />
          </QuoteSection>
          <Await promise={availability} fallback={submitControls()}>
            {submitControls}
          </Await>
        </form>
      </div>
      <Estimate
        dates={dates}
        estimate={estimate}
        condition={condition}
        pets={pets}
        submitButton={submitButton}
      />
    </div>
  );
}
