// Four more proposed drawings for the homepage block "Atlas", wider than the land itself: Paul's voyage to Rome as an old
// sea chart (Acts 27-28); the seven churches of Revelation round their circuit from Patmos; Abraham out of Ur across the
// Fertile Crescent (Genesis 11-13); and a stippled globe centred on Jerusalem, whose rim is "the uttermost part of the
// earth" (Acts 1:8). Land from Natural Earth, places from OpenBible.info (AtlasMoreMockups.geo.ts). Motion in
// atlas-more-mockups.css; shared map lettering in atlas-mockups.css.
import type { CSSProperties } from "react";
import "./academic-mockups.css";
import "./atlas-mockups.css";
import "./atlas-more-mockups.css";
import * as G from "./AtlasMoreMockups.geo";
import { delay, useUid } from "../scenes/scene-kit";
import { Dot, Rose, Tag, WaterLines } from "../scenes/SceneParts";

/** A light reaching a stop a fraction `t` of the way along a route drawn in `seconds` (the loop runs a little longer). */
const at = (t: number, seconds: number, loop: number) => delay(t * seconds - loop);

/* ---------- The Voyage to Rome: Acts 27-28 as a sea chart ---------- */

const VOY_LOOP = 24, VOY_DRAW = VOY_LOOP * 0.75;
const VOY_LABELS: Record<string, { ref: string; dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
  Caesarea: { ref: "ACTS 27:1", dx: -11, dy: 3, anchor: "end" }, Sidon: { ref: "27:3", dx: -11, dy: -2, anchor: "end" },
  Myra: { ref: "27:5", dx: 0, dy: -12, anchor: "middle" }, "Fair Havens": { ref: "27:8", dx: 0, dy: 17, anchor: "middle" },
  Melita: { ref: "28:1", dx: 0, dy: 17, anchor: "middle" }, Syracuse: { ref: "28:12", dx: 11, dy: 3, anchor: "start" },
  Puteoli: { ref: "28:13", dx: 11, dy: 3, anchor: "start" }, Rome: { ref: "28:16", dx: 11, dy: 3, anchor: "start" },
};

