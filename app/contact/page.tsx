import type { Metadata } from "next";
import Link from "next/link";
import { photos, siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactForm } from "@/components/forms/ContactForm";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to KINLEND on WhatsApp, find a KinMaster near you, or send us a message. Report suspected fraud right away.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Contact"
        title="We are here to help."
        emphasis={["help."]}
        lede="Ask a question, get support, or tell us something is wrong. Choose the channel that works for you."
        photo={photos.marketAbuja}
      />
      <ContactChannels />

      <section id="message" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Send a message" title="Prefer to write it down?" body="Tell us what you need and how to reach you. We will reply using the details you give." />
            <Reveal as="p" className="mt-6 max-w-sm text-sm leading-relaxed text-neu-600">
              Investor, partner or press enquiry? The{" "}
              <Link href={siteConfig.routes.partners} className="font-semibold text-neu-900 underline underline-offset-2">partners page</Link>{" "}
              reaches the right team directly.
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </Container>
      </section>

      <Faq title="Quick answers." body="You may find what you need here first." />
    </SiteShell>
  );
}
