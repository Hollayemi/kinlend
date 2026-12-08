import type { Metadata } from "next";
import { privacy } from "@/content/legal/privacy";
import { isDraft } from "@/lib/legal";
import { SiteShell } from "@/components/layout/SiteShell";
import { LegalDocument } from "@/components/legal/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How KINLEND collects, uses and protects personal data, and how to use your rights under the Nigeria Data Protection Act.",
  alternates: { canonical: "/legal/privacy" },
  // Kept out of search results until the document is signed off and has no placeholders.
  robots: { index: !isDraft(privacy) },
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <LegalDocument doc={privacy} />
    </SiteShell>
  );
}
