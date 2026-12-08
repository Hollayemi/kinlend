"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Contents list that highlights the section currently being read. */
export function LegalToc({ items }: { items: { id: string; n: number; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Contents">
      <p className="eyebrow text-neu-600">Contents</p>
      <ol className="mt-4 space-y-0.5 border-l border-neu-200">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-4 pr-2 text-[0.9rem] leading-snug transition-colors",
                active === i.id ? "border-pri-600 font-semibold text-neu-900" : "border-transparent text-neu-600 hover:text-neu-900",
              )}
            >
              <span className="tabular-nums text-neu-500">{i.n}.</span> {i.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