export function VoyageScene() {
  const uid = useUid(), land = `mz-voy-land-${uid}`, neat = `mz-voy-neat-${uid}`, sea = `mz-voy-sea-${uid}`;
  const [rx, ry] = G.voyRose;
  const satellites = Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return [rx + Math.cos(a) * 190, ry + Math.sin(a) * 190]; });
  const rhumbs = (x: number, y: number, n: number) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n;
    return `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * 720).toFixed(1)} ${(Math.sin(a) * 720).toFixed(1)}`; }).join("");
  return <svg className="hf-scene mz-voyage-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs>
      <path id={land} d={G.voyLand} />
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
      <path className="mx-graticule" d={`M24 ${G.voyGrid.lat35}H576M24 ${G.voyGrid.lat40}H576${[G.voyGrid.lon15, G.voyGrid.lon20, G.voyGrid.lon25, G.voyGrid.lon30, G.voyGrid.lon35].map((x) => `M${x} 34V386`).join("")}`} />
      <g className="mx-region">
        <text x="150" y="134" textAnchor="middle">ITALY</text><text x="96" y="182" textAnchor="middle">SICILY</text>
        <text x="262" y="184" textAnchor="middle">ACHAIA</text><text x="270" y="94" textAnchor="middle">MACEDONIA</text>
        <text x="396" y="160" textAnchor="middle">ASIA</text><text x="436" y="196" textAnchor="middle">LYCIA</text>
        <text x="262" y="364" textAnchor="middle">LIBYA</text><text x="460" y="376" textAnchor="middle">EGYPT</text>
        <text className="mz-sea-label" x="186" y="214" textAnchor="middle">ADRIA · 27:27</text>
        <text className="mz-sea-label" x="150" y="336" textAnchor="middle">THE SYRTIS · 27:17</text>
        <text className="mz-isle" x="337" y="238" textAnchor="middle">CRETE</text><text className="mz-isle" x="500" y="242" textAnchor="middle">CYPRUS</text>
      </g>
    </g>
    <g className="hf-layer-rose"><Rose x={rx} y={ry} /></g>
    <g className="hf-layer-storm">
      {[0, 1, 2].map((i) => <path key={i} className="mz-gust" style={delay(-i * 0.8)} d={`M${352 - i * 6} ${262 + i * 9}q-14 8 -30 6t-30 8`} />)}
      <path className="mz-gust-head" d="M291 283l-6 -1l4 4" />
      <text className="ma-label" x="318" y="304" textAnchor="middle"><tspan className="ma-name">EUROCLYDON</tspan><tspan className="ma-date" x="318" dy="11">ACTS 27:14</tspan></text>
    </g>
    <g className="hf-layer-route">
      <path className="mz-route-faint" d={G.voyRoute} />
      <path className="mz-route" pathLength={1} style={{ animationDuration: `${VOY_LOOP}s` }} d={G.voyRoute} />
      {Object.entries(G.voyPlaces).filter(([k]) => k !== "Jerusalem").map(([k, [x, y]]) => <g key={k} className="mx-town"><circle cx={x} cy={y} r="1.9" />
        <text x={x + (k === "Rhegium" ? 6 : -6)} y={y + (k === "Salmone" ? -4 : 3)} textAnchor={k === "Rhegium" ? "start" : "end"}>{k.toUpperCase()}</text></g>)}
      {G.voyStops.map((s, i) => { const l = VOY_LABELS[s.name]; return <g key={s.name} className="mx-stop">
        <circle className="mx-halo mz-halo" style={{ ...at(s.t, VOY_DRAW, VOY_LOOP), animationDuration: `${VOY_LOOP}s` }} cx={s.x} cy={s.y} r="10" />
        <circle className="mx-roundel" cx={s.x} cy={s.y} r="6.5" /><text className="mx-num" x={s.x} y={s.y + 2.6} textAnchor="middle">{i + 1}</text>
        <text className="mx-stop-name" x={s.x + l.dx} y={s.y + l.dy} textAnchor={l.anchor}>{s.name.toUpperCase()}<tspan className="mz-stop-ref" x={s.x + l.dx} dy="9">{l.ref}</tspan></text>
      </g>; })}
    </g>
    <g className="mz-ship" style={{ offsetPath: `path("${G.voyRoute}")`, animationDuration: `${VOY_LOOP}s` }}>
      <path className="mz-hull" d="M-9 0H9L6 4H-6Z" /><path className="mz-mast" d="M0 0V-14M-6 -12H6" /><path className="mz-sail" d="M-6 -12H6Q7 -6 5 -2H-5Q-7 -6 -6 -12Z" /><path className="mz-pennant" d="M0 -14l5 1.5l-5 1.5Z" />
    </g>
    <g className="hf-layer-key">
      <path className="mx-cartouche" d="M412 42H568V120H412Z" /><path className="mx-cartouche-inner" d="M416 46H564V116H416Z" />
      <text className="ma-verse mz-cartouche-verse" x="490" y="72" textAnchor="middle">“And so we went</text>
      <text className="ma-verse mz-cartouche-verse" x="490" y="88" textAnchor="middle">toward Rome.”</text>
      <text className="ma-ref" x="490" y="106" textAnchor="middle">ACTS 28:14</text>
    </g>
    <g className="mx-furniture">
      <path className="mx-neat" d="M24 34H576V386H24Z" /><path className="mx-neat-outer" d="M20 30H580V390H20Z" />
      <text className="mx-degree" x="28" y={G.voyGrid.lat35 - 3}>35°N</text><text className="mx-degree" x="28" y={G.voyGrid.lat40 - 3}>40°N</text>
      {[[G.voyGrid.lon15, "15°E"], [G.voyGrid.lon20, "20°E"], [G.voyGrid.lon25, "25°E"], [G.voyGrid.lon30, "30°E"]].map(([x, t]) => <text key={t} className="mx-degree" x={+x + 3} y="380">{t}</text>)}
      <path className="mx-scalebar" d={`M36 370H${36 + 300 * G.voyGrid.km}M36 366V374M${36 + 150 * G.voyGrid.km} 368V372M${36 + 300 * G.voyGrid.km} 366V374`} />
      <text className="mx-degree" x={42 + 300 * G.voyGrid.km} y="373">300 KM</text>
    </g>
    <text className="hf-caption" x="300" y="410" textAnchor="middle">THE VOYAGE TO ROME · ACTS 27–28</text>
  </svg>;
}

