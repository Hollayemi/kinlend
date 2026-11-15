import type { Metadata } from "next";
import { terms } from "@/content/legal/terms";
import { isDraft } from "@/lib/legal";
import { SiteShell } from "@/components/layout/SiteShell";
import { LegalDocument } from "@/components/legal/LegalDocument";

export const metadata: Metadata = {
  title: "Website Terms of Use",
  description: "The terms that govern use of the KINLEND website. Each loan has its own agreement, which you see and accept before you borrow.",
  alternates: { canonical: "/legal/terms" },
  robots: { index: !isDraft(terms) },
};

export default function TermsPage() {
  return (
    <SiteShell>
      <LegalDocument doc={terms} />
    </SiteShell>
  );
}
