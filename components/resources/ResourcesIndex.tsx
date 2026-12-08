"use client";

import { useMemo, useState } from "react";
import { categories, sortedPosts } from "@/content/posts";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { PostCard } from "./PostCard";

/**
 * All posts are in the server-rendered HTML (good for search engines); the
 * category chips only filter what is visible. Categories with no posts are
 * not offered.
 */
export function ResourcesIndex() {
  const [cat, setCat] = useState<string>("All");
  const present = useMemo(() => categories.filter((c) => sortedPosts.some((p) => p.category === c)), []);
  const shown = cat === "All" ? sortedPosts : sortedPosts.filter((p) => p.category === cat);
  const [lead, ...rest] = shown;

  return (
    <section className="bg-neu-50 py-14 lg:py-20">
      <Container>
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {["All", ...present].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-lg border px-4 py-2 text-sm font-semibold transition-colors",
                cat === c ? "border-neu-900 bg-neu-900 text-white" : "border-neu-300 bg-white text-neu-800 hover:border-neu-900",
              )}
            >
              {c}
            </button>
          ))}
        </div>

        {lead && (
          <div className="mt-10">
            <PostCard post={lead} featured />
          </div>
        )}
        {rest.length > 0 && (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
