import type { Metadata } from "next";
import { WandSparkles } from "lucide-react";
import { JoinCTA, PageHero } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";
import { Preview } from "../../components/Product";

export const metadata: Metadata = {
  title: "AI Content Studio | Brand2Flow",
};

export default function StudioPage() {
  return (
    <MarketingShell>
      <PageHero
        icon={<WandSparkles size={20} />}
        eyebrow="AI content studio · Planned feature"
        title="Shape a brief into a caption with a voice that fits."
        intro="Turn one creative brief into a channel-specific caption your team can review together, in a voice and point of view your audience recognizes."
      />
      <section className="wrap section">
        <div className="product-showcase">
          <Preview stage="Create" />
        </div>
      </section>
      <JoinCTA text="This feature is still in design. Join the waitlist to follow its progress." />
    </MarketingShell>
  );
}
