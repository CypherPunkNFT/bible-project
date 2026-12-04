// Which organisations Help for life lists (owner, 2026-12-02; README "Help for life: which organisations are listed"):
// Christian or Jewish ones, or ones with no religious affiliation. An organisation whose own name says it belongs to
// another religion (a mosque, a Muslim or Islamic charity, a Hindu temple and so on) is left out. The rule reads only
// what the organisation states about itself, never a guess: a marker in its name leaves it out; a marker only in its
// description, or a word that leaves the affiliation unclear (Unitarian, interfaith), holds it for the owner's review,
// and it stays listed until the owner decides. This is separate from the `faith` field, which only shows the
// "Faith-based" tag. loadResource (index.ts) drops excluded entries from every copy it reads, translated ones too
// (names are not translated); resources.test.ts keeps them out of life.json, which the app copies as it is.
import type { Help, LifeData } from "./index";

/** Words by which an organisation states another religion than the Christian or Jewish faith. */
const OTHER_RELIGION = [
  /\bmuslims?\b/, /\bislam(ic)?\b/, /\bmasjids?\b/, /\bmasajid\b/, /\bmosques?\b/,
  /\bicna\b/, // ICNA Relief: the Islamic Circle of North America's relief arm
  /\bda[\x27’]?wah\b/, /\bhindus?\b/, /\bmandir\b/, /\bbuddhis(t|ts|m)\b/, /\bsikhs?\b/, /\bgurdwara\b/,
  /\bbaha[\x27’ʼ]?i\b/, /\bjainism\b/, /\bscientology\b/, /\biskcon\b/, /\bhare\s+krishna\b/,
];
/** Words that leave the affiliation unclear: such an entry is held for the owner's review, not left out. "Jain" is
 *  also a surname (the Jain Foundation is a medical charity). */
const UNCLEAR = [/\bunitarian\b/, /\buniversalists?\b/, /\binter-?faith\b/, /\bmulti-?faith\b/, /\bspiritual\s+cent(er|re)\b/, /\bjains?\b/];
/** A Christian or Jewish word in the same name ("Christian Ministry to Muslims", "Arab Baptist Church") makes it unclear. */
const CHRISTIAN_OR_JEWISH = /\b(church|christian|christ|jesus|gospel|bible|catholic|baptist|methodist|lutheran|presbyterian|episcopal|pentecostal|ministry|ministries|jewish|synagogue)\b/;

/** Entries the owner has been asked about and not yet answered; each stays listed until then. */
export const HELD_FOR_REVIEW = new Set([
  // Central Louisville Community Ministries: its address is First Unitarian Church; its own affiliation is not stated.
  "sdf-central-louisville-community-ministries",
]);

export type FaithVerdict = { verdict: "listed" } | { verdict: "excluded" | "review"; marker: string };

/** Lower case without accents, so "Bahá'í" reads as "baha'i". */
const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const found = (markers: RegExp[], text: string) => markers.map((marker) => text.match(marker)?.[0]).find(Boolean);

export function faithVerdict(entry: Pick<Help, "name" | "summary">): FaithVerdict {
  const name = plain(entry.name), summary = plain(entry.summary);
  const inName = found(OTHER_RELIGION, name);
  if (inName) return CHRISTIAN_OR_JEWISH.test(name) ? { verdict: "review", marker: inName } : { verdict: "excluded", marker: inName };
  const unclear = found(OTHER_RELIGION, summary) ?? found(UNCLEAR, name) ?? found(UNCLEAR, summary);
  return unclear ? { verdict: "review", marker: unclear } : { verdict: "listed" };
}

const listed = <T extends Help>(entries: T[]) => entries.filter((entry) => faithVerdict(entry).verdict !== "excluded");

/** The data without the entries the rule leaves out; the data passed in is not changed. */
export function withoutExcluded(data: LifeData): LifeData {
  return {
    ...data,
    groups: data.groups.map((group) => ({ ...group, entries: listed(group.entries) })),
    cities: data.cities.map((city) => ({ ...city, entries: listed(city.entries), ...(city.lines ? { lines: listed(city.lines) } : {}) })),
  };
}
