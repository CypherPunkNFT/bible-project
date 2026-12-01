// Four proposed drawings for the homepage block "Atlas": the land cut through from the coast to Moab under Luke 10:30;
// an engraved map of the land with six Gospel events keyed in the sea; Jerusalem as it stood about AD 30; and the Sea of
// Galilee with every Gospel passage that names Capernaum. Shapes from OpenBible.info geodata (AtlasMockups.geo.ts).
// Motion in atlas-mockups.css.
import "./academic-mockups.css";
import "./atlas-mockups.css";
import * as G from "./AtlasMockups.geo";
import { arc, delay, useUid } from "../scenes/scene-kit";
import { Dot, Tag } from "../scenes/SceneParts";

/* ---------- The Way Down: the land in section, Joppa to Mount Nebo ---------- */

const KM = (km: number) => 30 + km * 4.6;
const EL = (m: number) => 236 - m * 0.12;
/** Ground height along the section (km from Joppa, metres): up to Jerusalem, down to Jericho and the Dead Sea, up to Nebo. */
const WEST: number[][] = [[0, 0], [4, 10], [9, 30], [15, 55], [20, 75], [25, 110], [29, 170], [33, 260], [37, 380], [41, 520], [45, 640], [49, 710], [52, 740], [55, 754],
  [56.3, 790], [57.2, 812], [58.2, 775], [59.6, 700], [61.5, 600], [64, 460], [66.5, 320], [69, 170], [71, 40], [73, -90], [75, -200], [77, -258], [80, -290],
  [83, -330], [86, -370], [88.5, -405], [90, -430]];
const BASIN: number[][] = [[91.4, -590], [92.8, -690], [94.4, -680], [95.5, -560], [96, -430]];
const EAST: number[][] = [[97.5, -395], [99, -320], [101, -170], [103, 40], [105, 260], [107, 470], [108.6, 640], [110, 710], [111.5, 735], [113.5, 742]];
const pts = (list: number[][]) => list.map(([k, m]) => `${KM(k).toFixed(1)} ${EL(m).toFixed(1)}`).join("L");
const SURFACE = `M${pts([...WEST, ...BASIN, ...EAST])}`;
const LAND = `${SURFACE}L${KM(113.5)} 326L${KM(0)} 326Z`;
const WATER = `M${pts([[90, -430], ...BASIN])}Z`;
const ROAD = `M${pts(WEST.filter(([k]) => k >= 55.4 && k <= 77).map(([k, m]) => [k, m + 25]))}`;
const at = (km: number) => {
  const all = [...WEST, ...EAST], i = Math.max(1, all.findIndex(([k]) => k >= km));
  const [k0, m0] = all[i - 1], [k1, m1] = all[i];
  return EL(m0 + ((km - k0) / (k1 - k0)) * (m1 - m0));
};
const STOPS = [
  { km: 0, name: "JOPPA", date: "0 M", note: "ON THE COAST", anchor: "start" as const },
  { km: 55, name: "JERUSALEM", date: "754 M", note: "THE HILL COUNTRY" },
  { km: 77, name: "JERICHO", date: "−258 M", note: "CITY OF PALMS" },
  { km: 93, name: "DEAD SEA", date: "−430 M", note: "SALT SEA" },
  { km: 110, name: "MOUNT NEBO", date: "710 M", note: "MOAB" },
];

const Olive = ({ km, s = 1 }: { km: number; s?: number }) => { const x = KM(km), y = at(km);
  return <g className="mx-tree" transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 1V-5M0 -4L-2.6 -7.5M0 -4.5L2.4 -8" /><circle cx="-3.4" cy="-9.4" r="3.6" /><circle cx="3.3" cy="-10" r="3.8" /><circle cx="0" cy="-13.4" r="3.9" />
  </g>; };
const Palm = ({ km, lean = 1 }: { km: number; lean?: number }) => { const x = KM(km), y = at(km);
  return <g className="mx-palm" transform={`translate(${x} ${y}) scale(${lean} 1)`}><path d="M0 0Q1 -7 3 -14" /><path d="M3 -14q-6 -1 -9 3M3 -14q6 -2 9 2M3 -14q-3 -4 -8 -4M3 -14q4 -4 8 -3M3 -14q0 -5 -2 -7" /></g>; };