/* ---------- The Seven Churches: Revelation 2-3, round the circuit from Patmos ---------- */

const CH_LOOP = 18, CH_DRAW = CH_LOOP * 0.75;
const LETTERS: Record<string, { says: string; ref: string; side: number }> = {
  Ephesus: { says: "THY FIRST LOVE", ref: "2:4", side: -1 }, Smyrna: { says: "FAITHFUL UNTO DEATH", ref: "2:10", side: -1 },
  Pergamos: { says: "WHERE SATAN’S SEAT IS", ref: "2:13", side: 1 }, Thyatira: { says: "THE MORNING STAR", ref: "2:28", side: 1 },
  Sardis: { says: "A NAME THAT THOU LIVEST", ref: "3:1", side: -1 }, Philadelphia: { says: "AN OPEN DOOR", ref: "3:8", side: 1 },
  Laodicea: { says: "NEITHER COLD NOR HOT", ref: "3:16", side: -1 },
};

export function ChurchesScene() {
  const uid = useUid(), land = `mz-ch-land-${uid}`, neat = `mz-ch-neat-${uid}`;
  const [patmos, ...churches] = G.chStops;
  return <svg className="hf-scene mz-churches-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs><path id={land} d={G.chLand + G.chPatmos} /><clipPath id={neat}><path d="M24 34H388V386H24Z" /></clipPath></defs>
    <g className="hf-layer-map" clipPath={`url(#${neat})`}>
      <path className="mx-sea" d="M24 34H388V386H24Z" />
      <WaterLines land={land} widths={[10, 6, 3]} />
      <use href={`#${land}`} className="mz-land" />
      <g className="mx-region">
        <text className="mz-province" x="262" y="78" textAnchor="middle">ASIA</text>
        <text className="mz-isle" x="112" y="268" textAnchor="middle">SAMOS</text><text className="mz-isle" x="50" y="182" textAnchor="middle">CHIOS</text>
        <text className="mz-isle" x="70" y="92" textAnchor="middle">MITYLENE</text>
      </g>
      {Object.entries(G.chPlaces).map(([k, [x, y]]) => <g key={k} className="mx-town"><circle cx={x} cy={y} r="1.9" />
        <text x={k === "Miletus" ? x - 6 : x} y={k === "Miletus" ? y + 3 : k === "Hierapolis" ? y - 6 : y + 11} textAnchor={k === "Miletus" ? "end" : "middle"}>{k === "Colossae" ? "COLOSSE" : k.toUpperCase()}</text></g>)}
    </g>
    <g className="hf-layer-route">
      <path className="mz-route-faint" d={G.chRoute} />
      <path className="mz-route" pathLength={1} style={{ animationDuration: `${CH_LOOP}s` }} d={G.chRoute} />
      <g className="mx-stop">
        <circle className="mx-halo mz-halo" style={{ ...at(0, CH_DRAW, CH_LOOP), animationDuration: `${CH_LOOP}s` }} cx={patmos.x} cy={patmos.y} r="10" />
        <path className="mz-star" d={`M${patmos.x} ${patmos.y - 7}l1.8 4.6l4.9 .3l-3.8 3.1l1.3 4.8l-4.2 -2.7l-4.2 2.7l1.3 -4.8l-3.8 -3.1l4.9 -.3Z`} />
        <text className="mx-stop-name" x={patmos.x + 12} y={patmos.y + 3}>PATMOS<tspan className="mz-stop-ref" x={patmos.x + 12} dy="9">REVELATION 1:9</tspan></text>
      </g>
      {churches.map((s, i) => { const l = LETTERS[s.name]; return <g key={s.name} className="mx-stop">
        <circle className="mx-halo mz-halo" style={{ ...at(s.t, CH_DRAW, CH_LOOP), animationDuration: `${CH_LOOP}s` }} cx={s.x} cy={s.y} r="10" />
        <circle className="mx-roundel" cx={s.x} cy={s.y} r="6.5" /><text className="mx-num" x={s.x} y={s.y + 2.6} textAnchor="middle">{i + 1}</text>
        <text className="mx-stop-name" x={s.x + l.side * 11} y={s.y + 3} textAnchor={l.side < 0 ? "end" : "start"}>{s.name.toUpperCase()}</text>
      </g>; })}
    </g>
    <circle className="mx-walker mz-courier" r="3" style={{ offsetPath: `path("${G.chRoute}")`, animationDuration: `${CH_LOOP}s` }} />
    <g className="mx-furniture">
      <path className="mx-neat" d="M24 34H388V386H24Z" /><path className="mx-neat-outer" d="M20 30H392V390H20Z" />
      <path className="mx-scalebar" d={`M36 374H${36 + 50 * G.chKm}M36 370V378M${36 + 25 * G.chKm} 372V376M${36 + 50 * G.chKm} 370V378`} />
      <text className="mx-degree" x={42 + 50 * G.chKm} y="377">50 KM</text>
      <g transform="translate(366 60)" className="mx-north"><path d="M0 -10L3.5 4L0 1.5L-3.5 4Z" /><text y="-13" textAnchor="middle">N</text></g>
    </g>
    <g className="hf-layer-index">
      <text className="mz-panel-title" x="404" y="62">Unto the seven</text><text className="mz-panel-title" x="404" y="82">churches</text>
      <text className="ma-ref" x="404" y="98">WHICH ARE IN ASIA · REV 1:11</text>
      <path className="ma-rule" d="M404 108H590" />
      {churches.map((s, i) => { const l = LETTERS[s.name], y = 128 + i * 35; return <g key={s.name} className="mz-row" style={{ ...at(s.t, CH_DRAW, CH_LOOP), animationDuration: `${CH_LOOP}s` } as CSSProperties}>
        <circle className="mx-roundel" cx="411" cy={y - 3} r="6.5" /><text className="mx-num" x="411" y={y - 0.4} textAnchor="middle">{i + 1}</text>
        <text className="ma-label" x="424" y={y - 3}><tspan className="ma-name">{s.name.toUpperCase()}</tspan><tspan className="ma-date" x="424" dy="11.5">{l.says} · {l.ref}</tspan></text>
      </g>; })}
    </g>
    <text className="hf-caption" x="300" y="410" textAnchor="middle">WHAT THOU SEEST, WRITE · AND SEND IT UNTO THE SEVEN CHURCHES</text>
  </svg>;
}

