import type { Metadata } from "next";
import { CreditCard } from "lucide-react";
import { JoinCTA, PageHero, Pricing } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";

export const metadata: Metadata = {
  title: "Pricing | Brand2Flow",
};

export default function PricingPage() {
  return (
    <MarketingShell>
      <PageHero
        icon={<CreditCard size={20} />}
        eyebrow="Pricing preview"
        title="Choose the scale of your studio."
        intro="Illustrative USD and INR pricing, subject to approval. Billing opens after launch — joining the waitlist never charges a card."
      />
      <section className="wrap section">
        <Pricing />
      </section>
      <JoinCTA text="Pricing becomes final once the product ships. Join the waitlist to hear first." />
    </MarketingShell>
  );
}
