import type { Metadata } from "next";
import { JoinCTA } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";
import { Preview } from "../../components/Product";

export const metadata: Metadata = {
  title: "AI Content Studio | Brand2Flow",
};

export default function StudioPage() {
  return (
    <MarketingShell>
      <section className="wrap section split">
        <div>
          <small>Planned feature</small>
          <p className="eyebrow">AI content studio</p>
          <h1>Shape a brief into a caption with a voice that fits.</h1>
          <p className="intro">
            Turn one creative brief into a channel-specific caption your team
            can review together, in a voice and point of view your audience
            recognizes. Shown with sample content below.
          </p>
        </div>
        <Preview stage="Create" />
      </section>
      <JoinCTA text="This feature is still in design. Join the waitlist to follow its progress." />
    </MarketingShell>
  );
}
