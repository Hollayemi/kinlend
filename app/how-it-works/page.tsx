import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { photos, siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ApplyRepayButton } from "@/components/ussd/ApplyRepayButton";
import { TrustBar } from "@/components/sections/TrustBar";
import { JourneySteps } from "@/components/sections/JourneySteps";
import { MoneyFlow } from "@/components/sections/MoneyFlow";
import { Roles } from "@/components/sections/Roles";
import { Ladder } from "@/components/sections/Ladder";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How KinPay works: from a KinMaster application to a bank payment and repayment, who does what, and why no agent ever handles your money.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="How it works"
        title="A loan backed by people, not property."
        emphasis={["people"]}
        lede="A KinMaster is vetted and approved, then enrols borrowers face to face." //Operations reviews, Account prepares, Management releases, and funds go straight to the borrower's bank account.
        photo={photos.marketJos}
      >
         <ApplyRepayButton
              placement="top-start"
              size="lg"
              className="w-full sm:w-auto"
              fullWidthOnMobile
              variant="onDark"
              source="hero"
            />
        <ButtonLink href={siteConfig.routes.findKinMaster} variant="onDarkOutline" size="lg" event="find_kinmaster_click" eventProps={{ location: "how-it-works-hero" }}>
          <MapPin className="h-4 w-4" />
          Find a KinMaster
        </ButtonLink>
      </PageHero>

      <TrustBar />
      <JourneySteps />
      <MoneyFlow />
      {/* <Roles /> */}
      <Ladder />
      <Faq />
      <FinalCta />
    </SiteShell>
  );
}
