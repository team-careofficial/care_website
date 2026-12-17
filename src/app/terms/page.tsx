import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Legal
      title="Terms of Use"
      updated="December 2026"
      sections={[
        { h: "Acceptance", p: ["By using this website you agree to these terms. If you do not agree, please do not use the site."] },
        { h: "Information on this site", p: ["Content is provided for general information about QUBE Ventures Limited and its ventures. Ventures marked as planned or in development are future intentions, not existing products or companies, and may change."] },
        { h: "Intellectual property", p: ["The QUBE name, logos, venture marks and site content belong to QUBE Ventures Limited or their respective owners. Please do not reuse them without written permission."] },
        { h: "Acceptable use", p: ["Do not misuse the site, attempt to disrupt it, or send unlawful, abusive or automated messages through the contact form."] },
        { h: "No warranty", p: ["The site is provided as it is. We work to keep information accurate but do not guarantee it is complete or current."] },
        { h: "Limitation of liability", p: ["To the extent allowed by law, QUBE Ventures Limited is not liable for losses arising from use of this website."] },
        { h: "Governing law", p: ["These terms are governed by the laws of Bangladesh."] },
      ]}
    />
  );
}
