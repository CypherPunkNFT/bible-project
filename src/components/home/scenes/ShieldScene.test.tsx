import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { setSiteLanguage } from "@/lib/language";
import { learnPhraseList } from "@/lib/phrase-memory";
import { SITE_LANGUAGES } from "@/lib/site-languages";
import { ShieldScene } from "./ShieldScene";

// The Shield's link words are drawn in the language's own wording (job 1ee19a69). Spanish and Portuguese phrase lists
// hold "Isa" -> "Is" (Isaiah), so the page translator took the drawing's "IS" for text already in Spanish and left it in
// English; back in English it turned it into "ISA".
const linkWords = (container: HTMLElement) =>
  [...container.querySelectorAll(".mt-link-word")].map((text) => `${text.textContent} ${text.getAttribute("translate")}`);
const folderOf = (code: string) => SITE_LANGUAGES.find((language) => language.code === code)?.folder;

afterEach(() => {
  setSiteLanguage("en");
  cleanup();
});

describe("the Shield's link words", () => {
  it("draws IS in Spanish as ES, kept from the page translator", () => {
    const folder = folderOf("es");
    expect(folder, "site-languages.json has no Spanish folder").toBeTruthy();
    learnPhraseList(folder!, { Isa: "Is", IS: "ES", "IS NOT": "NO ES" });
    setSiteLanguage("es");
    const { container } = render(<ShieldScene />);
    expect(linkWords(container)).toEqual([...Array(3).fill("NO ES no"), ...Array(3).fill("ES no")]);
  });

  it("draws IS in English, kept from the page translator", () => {
    const { container } = render(<ShieldScene />);
    expect(linkWords(container)).toEqual([...Array(3).fill("IS NOT no"), ...Array(3).fill("IS no")]);
  });

  it("leaves a word with no phrase in the language to the page translator", () => {
    const folder = folderOf("pt-BR");
    expect(folder, "site-languages.json has no Portuguese folder").toBeTruthy();
    learnPhraseList(folder!, { "IS NOT": "NÃO É" });
    setSiteLanguage("pt-BR");
    const { container } = render(<ShieldScene />);
    expect(linkWords(container)).toEqual([...Array(3).fill("NÃO É no"), ...Array(3).fill("IS null")]);
  });
});
