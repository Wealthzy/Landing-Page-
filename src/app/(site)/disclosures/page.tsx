import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Regulatory Disclosures" };

export default function DisclosuresPage() {
  return (
    <LegalPage
      title="Regulatory Disclosures"
      updated="September 2026"
      sections={[
        {
          heading: "Investment risk",
          body: "All investments involve risk, including the possible loss of principal. Past performance does not guarantee future results.",
        },
        {
          heading: "Custody and protection",
          body: "Client securities are held with independent qualified custodians. SIPC protection covers securities up to applicable limits and does not protect against market losses.",
        },
        {
          heading: "Conflicts of interest",
          body: "Wealthzy is compensated through transparent advisory fees and does not accept commissions or third-party payments for recommending products.",
        },
        {
          heading: "No offer",
          body: "Information on this website is for general informational purposes and does not constitute an offer or solicitation to buy or sell any security.",
        },
      ]}
    />
  );
}
