// Shared data, hooks and helpers; React components stay in their own refresh boundary.
import { JourneysScene } from "../scenes/JourneysScene";
import { JonahScene, MidstScene, NationsScene } from "./AtlasChartMockups";
import type { Mockup } from "./types";
export const MOCKUPS: Mockup[] = [
  { name: "Paul's Journeys", note: "The classic Bible-atlas chart, drawn as The Voyage to Rome is: rhumb lines from a compass rose and water-lined coasts. The first, second and third journeys of Acts 13–21 are drawn whole, each in its own line, through thirty-five towns placed by OpenBible.info, with a key under Acts 16:9.", Scene: JourneysScene },
  { name: "Every Nation under Heaven", note: "The fifteen peoples of Acts 2:9–11, each at its true bearing and distance from Jerusalem on a chart centred there, with range rings every 500 km and a graduated compass card. Lines run in from every nation to a tongue of fire over the city, and the list beside gives each one's distance. On hover the card turns.", Scene: NationsScene },
  { name: "The Midst of the Nations", note: "The world as the Middle Ages drew it after Isidore of Seville: a T-O map with the east at the top, Eden there, Asia for Shem, Europe for Japheth, Africa for Ham, and Jerusalem at the centre where the waters meet (Ezekiel 5:5). Ararat, Babel, Rome and Egypt are small engraved vignettes, and the ocean ring turns.", Scene: MidstScene },
  { name: "Jonah's Flight", note: "A long sea chart from Tarshish to Nineveh. Sent east (1:2), Jonah sails west from Joppa (1:3); the ship is caught in the tempest, the great fish rises, and the road to Nineveh draws at last. Tarshish is marked with a question mark, because where it lay is not known.", Scene: JonahScene },
];
