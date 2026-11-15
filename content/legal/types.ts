/**
 * Legal documents as data. Inline text supports **bold** and [placeholders].
 * Anything in [square brackets] is treated as unresolved: it is highlighted, and
 * it keeps the page in "draft" state until it is replaced (see lib/legal.ts).
 */
export type LegalBlock =
  | { t: "clause"; n?: string; text: string }
  | { t: "ul"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] };

export type LegalSection = {
  id: string;
  n: number;
  title: string;
  /** The plain-language "In short" box shown at the top of the section. */
  summary?: string;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  slug: "privacy" | "terms";
  title: string;
  subtitle: string;
  operator: string;
  updated: string;
  sections: LegalSection[];
};

export const clause = (n: string | undefined, text: string): LegalBlock => ({ t: "clause", n, text });
export const ul = (...items: string[]): LegalBlock => ({ t: "ul", items });
export const table = (head: string[], rows: string[][]): LegalBlock => ({ t: "table", head, rows });
