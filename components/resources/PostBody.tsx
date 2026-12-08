import type { Block } from "@/content/posts";

/** Renders post blocks with a comfortable reading measure and rhythm. */
export function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-[1.125rem] leading-[1.75] text-neu-800">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} className="!mt-10 text-[1.75rem] font-bold leading-tight text-neu-900">{b.text}</h2>;
          case "ul":
            return (
              <ul key={i} className="space-y-2.5 pl-1">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-pri-600" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            );
          case "callout":
            return (
              <aside key={i} className="!my-8 rounded-xl border-l-4 border-pri-600 bg-pri-50 p-6">
                <p className="eyebrow text-pri-800">{b.title}</p>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-pri-900">{b.text}</p>
              </aside>
            );
          default:
            return <p key={i}>{b.text}</p>;
        }
      })}
    </div>
  );
}
