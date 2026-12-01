// The home page's "Atlas" drawing (owner, 2026-11-30): Paul's three journeys (Acts 13-21) as a sea chart, the lines
// drawn whole, rhumb lines from a compass rose and water-lined coasts. Land from Natural Earth, places from OpenBible.info
// (JourneysScene.geo.ts). Chosen from the /mockups round, so it shares that round's styles; its text is page text and is translated.
import "../mockups/academic-mockups.css";
import "../mockups/atlas-mockups.css";
import "../mockups/atlas-more-mockups.css";
import "../mockups/atlas-chart-mockups.css";
import * as G from "./JourneysScene.geo";
import { rhumbs, useUid } from "./scene-kit";
import { Rose, WaterLines } from "./SceneParts";

/* ---------- Paul's Journeys: Acts 13-21 as a sea chart ---------- */

const JOURNEYS = [
  { d: G.pj1, name: "FIRST", acts: "ACTS 13–14" },
  { d: G.pj2, name: "SECOND", acts: "ACTS 15:36–18:22" },
  { d: G.pj3, name: "THIRD", acts: "ACTS 18:23–21:17" },
];
type Pj = keyof typeof G.pjPlaces;
const TOWNS: Array<[Pj, string, number, number, "start" | "middle" | "end"]> = [
  ["Antioch", "ANTIOCH", 7, 3, "start"], ["Seleucia", "SELEUCIA", -6, 10, "end"], ["Tarsus", "TARSUS", 0, -7, "middle"],
  ["Salamis", "SALAMIS", 6, 3, "start"], ["Paphos", "PAPHOS", 0, 11, "middle"], ["Perga", "PERGA", 2, -7, "middle"],
  ["Attalia", "ATTALIA", -5, 9, "end"], ["Pisidian Antioch", "ANTIOCH IN PISIDIA", -6, 3, "end"], ["Iconium", "ICONIUM", 6, 0, "start"],
  ["Lystra", "LYSTRA", -6, 5, "end"], ["Derbe", "DERBE", 6, 6, "start"], ["Troas", "TROAS", -6, 3, "end"],
  ["Samothracia", "SAMOTHRACIA", 0, -7, "middle"], ["Philippi", "PHILIPPI", 4, -6, "start"], ["Amphipolis", "AMPHIPOLIS", 3, 11, "middle"],
  ["Thessalonica", "THESSALONICA", -5, -5, "end"], ["Berea", "BEREA", -4, 10, "end"], ["Athens", "ATHENS", 6, 3, "start"],
  ["Corinth", "CORINTH", -6, -3, "end"], ["Ephesus", "EPHESUS", 6, 2, "start"], ["Assos", "ASSOS", 6, 3, "start"],
  ["Mitylene", "MITYLENE", -6, 3, "end"], ["Chios", "CHIOS", -6, 3, "end"], ["Samos", "SAMOS", -6, 4, "end"],
  ["Miletus", "MILETUS", 6, 5, "start"], ["Coos", "COOS", -6, 3, "end"], ["Rhodes", "RHODES", 6, 7, "start"],
  ["Patara", "PATARA", 6, 3, "start"], ["Tyre", "TYRE", 6, 3, "start"], ["Ptolemais", "PTOLEMAIS", 6, 3, "start"],
  ["Caesarea", "CÆSAREA", 6, 3, "start"], ["Jerusalem", "JERUSALEM", 6, 3, "start"],
];

