import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Legal
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        { h: "Who we are", p: ["This website is operated by QUBE Ventures Limited, a technology company based in Bangladesh. This policy explains what information we collect through this website and how we use it."] },
        { h: "Information you give us", p: ["When you use the contact form we receive your name, email address, inquiry type, organisation (if given) and your message. We use this only to reply to you and to manage the inquiry."] },
        { h: "Information collected automatically", p: ["Our hosting provider may record standard technical data such as IP address, browser type and pages requested, for security and to keep the site running. We do not use advertising cookies or sell personal information."] },
        { h: "Sharing", p: ["We do not sell or rent your information. Messages may pass through service providers that deliver email or host this website, only for that purpose."] },
        { h: "Retention", p: ["We keep inquiry messages only as long as needed to respond and for reasonable record-keeping, then delete them."] },
        { h: "Your choices", p: ["You may ask us to access, correct or delete the information you sent us by contacting us through the contact page."] },
        { h: "Changes", p: ["We may update this policy. The date at the top shows when it last changed."] },
      ]}
    />
  );
}
