import type { Metadata } from "next";
import { JoinCTA } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";
import { Preview } from "../../components/Product";

export const metadata: Metadata = {
  title: "Publishing Calendar | Brand2Flow",
};

export default function CalendarPage() {
  return (
    <MarketingShell>
      <section className="wrap section split">
        <div>
          <small>Planned feature</small>
          <p className="eyebrow">Publishing calendar</p>
          <h1>Drafts, reviews and scheduled posts on one timeline.</h1>
          <p className="intro">
            See a week of posts across channels and spot gaps before a
            campaign goes live, placing drafts, reviews and scheduled posts
            on one shared timeline. Shown with sample content below.
          </p>
        </div>
        <Preview stage="Plan" />
      </section>
      <JoinCTA text="This feature is still in design. Join the waitlist to follow its progress." />
    </MarketingShell>
  );
}
