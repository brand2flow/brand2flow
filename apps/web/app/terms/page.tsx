import type { Metadata } from "next";
import { LegalPage } from "../../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service (Draft) | Brand2Flow",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="December 2026">
      <h2>What this draft covers</h2>
      <p>
        This placeholder outlines, in general terms, how the pre-launch
        Brand2Flow site and workspace foundation can be used today. It is not
        a complete or enforceable terms of service.
      </p>
      <h2>Current state of the product</h2>
      <p>
        Brand2Flow is pre-launch. Features described on the landing page as
        "planned" are not yet available. Pricing shown on the site is
        provisional and does not create a billing obligation; joining the
        waitlist does not create a subscription or charge any payment method.
      </p>
      <h2>Accounts and workspaces</h2>
      <p>
        If you create an account, you are responsible for the workspace(s)
        you create and for keeping your credentials secure. Brand2Flow may
        need to reset access or remove content during this pre-launch period
        without the notice a published terms of service would ultimately
        require.
      </p>
      <h2>What this draft does not yet address</h2>
      <p>
        Liability limitations, dispute resolution/governing law, acceptable
        use, termination rights, and intellectual property terms all need
        legal review before this page can be published as final.
      </p>
      <h2>Contact</h2>
      <p>
        Use the <a href="/contact">contact page</a> for any question in the
        meantime.
      </p>
    </LegalPage>
  );
}
