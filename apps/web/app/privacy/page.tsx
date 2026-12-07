import type { Metadata } from "next";
import { LegalPage } from "../../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft) | Brand2Flow",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <h2>What this draft covers</h2>
      <p>
        This placeholder describes, in general terms, the categories of data
        Brand2Flow's pre-launch site and workspace foundation can collect
        today. It is not a complete privacy policy and makes no commitments
        beyond what the current code actually does.
      </p>
      <h2>Data collected today</h2>
      <ul>
        <li>
          <strong>Waitlist signups:</strong> the email address you submit and
          the time of submission, stored to send launch updates.
        </li>
        <li>
          <strong>Account data:</strong> if you create an account, your email
          address and authentication credentials are held by Supabase Auth
          on Brand2Flow's behalf.
        </li>
        <li>
          <strong>Workspace data:</strong> workspace names and membership
          records you create after signing in.
        </li>
      </ul>
      <h2>What this draft does not yet address</h2>
      <p>
        Retention periods, data subject rights procedures, sub-processor
        lists, cookie/analytics disclosures, and regional compliance (e.g.
        GDPR, CCPA/CPRA, India's DPDP Act) all require legal review before
        this page can be published as final.
      </p>
      <h2>Contact</h2>
      <p>
        Use the <a href="/contact">contact page</a> for any privacy question
        in the meantime.
      </p>
    </LegalPage>
  );
}