export function JourneysScene() {
  const uid = useUid(), land = `mc-pj-land-${uid}`, neat = `mc-pj-neat-${uid}`, sea = `mc-pj-sea-${uid}`;
  const [rx, ry] = G.pjRose;
  const satellites = Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return [rx + Math.cos(a) * 190, ry + Math.sin(a) * 190]; });
  return <svg className="hf-scene mc-journeys-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs>
      <path id={land} d={G.pjLand} />
      <clipPath id={neat}><path d="M24 34H576V386H24Z" /></clipPath>
      <mask id={sea}><path d="M0 0H600V440H0Z" fill="#fff" /><use href={`#${land}`} fill="#000" /></mask>
    </defs>
    <g className="hf-layer-map" clipPath={`url(#${neat})`}>
      <path className="mx-sea" d="M24 34H576V386H24Z" />
      <g mask={`url(#${sea})`}>
        <path className="mz-rhumb mz-rhumb-faint" d={satellites.map(([x, y]) => rhumbs(x, y, 16)).join("")} />
        <path className="mz-rhumb" d={rhumbs(rx, ry, 32)} />
      </g>
      <WaterLines land={land} widths={[11, 6.5]} />
      <use href={`#${land}`} className="mz-land" />
      <path className="mx-graticule" d={`M24 ${G.pjGrid.lat35}H576M24 ${G.pjGrid.lat40}H576${[G.pjGrid.lon20, G.pjGrid.lon25, G.pjGrid.lon30, G.pjGrid.lon35].map((x) => `M${x} 34V386`).join("")}`} />
      <g className="mx-region">
        <text x="140" y="54" textAnchor="middle">MACEDONIA</text><text x="128" y="196" textAnchor="middle">ACHAIA</text>
        <text x="318" y="152" textAnchor="middle">ASIA</text><text x="300" y="98" textAnchor="middle">MYSIA</text>
        <text x="372" y="90" textAnchor="middle">BITHYNIA</text><text x="432" y="118" textAnchor="middle">GALATIA</text>
        <text x="452" y="150" textAnchor="middle">LYCAONIA</text><text x="508" y="186" textAnchor="middle">CILICIA</text>
        <text x="540" y="288" textAnchor="middle">SYRIA</text>
        <text className="mz-isle" x="440" y="262" textAnchor="middle">CYPRUS</text><text className="mz-isle" x="218" y="268" textAnchor="middle">CRETE</text>
        <text className="mx-sea-name" x="372" y="322" textAnchor="middle">THE GREAT SEA</text>
      </g>
    </g>
    <g className="hf-layer-rose"><Rose x={rx} y={ry} /></g>
    <g className="hf-layer-route">
      {JOURNEYS.map((j, i) => <path key={i} className={`mc-journey mc-journey-${i + 1}`} d={j.d} />)}
      {(["Neapolis", "Apollonia", "Cenchrea"] as const).map((k) => <circle key={k} className="mc-town-dot" cx={G.pjPlaces[k][0]} cy={G.pjPlaces[k][1]} r="1.6" />)}
      {TOWNS.map(([k, label, dx, dy, anchor]) => { const [x, y] = G.pjPlaces[k]; return <g key={k} className="mx-town mc-town">
        <circle cx={x} cy={y} r={k === "Antioch" || k === "Jerusalem" ? 2.8 : 1.9} /><text x={x + dx} y={y + dy} textAnchor={anchor}>{label}</text></g>; })}
    </g>
    <g className="hf-layer-key">
      <path className="mx-cartouche" d="M34 230H172V338H34Z" /><path className="mx-cartouche-inner" d="M38 234H168V334H38Z" />
      <text className="ma-verse mc-key-verse" x="103" y="254" textAnchor="middle">“Come over into</text>
      <text className="ma-verse mc-key-verse" x="103" y="268" textAnchor="middle">Macedonia, and help us.”</text>
      <text className="ma-ref" x="103" y="282" textAnchor="middle">ACTS 16:9</text>
      <path className="ma-rule" d="M48 290H158" />
      {JOURNEYS.map((j, i) => { const y = 304 + i * 11; return <g key={i}>
        <path className={`mc-journey mc-journey-${i + 1}`} d={`M48 ${y - 2.5}H68`} />
        <text className="ma-label mc-legend-text" x="74" y={y}><tspan className="ma-name">{j.name}</tspan> <tspan className="ma-date">{j.acts}</tspan></text>
      </g>; })}
    </g>
    <g className="mx-furniture">
      <path className="mx-neat" d="M24 34H576V386H24Z" /><path className="mx-neat-outer" d="M20 30H580V390H20Z" />
      <text className="mx-degree" x="28" y={G.pjGrid.lat40 - 3}>40°N</text>
      {[[G.pjGrid.lon20, "20°E"], [G.pjGrid.lon25, "25°E"], [G.pjGrid.lon30, "30°E"], [G.pjGrid.lon35, "35°E"]].map(([x, t]) => <text key={t} className="mx-degree" x={+x + 3} y="43">{t}</text>)}
      <path className="mx-scalebar" d={`M40 374H${40 + 200 * G.pjGrid.km}M40 370V378M${40 + 100 * G.pjGrid.km} 372V376M${40 + 200 * G.pjGrid.km} 370V378`} />
      <text className="mx-degree" x={46 + 200 * G.pjGrid.km} y="377">200 KM</text>
    </g>
    <text className="hf-caption" x="300" y="410" textAnchor="middle">THE JOURNEYS OF PAUL · ACTS 13–21</text>
  </svg>;
}
