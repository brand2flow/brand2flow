import type { Metadata } from "next";
import { LegalPage } from "../../components/LegalPage";

export const metadata: Metadata = {
  title: "Contact (Draft) | Brand2Flow",
  robots: { index: false, follow: true },
};

export default function ContactPage() {
  return (
    <LegalPage title="Contact" updated="December 2026">
      <h2>What this draft covers</h2>
      <p>
        This is a placeholder contact page. Brand2Flow has not yet published
        a reviewed support or legal contact channel.
      </p>
      <h2>Reach the team</h2>
      <p>
        The fastest way to hear about launch updates today is the{" "}
        <a href="/#waitlist">launch waitlist</a> on the homepage. A dedicated
        support address and response-time commitment will replace this
        section once approved.
      </p>
    </LegalPage>
  );
}
