// Help for life's faith rule (faith-policy.ts, owner 2026-12-02): an organisation whose own name states another religion
// than the Christian or Jewish faith is left out; a marker only in its description, or an unclear one, holds it for review.
import { describe, expect, it } from "vitest";
import { faithVerdict, withoutExcluded } from "./faith-policy";
import type { Help, LifeData, LocalHelp } from "./index";

const help = (id: string, name: string, summary = "A food pantry."): Help =>
  ({ id, name, summary, contact: [], source: "https://example.org/", checked: "2026-12-02" });
const place = (id: string, name: string): LocalHelp => ({ ...help(id, name), category: "food", address: "1 Main St", lat: 30, lon: -81 });

describe("faithVerdict", () => {
  it("leaves out an organisation whose name states another religion", () => {
    for (const name of ["Muslim American Social Services (MASS Clinic) - Food Pantry", "Masjid Tazkiah (Foundation of Lights)",
      "Shifa Free Clinic (ICNA Relief) - Hunger Prevention Programs", "Memphis Dawah Association (Whitehaven Kulliye)",
      "Islamic Center pantry", "Hindu Temple kitchen", "Sikh Gurdwara langar", "Buddhist relief", "Baha'i Center"])
      expect(faithVerdict(help("x", name)).verdict, name).toBe("excluded");
  });

  it("lists Christian, Jewish and unaffiliated organisations", () => {
    for (const [name, summary] of [
      ["Jewish Family & Community Services", "Counselling and a food pantry, available to all."],
      ["Catholic Charities - Food Pantry", "A parish pantry."],
      ["Flipper Temple AME Church - Food Pantry", "A church pantry."],
      ["Feed the City, Inc.", "Open to all regardless of race, creed, age or religion."],
      ["Jainsville Community Kitchen", "Hot meals."],
    ]) expect(faithVerdict(help("x", name, summary)), name).toEqual({ verdict: "listed" });
  });

  it("holds for review a marker found only in the description, or a word that leaves the affiliation unclear", () => {
    expect(faithVerdict(help("x", "Hope Pantry", "Run by a Muslim community nonprofit."))).toEqual({ verdict: "review", marker: "muslim" });
    expect(faithVerdict(help("x", "Central Ministries", "Located at First Unitarian Church."))).toEqual({ verdict: "review", marker: "unitarian" });
    expect(faithVerdict(help("x", "Interfaith Hospitality Network")).verdict).toBe("review");
    expect(faithVerdict(help("x", "Jain Foundation")).verdict).toBe("review");
  });

  it("holds for review a name that states another religion beside a Christian or Jewish one", () => {
    expect(faithVerdict(help("x", "Christian Ministry to Muslims"))).toEqual({ verdict: "review", marker: "muslims" });
    expect(faithVerdict(help("x", "Jewish-Muslim Food Alliance")).verdict).toBe("review");
  });

  it("reads accents, curly apostrophes and plurals", () => {
    for (const name of ["Da’wah Center pantry", "MASAJID OF TEXAS food drive", "Bahá’í Faith relief", "Hare  Krishna kitchen"])
      expect(faithVerdict(help("x", name)).verdict, name).toBe("excluded");
  });
});

describe("withoutExcluded", () => {
  it("drops excluded entries from the national groups, the places and the phone lines, and leaves the data passed in as it was", () => {
    const data: LifeData = {
      checked: "2026-12-02",
      groups: [{ id: "food", title: "Food", entries: [help("a", "Islamic Relief line"), help("b", "Feeding America")] }],
      cities: [{ id: "jacksonville-fl", name: "Jacksonville, Florida", lat: 30, lon: -81,
        entries: [place("c", "Masjid pantry"), place("d", "Bethany Church pantry")], lines: [help("e", "Muslim helpline"), help("f", "211")] }],
    };
    const before = JSON.stringify(data);
    const kept = withoutExcluded(data);
    expect(kept.groups[0].entries.map((e) => e.id)).toEqual(["b"]);
    expect(kept.cities[0].entries.map((e) => e.id)).toEqual(["d"]);
    expect(kept.cities[0].lines?.map((e) => e.id)).toEqual(["f"]);
    expect(JSON.stringify(data)).toBe(before);
  });
});
