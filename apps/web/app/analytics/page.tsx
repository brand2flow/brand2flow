import type { Metadata } from "next";
import { JoinCTA } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";
import { Preview } from "../../components/Product";

export const metadata: Metadata = {
  title: "Channel Analytics | Brand2Flow",
};

export default function AnalyticsPage() {
  return (
    <MarketingShell>
      <section className="wrap section split">
        <div>
          <small>Planned feature</small>
          <p className="eyebrow">Channel analytics</p>
          <h1>Reach and interactions, side by side.</h1>
          <p className="intro">
            Read reach and interactions together to see which stories
            connect, with campaign context close at hand. Shown with sample
            metrics below.
          </p>
        </div>
        <Preview stage="Analyze" />
      </section>
      <JoinCTA text="This feature is still in design. Join the waitlist to follow its progress." />
    </MarketingShell>
  );
}
