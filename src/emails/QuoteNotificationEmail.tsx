import { Button, Heading, Section, Text } from "@react-email/components";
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
  type SavedQuoteDetails,
} from "#data";
import { QuoteEmailLayout } from "./QuoteEmailLayout";

const dateFormat = new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" });

export function QuoteNotificationEmail({
  quote,
  detailUrl,
  estimateTotal,
}: {
  quote: SavedQuoteDetails;
  detailUrl?: string;
  estimateTotal: number;
}) {
  const sections = [
    {
      title: "Contact",
      fields: [
        ["Name", quote.name],
        ["Pronouns", quote.pronouns],
        ["Email", quote.email],
        ["Phone", quote.phone],
        ["Street address", quote.address],
        ["Unit / apt", quote.unit],
      ],
    },
    {
      title: "Cleaning details",
      fields: [
        ["Kind of clean", services.find(({ id }) => id === quote.service)?.title ?? quote.service],
        ["Estimated total", formatRate({ amount: estimateTotal })],
        ["Frequency", getFrequencyLabel(quote.frequency)],
        ["Home type", getHomeTypeLabel(quote.home)],
        ["Bedrooms", getBedroomCountLabel(quote.bedrooms)],
        ["Bathrooms", getBathroomCountLabel(quote.bathrooms)],
        ["Home condition", getConditionLabel(quote.condition)],
        ["Pets", getPetsLabel(quote.pets)],
        [
          "Add-ons",
          addOns
            .flatMap(({ id, name }) => {
              const quantity = quote.addOns[id];
              return quantity ? [quantity > 1 ? name + " × " + quantity : name] : [];
            })
            .join(", ") || "None",
        ],
        ["Cleaning products", getProductsLabel(quote.products)],
        ["Product note", quote.product_notes],
        ["Vacuum & mop", getEquipmentLabel(quote.equipment)],
        ["Allergies or scent sensitivities", quote.allergies],
        ["Entry instructions", quote.access],
      ],
    },
    {
      title: "Scheduling",
      fields: [
        ...quote.dates.map(({ date, time }) => [
          dateFormat.format(new Date(date)),
          getPreferredTimeLabel(time),
        ]),
        ["Other notes", quote.notes],
      ],
    },
  ];

  return (
    <QuoteEmailLayout
      title="New quote request"
      preview="A customer submitted a quote request through Cleaning for Queers."
    >
      <Text className="my-2 break-words">Quote ID {quote.id}</Text>
      {detailUrl && (
        <Button
          href={detailUrl}
          className="mt-2 box-border rounded-[8px] bg-forest px-4 py-3 font-bold text-mint no-underline"
        >
          View quote request
        </Button>
      )}
      {sections.map(({ title, fields }) => (
        <Section key={title} className="mt-4 rounded-[8px] bg-cream px-4 py-3">
          <Heading as="h2" className="mt-0 mb-2 font-display text-xl text-forest">
            {title}
          </Heading>
          {fields.map(
            ([label, value]) =>
              value && (
                <Text key={label} className="my-2 whitespace-pre-wrap break-words text-base">
                  <strong>{label}</strong>
                  <br />
                  {value}
                </Text>
              ),
          )}
        </Section>
      ))}
    </QuoteEmailLayout>
  );
}
