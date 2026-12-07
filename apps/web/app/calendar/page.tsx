import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { JoinCTA, PageHero } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";
import { Preview } from "../../components/Product";

export const metadata: Metadata = {
  title: "Publishing Calendar | Brand2Flow",
};

export default function CalendarPage() {
  return (
    <MarketingShell>
      <PageHero
        icon={<CalendarDays size={20} />}
        eyebrow="Publishing calendar · Planned feature"
        title="Drafts, reviews and scheduled posts on one timeline."
        intro="See a week of posts across channels and spot gaps before a campaign goes live, placing drafts, reviews and scheduled posts on one shared timeline."
      />
      <section className="wrap section">
        <div className="product-showcase">
          <Preview stage="Plan" />
        </div>
      </section>
      <JoinCTA text="This feature is still in design. Join the waitlist to follow its progress." />
    </MarketingShell>
  );
}
