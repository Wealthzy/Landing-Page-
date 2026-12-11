import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Charter" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Charter"
      updated="September 2026"
      sections={[
        {
          heading: "What we collect",
          body: "We collect only the personal and financial information needed to provide wealth management services, verify your identity and meet our regulatory obligations.",
        },
        {
          heading: "How we protect it",
          body: "Client data is encrypted in transit and at rest with 256-bit encryption, and access is limited to the members of your relationship team.",
        },
        {
          heading: "Sharing",
          body: "We never sell client information. We share data only with custodians, auditors and regulators where required to service your accounts or comply with law.",
        },
        {
          heading: "Your rights",
          body: "You may request a copy of, correction to, or deletion of your personal data at any time by contacting your relationship manager.",
        },
      ]}
    />
  );
}
