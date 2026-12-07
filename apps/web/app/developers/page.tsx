import type { Metadata } from "next";
import { JoinCTA } from "../../components/Interactive";
import { MarketingShell } from "../../components/MarketingShell";

export const metadata: Metadata = {
  title: "Developers | Brand2Flow",
};

export default function DevelopersPage() {
  return (
    <MarketingShell>
      <section className="wrap section split">
        <div>
          <p className="eyebrow">For developers</p>
          <h1>One API for your publishing stack.</h1>
          <p className="intro">
            A planned unified interface for creating drafts across brand
            workspaces. The example on the right illustrates the proposed
            request format — it is a design preview, not a live endpoint.
          </p>
          <p className="intro">
            What already exists today is a small, authenticated Express API:
            Supabase bearer-token verification, and workspace creation and
            listing scoped to your account (<code>GET/POST /api/workspaces</code>,{" "}
            <code>GET /api/workspaces/:id</code>). The publishing endpoint
            below is the next milestone, not yet built.
          </p>
        </div>
        <div className="code">
          <small>API DESIGN PREVIEW</small>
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
