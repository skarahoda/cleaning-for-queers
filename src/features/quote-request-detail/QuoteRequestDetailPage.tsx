import type { ReactNode } from "react";
import { Card } from "#core";
import { SubmissionTime } from "#blocks";
import {
  addOns,
  formatRate,
  getBathroomCountLabel,
  getBedroomCountLabel,
  getConditionLabel,
  getEquipmentLabel,
  getFrequencyLabel,
  getHomeTypeLabel,
  getPetsLabel,
  getPreferredTimeLabel,
  getProductsLabel,
  services,
  type BathroomCount,
  type BedroomCount,
  type QuoteRequestDetail,
} from "#data";
import { text } from "#theme";
import { RequestPhotoGallery } from "./components/RequestPhotoGallery";

const preferredDate = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "long",
  timeZone: "UTC",
});

function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card as="section">
      <h2 className={text({ variant: "heading-s" })}>{title}</h2>
      {children}
    </Card>
  );
}

function DetailField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="font-bold">{label}</dt>
      <dd className="wrap-anywhere whitespace-pre-wrap">{children ?? "Not provided"}</dd>
    </div>
  );
}

function DetailLayout({ children }: { children: ReactNode }) {
  return (
    <main className="grow bg-cream px-5 py-6 text-forest sm:px-[clamp(1.25rem,4.45vw,4rem)] sm:py-10">
      <div className="mx-auto grid max-w-5xl gap-6">{children}</div>
    </main>
  );
}

export function QuoteRequestDetailPage({
  result: { request, photos },
}: {
  result: QuoteRequestDetail;
}) {
  const quantities: Record<string, number> = {
    oven: request.addon_oven,
    fridge: request.addon_fridge,
    windows: request.addon_windows,
    laundry: request.addon_laundry,
    organizing: request.addon_organizing,
  };
  const selectedAddOns = addOns.filter(({ id }) => quantities[id] > 0);

  return (
    <DetailLayout>
      <header className="grid gap-2">
        <h1 className={text({ variant: "display-l", className: "wrap-anywhere" })}>
          {request.name}
        </h1>
        <p>
          Submitted <SubmissionTime dateTime={request.created_at} />
        </p>
      </header>

      <div className="grid items-start gap-4 sm:grid-cols-2">
        <DetailSection title="Contact">
          <dl className="grid gap-3">
            <DetailField label="Email">{request.email}</DetailField>
            <DetailField label="Phone">{request.phone}</DetailField>
            <DetailField label="Pronouns">{request.pronouns}</DetailField>
            <DetailField label="Street address">{request.address}</DetailField>
            <DetailField label="Unit / apartment">{request.unit}</DetailField>
          </dl>
        </DetailSection>

        <DetailSection title="Cleaning">
          <dl className="grid gap-3 sm:grid-cols-2">
            <DetailField label="Service">
              {services.find(({ id }) => id === request.service)?.title}
            </DetailField>
            <DetailField label="Estimated total">
              <div>{formatRate({ amount: request.estimate_total })}</div>
              {request.first_time_estimate_total !== null && (
                <div>First visit {formatRate({ amount: request.first_time_estimate_total })}</div>
              )}
            </DetailField>
            <DetailField label="Frequency">{getFrequencyLabel(request.frequency)}</DetailField>
            <DetailField label="Home type">{getHomeTypeLabel(request.home_type)}</DetailField>
            <DetailField label="Home condition">
              {getConditionLabel(request.home_condition)}
            </DetailField>
            <DetailField label="Bedrooms">
              {getBedroomCountLabel(String(request.bedrooms) as BedroomCount)}
            </DetailField>
            <DetailField label="Bathrooms">
              {getBathroomCountLabel(String(request.bathrooms) as BathroomCount)}
            </DetailField>
            <DetailField label="Pets">{getPetsLabel(request.pets)}</DetailField>
            <DetailField label="Products">{getProductsLabel(request.products)}</DetailField>
            {request.product_notes && (
              <DetailField label="Product note">{request.product_notes}</DetailField>
            )}
            <DetailField label="Vacuum & mop">{getEquipmentLabel(request.equipment)}</DetailField>
            <DetailField label="Add-ons">
              {selectedAddOns.length > 0 ? (
                <ul role="list" className="space-y-1">
                  {selectedAddOns.map(({ id, name }) => (
                    <li key={id}>
                      {name}
                      {quantities[id] > 1 && ` × ${quantities[id]}`}
                    </li>
                  ))}
                </ul>
              ) : (
                "None selected"
              )}
            </DetailField>
          </dl>
        </DetailSection>

        <DetailSection title="Scheduling">
          <dl className="grid gap-3">
            <DetailField label="Preferred dates and times">
              <ul role="list" className="space-y-1">
                {request.preferred_dates.map(({ date, time }) => (
                  <li key={date}>
                    <time dateTime={date}>{preferredDate.format(new Date(date))}</time> ·{" "}
                    {getPreferredTimeLabel(time)}
                  </li>
                ))}
              </ul>
            </DetailField>
          </dl>
        </DetailSection>

        <DetailSection title="Notes">
          <dl className="grid gap-3">
            <DetailField label="Allergies">{request.allergies}</DetailField>
            <DetailField label="Access instructions">{request.access_notes}</DetailField>
            <DetailField label="Additional notes">{request.notes}</DetailField>
          </dl>
        </DetailSection>
      </div>

      <DetailSection title="Photos">
        {photos === null && <p>Couldn’t load the uploaded photos.</p>}
        {photos?.length === 0 && <p>No photos uploaded.</p>}
        {photos && photos.length > 0 && (
          <RequestPhotoGallery key={request.id} requestId={request.id} filenames={photos} />
        )}
      </DetailSection>
    </DetailLayout>
  );
}

export function QuoteRequestDetailMessage({ title, message }: { title: string; message: string }) {
  return (
    <DetailLayout>
      <h1 className={text({ variant: "display-l" })}>{title}</h1>
      <p>{message}</p>
    </DetailLayout>
  );
}
