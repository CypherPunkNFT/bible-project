import { STUDIES } from "@/data/apologetics-studies";
import { glossaryIndex, indexLetter } from "./apologetics-glossary-index";

const index = glossaryIndex(STUDIES);

describe("question library glossary index", () => {
  it("is built only from the four glossary studies' own terms", () => {
    expect(index.glossaries.map(({ study }) => study.id).sort()).toEqual(["doubt-glossary", "god-reality-glossary", "reformed-baptist-glossary", "titles-of-jesus"]);
    const terms = index.glossaries.flatMap(({ study }) => study.terms ?? []);
    expect(index.count).toBe(terms.length);
    expect(index.letters.flatMap((letter) => letter.terms)).toHaveLength(terms.length);
  });

  it("points every term at its own entry in its glossary", () => {
    const byId = new Map(STUDIES.map((study) => [study.id, study]));
    for (const term of index.letters.flatMap((letter) => letter.terms)) {
      const entry = byId.get(term.glossary)?.terms?.find((item) => item.id === term.termId);
      expect(entry?.term, term.key).toBe(term.term);
    }
    const keys = index.letters.flatMap((letter) => letter.terms.map((term) => term.key));
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("files each term once, A to Z, with numbers first under '#'", () => {
    const letters = index.letters.map((letter) => letter.letter);
    expect(new Set(letters).size).toBe(letters.length);
    expect(letters[0]).toBe("#");
    expect(indexLetter("1689 federalism")).toBe("#");
    for (const { letter, terms } of index.letters) for (const term of terms) expect(indexLetter(term.term), term.term).toBe(letter);
  });

  it("marks a name more than one glossary uses, so each entry shows its field", () => {
    const providence = index.letters.flatMap((letter) => letter.terms).filter((term) => term.term === "Providence");
    expect(providence.length).toBeGreaterThan(1);
    expect(providence.every((term) => term.shared)).toBe(true);
    expect(new Set(providence.map((term) => term.topic)).size).toBe(providence.length);
    expect(index.letters.flatMap((letter) => letter.terms).find((term) => term.term === "TULIP")?.shared).toBe(false);
  });
});
