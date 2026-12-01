// Shared data, hooks and helpers; React components stay in their own refresh boundary.
import { ShieldScene } from "../scenes/ShieldScene";
import { LampScene, StudyPageScene, ThereforeScene } from "./TheologyMockups";
import type { Mockup } from "./types";
export const MOCKUPS: Mockup[] = [
  { name: "Lamp and Path", note: "Psalm 119:105 in three steps on one thread, as in The Long Copy: read on the page under its Hebrew letter Nun, understood in the word nēr, “lamp”, beside an oil lamp, and lived as footsteps lit one at a time on the path; on hover the three lift together.", Scene: LampScene },
  { name: "The Therefore", note: "Romans drawn verse by verse, one ruled line for each of its 433 verses, chapters 1–11 in ink and 12–16 in gold, hinged at the “therefore” of 12:1; a reading light passes and the verses the letter turns on light as it reaches them. On hover the two halves part at the hinge.", Scene: ThereforeScene },
  { name: "The Shield", note: "The Shield of the Trinity, the church's old diagram of one God in three persons, on a field dotted for gold as heralds draw it; each person carries the verse behind it, and the motto from Matthew 28:19 runs beneath.", Scene: ShieldScene },
  { name: "The Study Page", note: "A study Bible open at John 1:14: the verse in its column, its cross-references in the centre column, the note on ἐσκήνωσεν, “pitched his tent”, and a thumb index cut for the five subjects of the section; on hover the tabs slide out.", Scene: StudyPageScene },
];
