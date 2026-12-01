// Shared data, hooks and helpers; React components stay in their own refresh boundary.
import { ChurchesScene, GlobeScene, UrScene, VoyageScene } from "./AtlasMoreMockups";
import type { Mockup } from "./types";
export const MOCKUPS: Mockup[] = [
  { name: "The Voyage to Rome", note: "Acts 27–28 as an old sea chart, with rhumb lines from a compass rose and water-lined coasts from Natural Earth. The ship sails from Caesarea by Myra and the Fair Havens, through Euroclydon to the wreck on Melita, and on to Puteoli and Rome, each stop lighting as it arrives. On hover the rose turns a point.", Scene: VoyageScene },
  { name: "The Seven Churches", note: "From Patmos to the seven churches of Asia in the order of Revelation 1:11, the round a letter-carrier would ride. Each church lights as it is reached, beside the line from its letter (first love, faithful unto death, an open door, neither cold nor hot), with Miletus, Hierapolis and Colosse for company.", Scene: ChurchesScene },
  { name: "Out of Ur", note: "Abraham's road across the Fertile Crescent: from Ur of the Chaldees up the Euphrates to Haran, down to Shechem and Bethel, into Egypt in the famine, and back to Mamre by Hebron. Genesis 12:1 sits in the desert, and the stops run along a line beneath, as in The Long Copy.", Scene: UrScene },
  { name: "The Uttermost Part", note: "A stippled globe on its stand, centred on Jerusalem so that its rim is “the uttermost part of the earth”. Rings of witness spread out from the city as the four stages of Acts 1:8 light in turn beside it, with Spain, Rome, Athens, Ethiopia and Babylon marked on the way.", Scene: GlobeScene },
];
