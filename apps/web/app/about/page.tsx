import type { Metadata } from "next";
import { ArrowLeft, Compass } from "lucide-react";
import { JoinCTA } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";
import { Mascot } from "../../components/Mascot";

export const metadata: Metadata = {
  title: "About | Brand2Flow",
};

const values = [
  [
    "Built in the open",
    "The roadmap, the architecture decisions and what's live today versus planned all live in the repository docs, not just in marketing copy.",
  ],
  [
    "Workspace isolation first",
    "Every brand gets its own workspace, scoped at the API layer and again with database row-level security — isolation is foundational, not a later add-on.",
  ],
  [
    "Say what's real",
    "Pricing stays marked provisional until approved. Planned features stay labeled planned until they ship. Nothing here is dressed up as more finished than it is.",
  ],
] as const;

export default function AboutPage() {
  return (
    <MarketingShell>
      <section className="dark page-hero about-hero">
        <div className="wrap about-hero-grid">
          <div>
            <a className="breadcrumb" href="/">
              <ArrowLeft size={14} /> Back to home
            </a>
            <div className="hero-badge">
              <Compass size={20} />
            </div>
            <p className="eyebrow">About Brand2Flow</p>
            <h1>One home for every brand you run.</h1>
            <p className="intro">
              Brand2Flow is a pre-launch workspace for planning, drafting and
              reviewing social content across brands — built in public, one
              verified feature at a time.
            </p>
          </div>
          <Mascot size={180} />
        </div>
      </section>
      <section className="wrap section">
        <p className="eyebrow">What we care about</p>
        <h2>A few principles behind the build.</h2>
        <div className="audiences">
          {values.map(([t, d]) => (
            <article key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <JoinCTA text="Want to follow along? Join the waitlist for launch updates." />
    </MarketingShell>
  );
}
