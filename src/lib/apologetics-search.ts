import MiniSearch, { type SearchResult } from "minisearch";
import { stemmer } from "stemmer";
import type { ApStudy } from "@/data/apologetics-types";
import type { SearchLanguage } from "./search-language";
import { searchStudiesIn } from "./study-search-language";

/**
 * Keyword search for the question library, run in the visitor's browser (the studies ship with the page).
 * Whole words (or the start of the word being typed), English word forms ("forgive" = "forgiveness"), small typos
 * on longer words, ranked best first with the title counting most; a few lay words ("TULIP", "once saved always saved")
 * also search the articles' own words (SEARCH_SYNONYMS). A later meaning (vector) search can sit beside it.
 * In another site language the studies are searched in that language's words instead (study-search-language.ts).
 */

export interface SnippetPart { text: string; hit: boolean }
/** `snippetLang`: the language the snippet is written in, when it is not the page's English (search in a language). */
export interface StudyHit { study: ApStudy; snippet: SnippetPart[] | null; snippetLang?: string }
export interface StudySearch { hits: StudyHit[]; partial: boolean }

const BOOST = { title: 4, keywords: 3, summary: 2, answer: 1.5, body: 1 };
const FIELDS = Object.keys(BOOST);
/** Words too common to tell studies apart; dropped from both the index and the query. */
const STOP_WORDS = new Set("a an and are as at be but by can could did do does for from had has have how i if in into is it its me my no not of on or our so than that the their them then there these they this to was we were what when where which who why will with would you your".split(" "));

