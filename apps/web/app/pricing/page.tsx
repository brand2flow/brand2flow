import type { Metadata } from "next";
import { JoinCTA, Pricing } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";

export const metadata: Metadata = {
  title: "Pricing | Brand2Flow",
};

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="wrap section">
        <p className="eyebrow">Pricing preview</p>
        <h1>Choose the scale of your studio.</h1>
        <p className="intro">
          Illustrative USD and INR pricing, subject to approval. Billing
          opens after launch — joining the waitlist never charges a card.
        </p>
        <Pricing />
      </section>
      <JoinCTA text="Pricing becomes final once the product ships. Join the waitlist to hear first." />
    </MarketingShell>
  );
}
