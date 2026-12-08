import { Fragment } from "react";
import { ArrowRight, ArrowDown, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";


/** Where repayments go, drawn as a simple left-to-right flow (stacks on phones). */
export function MoneyFlow() {
  const nodes = [
    { label: "KINLEND", sub: "Releases the loan after review, preparation and a second signature" },
    { label: "Your bank account", sub: "Loan funds go straight to your own validated account" },
    { label: "Direct debit or virtual account", sub: "Repayments return through KINLEND's designated channels" },
    { label: "SMS", sub: "To you and your KinMaster, as a shared record" },
  ];

  return (
    <section className="bg-ter-600 py-20 text-white lg:py-28">
      <Container>
        <SectionHeading
          tone="ter"
          onDark
          eyebrow="Where your money goes"
          title="No agent handles your money."
          body="Loan funds go from KINLEND to the borrower's own bank account. Repayments return through designated payment channels. That is the rule throughout."
        />

        <Stagger as="ol" gap={0.12} className="mt-14 grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
          {nodes.map((n, i) => (
            <Fragment key={n.label}>
              <StaggerItem as="li" className="rounded-xl border border-white/20 bg-white/5 p-5">
                <p className="text-lg font-bold">{n.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{n.sub}</p>
              </StaggerItem>
              {i < nodes.length - 1 && (
                <li key={`a${i}`} aria-hidden className="grid place-items-center text-ter-300">
                  <ArrowDown className="h-5 w-5 lg:hidden" />
                  <ArrowRight className="hidden h-5 w-5 lg:block" />
                </li>
              )}
            </Fragment>
          ))}
        </Stagger>

        <Reveal className="mt-8 flex items-start gap-4 rounded-xl border border-dashed border-white/30 p-5">
          <span aria-hidden className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10">
            <X className="h-4 w-4" />
          </span>
          <p className="text-[0.9375rem] leading-relaxed text-white/85">
            <strong className="font-semibold text-white">Not in the picture: an agent's pocket.</strong> A KinMaster provides the relationship and in-person verification. KINLEND keeps the lending and payment decisions. A KinMaster who handles cash breaches the agreement.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
