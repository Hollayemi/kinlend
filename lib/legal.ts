import type { LegalBlock, LegalDoc } from "@/content/legal/types";

/**
 * Both legal documents were supplied as drafts for legal and compliance review
 * ("Not for publication until signed off"). They are shown with a visible draft
 * notice, and kept out of search results, until BOTH are true:
 *   1. NEXT_PUBLIC_LEGAL_APPROVED=true is set after counsel signs off; and
 *   2. no [placeholder] text remains in the document.
 * The second rule cannot be switched off, so an unfinished clause can never be
 * published as final by flipping a flag.
 */
export const LEGAL_APPROVED = process.env.NEXT_PUBLIC_LEGAL_APPROVED === "true";

const BRACKET = /\[[^\]]+\]/g;

function textOf(b: LegalBlock): string[] {
  if (b.t === "clause") return [b.text];
  if (b.t === "ul") return b.items;
  return [...b.head, ...b.rows.flat()];
}

/** Every unresolved [placeholder] in the document, in reading order. */
export function placeholdersIn(doc: LegalDoc): { section: string; text: string }[] {
  const found: { section: string; text: string }[] = [];
  for (const s of doc.sections) {
    const strings = [s.summary ?? "", ...s.blocks.flatMap(textOf)];
    for (const str of strings) for (const m of str.matchAll(BRACKET)) found.push({ section: `${s.n}. ${s.title}`, text: m[0] });
  }
  return found;
}

export const isDraft = (doc: LegalDoc) => !LEGAL_APPROVED || placeholdersIn(doc).length > 0;
