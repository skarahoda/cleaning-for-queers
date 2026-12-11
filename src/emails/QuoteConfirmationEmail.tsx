import { Text } from "@react-email/components";
import { QuoteEmailLayout } from "./QuoteEmailLayout";

export function QuoteConfirmationEmail() {
  return (
    <QuoteEmailLayout
      title="Thank you — your request is in!"
      preview="I’ll reply within 24 hours with your confirmed price and time."
    >
      <Text className="my-3 text-base">
        I’ll look over the details and reply within 24 hours with your confirmed price and time.
      </Text>
      <Text className="my-3 text-base">
        If anything changes in the meantime, just reply to this email.
      </Text>
    </QuoteEmailLayout>
  );
}
