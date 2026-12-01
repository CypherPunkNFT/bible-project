// Shared data, hooks and helpers; React components stay in their own refresh boundary.
import { GospelRoadScene, JerusalemScene, LakeScene, SectionScene } from "./AtlasMockups";
import type { Mockup } from "./types";
export const MOCKUPS: Mockup[] = [
  { name: "The Way Down", note: "The land cut through from Joppa on the coast, up to Jerusalem at 754 m, down a thousand metres to Jericho and the Dead Sea, and up again to Mount Nebo, under Luke 10:30; a traveller walks the road down to Jericho, and on hover the land lifts and the measure steps out.", Scene: SectionScene },
  { name: "The Gospel Road", note: "An engraved map of the land from OpenBible.info's coastline, lakes and Jordan, with hill hachures and water-lining; six events from Bethlehem to Jerusalem are keyed in a cartouche in the sea, and each arc draws in turn as its place lights.", Scene: GospelRoadScene },
  { name: "Jerusalem, AD 30", note: "A plan of the city as it stood in Jesus' day, with its walls, the Temple courts, Antonia, Herod's palace, the pools and Golgotha outside the gate, each keyed to its passage; the way down the Mount of Olives into the Temple (Luke 19:37) draws itself. A reconstruction: the line of the second wall is debated.", Scene: JerusalemScene },
  { name: "The Lake", note: "The Sea of Galilee from OpenBible.info's shoreline, the lakeside towns placed where they stood and a boat crossing to the other side; beside it, the sixteen verses in which the Gospels name Capernaum, marked chapter by chapter.", Scene: LakeScene },
];
