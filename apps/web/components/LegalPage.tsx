import type { ReactNode } from "react";
import { Wordmark } from "./Interactive";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="site">
      <header className="mast">
        <div className="wrap mast-inner">
          <Wordmark />
          <a className="btn compact" href="/#waitlist">
            Join waitlist
          </a>
        </div>
      </header>
      <main className="wrap legal">
        <p className="draft-banner" role="alert">
          <strong>Draft — pending legal review.</strong> This page is a
          placeholder for the {title.toLowerCase()} and has not been reviewed
          or approved by counsel. Do not rely on it as final or binding until
          Brand2Flow publishes a reviewed version.
        </p>
        <h1>{title}</h1>
        <p className="legal-updated">Draft last updated {updated}.</p>
        {children}
        <p>
          Questions about this draft? <a href="/contact">Contact us</a>.
        </p>
      </main>
    </div>
  );
}
