import type { Metadata } from "next";
import { photos } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { ResourcesIndex } from "@/components/resources/ResourcesIndex";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Plain-language money guides, safety advice and explainers from KINLEND: how loans without collateral work, how to stay safe, and how to build a record of trust.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Resources"
        title="Plain-language guides for your money."
        emphasis={["money."]}
        lede="Short, clear articles on how loans work, how to stay safe, and how to build a record of trust. Easy to read, easy to share on WhatsApp."
        photo={photos.marketOgun}
      />
      <ResourcesIndex />
      <FinalCta />
    </SiteShell>
  );
}
