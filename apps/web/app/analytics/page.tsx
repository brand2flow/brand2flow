import type { Metadata } from "next";
import { ChartNoAxesCombined } from "lucide-react";
import { JoinCTA, PageHero } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";
import { Preview } from "../../components/Product";

export const metadata: Metadata = {
  title: "Channel Analytics | Brand2Flow",
};

export default function AnalyticsPage() {
  return (
    <MarketingShell>
      <PageHero
        icon={<ChartNoAxesCombined size={20} />}
        eyebrow="Channel analytics · Planned feature"
        title="Reach and interactions, side by side."
        intro="Read reach and interactions together to see which stories connect, with campaign context close at hand."
      />
      <section className="wrap section">
        <div className="product-showcase">
          <Preview stage="Analyze" />
        </div>
      </section>
      <JoinCTA text="This feature is still in design. Join the waitlist to follow its progress." />
    </MarketingShell>
  );
}
