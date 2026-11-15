import type { Metadata } from "next";
import { photos, siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { AboutBelief, AboutPlatform, AboutPrinciples, AboutPromises, AboutTeam } from "@/components/sections/AboutSections";

export const metadata: Metadata = {
  title: "About",
  description:
    "KINLEND is community trust infrastructure that happens to lend. Our mission, principles and promises, and how the pieces fit together.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="About KINLEND"
        title="Community trust, made into credit."
        emphasis={["trust,"]}
        lede="We lend to the traders, artisans and farmers the formal system leaves out, using the thing they already have: a good name in their community."
        photo={photos.marketJos}
      />
      <AboutBelief />
      <AboutPrinciples />
      <AboutPlatform />
      <AboutPromises />
      <AboutTeam />
      <section className="bg-pri-800 py-16 text-white lg:py-20">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <Reveal>
            <h2 className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">Want to know more, or work with us?</h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="onDark" size="lg">Contact us</ButtonLink>
            <ButtonLink href={siteConfig.routes.partners} variant="onDarkOutline" size="lg">Partners and investors</ButtonLink>
          </Reveal>
        </Container>
      </section>
    </SiteShell>
  );
}
