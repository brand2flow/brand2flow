import type { Metadata } from "next";
import { Demo, JoinCTA } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";

export const metadata: Metadata = {
  title: "Product Demo | Brand2Flow",
};

export default function DemoPage() {
  return (
    <MarketingShell>
      <section className="wrap section">
        <p className="eyebrow">The product tour</p>
        <h1>One campaign. Five perspectives.</h1>
        <p className="intro">
          Follow an illustrative campaign through the planned workspace —
          every tab below uses sample content, not a live account.
        </p>
        <Demo />
      </section>
      <JoinCTA text="Like what you see? Join the waitlist to hear when it's real." />
    </MarketingShell>
  );
}
