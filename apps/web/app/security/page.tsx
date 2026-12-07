import type { Metadata } from "next";
import { Fingerprint, KeyRound, LockKeyhole, ShieldCheck } from "lucide-react";
import { JoinCTA, PageHero } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";

export const metadata: Metadata = {
  title: "Security & Privacy | Brand2Flow",
};

const trust = [
  [
    LockKeyhole,
    "Session verification",
    "Every workspace request carries a Supabase bearer token, which the API verifies server-side before resolving who you are. An invalid or expired token is rejected before any data is touched.",
  ],
  [
    ShieldCheck,
    "Membership controls",
    "Workspace reads and writes are scoped to your own membership row — there is no code path that serves a workspace's data without checking you belong to it. A workspace that exists but isn't yours returns 404, not an error that confirms it exists.",
  ],
  [
    Fingerprint,
    "Waitlist privacy",
    "Joining the waitlist records your email address and sign-up time, rate-limited per IP address, to send launch updates and prevent abuse. Nothing else is collected at this stage.",
  ],
] as const;

export default function SecurityPage() {
  return (
    <MarketingShell>
      <PageHero
        icon={<ShieldCheck size={20} />}
        eyebrow="Security & privacy"
        title="Each brand has its own space."
        intro="The workspace foundation is built around per-account isolation from the first request, not bolted on later."
      />
      <section className="dark page-body">
        <div className="wrap section">
          <div className="trust">
            {trust.map(([Icon, t, d]) => (
              <article key={t}>
                <span className="icon-badge">
                  <Icon size={18} />
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <div className="security-note">
            <span className="icon-badge">
              <KeyRound size={18} />
            </span>
            <div>
              <h3>Row-level security, underneath the API</h3>
              <p>
                PostgreSQL row-level security is enabled on every application
                table. Only the server&rsquo;s own database role — the one
                the Express API connects with — can read them; a
                browser-exposed Supabase key cannot query workspace or
                waitlist data directly, even if it leaked.
              </p>
            </div>
          </div>
        </div>
      </section>
      <JoinCTA text="More on how data is handled is in our draft privacy policy." />
    </MarketingShell>
  );
}
