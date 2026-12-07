"use client";
import { useState, useEffect, useRef, type FormEvent, type ReactNode } from "react";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Blocks,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  Fingerprint,
  KeyRound,
  Compass,
  Menu,
  Play,
  ScrollText,
  Send,
  ShieldCheck,
  WandSparkles,
  Workflow,
  X,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Mascot } from "./Mascot";
import { Preview, stages } from "./Product";

export function Wordmark() {
  return (
    <a href="/" className="wordmark" aria-label="Brand2Flow home">
      <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#7c3aed" />
        <path
          d="M7 24c9 0 9-15 17-15h9M7 31c12 0 13-15 22-15h4"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      Brand<span>2</span>Flow
    </a>
  );
}
const menus = {
  Product: [
    ["Interactive demo", "Explore five workflows", "/demo"],
    ["Content studio", "From brief to first draft", "/studio"],
    ["Calendar", "Organize the publishing week", "/calendar"],
    ["Analytics", "Review campaign signals", "/analytics"],
  ],
  Resources: [
    ["Solutions", "Find your team workflow", "solutions"],
    ["Developers", "Explore the API design", "/developers"],
    ["Security", "Workspace access and privacy", "/security"],
    ["FAQ", "Answers before you join", "faq"],
  ],
  Company: [
    ["About", "Who's building Brand2Flow", "/about"],
    ["Pricing", "Provisional plan preview", "/pricing"],
    ["Privacy", "Draft, pending legal review", "/privacy"],
    ["Terms", "Draft, pending legal review", "/terms"],
    ["Contact", "Reach the team", "/contact"],
  ],
};
export function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function close(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="mast">
      <div className="wrap mast-inner">
        <Wordmark />
        <NavigationMenu.Root className="desktop-nav" aria-label="Main">
          <NavigationMenu.List>
            {Object.entries(menus).map(([name, links]) => (
              <NavigationMenu.Item key={name}>
                <NavigationMenu.Trigger>
                  {name}
                  <ChevronDown size={13} />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="mega">
                  {links.map(([label, desc, id]) => (
                    <NavigationMenu.Link
                      key={id}
                      href={id.startsWith("/") ? id : "/#" + id}
                    >
                      <b>{label}</b>
                      <small>{desc}</small>
                    </NavigationMenu.Link>
                  ))}
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            ))}
            <li>
              <a href="/pricing">Pricing</a>
            </li>
          </NavigationMenu.List>
        </NavigationMenu.Root>
        <div className="mast-actions">
          <a href="/sign-in">Log in</a>
          <a className="btn compact" href="/#waitlist">
            Join waitlist <ArrowRight size={15} />
          </a>
          <button
            className="mobile-toggle"
            aria-label="Navigation menu"
            aria-expanded={open}
            ref={button}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {[...menus.Product, ...menus.Resources, ...menus.Company].map(
            ([name, , id]) => (
              <a
                key={id}
                href={id.startsWith("/") ? id : "/#" + id}
                onClick={() => setOpen(false)}
              >
                {name}
              </a>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
const heroStage = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};
export function HeroCopy() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="hero-copy"
      initial={reduced ? false : "hidden"}
      animate="show"
      variants={heroStage}
    >
      <motion.div className="overline" variants={heroItem}>
        <i /> SOCIAL MEDIA WORKSPACE
      </motion.div>
      <motion.h1 variants={heroItem}>
        Your entire social media world.{" "}
        <em>One intelligent platform.</em>
      </motion.h1>
      <motion.p variants={heroItem}>
        Bring ideas, people and publishing into one shared workspace. Give
        every brand a clearer path from first draft to launch.
      </motion.p>
      <motion.div className="actions" variants={heroItem}>
        <a className="btn" href="#waitlist">
          Join the waitlist <ArrowRight size={17} />
        </a>
        <a className="btn ghost" href="/demo">
          <Play size={14} /> Explore demo
        </a>
      </motion.div>
    </motion.div>
  );
}
const descriptions = [
  "See a week of posts across channels and spot gaps before a campaign goes live.",
  "Turn one creative brief into a channel-specific caption for your team to review.",
  "Follow a post from the first review to its scheduled publishing slot.",
  "Read reach and interactions together to see which stories connect.",
  "Connect approval, channel selection and scheduling in a repeatable sequence.",
];
export function Demo() {
  const reduced = useReducedMotion();
  return (
    <Tabs defaultValue="Plan" className="demo-shell">
      <TabsList className="tabs" aria-label="Demo workflow">
        {stages.map((s, i) => {
          const Icon = [
            CalendarDays,
            WandSparkles,
            Send,
            ChartNoAxesCombined,
            Workflow,
          ][i];
          return (
            <TabsTrigger key={s} value={s}>
              <Icon size={17} />
              {s}
            </TabsTrigger>
          );
        })}
      </TabsList>
      {stages.map((s, i) => (
        <TabsContent key={s} value={s}>
          <motion.div
            initial={reduced ? false : { opacity: 0.7, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="demo-panel"
          >
            <div>
              <p className="eyebrow">Interactive preview</p>
              <h3>
                {
                  [
                    "Plan your week",
                    "Create a first draft",
                    "Prepare to publish",
                    "Read the results",
                    "Design a workflow",
                  ][i]
                }
              </h3>
              <p>{descriptions[i]}</p>
            </div>
            <Preview stage={s} />
          </motion.div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
const plans = [
  ["Creator", 19, "One brand workspace"],
  ["Studio", 49, "Multi-brand planning and reviews"],
  ["Agency", 99, "Client workspaces and reporting"],
] as const;
const currencies = {
  USD: { symbol: "$", code: "USD", rate: 1 },
  INR: { symbol: "₹", code: "INR", rate: 83 },
} as const;
type Currency = keyof typeof currencies;
export function Pricing() {
  const [year, setYear] = useState(false);
  const [currency, setCurrency] = useState<Currency>("USD");
  const { symbol, code, rate } = currencies[currency];
  return (
    <>
      <div className="price-controls">
        <div className="switch" aria-label="Billing period" role="group">
          {["Monthly", "Yearly"].map((s, i) => (
            <button
              aria-pressed={year === !!i}
              key={s}
              onClick={() => setYear(!!i)}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="switch" aria-label="Currency" role="group">
          {(Object.keys(currencies) as Currency[]).map((c) => (
            <button
              aria-pressed={currency === c}
              key={c}
              onClick={() => setCurrency(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="price-note">
        Provisional pricing, pending approval. Figures are illustrative and
        not yet billable.
      </p>
      <div className="price-grid">
        {plans.map(([s, p, d]) => {
          const amount = Math.round(p * (year ? 10 : 1) * rate);
          return (
            <article key={s}>
              <h3>{s}</h3>
              <p>{d}</p>
              <strong>
                {symbol}
                {amount.toLocaleString(currency === "INR" ? "en-IN" : "en-US")}
              </strong>
              <small>
                {" "}
                {code} / {year ? "year" : "month"}
              </small>
              <a href="/#waitlist">
                Join waitlist <ArrowRight size={15} />
              </a>
            </article>
          );
        })}
      </div>
    </>
  );
}
export function Waitlist() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    setBusy(true);
    try {
      const r = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: new FormData(form).get("email") }),
      });
      if (!r.ok) throw Error();
      form.reset();
      setStatus("You’re on the launch waitlist.");
    } catch {
      setStatus("We could not save your email. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="wait-form" onSubmit={submit}>
      <label htmlFor="wait-email">Email address</label>
      <div>
        <input
          type="email"
          required
          maxLength={254}
          id="wait-email"
          name="email"
          placeholder="you@company.com"
          autoComplete="email"
        />
        <button className="btn" disabled={busy}>
          {busy ? "Joining…" : "Join waitlist"}
          <ArrowRight size={16} />
        </button>
      </div>
      <small>By joining, you agree to receive Brand2Flow launch updates.</small>
      <p role="status">{status}</p>
    </form>
  );
}
export function PageHero({
  icon,
  eyebrow,
  title,
  intro,
}: {
  icon: ReactNode;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <section className="dark page-hero">
      <div className="wrap">
        <a className="breadcrumb" href="/">
          <ArrowLeft size={14} /> Back to home
        </a>
        <div className="hero-badge">{icon}</div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {intro && <p className="intro">{intro}</p>}
      </div>
    </section>
  );
}
export function JoinCTA({ text }: { text: string }) {
  return (
    <section className="wrap section">
      <div className="page-cta">
        <Mascot size={64} />
        <p>{text}</p>
        <a className="btn" href="/#waitlist">
          Join the waitlist <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
const footerColumns = [
  [
    Blocks,
    "Product",
    ["Demo", "/demo"],
    ["AI studio", "/studio"],
    ["Calendar", "/calendar"],
    ["Analytics", "/analytics"],
  ],
  [
    Compass,
    "Explore",
    ["Solutions", "/#solutions"],
    ["Developers", "/developers"],
    ["Pricing", "/pricing"],
    ["Security", "/security"],
  ],
  [
    KeyRound,
    "Access",
    ["Join waitlist", "/#waitlist"],
    ["Log in", "/sign-in"],
    ["Register", "/sign-up"],
  ],
  [
    ScrollText,
    "Legal",
    ["About", "/about"],
    ["Privacy (draft)", "/privacy"],
    ["Terms (draft)", "/terms"],
    ["Contact", "/contact"],
  ],
] as const;
const footerTrust = [
  [ShieldCheck, "Row-level security on every table"],
  [Fingerprint, "Session-verified API access"],
  [KeyRound, "No card required to join the waitlist"],
] as const;
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-trust">
        {footerTrust.map(([Icon, label]) => (
          <span key={label}>
            <Icon size={15} />
            {label}
          </span>
        ))}
      </div>
      <div className="wrap footer">
        <div className="footer-brand">
          <Wordmark />
          <p>Connect. Automate. Grow.</p>
          <p className="footer-note">
            Pre-launch preview. Illustrative product data — nothing shown
            here is billed yet.
          </p>
        </div>
        {footerColumns.map(([Icon, group, ...items]) => (
          <div key={String(group)}>
            <strong>
              <Icon size={13} />
              {group}
            </strong>
            {items.map(([t, h]) => (
              <a key={t} href={h as string}>
                {t}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="wrap footer-bottom">
        <div className="footer-bottom-links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/contact">Contact</a>
        </div>
        <a href="#top" className="footer-top">
          Back to top <ArrowUp size={13} />
        </a>
      </div>
      <div className="wrap footer-copyright">
        © 2026 Brand2Flow. All rights reserved.
      </div>
    </footer>
  );
}
