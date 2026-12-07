import type { ReactNode } from "react";
import { Footer, Header } from "./Interactive";

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="site" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