/** One normalised search word, or null for a word to ignore. */
export function searchTerm(word: string): string | null {
  const plain = word.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[’']s?$/, "");
  return plain.length < 2 || STOP_WORDS.has(plain) ? null : stemmer(plain);
}

/** Every text a format adds: objections, essay parts, the figure, extracts and their notes, events, views, terms, questions. */
const formatTextOf = (study: ApStudy) => [
  ...(study.objections ?? []).flatMap((o) => [o.objection, o.reply.text]), ...(study.parts ?? []).flatMap((p) => [p.title, ...p.blocks.map((b) => b.text)]),
  ...(study.figure ? [study.figure.name, study.figure.tradition, ...study.figure.roles] : []), ...(study.works ?? []).flatMap((w) => [w.title, w.note]),
  ...(study.extracts ?? []).flatMap((e) => [e.text, e.note.text]), ...(study.events ?? []).flatMap((e) => [e.title, e.text]),
  ...(study.common ? [study.common.text] : []), ...(study.views ?? []).flatMap((v) => [v.label, v.case.text, v.reply.text]),
  ...(study.terms ?? []).flatMap((t) => [t.term, t.text]), ...(study.questions ?? []).flatMap((q) => [q.question, q.text]),
];
const bodyOf = (study: ApStudy) => [...study.reasoning, study.conclusion, ...study.sections.flatMap((s) => [s.title, s.body]), study.objection, study.reply, study.limit, study.prompt, ...formatTextOf(study)].join("\n");

const indexes = new WeakMap<readonly ApStudy[], MiniSearch>();
function indexFor(studies: readonly ApStudy[]): MiniSearch {
  let index = indexes.get(studies);
  if (!index) {
    index = new MiniSearch({ fields: FIELDS, processTerm: searchTerm, extractField: (study, field) => field === "body" ? bodyOf(study as ApStudy) : field === "keywords" ? (study as ApStudy).keywords.join(" ") : (study as Record<string, string>)[field] });
    index.addAll(studies);
    indexes.set(studies, index);
  }
  return index;
}

const OPTIONS = {
  boost: BOOST,
  // The word still being typed matches word starts, but only from 4 letters ("sin" must not find "since").
  prefix: (term: string, index: number, terms: string[]) => index === terms.length - 1 && term.length >= 4,
  // One wrong letter forgiven on longer words ("resurection"), never two ("respect" is not "resurrect").
  fuzzy: (term: string) => (term.length > 5 ? 1 : false),
};

/**
 * Lay words the articles seldom use, and the articles' own words searched beside them (plan APOLOGETICS-FIELDS job 13.1):
 * "TULIP" also searches "Dort". Typed words are matched as typed (lower case, no accents), never by stem, so "Calvin"
 * the man does not set off "Calvinism". Each added word is a single word an article really uses for that subject, so it
 * adds the right studies without pulling in every study with a common word. English only: another site language
 * searches its own words (study-search-language.ts).
 */
export const SEARCH_SYNONYMS: readonly (readonly [lay: readonly string[], articleWords: readonly string[]])[] = [
  [["calvinism", "calvinist", "calvinists", "calvinistic"], ["election", "predestination", "tulip"]],
  [["tulip"], ["dort", "remonstrance"]],
  [["arminian", "arminians", "arminianism"], ["arminius", "remonstrance", "prevenient"]],
  [["once saved always saved", "osas"], ["perseverance", "apostasy", "assurance"]],
  [["backsliding", "backslide", "backslider", "backsliders"], ["apostasy", "perseverance"]],
  [["kjv only", "kjv onlyism", "kjvo", "king james only", "king james onlyism"], ["kjv", "receptus"]],
  [["niv", "esv", "nasb", "csb", "nkjv", "nlt", "bible versions"], ["equivalence"]],
  [["big bang"], ["kalam"]],
  [["atheism", "atheist", "atheists", "atheistic"], ["kalam", "cosmological", "ontological", "teleological", "contingency"]],
  [["jw", "jws"], ["jehovah"]],
];
/** Each lay word or phrase as its words, longest first, so "kjv only" wins over a shorter phrase at the same place. */
const SYNONYM_PHRASES = SEARCH_SYNONYMS.flatMap(([lay, articleWords]) => lay.map((phrase) => ({ words: phrase.split(" "), articleWords })))
  .sort((a, b) => b.words.length - a.words.length);
const plainWord = (word: string) => word.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[’']s?$/, "");
const tokenize = MiniSearch.getDefault("tokenize") as (text: string) => string[];
const hasSearchWord = (text: string) => tokenize(text).some((word) => searchTerm(word));

type Query = string | { combineWith: "AND" | "OR"; queries: Query[]; prefix?: false; fuzzy?: false; boostTerm?: () => number };
/** One part of a query that must match: a typed word, or a lay phrase with the article words searched beside it. */
type Group = { node: Query; synonym: boolean };

/**
 * The query's parts. Without a lay word this is null and the query is searched as typed. With one, each typed word is a
 * part of its own (the last kept open as a word start, as typed) and each lay phrase is one part: the phrase OR any of
 * its article words, which count a little less (boost .4) so a study with the typed word still ranks first.
 */
function queryGroups(query: string): Group[] | null {
  const words = tokenize(query).filter(Boolean), plain = words.map(plainWord), groups: Group[] = [];
  let found = false;
  for (let i = 0; i < words.length;) {
    const match = SYNONYM_PHRASES.find((phrase) => phrase.words.every((word, j) => plain[i + j] === word));
    if (match) {
      found = true;
      const phrase = words.slice(i, i + match.words.length).join(" "), last = i + match.words.length === words.length;
      // The lay words as typed keep today's matching (the last one open as a word start: "atheis" finds "atheist");
      // the article words are whole words only, with no typo forgiven.
      const exact: Query = { combineWith: "AND", queries: [phrase], ...(last ? {} : { prefix: false as const }) };
      const alternatives: Query[] = match.articleWords.map((word) => ({ combineWith: "AND", queries: [word], prefix: false, fuzzy: false, boostTerm: () => 0.4 }));
      groups.push({ node: { combineWith: "OR", queries: [exact, ...alternatives] }, synonym: true });
      i += match.words.length;
    } else {
      // A stop word on its own would match nothing, and an empty part would empty the whole search.
      if (hasSearchWord(words[i])) groups.push({ node: i === words.length - 1 ? words[i] : { combineWith: "AND", prefix: false, queries: [words[i]] }, synonym: false });
      i += 1;
    }
  }
  return found ? groups : null;
}

/** The search as typed: every word (best first); if none has them all, the studies matching the most words. */
function searchWords(index: MiniSearch, query: string): { results: SearchResult[]; partial: boolean } {
  const all = index.search(query, { ...OPTIONS, combineWith: "AND" });
  if (all.length) return { results: all, partial: false };
  // Keep only the studies matching the most query words ("god forgive murder": god + forgive), not every study with "god".
  const any = index.search(query, { ...OPTIONS, combineWith: "OR" });
  const most = Math.max(0, ...any.map((result) => result.queryTerms.length));
  return { results: any.filter((result) => result.queryTerms.length === most), partial: true };
}

/** The search with lay words: every part (best first); if none has them all, the studies matching the most parts. */
function searchGroups(index: MiniSearch, groups: Group[]): { results: SearchResult[]; partial: boolean } {
  const queries = groups.map((group) => group.node);
  const all = index.search({ combineWith: "AND", queries }, OPTIONS);
  if (all.length) return { results: all, partial: false };
  // Counted part by part: an article word can belong to two lay phrases, so the matched words alone cannot tell.
  const parts = new Map<string | number, number>();
  for (const query of queries) for (const result of index.search(query, OPTIONS)) parts.set(result.id, (parts.get(result.id) ?? 0) + 1);
  const most = Math.max(0, ...parts.values());
  return { results: index.search({ combineWith: "OR", queries }, OPTIONS).filter((result) => parts.get(result.id) === most), partial: true };
}

/** The sentence that best shows why a study matched, when the match is not already visible on its card. */
function snippetFor(study: ApStudy, result: SearchResult): SnippetPart[] | null {
  const matchedTerms = Object.keys(result.match);
  const visible = matchedTerms.every((term) => result.match[term].some((field) => field === "title" || field === "summary"));
  if (visible) return null;
  const isHit = (word: string) => { const term = searchTerm(word); return term !== null && matchedTerms.includes(term); }; // the index's own matched words
  const sentences = [study.answer, bodyOf(study)].join("\n").split(/(?<=[.?!])\s+|\n/).filter((s) => s.trim());
  // Most matched words first, then the fuller sentence (up to a card's two lines), so a bare "What kind of freedom?" loses.
  const scored = sentences.map((sentence) => ({ sentence, score: new Set((sentence.match(/[\p{L}’']+/gu) ?? []).filter(isHit).map((w) => searchTerm(w))).size * 1000 + Math.min(sentence.length, 200) }));
  const best = scored.reduce((top, item) => (item.score > top.score ? item : top), { sentence: "", score: 0 });
  if (best.score < 1000) return null;
  return best.sentence.split(/([\p{L}’']+)/u).filter(Boolean).map((text) => ({ text, hit: /\p{L}/u.test(text) && isHit(text) }));
}

/** Studies matching every word (best first); if none has them all, studies matching any word, flagged as partial. */
export function searchStudies(studies: readonly ApStudy[], query: string, language: SearchLanguage | null = null): StudySearch {
  if (language) return searchStudiesIn(studies, query, language);
  if (!query.split(/\s+/).some((word) => searchTerm(word))) return { hits: studies.map((study) => ({ study, snippet: null })), partial: false };
  const index = indexFor(studies), groups = queryGroups(query);
  const { results, partial } = groups ? searchGroups(index, groups) : searchWords(index, query);
  const byId = new Map(studies.map((study) => [study.id, study]));
  return { partial: partial && results.length > 0, hits: results.map((result) => { const study = byId.get(result.id)!; return { study, snippet: snippetFor(study, result) }; }) };
}