export function SectionScene() {
  const uid = useUid(), land = `mx-land-${uid}`, sea = `mx-sea-${uid}`;
  const jx = KM(55), jy = EL(754), ox = KM(77), oy = EL(-258);
  return <svg className="hf-scene mx-section-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs><clipPath id={land}><path d={LAND} /></clipPath><clipPath id={sea}><path d={WATER} /></clipPath></defs>
    <g className="hf-layer-verse">
      <text className="ma-verse" x="300" y="66" textAnchor="middle">“A certain man went down from Jerusalem to Jericho”</text>
      <text className="ma-ref" x="300" y="86" textAnchor="middle">LUKE 10:30</text>
    </g>
    <g className="hf-layer-ground">
      <path className="mx-ground" d={LAND} />
      <g clipPath={`url(#${land})`}>{[7, 15, 25, 37, 51, 67].map((dy, i) => <path key={dy} className="mx-stratum" style={{ opacity: 0.34 - i * 0.04 }} d={SURFACE} transform={`translate(0 ${dy})`} />)}</g>
      <path className="mx-surface" d={SURFACE} />
      <path className="mx-sea" d="M4 236H30V326H4Z" />
      <path className="mx-waves" d={Array.from({ length: 6 }, (_, i) => `M${6 + (i % 2) * 4} ${246 + i * 13}q3 -2.4 6 0t6 0`).join("")} />
      <path className="mx-water" d={WATER} />
      <g clipPath={`url(#${sea})`}><path className="mx-waves" d={Array.from({ length: 6 }, (_, i) => `M${KM(90)} ${EL(-430) + 7 + i * 7}H${KM(96)}`).join("")} /></g>
      <path className="mx-shore" d={`M${KM(90)} ${EL(-430)}H${KM(96)}`} />
    </g>
    <g className="hf-layer-life">
      {[34.5, 38, 41.5, 45, 48.5].map((km, i) => <Olive key={km} km={km} s={0.8 + (i % 2) * 0.15} />)}
      <Olive km={57.6} s={0.75} /><Olive km={59.2} s={0.85} />
      <Palm km={76.2} lean={-1} /><Palm km={78.1} /><Palm km={79.3} lean={-1} />
      <g className="mx-city" transform={`translate(${jx} ${jy + 1}) scale(1.25)`}>
        <path d="M-15 0V-9H-11V-12H-8V-9H-4V-12H-1V-9H3V-12H6V-9H10V-12H13V-9H15V0Z" /><path d="M-12 -9V-19H-6V-9M6 -9V-16H12V-9" /><path className="mx-gate" d="M-2 0V-5a2 2 0 0 1 4 0V0" />
      </g>
      <g transform={`translate(${KM(110)} ${EL(710)})`}><path className="ma-stake" d="M0 0V-17" /><path className="ma-flag" d="M0 -17L11 -13.5L0 -10Z" /></g>
    </g>
    <path className="mx-datum" d="M4 236H560" /><text className="ma-label mx-datum-label" x="36" y="231">SEA LEVEL</text>
    <g className="mx-heights">
      <path d={`M572 ${EL(800)}V${EL(-600)}${[800, 400, 0, -400].map((m) => `M568 ${EL(m)}H572`).join("")}`} />
      {[800, 400, 0, -400].map((m) => <text key={m} x="576" y={EL(m) + 2.5}>{m > 0 ? `+${m}` : m < 0 ? `−${-m}` : "0"}</text>)}
      <text x="576" y={EL(800) - 9}>M</text>
    </g>
    <g className="hf-layer-locator" transform="translate(-46.8 100) scale(.28)">
      <clipPath id={`${land}-loc`}><path d="M310 40H550V390H310Z" /></clipPath>
      <g clipPath={`url(#${land}-loc)`}>
        <path className="mx-paper" d="M310 40H550V390H310Z" /><path className="mx-sea" d={G.roadSea} />
        <path className="mx-coast mx-thin" d={G.roadCoast} /><path className="mx-lake mx-thin" d={G.roadGalilee} /><path className="mx-lake mx-thin" d={G.roadDead} /><path className="mx-river mx-thin" d={G.roadJordan} />
        <path className="mx-cut" d={G.roadSection} />
      </g>
      <path className="mx-neat mx-thin" d="M310 40H550V390H310Z" />
    </g>
    <text className="ma-label mx-locator-label" x="40" y="218">THE LINE OF THE SECTION</text>
    <g className="hf-layer-measure">
      <path className="mx-guide" d={`M${jx + 14} ${jy}H${ox + 22}M${ox + 7} ${oy}H${ox + 22}`} />
      <path className="mx-dim" d={`M${ox + 18} ${jy + 2}V${oy - 2}M${ox + 15} ${jy + 6}L${ox + 18} ${jy + 1}L${ox + 21} ${jy + 6}M${ox + 15} ${oy - 6}L${ox + 18} ${oy - 1}L${ox + 21} ${oy - 6}`} />
      <Tag x={ox + 26} y={168} anchor="start" name="DOWN 1,012 M" date="IN 22 KM" />
    </g>
    <path className="mx-road" d={ROAD} /><circle className="mx-walker" r="3.2" style={{ offsetPath: `path("${ROAD}")` }} />
    <g className="hf-layer-time">
      <path className="ma-axis" d="M30 338H556M549 334L556 338L549 342" /><text className="mx-degree" x="30" y="333">W</text><text className="mx-degree" x="556" y="331" textAnchor="end">E</text>
      {STOPS.map((s) => { const x = KM(s.km); return <g key={s.name}>
        <path className="ma-leader" d={`M${x} ${s.km === 93 ? EL(-690) + 4 : at(s.km) + 6}V334`} /><Dot x={x} y={338} r={3} />
        <Tag x={x} y={358} anchor={s.anchor} name={s.name} date={s.date} note={s.note} />
      </g>; })}
    </g>
    <text className="hf-caption" x="300" y="404" textAnchor="middle">THE LAND IN SECTION · HEIGHTS EXAGGERATED</text>
  </svg>;
}

