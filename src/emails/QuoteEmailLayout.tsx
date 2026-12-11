import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  pixelBasedPreset,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";
import type { ReactNode } from "react";

export function QuoteEmailLayout({
  title,
  preview,
  children,
}: {
  title: string;
  preview: string;
  children: ReactNode;
}) {
  return (
    <Html lang="en">
      <Tailwind
        config={{
          presets: [pixelBasedPreset],
          theme: {
            extend: {
              colors: {
                cream: "#f6f4ee",
                sage: "#dde5d3",
                charcoal: "#2b2b2b",
                forest: "#0f3d35",
                mint: "#bdf5cb",
              },
              fontFamily: {
                display: ["Bricolage Grotesque", "Arial", "sans-serif"],
                sans: ["Nunito Sans", "Arial", "sans-serif"],
              },
            },
          },
        }}
      >
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <Body className="m-0 bg-cream font-sans text-charcoal">
          <Preview>{preview}</Preview>
          <Container className="mx-auto box-border w-full max-w-[600px] px-4 py-6">
            <Section className="rounded-t-[12px] bg-forest px-6 py-6 text-mint">
              <Text className="m-0 font-display text-base font-bold">Cleaning for Queers</Text>
            </Section>
            <Section className="rounded-b-[12px] bg-sage px-6 py-6">
              <Heading
                as="h1"
                className="mt-0 mb-4 font-display text-3xl leading-tight text-forest"
              >
                {title}
              </Heading>
              {children}
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
