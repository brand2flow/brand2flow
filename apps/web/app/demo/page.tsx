import type { Metadata } from "next";
import { Play } from "lucide-react";
import { Demo, JoinCTA, PageHero } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";

export const metadata: Metadata = {
  title: "Product Demo | Brand2Flow",
};

export default function DemoPage() {
  return (
    <MarketingShell>
      <PageHero
        icon={<Play size={20} />}
        eyebrow="The product tour"
        title="One campaign. Five perspectives."
        intro="Follow an illustrative campaign through the planned workspace — every tab below uses sample content, not a live account."
      />
      <section className="wrap section">
        <Demo />
      </section>
      <JoinCTA text="Like what you see? Join the waitlist to hear when it's real." />
    </MarketingShell>
  );
}