/* ---------- The Gospel Road: an engraved map, six events keyed in the sea ---------- */

const P = G.roadPlaces;
const EVENTS = [
  { at: P.Bethlehem, name: "BETHLEHEM", what: "BORN · LUKE 2:4–7", side: -1 },
  { at: P.Nazareth, name: "NAZARETH", what: "BROUGHT UP · LUKE 4:16", side: -1 },
  { at: P.Jordan, name: "THE JORDAN", what: "BAPTIZED · MARK 1:9", side: 1 },
  { at: P.Cana, name: "CANA", what: "THE FIRST SIGN · JOHN 2:11", side: -1 },
  { at: P.Capernaum, name: "CAPERNAUM", what: "HIS OWN CITY · MATTHEW 4:13", side: 0 },
  { at: P.Jerusalem, name: "JERUSALEM", what: "CRUCIFIED, RISEN · LUKE 24:6", side: -1 },
];
const BENDS = [0.2, -0.05, -0.07, 0.3, 0.17];
const STEP = 2.6;
/** Each stop lights as its arc arrives: the first at once, then 1.6s into each arc's drawing. */
const arrive = (i: number) => delay((i === 0 ? 0 : (i - 1) * STEP + 1.6) - 16);

export function GospelRoadScene() {
  const uid = useUid(), neat = `mx-neat-${uid}`, sea = `mx-seaclip-${uid}`;
  return <svg className="hf-scene mx-road-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs><clipPath id={neat}><path d="M24 34H576V386H24Z" /></clipPath><clipPath id={sea}><path d={G.roadSea} /></clipPath></defs>
    <g className="hf-layer-map" clipPath={`url(#${neat})`}>
      <path className="mx-sea" d={G.roadSea} />
      <g clipPath={`url(#${sea})`}>{G.roadWaterLines.map((d, i) => <path key={i} className="mx-waterline" style={{ opacity: 0.5 - i * 0.06 }} d={d} />)}</g>
      <path className="mx-graticule" d={`M24 ${G.roadGrid.lat32}H576M24 ${G.roadGrid.lat33}H576M${G.roadGrid.lon34} 34V386M${G.roadGrid.lon35} 34V386`} />
      <path className="mx-hills" d={G.roadHills} /><path className="mx-hills mx-scarp" d={G.roadScarp} />
      <path className="mx-coast" d={G.roadCoast} />
      <path className="mx-lake" d={G.roadGalilee} /><path className="mx-lake-line" d={G.roadGalileeLine} />
      <path className="mx-lake" d={G.roadDead} />{G.roadDeadLines.map((d) => <path key={d} className="mx-lake-line" d={d} />)}
      <path className="mx-river" d={G.roadJordan} />
      <g className="mx-region">
        <text x="455" y="58" textAnchor="middle">GALILEE</text><text x="388" y="246" textAnchor="middle">SAMARIA</text>
        <text x="372" y="376" textAnchor="middle">JUDEA</text><text x="540" y="180" textAnchor="middle">DECAPOLIS</text><text x="530" y="276" textAnchor="middle">PEREA</text>
        <text className="mx-sea-name" x="150" y="350" textAnchor="middle">THE GREAT SEA</text>
      </g>
      <text className="mx-river-name" transform="translate(497 214) rotate(-84)" textAnchor="middle">JORDAN</text>
      {([["JOPPA", P.Joppa], ["CAESAREA", P.Caesarea]] as const).map(([name, [x, y]]) => <g key={name} className="mx-town"><circle cx={x} cy={y} r="2.2" /><text x={x + 7} y={y + 3}>{name}</text></g>)}
      {[P.Samaria, P.Jericho, P.Tiberias, P.Sychar].map(([x, y]) => <circle key={x} className="mx-town-dot" cx={x} cy={y} r="1.8" />)}
    </g>
    <g className="hf-layer-route">
      {EVENTS.slice(1).map((e, i) => <path key={e.name} className="mx-arc-faint" d={arc(EVENTS[i].at, e.at, BENDS[i])} />)}
      {EVENTS.slice(1).map((e, i) => <path key={e.name} className="mx-arc" pathLength={1} style={delay(i * STEP - 16)} d={arc(EVENTS[i].at, e.at, BENDS[i])} />)}
      {EVENTS.map((e, i) => { const [x, y] = e.at; return <g key={e.name} className="mx-stop">
        <circle className="mx-halo" style={arrive(i)} cx={x} cy={y} r="11" /><circle className="mx-roundel" cx={x} cy={y} r="7" />
        <text className="mx-num" x={x} y={y + 2.6} textAnchor="middle">{i + 1}</text>
        <text className="mx-stop-name" x={e.side ? x + e.side * 11 : x} y={e.side ? y + 3 : y - 11} textAnchor={e.side < 0 ? "end" : e.side > 0 ? "start" : "middle"}>{e.name}</text>
      </g>; })}
    </g>
    <g className="hf-layer-key">
      <path className="mx-cartouche" d="M40 54H262V314H40Z" /><path className="mx-cartouche-inner" d="M44 58H258V310H44Z" />
      <text className="ma-verse mx-key-verse" x="151" y="84" textAnchor="middle">“He went about doing good”</text>
      <text className="ma-ref" x="151" y="100" textAnchor="middle">ACTS 10:38</text>
      <path className="ma-rule" d="M60 112H242" />
      {EVENTS.map((e, i) => { const y = 132 + i * 30; return <g key={e.name} className="mx-key-row" style={arrive(i)}>
        <circle className="mx-roundel" cx="64" cy={y} r="7" /><text className="mx-num" x="64" y={y + 2.6} textAnchor="middle">{i + 1}</text>
        <text className="ma-label" x="80" y={y - 1}><tspan className="ma-name">{e.name}</tspan><tspan className="ma-date" x="80" dy="11">{e.what}</tspan></text>
      </g>; })}
    </g>
    <g className="mx-furniture">
      <path className="mx-neat" d="M24 34H576V386H24Z" /><path className="mx-neat-outer" d="M20 30H580V390H20Z" />
      <text className="mx-degree" x="28" y={G.roadGrid.lat32 - 3}>32°N</text><text className="mx-degree" x="28" y={G.roadGrid.lat33 - 3}>33°N</text>
      <text className="mx-degree" x={G.roadGrid.lon34 + 3} y="378">34°E</text><text className="mx-degree" x={G.roadGrid.lon35 + 3} y="44">35°E</text>
      <path className="mx-scalebar" d={`M52 370H${52 + 20 * G.roadGrid.km}M52 366V374M${52 + 10 * G.roadGrid.km} 368V372M${52 + 20 * G.roadGrid.km} 366V374`} />
      <text className="mx-degree" x={58 + 20 * G.roadGrid.km} y="373">20 KM</text>
      <g transform="translate(246 362)" className="mx-north"><path d="M0 -12L4 4L0 1L-4 4Z" /><text y="-15" textAnchor="middle">N</text></g>
    </g>
    <text className="hf-caption" x="300" y="410" textAnchor="middle">REAL PLACES · AN UNFOLDING STORY</text>
  </svg>;
}

