import type { ApStudy } from "@/data/apologetics-types";
import { compareText } from "@/lib/site-format";

/**
 * The question library's glossary index (plan APOLOGETICS-FIELDS job 13.1): every term of the glossary-format studies in
 * one A–Z, each pointing at its entry (/apologetics/study/<glossary>#term-<id>). Built only from the glossaries' own term
 * names, with no new text. A name two glossaries share ("Providence") is listed once per glossary, each marked with its
 * field, so a reader can choose.
 */

export interface GlossaryIndexTerm {
  /** Unique across the index: term ids repeat between glossaries. */
  key: string;
  term: string;
  glossary: string;
  termId: string;
  topic: string;
  /** True when another glossary has a term of the same name: the entry then shows its field. */
  shared: boolean;
}
export interface GlossaryIndexLetter { letter: string; terms: GlossaryIndexTerm[] }
export interface GlossaryIndex { glossaries: { study: ApStudy; count: number }[]; letters: GlossaryIndexLetter[]; count: number }

/** The heading a term files under: its first letter, or "#" for a term that starts with a number ("1689 federalism"). */
export const indexLetter = (term: string) => { const first = term.charAt(0).toUpperCase(); return /\p{L}/u.test(first) ? first : "#"; };

export function glossaryIndex(studies: readonly ApStudy[]): GlossaryIndex {
  const glossaries = studies.filter((study) => study.format === "glossary");
  const named = new Map<string, number>();
  for (const study of glossaries) for (const term of study.terms ?? []) named.set(term.term.toLowerCase(), (named.get(term.term.toLowerCase()) ?? 0) + 1);
  const terms = glossaries.flatMap((study) => (study.terms ?? []).map((term) => ({
    key: study.id + "/" + term.id, term: term.term, glossary: study.id, termId: term.id, topic: study.topic, shared: (named.get(term.term.toLowerCase()) ?? 0) > 1,
  }))).sort((a, b) => compareText(a.term, b.term) || compareText(a.glossary, b.glossary));
  const letters: GlossaryIndexLetter[] = [];
  for (const term of terms) {
    const letter = indexLetter(term.term), last = letters[letters.length - 1];
    if (last?.letter === letter) last.terms.push(term);
    else letters.push({ letter, terms: [term] });
  }
  return { glossaries: glossaries.map((study) => ({ study, count: study.terms?.length ?? 0 })), letters, count: terms.length };
}
