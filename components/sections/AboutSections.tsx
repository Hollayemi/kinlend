import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { aboutPrinciples, aboutPromises, platformPieces, team } from "@/config/pages";
import { tones } from "@/lib/tone";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

export function AboutBelief() {
  return (
    <section className="bg-pri-900 py-20 text-white lg:py-28">
      <Container>
        <Reveal>
          <p className="eyebrow text-pri-300">What we believe</p>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-6 max-w-4xl text-[1.9rem] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[2.6rem] lg:text-[3.2rem]">
            A bank asks, <span className="text-acc-300">“What collateral do you have?”</span> KINLEND asks, <span className="text-acc-300">“Who vouches for you?”</span> The answer is the community itself.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-8 max-w-2xl text-[1.0625rem] leading-relaxed text-white/80">
            KINLEND is community trust infrastructure that happens to lend, not a lender that uses communities as a way to reach customers. Everything we build starts from that difference.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

export function AboutPrinciples() {
  return (
    <section className="bg-neu-50 py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow="Our principles" title="Four ideas we will not trade away." />
        <Stagger as="ol" gap={0.1} className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-neu-200 bg-neu-200 md:grid-cols-2">
          {aboutPrinciples.map((p, i) => (
            <StaggerItem as="li" key={p.title} className="bg-white p-8 lg:p-10">
              <p className="font-mono text-sm font-semibold text-pri-700">0{i + 1}</p>
              <h3 className="mt-4 text-2xl font-bold leading-snug text-neu-900">{p.title}</h3>
              <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-neu-600">{p.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export function AboutPlatform() {
  return (
    <section className="bg-neu-100 py-20 lg:py-28">
      <Container>
        <SectionHeading tone="ter" eyebrow="How the pieces fit" title="Four parts, one promise." body="Each part has one job, and they work together so that trust is visible at every step." />
        <Stagger as="ul" gap={0.1} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platformPieces.map((p) => {
            const t = tones[p.tone];
            return (
              <StaggerItem as="li" key={p.name}>
                <Link href={p.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neu-300 bg-white transition-shadow hover:shadow-pop">
                  <span aria-hidden className={cn("block h-1.5", t.fill)} />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl font-bold text-neu-900">{p.name}</h3>
                    <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-neu-600">{p.body}</p>
                    <span className={cn("mt-6 inline-flex items-center gap-1.5 text-sm font-semibold", t.text)}>
                      Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}

export function AboutPromises() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="What you can hold us to" title="Three promises, in plain words." body="We want you to be able to check us against these." />
        </div>
        <Reveal as="ul" className="divide-y divide-neu-200 border-y border-neu-200 lg:col-span-7">
          {aboutPromises.map((p) => (
            <li key={p.title} className="py-6">
              <h3 className="text-xl font-bold text-neu-900">{p.title}</h3>
              <p className="mt-1.5 max-w-md text-[0.9375rem] leading-relaxed text-neu-600">{p.body}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

/** Hidden until real, consenting team members are added to `team` in config/pages.ts. */
export function AboutTeam() {
  if (team.length === 0) {
    if (process.env.NODE_ENV === "production") return null;
    return (
      <section className="bg-neu-50 py-12">
        <Container>
          <p className="rounded border border-dashed border-acc-600 bg-acc-50 px-3 py-2 text-sm text-acc-800">
            Dev note: the team section is hidden. Add people to <code>team</code> in config/pages.ts to show it.
          </p>
        </Container>
      </section>
    );
  }
  return (
    <section className="bg-neu-50 py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow="The people" title="Who is behind KINLEND." />
        <Stagger as="ul" gap={0.08} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <StaggerItem as="li" key={m.name} className="border-t-2 border-neu-900 pt-5">
              <h3 className="text-xl font-bold text-neu-900">{m.name}</h3>
              <p className="mt-1 text-sm font-semibold text-pri-700">{m.role}</p>
              {m.bio && <p className="mt-3 text-[0.9375rem] leading-relaxed text-neu-600">{m.bio}</p>}
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