/* ---------- Jerusalem, about AD 30 ---------- */

const JP = G.jerPlaces;
type Note = { at: number[]; to: number; name: string; date: string; note?: string };
const WEST_NOTES: Note[] = [
  { at: JP.Antonia, to: 98, name: "ANTONIA", date: "ACTS 21:34", note: "THE CASTLE" },
  { at: JP.Golgotha, to: 154, name: "GOLGOTHA", date: "JOHN 19:17", note: "WITHOUT THE GATE" },
  { at: JP.Palace, to: 212, name: "HEROD’S PALACE", date: "THE UPPER CITY" },
  { at: JP.Siloam, to: 276, name: "POOL OF SILOAM", date: "JOHN 9:7", note: "“SENT”" },
];
const EAST_NOTES: Note[] = [
  { at: JP.Bethesda, to: 92, name: "BETHESDA", date: "JOHN 5:2", note: "FIVE PORCHES" },
  { at: JP.Gethsemane, to: 146, name: "GETHSEMANE", date: "MATTHEW 26:36", note: "OVER THE KIDRON" },
  { at: [330, 190], to: 204, name: "THE TEMPLE", date: "JOHN 2:20", note: "46 YEARS BUILDING" },
  { at: [446, 232], to: 268, name: "MOUNT OF OLIVES", date: "ACTS 1:12", note: "OLIVET" },
];

