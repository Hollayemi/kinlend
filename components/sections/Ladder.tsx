import { ladder } from "@/config/content";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

/** Tier accents — one source of truth, used on rail node, top strip, chip, numeral. */
const tier = [
  {
    dot: "bg-pri-600",
    strip: "bg-pri-600",
    chip: "bg-pri-600/10 text-pri-800 ring-pri-600/20",
    num: "text-pri-700",
    label: "Entry",
  },
  {
    dot: "bg-tier-bronze",
    strip: "bg-tier-bronze",
    chip: "bg-tier-bronze/15 text-[color:var(--tier-bronze-800,rgb(120_72_20))] ring-tier-bronze/30",
    num: "text-[color:var(--tier-bronze-700,rgb(146_86_24))]",
    label: "Building",
  },
  {
    dot: "bg-tier-silver",
    strip: "bg-tier-silver",
    chip: "bg-tier-silver/20 text-[color:var(--tier-silver-800,rgb(60_68_80))] ring-tier-silver/40",
    num: "text-[color:var(--tier-silver-700,rgb(71_78_90))]",
    label: "Trusted",
  },
  {
    dot: "bg-acc-500",
    strip: "bg-acc-500",
    chip: "bg-acc-500/15 text-acc-900 ring-acc-500/25",
    num: "text-acc-800",
    label: "Established",
  },
] as const;

/** Indicative figures: confirm against real pricing before publishing (PRD 6.1). */
export function Ladder() {
  return (
    <section id="ladder" className="scroll-mt-24 bg-neu-100 py-20 lg:py-28">
      <Container>
        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            eyebrow="Loans and the ladder"
            title="A ladder, not a trap."
            body="You start small with a trust loan. Repay on time and you climb: bigger loans, better terms. KINLEND grows with you."
          />
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-xl border border-neu-300 bg-neu-50 p-5">
              <p className="eyebrow text-ter-700">KinScore</p>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-neu-800">
                Repay well, climb the ladder. The more reliably you and your
                community repay, the stronger your KinScore and the more you can
                borrow.
              </p>
            </div>
          </Reveal>
        </div>

        {/* ── Four rungs, side by side ───────────────────────────── */}
        <div className="relative mt-14">
          {/* Connecting rail (desktop only) — sits behind the top accent strips */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[12.5%] top-0 hidden h-px bg-gradient-to-r from-pri-600/0 via-neu-300 to-acc-500/0 lg:block"
          />

          <Stagger
            as="ol"
            gap={0.09}
            className={cn(
              // mobile: snap carousel
              "-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4",
              "scroll-px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              // desktop: 4 equal columns
              "sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0",
              "lg:grid-cols-4 lg:items-stretch",
            )}
          >
            {ladder.map((r, i) => {
              const t = tier[i] ?? tier[tier.length - 1];
              const isEntry = i === 0;
              const isTop = i === ladder.length - 1;

              return (
                <StaggerItem
                  as="li"
                  key={r.id}
                  distance={28}
                  className={cn(
                    "group relative flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border",
                    "transition-shadow duration-300",
                    isTop
                      ? "border-acc-500/30 bg-gradient-to-b from-acc-50 to-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.22)]"
                      : "border-neu-200 bg-white shadow-[0_12px_28px_-20px_rgba(15,23,42,0.18)]",
                    "hover:shadow-[0_18px_36px_-22px_rgba(15,23,42,0.24)]",
                    "sm:w-auto",
                  )}
                >
                  {/* Top accent strip — the visible "rung" */}
                  <span aria-hidden className={cn("h-1 w-full", t.strip)} />

                  <div className="flex flex-1 flex-col p-6">
                    {/* Index + tier chip */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className={cn(
                            "grid h-6 w-6 place-items-center rounded-full text-[0.6875rem] font-semibold tabular-nums",
                            t.num,
                            "bg-neu-900/[0.04]",
                          )}
                        >
                          {i + 1}
                        </span>
                        <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-neu-500">
                          {isEntry ? "Start here" : isTop ? "Top rung" : `Rung ${i + 1}`}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[0.625rem] font-semibold ring-1 ring-inset",
                          t.chip,
                        )}
                      >
                        {t.label}
                      </span>
                    </div>

                    {/* Name */}
                    <h3 className="mt-4 text-xl font-semibold leading-snug text-neu-900">
                      {r.name}
                    </h3>

                    {/* Hero stat */}
                    <p className="mt-2 break-words font-display text-[1.75rem] font-semibold leading-[1.1] tabular-nums text-neu-900">
                      {r.size}
                    </p>
                    <p className="mt-1 text-[0.8125rem] text-neu-500">
                      {r.cycle === "Set at enrolment"
                        ? r.cycle
                        : `${r.cycle}, typical`}
                    </p>

                    {/* Who / how */}
                    <dl className="mt-auto space-y-4 border-t border-neu-200/70 pt-6 text-sm">
                      <div>
                        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-neu-400">
                          Who it is for
                        </dt>
                        <dd className="mt-1 leading-relaxed text-neu-700">
                          {r.who}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-neu-400">
                          How you reach it
                        </dt>
                        <dd className="mt-1 leading-relaxed text-neu-700">
                          {r.how}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          {/* Mobile scroll progress */}
          <div className="mt-2 flex items-center justify-center gap-1.5 lg:hidden" aria-hidden>
            {ladder.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1 rounded-full transition-all",
                  i === 0 ? "w-6 bg-neu-700" : "w-2 bg-neu-300",
                )}
              />
            ))}
          </div>
        </div>

        {/* ── Footnote ───────────────────────────────────────────── */}
        <Reveal
          as="p"
          className="mt-8 max-w-2xl text-[0.8125rem] leading-relaxed text-neu-500"
        >
          Amounts and terms are indicative. Your exact limit, the fee and the full
          amount you will repay are shown before you confirm any loan.
        </Reveal>
      </Container>
    </section>
  );
}