/* ---------- Out of Ur: Genesis 11:31-13:18 across the Fertile Crescent ---------- */

const UR_LOOP = 21, UR_DRAW = UR_LOOP * 0.75;
const UR_AXIS = [
  { name: "UR", date: "GENESIS 11:31", note: "OF THE CHALDEES" }, { name: "HARAN", date: "GENESIS 12:4", note: "AGED 75" },
  { name: "SHECHEM", date: "GENESIS 12:6", note: "PLAIN OF MOREH" }, { name: "BETHEL", date: "GENESIS 12:8", note: "AN ALTAR" },
  { name: "EGYPT", date: "GENESIS 12:10", note: "IN THE FAMINE" }, { name: "HEBRON", date: "GENESIS 13:18", note: "PLAIN OF MAMRE" },
];

export function UrScene() {
  const uid = useUid(), land = `mz-ur-land-${uid}`, neat = `mz-ur-neat-${uid}`, dots = `mz-ur-dots-${uid}`;
  const stop = Object.fromEntries(G.urStops.map((s) => [s.name, s]));
  const hebron = G.urPlaces.Hebron;
  /** The cluster in Canaan is too close for roundels, so it is called out into the sea with leaders. */
  const callouts = [{ n: 3, s: stop.Shechem, y: 196 }, { n: 4, s: stop.Bethel, y: 218 }, { n: 6, s: { name: "Hebron", x: hebron[0], y: hebron[1], t: 1 }, y: 240 }];
  const times = [...G.urStops.map((s) => s.t), 1];
  return <svg className="hf-scene mz-ur-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs>
      <path id={land} d={G.urLand} /><clipPath id={neat}><path d="M24 34H576V330H24Z" /></clipPath>
      <pattern id={dots} width="5" height="5" patternUnits="userSpaceOnUse"><circle className="mz-dot" cx="2.5" cy="2.5" r=".7" /></pattern>
    </defs>
    <g className="hf-layer-map" clipPath={`url(#${neat})`}>
      <path className="mx-sea" d="M24 34H576V330H24Z" />
      <WaterLines land={land} widths={[14, 9, 4.5]} />
      <use href={`#${land}`} className="mz-land" />
      <path className="mz-crescent" stroke={`url(#${dots})`} d={G.urCrescent} />
      <path className="mx-graticule" d={`M24 ${G.urGrid.lat30}H576M24 ${G.urGrid.lat35}H576${[G.urGrid.lon30, G.urGrid.lon35, G.urGrid.lon40, G.urGrid.lon45].map((x) => `M${x} 34V330`).join("")}`} />
      {Object.entries(G.urRivers).map(([k, d]) => <path key={k} className="mz-river" d={d} />)}
      <g className="mx-region">
        <text className="mz-crescent-name" x="338" y="56" textAnchor="middle">THE FERTILE CRESCENT</text>
        <text x="372" y="124" textAnchor="middle">MESOPOTAMIA</text><text x="488" y="284" textAnchor="middle">CHALDEA</text>
        <text x="74" y="318" textAnchor="middle">EGYPT</text><text x="236" y="176" textAnchor="middle">CANAAN</text>
        <text className="mx-sea-name" x="110" y="150" textAnchor="middle">THE GREAT SEA</text>
      </g>
      <text className="mx-river-name" transform="translate(372 160) rotate(28)" textAnchor="middle">EUPHRATES</text>
      <text className="mx-river-name" transform="translate(414 96) rotate(62)" textAnchor="middle">TIGRIS</text>
      <text className="mx-river-name" transform="translate(98 268) rotate(-80)" textAnchor="middle">NILE</text>
      {(["Babylon", "Nineveh", "Damascus"] as const).map((k) => { const [x, y] = G.urPlaces[k]; return <g key={k} className="mx-town"><circle cx={x} cy={y} r="2" /><text x={x + 6} y={y + 3}>{k.toUpperCase()}</text></g>; })}
    </g>
    <g className="hf-layer-key">
      <path className="mx-cartouche" d="M232 252H428V318H232Z" /><path className="mx-cartouche-inner" d="M236 256H424V314H236Z" />
      <text className="ma-verse mz-ur-verse" x="330" y="276" textAnchor="middle">“Get thee out of thy country …</text>
      <text className="ma-verse mz-ur-verse" x="330" y="291" textAnchor="middle">unto a land that I will shew thee.”</text>
      <text className="ma-ref" x="330" y="306" textAnchor="middle">GENESIS 12:1</text>
    </g>
    <g className="hf-layer-route" clipPath={`url(#${neat})`}>
      <path className="mz-route-faint" d={G.urRoute + G.urReturn} />
      <path className="mz-route" pathLength={1} style={{ animationDuration: `${UR_LOOP}s` }} d={G.urRoute} />
      {(["Ur", "Haran", "Egypt"] as const).map((k) => { const s = stop[k], n = k === "Ur" ? 1 : k === "Haran" ? 2 : 5; return <g key={k} className="mx-stop">
        <circle className="mx-halo mz-halo" style={{ ...at(s.t, UR_DRAW, UR_LOOP), animationDuration: `${UR_LOOP}s` }} cx={s.x} cy={s.y} r="10" />
        <circle className="mx-roundel" cx={s.x} cy={s.y} r="6.5" /><text className="mx-num" x={s.x} y={s.y + 2.6} textAnchor="middle">{n}</text>
        <text className="mx-stop-name" x={s.x + (k === "Egypt" ? -11 : 11)} y={s.y + (k === "Haran" ? -6 : 3)} textAnchor={k === "Egypt" ? "end" : "start"}>{k === "Egypt" ? "MEMPHIS" : k.toUpperCase()}</text>
      </g>; })}
      {callouts.map((c) => <g key={c.n} className="mx-stop">
        <path className="ma-leader" d={`M${c.s.x - 2} ${c.s.y}L${c.s.x - 16} ${c.y}H${c.s.x - 24}`} /><circle className="mz-pin" cx={c.s.x} cy={c.s.y} r="2.2" />
        <circle className="mx-roundel" cx={c.s.x - 31} cy={c.y} r="6.5" /><text className="mx-num" x={c.s.x - 31} y={c.y + 2.6} textAnchor="middle">{c.n}</text>
        <text className="mx-stop-name" x={c.s.x - 42} y={c.y + 3} textAnchor="end">{c.s.name.toUpperCase()}</text>
      </g>)}
    </g>
    <circle className="mx-walker mz-courier" r="3" style={{ offsetPath: `path("${G.urRoute}")`, animationDuration: `${UR_LOOP}s` }} />
    <g className="mx-furniture">
      <path className="mx-neat" d="M24 34H576V330H24Z" /><path className="mx-neat-outer" d="M20 30H580V334H20Z" />
      <text className="mx-degree" x="28" y={G.urGrid.lat30 - 3}>30°N</text><text className="mx-degree" x="28" y={G.urGrid.lat35 - 3}>35°N</text>
      <path className="mx-scalebar" d={`M478 318H${478 + 300 * G.urGrid.km}M478 314V322M${478 + 300 * G.urGrid.km} 314V322`} />
      <text className="mx-degree" x={484 + 300 * G.urGrid.km} y="321">300 KM</text>
    </g>
    <g className="hf-layer-time">
      <path className="ma-axis" d="M40 346H560M553 342L560 346L553 350" />
      {UR_AXIS.map((s, i) => { const x = 52 + i * 99; return <g key={s.name}>
        <circle className="mx-halo mz-halo" style={{ ...at(times[i], UR_DRAW, UR_LOOP), animationDuration: `${UR_LOOP}s` }} cx={x} cy={346} r="8" />
        <Dot x={x} y={346} r={3} /><Tag x={x} y={366} name={s.name} date={s.date} note={s.note} />
      </g>; })}
    </g>
    <text className="hf-caption" x="300" y="412" textAnchor="middle">OUT OF UR · INTO THE LAND OF PROMISE</text>
  </svg>;
}