export function JerusalemScene() {
  const uid = useUid(), frameClip = `mx-jer-${uid}`;
  const [gx, gy] = JP.Gethsemane, m200 = 200 * G.jerScale;
  return <svg className="hf-scene mx-jerusalem-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs><clipPath id={frameClip}><path d="M128 72H472V352H128Z" /></clipPath></defs>
    <g className="hf-layer-verse">
      <text className="ma-verse" x="300" y="44" textAnchor="middle">“He beheld the city, and wept over it”</text>
      <text className="ma-ref" x="300" y="62" textAnchor="middle">LUKE 19:41</text>
    </g>
    <g className="hf-layer-terrain" clipPath={`url(#${frameClip})`}>
      <path className="mx-paper" d="M128 72H472V352H128Z" />
      {G.jerOlives.map((d, i) => <path key={i} className="mx-contour" style={{ opacity: 0.5 - i * 0.07 }} d={d} />)}
      <path className="mx-hills" d={G.jerValleyHachures} />
      {Object.values(G.jerValleys).map((d) => <path key={d} className="mx-brook" d={d} />)}
      <text className="mx-valley" transform="translate(347 228) rotate(-82)" textAnchor="middle">KIDRON</text>
      <text className="mx-valley" transform="translate(170 292) rotate(62)" textAnchor="middle">HINNOM</text>
    </g>
    <g className="hf-layer-city">
      <path className="mx-houses" d={G.jerHouses} />
      <path className="mx-wall" d={G.jerFirstWall} /><path className="mx-wall mx-wall-second" d={G.jerSecondWall} />
      {G.jerWallTowers.map(([x, y], i) => <rect key={i} className="mx-tower" x={x - 2.4} y={y - 2.4} width="4.8" height="4.8" />)}
      <path className="mx-platform" d={G.jerTemple} /><path className="mx-stoa" d={G.jerStoa} />
      <path className="mx-court" d={G.jerCourt} /><path className="mx-sanctuary" d={G.jerSanctuary} />
      <path className="mx-fort" d={G.jerAntonia} /><path className="mx-fort" d={G.jerPalace} />
      {G.jerTowers.map(([x, y]) => <rect key={x} className="mx-tower" x={x - 3} y={y - 3} width="6" height="6" />)}
      <path className="mx-pool" d={`M${JP.Bethesda[0] - 7} ${JP.Bethesda[1] - 4}h6v8h-6ZM${JP.Bethesda[0] + 1} ${JP.Bethesda[1] - 4}h6v8h-6Z`} />
      <path className="mx-pool" d={`M${JP.Siloam[0] - 5} ${JP.Siloam[1] - 3}h10l-1.5 6h-7Z`} />
      <g className="mx-golgotha"><circle cx={JP.Golgotha[0]} cy={JP.Golgotha[1]} r="5" /><path d={`M${JP.Golgotha[0]} ${JP.Golgotha[1] - 3.5}v7M${JP.Golgotha[0] - 2.5} ${JP.Golgotha[1] - 1.2}h5`} /></g>
      <g className="mx-grove">{[[0, 0], [6, -3], [5, 4], [-5, 4], [-6, -3], [1, 8]].map(([dx, dy], i) => <circle key={i} style={delay(-i * 0.9)} cx={gx + dx} cy={gy + dy} r="2.4" />)}</g>
      <text className="mx-quarter" x={JP.Upper[0]} y={JP.Upper[1]} textAnchor="middle">UPPER CITY</text>
      <text className="mx-quarter" transform={`translate(${JP.David[0] + 4} ${JP.David[1] + 4}) rotate(-72)`} textAnchor="middle">CITY OF DAVID</text>
    </g>
    <path className="mx-entry-faint" d={G.jerEntry} clipPath={`url(#${frameClip})`} /><path className="mx-entry" pathLength={1} d={G.jerEntry} clipPath={`url(#${frameClip})`} /><circle className="mx-walker mx-entry-walker" r="3" style={{ offsetPath: `path("${G.jerEntry}")` }} />
    <g className="hf-layer-notes">
      {WEST_NOTES.map((n) => <g key={n.name}><path className="ma-leader" d={`M${n.at[0] - 6} ${n.at[1]}L136 ${n.to - 3}H122`} /><Dot x={n.at[0] - 4} y={n.at[1]} r={1.8} /><Tag x={118} y={n.to} anchor="end" name={n.name} date={n.date} note={n.note} /></g>)}
      {EAST_NOTES.map((n) => <g key={n.name}><path className="ma-leader" d={`M${n.at[0] + 6} ${n.at[1]}L464 ${n.to - 3}H478`} /><Dot x={n.at[0] + 4} y={n.at[1]} r={1.8} /><Tag x={482} y={n.to} anchor="start" name={n.name} date={n.date} note={n.note} /></g>)}
    </g>
    <g className="mx-furniture">
      <path className="mx-neat" d="M128 72H472V352H128Z" />
      <path className="mx-scalebar" d={`M140 340H${140 + m200}M140 336V344M${140 + m200} 336V344`} /><text className="mx-degree" x={146 + m200} y="343">200 M</text>
      <g transform="translate(456 92)" className="mx-north"><path d="M0 -10L3.5 4L0 1.5L-3.5 4Z" /><text y="-13" textAnchor="middle">N</text></g>
    </g>
    <text className="hf-caption" x="300" y="404" textAnchor="middle">JERUSALEM · ABOUT AD 30 · A RECONSTRUCTION</text>
  </svg>;
}

