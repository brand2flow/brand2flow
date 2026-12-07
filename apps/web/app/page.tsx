import {
  ArrowRight,
  AudioLines,
  BriefcaseBusiness,
  Building2,
  Check,
  Code2,
  Film,
  Fingerprint,
  Instagram,
  LockKeyhole,
  Play,
  ShieldCheck,
  ShoppingBag,
  Users,
  Youtube,
  Linkedin,
  Facebook,
  Pin,
  Sparkles,
} from "lucide-react";
import {
  Demo,
  Header,
  Pricing,
  Waitlist,
  Wordmark,
} from "../components/Interactive";
import { HeroVisual, Preview, type Stage } from "../components/Product";

const networks = [
  [Instagram, "Instagram"],
  [Linkedin, "LinkedIn"],
  [Youtube, "YouTube"],
  [Facebook, "Facebook"],
  [Pin, "Pinterest"],
  [AudioLines, "TikTok"],
] as const;
const features: [string, string, string, Stage][] = [
  [
    "studio",
    "AI content studio",
    "Shape a brief into a caption with a voice and point of view your audience recognizes.",
    "Create",
  ],
  [
    "calendar",
    "Publishing calendar",
    "Place drafts, reviews and scheduled posts on one shared timeline.",
    "Plan",
  ],
  [
    "analytics",
    "Channel analytics",
    "Explore reach and interactions side by side, with campaign context close at hand.",
    "Analyze",
  ],
  [
    "automation",
    "Visual automations",
    "Map the steps between approval and publishing so everyone knows what happens next.",
    "Automate",
  ],
];
const audiences = [
  [Film, "Creators", "Keep ideas and drafts together across your channels."],
  [
    BriefcaseBusiness,
    "Businesses",
    "Give marketing and design a shared campaign plan.",
  ],
  [
    Users,
    "Agencies",
    "Keep each client’s assets and approvals in its own workspace.",
  ],
  [
    Building2,
    "Enterprises",
    "Plan consistent reviews across teams and brands.",
  ],
  [
    ShoppingBag,
    "E-commerce",
    "Coordinate product stories around launch dates.",
  ],
  [Code2, "Developers", "Design publishing workflows around one proposed API."],
] as const;
const questions = [
  [
    "What can I use today?",
    "The application foundation supports accounts and brand workspaces when Supabase is configured. Join the waitlist for launch updates.",
  ],
  [
    "Are the social channels connected?",
    "The channels shown here are planned integrations. Publishing depends on platform permissions and API approvals.",
  ],
  [
    "Is the demo connected to my accounts?",
    "The demo uses illustrative content and sample metrics. You can explore every tab without sharing credentials.",
  ],
  [
    "Can I sign up for a paid plan?",
    "Pricing is provisional. Joining the waitlist does not create a subscription or charge your card.",
  ],
  [
    "Who is the waitlist for?",
    "Creators, businesses, agencies and developers can join to receive launch updates.",
  ],
];
export default function Home() {
  return (
    <div className="site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="overline">
                <i /> SOCIAL MEDIA WORKSPACE
              </div>
              <h1>
                Your entire social media world.{" "}
                <em>One intelligent platform.</em>
              </h1>
              <p>
                Bring ideas, people and publishing into one shared workspace.
                Give every brand a clearer path from first draft to launch.
              </p>
              <div className="actions">
                <a className="btn" href="#waitlist">
                  Join the waitlist <ArrowRight size={17} />
                </a>
                <a className="btn ghost" href="#demo">
                  <Play size={14} /> Explore demo
                </a>
              </div>
            </div>
            <HeroVisual />
          </div>
        </section>
        <section className="network">
          <div className="wrap">
            <div><p>PLANNED CHANNEL INTEGRATIONS</p><label className="ticker-control"><input type="checkbox"/> Pause animation</label></div>
            <div className="ticker">
              <div>
                {[0, 1].map((k) => (
                  <div className="ticker-group" key={k} aria-hidden={k === 1}>
                    {networks.map(([I, n]) => (
                      <span key={n}>
                        <I />
                        {n}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="demo" className="wrap section">
          <p className="eyebrow">The product tour</p>
          <h2>One campaign. Five perspectives.</h2>
          <p className="intro">
            Follow an illustrative campaign through the planned workspace.
          </p>
          <Demo />
        </section>
        <section className="dark">
          <div className="wrap section">
            <p className="eyebrow">Product roadmap</p>
            <h2>
              A workspace built around
              <br />
              the way you create.
            </h2>
            <div className="bento">
              {features.map(([id, title, desc, stage]) => (
                <article id={id} key={id}>
                  <small>Planned feature</small>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <Preview stage={stage} />
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="solutions" className="wrap section">
          <p className="eyebrow">Solutions</p>
          <h2>Designed for your side of the table.</h2>
          <div className="audiences">
            {audiences.map(([I, t, d]) => (
              <article key={t}>
                <I />
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="tint">
          <div className="wrap section">
            <p className="eyebrow">How it works</p>
            <h2>From workspace to launch.</h2>
            <ol className="steps">
              {[
                ["Create a workspace", "Set up a home for your brand."],
                ["Prepare the story", "Planned · Draft and adapt content."],
                ["Review together", "Planned · Route posts for approval."],
                ["Publish and learn", "Planned · Schedule and review results."],
              ].map(([t, d], i) => (
                <li key={t}>
                  <span>0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="developers" className="wrap section split">
          <div>
            <p className="eyebrow">For developers</p>
            <h2>One API for your publishing stack.</h2>
            <p className="intro">
              A planned unified interface for creating drafts across brand
              workspaces. This example illustrates the proposed request format.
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
        <section className="tint">
          <div className="wrap section">
            <p className="eyebrow">Workflow comparison</p>
            <h2>Less switching between tools.</h2>
            <table>
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Manual workflow</th>
                  <th>Brand2Flow design</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Organize brands",
                    "Separate folders and documents",
                    "Dedicated workspaces",
                  ],
                  [
                    "Plan a campaign",
                    "Reconcile calendars by hand",
                    "Shared calendar · planned",
                  ],
                  [
                    "Review results",
                    "Combine channel exports",
                    "Channel analytics · planned",
                  ],
                ].map((r) => (
                  <tr key={r[0]}>
                    {r.map((c) => (
                      <td key={c}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section id="pricing" className="wrap section">
          <p className="eyebrow">Pricing preview</p>
          <h2>Choose the scale of your studio.</h2>
          <p className="intro">
            Illustrative USD pricing, subject to approval. Billing opens after
            launch.
          </p>
          <Pricing />
        </section>
        <section id="security" className="dark">
          <div className="wrap section">
            <p className="eyebrow">Security &amp; privacy</p>
            <h2>Each brand has its own space.</h2>
            <div className="trust">
              {[
                [
                  LockKeyhole,
                  "Session verification",
                  "The API checks the signed-in user before serving workspace data.",
                ],
                [
                  ShieldCheck,
                  "Membership controls",
                  "Workspace reads require a matching membership.",
                ],
                [
                  Fingerprint,
                  "Waitlist privacy",
                  "Joining records your email and sign-up time for launch updates.",
                ],
              ].map(([I, t, d]) => {
                const Icon = I as typeof Check;
                return (
                  <article key={String(t)}>
                    <Icon />
                    <h3>{String(t)}</h3>
                    <p>{String(d)}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section id="faq" className="wrap section split">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2>
              A few things
              <br />
              worth knowing.
            </h2>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="waitlist" className="final">
          <div className="wrap section split">
            <div>
              <p className="overline">
                <Sparkles size={14} /> EARLY ACCESS
              </p>
              <h2>
                Bring your next
                <br />
                brand into flow.
              </h2>
            </div>
            <Waitlist />
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <div>
          <Wordmark />
          <p>Connect. Automate. Grow.</p>
        </div>
        {[
          [
            "Product",
            ["Demo", "#demo"],
            ["AI studio", "#studio"],
            ["Calendar", "#calendar"],
          ],
          [
            "Explore",
            ["Solutions", "#solutions"],
            ["Developers", "#developers"],
            ["Pricing", "#pricing"],
          ],
          [
            "Access",
            ["Join waitlist", "#waitlist"],
            ["Log in", "/sign-in"],
            ["Register", "/sign-up"],
          ],
          [
            "Legal",
            ["Privacy (draft)", "/privacy"],
            ["Terms (draft)", "/terms"],
            ["Contact", "/contact"],
          ],
        ].map(([group, ...items]) => (
          <div key={String(group)}>
            <strong>{group}</strong>
            {items.map(([t, h]) => (
              <a key={t} href={h}>
                {t}
              </a>
            ))}
          </div>
        ))}
      </footer>
    </div>
  );
}
