import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ChevronRight, TriangleAlert } from "lucide-react";
import type { LegalBlock, LegalDoc } from "@/content/legal/types";
import { isDraft, placeholdersIn } from "@/lib/legal";
import { Container } from "@/components/ui/Container";
import { LegalToc } from "./LegalToc";

/** **bold** and [placeholder] inside a string. Placeholders are always highlighted. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\])/g).map((part, i) => {
    if (part.startsWith("**"))
      return (
        <strong key={i} className="font-semibold text-neu-900">
          {part.slice(2, -2)}
        </strong>
      );
    if (part.startsWith("["))
      return (
        <mark
          key={i}
          className="rounded bg-acc-200 px-1 text-acc-900 break-words"
          title="Unresolved: to be confirmed before publication"
        >
          {part}
        </mark>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function Block({ b }: { b: LegalBlock }) {
  if (b.t === "clause") {
    return b.n ? (
      <div className="grid grid-cols-[1.75rem_1fr] gap-x-2 sm:grid-cols-[3rem_1fr]">
        <span className="font-mono text-sm font-semibold tabular-nums text-neu-500">
          {b.n}
        </span>
        <p className="min-w-0 break-words">{inline(b.text)}</p>
      </div>
    ) : (
      <p className="break-words">{inline(b.text)}</p>
    );
  }
  if (b.t === "ul") {
    return (
      <ul className="space-y-2 pl-0 sm:pl-[3.5rem]">
        {b.items.map((it) => (
          <li key={it} className="flex gap-3">
            <span
              aria-hidden
              className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-neu-500"
            />
            <span className="min-w-0 break-words">{inline(it)}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="-mx-4 overflow-x-auto rounded-xl border border-neu-200 sm:mx-0">
      <table className="w-full min-w-[34rem] border-collapse text-left text-[0.9375rem] leading-relaxed">
        <thead className="bg-neu-100">
          <tr>
            {b.head.map((h) => (
              <th
                key={h}
                scope="col"
                className="px-4 py-3 text-sm font-semibold text-neu-900"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neu-200">
          {b.rows.map((r, i) => (
            <tr key={i} className="align-top">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3 text-neu-700">
                  {inline(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalDocument({ doc }: { doc: LegalDoc }) {
  const draft = isDraft(doc);
  const open = placeholdersIn(doc);
  const tocItems = doc.sections.map(({ id, n, title }) => ({ id, n, title }));

  return (
    <>
      <section className="bg-neu-900 text-white">
        <Container className="pb-10 pt-24 sm:pb-12 sm:pt-32 lg:pb-16 lg:pt-40">
          {/* <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <ChevronRight aria-hidden className="h-3.5 w-3.5 shrink-0" />
              <li>Legal</li>
              <ChevronRight aria-hidden className="h-3.5 w-3.5 shrink-0" />
              <li aria-current="page" className="min-w-0 truncate text-white">
                {doc.title}
              </li>
            </ol>
          </nav> */}
          <h1 className="mt-6 text-[2rem] font-extrabold leading-[1.1] sm:mt-8 sm:text-[2.5rem] md:text-[3.4rem]">
            {doc.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-[1.1875rem]">
            {doc.subtitle}
          </p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm sm:mt-8 sm:gap-x-10">
            <div>
              <dt className="text-white/60">Operator</dt>
              <dd className="mt-0.5 font-semibold">{doc.operator}</dd>
            </div>
            <div>
              <dt className="text-white/60">Last updated</dt>
              <dd className="mt-0.5 font-semibold">{doc.updated}</dd>
            </div>
          </dl>
        </Container>
      </section>

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <Container className="grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Desktop TOC */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <LegalToc items={tocItems} />
            </div>
          </aside>

          {/* Mobile TOC */}
          <div className="lg:hidden">
            <details className="group rounded-xl border border-neu-200 bg-neu-50">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-neu-900">
                <span>Contents</span>
                <ChevronRight
                  aria-hidden
                  className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90"
                />
              </summary>
              <div className="border-t border-neu-200 px-4 py-3">
                <LegalToc items={tocItems} />
              </div>
            </details>
          </div>

          <article className="min-w-0 lg:col-span-8 lg:col-start-5">
            {/* {draft && ( ...draft banner... )} */}

            <div className="space-y-12 sm:space-y-14">
              {doc.sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-24 sm:scroll-mt-28">
                  <h2 className="text-[1.4rem] font-bold leading-snug text-neu-900 sm:text-[1.6rem] md:text-[1.9rem]">
                    <span className="mr-2 tabular-nums text-neu-400">{s.n}.</span>
                    {s.title}
                  </h2>

                  {/* {s.summary && (
                    <aside className="mt-4 rounded-xl border border-pri-600 bg-pri-50 p-4 sm:mt-5 sm:p-5">
                      <p className="eyebrow text-pri-800">In short</p>
                      <p className="mt-1.5 text-[1rem] leading-relaxed text-pri-900 sm:text-[1.0625rem]">
                        {inline(s.summary)}
                      </p>
                    </aside>
                  )} */}

                  <div className="mt-5 space-y-4 text-[1rem] leading-[1.7] text-neu-700 break-words sm:mt-6 sm:text-[1.0625rem]">
                    {s.blocks.map((b, i) => (
                      <Block key={i} b={b} />
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-12 border-t border-neu-200 pt-6 text-sm text-neu-600 sm:mt-16">
              <strong className="font-semibold text-neu-900">Last updated:</strong>{" "}
              {doc.updated}
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}