/* ---------- The Uttermost Part: a globe centred on Jerusalem, Acts 1:8 ---------- */

const RINGS = [
  { name: "IN JERUSALEM", date: "ACTS 2:41", note: "THREE THOUSAND SOULS" },
  { name: "IN ALL JUDÆA", date: "ACTS 9:31", note: "THE CHURCHES HAD REST" },
  { name: "AND IN SAMARIA", date: "ACTS 8:5", note: "PHILIP PREACHED CHRIST" },
  { name: "UNTO THE UTTERMOST", date: "ACTS 13:47", note: "PART OF THE EARTH" },
];
const GLOBE_LABELS: Array<[keyof typeof G.globePlaces, string, number, number, "start" | "end" | "middle"]> = [
  ["Spain", "SPAIN", -5, -5, "end"], ["Rome", "ROME", -5, -4, "end"], ["Athens", "ATHENS", 5, -4, "start"],
  ["Ethiopia", "ETHIOPIA", 5, 3, "start"], ["Babylon", "BABYLON", 5, 3, "start"],
];

export function GlobeScene() {
  const uid = useUid(), shade = `mz-globe-shade-${uid}`, ball = `mz-globe-${uid}`;
  const { r, cx, cy } = G.globe;
  const [jx, jy] = G.globePlaces.Jerusalem;
  return <svg className="hf-scene mz-globe-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id={shade} cx=".36" cy=".32" r=".75"><stop stopColor="var(--surface)" stopOpacity=".9" /><stop offset=".6" stopColor="currentColor" stopOpacity=".05" /><stop offset="1" stopColor="currentColor" stopOpacity=".2" /></radialGradient>
      <clipPath id={ball}><circle cx={cx} cy={cy} r={r} /></clipPath>
    </defs>
    <g className="hf-layer-stand">
      <path className="mz-stand" d={`M${cx - 5} ${cy + r + 10}H${cx + 5}L${cx + 9} ${cy + r + 30}H${cx - 9}Z`} />
      <ellipse className="mz-stand" cx={cx} cy={cy + r + 33} rx="52" ry="6" /><ellipse className="mz-stand-top" cx={cx} cy={cy + r + 31} rx="40" ry="3.6" />
      <circle className="mz-meridian" cx={cx} cy={cy} r={r + 9} /><circle className="mz-meridian mz-meridian-fine" cx={cx} cy={cy} r={r + 5} />
      <path className="mz-ticks" d={Array.from({ length: 72 }, (_, i) => { const a = (i * Math.PI) / 36, l = i % 6 === 0 ? 4 : 2;
        return `M${(cx + Math.cos(a) * (r + 5)).toFixed(1)} ${(cy + Math.sin(a) * (r + 5)).toFixed(1)}L${(cx + Math.cos(a) * (r + 5 + l)).toFixed(1)} ${(cy + Math.sin(a) * (r + 5 + l)).toFixed(1)}`; }).join("")} />
    </g>
    <g className="hf-layer-globe">
      <circle className="mz-ocean" cx={cx} cy={cy} r={r} />
      <g clipPath={`url(#${ball})`}>
        <path className="mz-grid" d={G.globeGrid} />
        <path className="mz-dots mz-dots-rim" d={G.globeDots.rim} /><path className="mz-dots mz-dots-mid" d={G.globeDots.mid} />
        <path className="mz-dots" d={G.globeDots.near} /><path className="mz-dots mz-dots-home" d={G.globeDots.home} />
        <path className="mz-coast" d={G.globeCoast} />
        {[0, 1, 2, 3].map((i) => <circle key={i} className="mz-ripple" style={delay(i * 2.5 - 10)} cx={jx} cy={jy} r={r} />)}
      </g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${shade})`} /><circle className="mz-limb" cx={cx} cy={cy} r={r} />
    </g>
    <g className="hf-layer-pins">
      {GLOBE_LABELS.map(([k, name, dx, dy, anchor]) => { const [x, y] = G.globePlaces[k]; return <g key={k} className="mx-town mz-globe-town"><circle cx={x} cy={y} r="1.8" /><text x={x + dx} y={y + dy} textAnchor={anchor}>{name}</text></g>; })}
      <circle className="mx-halo mx-halo-loop" cx={jx} cy={jy} r="9" /><circle className="mx-roundel" cx={jx} cy={jy} r="4.5" /><circle className="mx-pin-core" cx={jx} cy={jy} r="1.8" />
      <text className="mx-stop-name" x={jx + 2} y={jy + 15} textAnchor="middle">JERUSALEM</text>
      <text className="mz-rim-label" textAnchor="middle"><textPath href={`#${uid}-rim`} startOffset="50%">THE UTTERMOST PART OF THE EARTH</textPath></text>
      <path id={`${uid}-rim`} d={`M${cx - r - 16} ${cy}A${r + 16} ${r + 16} 0 0 1 ${cx + r + 16} ${cy}`} />
    </g>
    <g className="hf-layer-index">
      <text className="mz-panel-title" x="404" y="70">Ye shall be</text><text className="mz-panel-title" x="404" y="90">witnesses unto me</text>
      <text className="ma-ref" x="404" y="106">ACTS 1:8</text>
      <path className="ma-rule" d="M404 118H590" />
      {RINGS.map((g, i) => { const y = 146 + i * 58; return <g key={g.name} className="mz-ring-row" style={delay(i * 2.5 - 10)}>
        {Array.from({ length: i + 1 }, (_, k) => <circle key={k} className="mz-ring-icon" cx="418" cy={y - 2} r={3 + k * 3.4} />)}
        <circle className="mx-pin-core" cx="418" cy={y - 2} r="1.6" />
        <Tag x={440} y={y - 6} anchor="start" name={g.name} date={g.date} note={g.note} />
      </g>; })}
    </g>
    <text className="hf-caption" x="300" y="412" textAnchor="middle">FROM JERUSALEM · UNTO THE UTTERMOST PART OF THE EARTH</text>
  </svg>;
}
