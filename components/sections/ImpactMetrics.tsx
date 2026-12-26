import { impactMetrics, metricsPlanned } from "@/config/pages";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

/**
 * Only verified, sourced numbers are ever shown (PRD section 16: do not
 * over-promise). Add entries to `impactMetrics` in config/pages.ts as they are
 * confirmed; until then this shows what will be reported.
 */
/** Column spans on a 6-column grid, so any count lays out evenly with no empty cell. */
function spans(n: number): string[] {
  const two = "lg:col-span-2";
  const three = "lg:col-span-3";
  if (n === 5) return [three, three, two, two, two];
  if (n % 3 === 0) return Array(n).fill(two);
  if (n % 2 === 0) return Array(n).fill(three);
  return Array(n).fill(two);
}

export function ImpactMetrics({ eyebrow = "Traction", title = "Our results since inception." }: { eyebrow?: string; title?: string }) {
  const has = impactMetrics.length > 0;
  const span = spans(impactMetrics.length);
  return (
    <section id="traction" className="scroll-mt-24 bg-neu-100 py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          // body="Real figures from KINLEND's own records. Each one shows where it comes from and the period it covers."

        />

        {has ? (
          <>
            <Stagger as="ul" gap={0.08} className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-neu-300 bg-neu-300 sm:grid-cols-2 lg:grid-cols-6">
              {impactMetrics.map((m, i) => (
                <StaggerItem as="li" key={m.label} className={`bg-white p-7 lg:p-8 ${span[i]}`}>
                  <p className="text-sm font-semibold text-neu-700">{m.label}</p>
                  <p className="mt-3 text-[3.25rem] font-extrabold leading-none tabular-nums text-pri-700 lg:text-[3.75rem]">{m.value}</p>
                  {m.note && <p className="mt-3 text-sm text-neu-700">{m.note}</p>}
                  {/* <p className="mt-5 text-xs text-neu-600">Source: {m.source}, {m.asOf}.</p> */}
                </StaggerItem>
              ))}
            </Stagger>
            {/* <Reveal as="p" className="mt-5 max-w-2xl text-xs leading-relaxed text-neu-600">
              Figures are taken from KINLEND&apos;s own records, are shown for the period stated, and may be unaudited.
            </Reveal> */}
          </>
        ) : (
          <>
            <Stagger as="ul" gap={0.07} className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-neu-300 bg-neu-300 sm:grid-cols-2 lg:grid-cols-3">
              {metricsPlanned.map((l) => (
                <StaggerItem as="li" key={l} className="bg-white p-7">
                  <p className="text-sm font-semibold text-neu-700">{l}</p>
                  <p aria-hidden className="mt-2 font-mono text-5xl font-semibold text-neu-300">- - -</p>
                  <p className="mt-4 text-xs text-neu-600">To be reported from verified programme data.</p>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal as="p" className="mt-6 max-w-2xl text-sm leading-relaxed text-neu-600">
              These are the measures we will report, with sources and dates. Nothing is estimated or rounded up.
            </Reveal>
          </>
        )}
      </Container>
    </section>
  );
}