/* ---------- The Lake: the Sea of Galilee, and every Gospel passage naming Capernaum ---------- */

const LP = G.lakePlaces;
const SHORE_TOWNS: Array<[string, number[], "start" | "end"]> = [
  ["CHORAZIN", LP.Chorazin, "end"], ["BETHSAIDA", LP.Bethsaida, "start"], ["GENNESARET", LP.Gennesaret, "end"],
  ["MAGDALA", LP.Magdala, "end"], ["TIBERIAS", LP.Tiberias, "end"], ["GERGESA", LP.Gergesa, "start"],
];
/** Where each Gospel names Capernaum (KJV, 16 verses). */
const GOSPELS = [
  { book: "MATTHEW", chapters: 28, refs: ["4:13", "8:5", "11:23", "17:24"] },
  { book: "MARK", chapters: 16, refs: ["1:21", "2:1", "9:33"] },
  { book: "LUKE", chapters: 24, refs: ["4:23", "4:31", "7:1", "10:15"] },
  { book: "JOHN", chapters: 21, refs: ["2:12", "4:46", "6:17", "6:24", "6:59"] },
];
const CELL = 8;
const BOAT = "M178 136Q214 150 246 186";

export function LakeScene() {
  const uid = useUid(), frameClip = `mx-lake-${uid}`;
  const [cx, cy] = LP.Capernaum;
  let order = 0;
  return <svg className="hf-scene mx-lake-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs><clipPath id={frameClip}><path d="M24 44H336V388H24Z" /></clipPath></defs>
    <g className="hf-layer-map" clipPath={`url(#${frameClip})`}>
      <path className="mx-paper" d="M24 44H336V388H24Z" />
      <path className="mx-hills" d={G.lakeHills} />
      <path className="mx-river" d={G.lakeJordan} />
      <path className="mx-lake mx-lake-big" d={G.lakeShore} />
      {G.lakeLines.map((d, i) => <path key={i} className="mx-lake-line" style={{ opacity: 0.55 - i * 0.14 }} d={d} />)}
      <text className="mx-lake-name" x="186" y="236" textAnchor="middle">Sea of Galilee</text>
      <text className="mx-river-name" transform="translate(206 368) rotate(-70)" textAnchor="middle">JORDAN</text>
      {SHORE_TOWNS.map(([name, [x, y], anchor]) => <g key={name} className="mx-town"><circle cx={x} cy={y} r="2.2" /><text x={x + (anchor === "start" ? 7 : -7)} y={y + 3} textAnchor={anchor}>{name}</text></g>)}
    </g>
    <g className="mx-boat" style={{ offsetPath: `path("${BOAT}")` }}><path className="mx-hull" d="M-8 0H8L5 4H-5Z" /><path className="mx-mast" d="M0 0V-12" /><path className="mx-sail" d="M.8 -11.5L7 -2H.8Z" /></g>
    <g className="hf-layer-pin">
      <path className="ma-leader mx-pin-leader" d={`M${cx + 5} ${cy - 4}L262 70H352`} />
      <circle className="mx-halo mx-halo-loop" cx={cx} cy={cy} r="10" /><circle className="mx-roundel" cx={cx} cy={cy} r="5" /><circle className="mx-pin-core" cx={cx} cy={cy} r="2" />
      <text className="mx-stop-name" x={cx - 4} y={cy + 17} textAnchor="middle">CAPERNAUM</text>
    </g>
    <g className="mx-furniture">
      <path className="mx-neat" d="M24 44H336V388H24Z" /><path className="mx-neat-outer" d="M20 40H340V392H20Z" />
      <path className="mx-scalebar" d={`M36 374H${36 + 5 * G.lakeKm}M36 370V378M${36 + 5 * G.lakeKm} 370V378`} /><text className="mx-degree" x={42 + 5 * G.lakeKm} y="377">5 KM</text>
      <g transform="translate(42 74)" className="mx-north"><path d="M0 -10L3.5 4L0 1.5L-3.5 4Z" /><text y="-13" textAnchor="middle">N</text></g>
    </g>
    <g className="hf-layer-index">
      <text className="mx-index-title" x="360" y="76">Capernaum</text>
      <text className="ma-ref" x="360" y="94">HIS OWN CITY · MATTHEW 9:1</text>
      <text className="ma-label" x="360" y="108">NAMED IN 16 VERSES OF THE GOSPELS</text>
      <path className="ma-rule" d="M360 120H584" />
      {GOSPELS.map((g, r) => { const y = 142 + r * 56, hits = g.refs.map((ref) => +ref.split(":")[0]);
        return <g key={g.book} className="mx-gospel">
          <text className="ma-label" x="360" y={y}><tspan className="ma-name">{g.book}</tspan></text>
          <text className="ma-label mx-count" x="584" y={y} textAnchor="end">{g.refs.length} ×</text>
          {Array.from({ length: g.chapters }, (_, c) => <rect key={c} className={hits.includes(c + 1) ? "mx-cell mx-cell-hit" : "mx-cell"} x={360 + c * CELL} y={y + 7} width={CELL - 1.4} height="9" rx="1" />)}
          {g.refs.map((ref, k) => { const ch = +ref.split(":")[0], stack = g.refs.slice(0, k).filter((x) => +x.split(":")[0] === ch).length, i = order++;
            return <circle key={ref} className="mx-mention" style={delay(i * 0.6 - 9.6)} cx={360 + (ch - 1) * CELL + (CELL - 1.4) / 2} cy={y + 21.5 + stack * 4.6} r="1.7" />; })}
          <text className="ma-label mx-refs" x="360" y={y + (g.book === "JOHN" ? 44 : 39)}>{g.refs.join(" · ")}</text>
        </g>; })}
      <path className="ma-rule" d="M360 360H584" />
      <text className="ma-label" x="360" y="374"><tspan className="ma-name">THE LAKE ITSELF</tspan><tspan x="360" dy="12">GENNESARET, LUKE 5:1 · TIBERIAS, JOHN 21:1</tspan></text>
    </g>
    <text className="hf-caption" x="300" y="410" textAnchor="middle">FIND A PLACE · READ EVERY PASSAGE THAT NAMES IT</text>
  </svg>;
}
