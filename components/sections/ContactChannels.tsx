import type { ReactNode } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { siteConfig, ussdDialHref, whatsappHref } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink, TrackedLink } from "@/components/ui/ButtonLink";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

function Card({ icon, title, children, primary = false }: { icon: ReactNode; title: string; children: ReactNode; primary?: boolean }) {
  return (
    <StaggerItem as="li" className={primary ? "rounded-2xl bg-pri-700 p-7 text-white sm:col-span-2 lg:col-span-1" : "rounded-2xl border border-neu-200 bg-white p-7"}>
      <span aria-hidden className={`grid h-11 w-11 place-items-center rounded-xl ${primary ? "bg-white/15 text-white" : "bg-pri-100 text-pri-800"}`}>{icon}</span>
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <div className={`mt-2 text-[0.9375rem] leading-relaxed ${primary ? "text-white/85" : "text-neu-600"}`}>{children}</div>
    </StaggerItem>
  );
}

export function ContactChannels() {
  const { email, phone, address, hours } = siteConfig.contact;
  return (
    <section className="bg-neu-50 py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow="Get in touch" title="Reach us the way that suits you." body="Most people find WhatsApp fastest. If you would rather speak to someone in person, a KinMaster is the best place to start." />

        <Stagger as="ul" gap={0.08} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card primary icon={<MessageCircle className="h-5 w-5" />} title="WhatsApp">
            <p className="max-w-md">Our fastest channel. Ask a question, get help, or tell us something is wrong.</p>
            <ButtonLink href={whatsappHref()} variant="onDark" size="md" event="whatsapp_click" eventProps={{ location: "contact-channels" }} className="mt-5">
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </ButtonLink>
          </Card>

          <Card icon={<Phone className="h-5 w-5" />} title="Already approved?">
            <p>Apply or repay on any phone by dialling the code.</p>
            <a href={ussdDialHref()} className="mt-3 inline-block font-mono text-2xl font-semibold text-ter-700">{siteConfig.ussd.code}</a>
          </Card>

          <Card icon={<MapPin className="h-5 w-5" />} title="Talk to someone in person">
            <p>A KinMaster in your community can meet you and answer your questions.</p>
            <TrackedLink href={siteConfig.routes.findKinMaster} event="find_kinmaster_click" eventProps={{ location: "contact-channels" }} className="mt-3 inline-block font-semibold text-pri-700 underline underline-offset-2">
              Find a KinMaster
            </TrackedLink>
          </Card>

          {email && (
            <Card icon={<Mail className="h-5 w-5" />} title="Email">
              <a href={`mailto:${email}`} className="font-semibold text-neu-900 underline underline-offset-2">{email}</a>
            </Card>
          )}
          {phone && (
            <Card icon={<Phone className="h-5 w-5" />} title="Phone">
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="font-semibold text-neu-900 underline underline-offset-2">{phone}</a>
            </Card>
          )}
          {address && (
            <Card icon={<MapPin className="h-5 w-5" />} title="Registered office">
              <p>{address}</p>
            </Card>
          )}
          {hours && (
            <Card icon={<Clock className="h-5 w-5" />} title="Hours">
              <p>{hours}</p>
            </Card>
          )}
        </Stagger>

        <Reveal className="mt-4 flex flex-col gap-5 rounded-2xl border-l-4 border-neu-900 bg-white p-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-4">
            <ShieldAlert aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-neu-900" />
            <div>
              <h3 className="text-lg font-bold text-neu-900">Someone asked for your PIN, or for repayment cash?</h3>
              <p className="mt-1 max-w-xl text-[0.9375rem] leading-relaxed text-neu-600">Do not share it, and do not hand over any money. KINLEND never asks for your PIN, and a KinMaster never collects repayments. Tell us right away.</p>
            </div>
          </div>
          <ButtonLink
            href={whatsappHref("Hello KINLEND, I want to report something suspicious.")}
            variant="primary"
            size="md"
            event="whatsapp_click"
            eventProps={{ location: "contact-report" }}
            className="shrink-0"
          >
            Report it on WhatsApp
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
