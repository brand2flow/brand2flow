import type { Metadata } from "next";
import { Check, Clock, Code2 } from "lucide-react";
import { JoinCTA, PageHero } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";

export const metadata: Metadata = {
  title: "Developers | Brand2Flow",
};

const available = [
  "Supabase bearer-token authentication on every request",
  "GET/POST /api/workspaces, scoped to your own membership",
  "GET /api/workspaces/:id for a single workspace you belong to",
];
const planned = [
  "A unified endpoint for creating drafts across brand workspaces",
  "Channel-specific publishing status and scheduling via the API",
  "Webhooks for review and publish events",
];

export default function DevelopersPage() {
  return (
    <MarketingShell>
      <PageHero
        icon={<Code2 size={20} />}
        eyebrow="For developers"
        title="One API for your publishing stack."
        intro="A planned unified interface for creating drafts across brand workspaces, alongside the authenticated workspace API that exists today."
      />
      <section className="wrap section split">
        <div>
          <div className="api-status">
            <div>
              <h3>
                <Check size={16} /> Available today
              </h3>
              <ul>
                {available.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>
                <Clock size={16} /> Planned
              </h3>
              <ul>
                {planned.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="code">
          <small>API DESIGN PREVIEW — NOT YET LIVE</small>
          <pre>
            <code>
              {
                'POST /v1/workspaces/:id/posts\n\n{\n  "channel": "linkedin",\n  "status": "draft",\n  "caption": "Meet our summer collection."\n}'
              }
            </code>
          </pre>
        </div>
      </section>
      <JoinCTA text="Join the waitlist to be notified when the publishing API opens for early access." />
    </MarketingShell>
  );
}
