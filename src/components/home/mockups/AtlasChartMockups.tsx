// A third round of drawings for the homepage block "Atlas", in the manner of The Voyage to Rome and The Uttermost Part:
// Paul's three journeys as a sea chart, the lines drawn whole (Acts 13-21); the nations of Pentecost on a chart centred on Jerusalem, at their
// true bearing and distance (Acts 2:5-11); the world as the Middle Ages drew it, Jerusalem in the midst (Ezekiel 5:5);
// and Jonah's flight west while he was sent east (Jonah 1-3). Land from Natural Earth, places from OpenBible.info
// (AtlasChartMockups.geo.ts). Motion in atlas-chart-mockups.css.
import type { CSSProperties } from "react";
import "./academic-mockups.css";
import "./atlas-mockups.css";
import "./atlas-more-mockups.css";
import "./atlas-chart-mockups.css";
import * as G from "./AtlasChartMockups.geo";
import { delay, useUid } from "./scene-kit";
import { Dot, Rose, Tag, WaterLines } from "./SceneParts";

const rhumbs = (x: number, y: number, n: number) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n;
  return `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * 720).toFixed(1)} ${(Math.sin(a) * 720).toFixed(1)}`; }).join("");

/** A small ship, for Jonah's crossing. */
function Ship({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><g>
    <path className="mz-hull" d="M-9 0H9L6 4H-6Z" /><path className="mz-mast" d="M0 0V-14M-6 -12H6" /><path className="mz-sail" d="M-6 -12H6Q7 -6 5 -2H-5Q-7 -6 -6 -12Z" /><path className="mz-pennant" d="M0 -14l5 1.5l-5 1.5Z" />
  </g></g>;
}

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

/* ---------- Every Nation under Heaven: Acts 2:5-11, at true bearing and distance from Jerusalem ---------- */

const D = G.natDisc;
const polar = (bearing: number, r: number) => [D.cx + Math.sin((bearing * Math.PI) / 180) * r, D.cy - Math.cos((bearing * Math.PI) / 180) * r];

export function NationsScene() {
  const uid = useUid(), land = `mc-nat-land-${uid}`, disc = `mc-nat-disc-${uid}`;
  const others = G.natPlaces.filter((n) => n.name !== "JUDÆA");
  /** Petra lies a short way south of the centre: its number stands off along its bearing, tied back by a leader. */
  const spot = (n: (typeof others)[number]) => n.name === "ARABIANS" ? [n.x + 3, n.y + 22] : [n.x, n.y];
  const band = Array.from({ length: 36 }, (_, i) => { if (i % 2) return ""; const a0 = i * 10, a1 = a0 + 10, [x0, y0] = polar(a0, D.r + 2), [x1, y1] = polar(a1, D.r + 2), [x2, y2] = polar(a1, D.r + 6), [x3, y3] = polar(a0, D.r + 6);
    return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${D.r + 2} ${D.r + 2} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}A${D.r + 6} ${D.r + 6} 0 0 0 ${x3.toFixed(1)} ${y3.toFixed(1)}Z`; }).join("");
  const ticks = Array.from({ length: 180 }, (_, i) => { const a = i * 2, l = a % 10 === 0 ? 6 : 3, [x0, y0] = polar(a, D.r + 6), [x1, y1] = polar(a, D.r + 6 + l); return `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`; }).join("");
  return <svg className="hf-scene mc-nations-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs><path id={land} d={G.natLand} /><clipPath id={disc}><circle cx={D.cx} cy={D.cy} r={D.r} /></clipPath></defs>
    <g className="hf-layer-card">
      <circle className="mc-card-ring" cx={D.cx} cy={D.cy} r={D.r + 2} /><circle className="mc-card-ring" cx={D.cx} cy={D.cy} r={D.r + 6} /><circle className="mc-card-ring mc-card-outer" cx={D.cx} cy={D.cy} r={D.r + 14} />
      <path className="mc-card-band" d={band} /><path className="mc-card-ticks" d={ticks} />
      {Array.from({ length: 12 }, (_, i) => { const a = i * 30, [x, y] = polar(a, D.r + 22), cardinal = a % 90 === 0;
        return <text key={a} className={cardinal ? "mc-card-cardinal" : "mc-card-degree"} x={x} y={y + (cardinal ? 3.4 : 2.2)} textAnchor="middle">{cardinal ? "NESW"[a / 90] : a}</text>; })}
    </g>
    <g className="hf-layer-map" clipPath={`url(#${disc})`}>
      <circle className="mx-sea" cx={D.cx} cy={D.cy} r={D.r} />
      <WaterLines land={land} widths={[9, 5]} />
      <use href={`#${land}`} className="mz-land" />
      <path className="mc-bearings" d={Array.from({ length: 12 }, (_, i) => { const [x, y] = polar(i * 30, D.r); return `M${D.cx} ${D.cy}L${x.toFixed(1)} ${y.toFixed(1)}`; }).join("")} />
      {[500, 1000, 1500, 2000, 2500].map((km) => <circle key={km} className="mc-range" cx={D.cx} cy={D.cy} r={km * D.perKm} />)}
      {[500, 1000, 1500, 2000, 2500].map((km) => { const [x, y] = polar(204, km * D.perKm); return <text key={km} className="mx-degree mc-range-label" x={x} y={y + 2} textAnchor="middle">{km.toLocaleString("en-GB")} KM</text>; })}
    </g>
    <g className="hf-layer-lines">
      {others.map((n, i) => <path key={n.name} className="mc-call" style={delay(-i * 0.4)} d={`M${n.x} ${n.y}L${D.cx} ${D.cy}`} />)}
    </g>
    <g className="hf-layer-pins">
      {others.map((n) => { const i = G.natPlaces.indexOf(n), [x, y] = spot(n); return <g key={n.name} className="mx-stop">
        {(x !== n.x || y !== n.y) && <><path className="ma-leader" d={`M${n.x} ${n.y + 2}L${x} ${y - 5}`} /><circle className="mc-town-dot" cx={n.x} cy={n.y} r="1.6" /></>}
        <circle className="mx-halo mc-nation-halo" style={delay(i * 0.9 - 13.5)} cx={x} cy={y} r="9" />
        <circle className="mx-roundel mc-nation" cx={x} cy={y} r="5.6" /><text className="mx-num mc-nation-num" x={x} y={y + 2.2} textAnchor="middle">{i + 1}</text>
      </g>; })}
      <g className="mc-pentecost">
        <path className="mc-tongue" d={`M${D.cx} ${D.cy - 9}Q${D.cx - 7} ${D.cy - 18} ${D.cx} ${D.cy - 30}Q${D.cx + 2} ${D.cy - 22} ${D.cx + 6} ${D.cy - 20}Q${D.cx + 6} ${D.cy - 12} ${D.cx} ${D.cy - 9}Z`} />
        <circle className="mx-roundel" cx={D.cx} cy={D.cy} r="6.5" /><text className="mx-num" x={D.cx} y={D.cy + 2.6} textAnchor="middle">5</text>
        <text className="mx-stop-name" x={D.cx + 10} y={D.cy + 16}>JERUSALEM</text>
      </g>
    </g>
    <g className="hf-layer-index">
      <text className="mz-panel-title" x="424" y="58">Every nation</text><text className="mz-panel-title" x="424" y="78">under heaven</text>
      <text className="ma-ref" x="424" y="94">ACTS 2:5–11</text>
      <path className="ma-rule" d="M424 104H590" />
      {G.natPlaces.map((n, i) => { const y = 120 + i * 15.4; return <g key={n.name} className="mc-nation-row" style={delay(i * 0.9 - 13.5)}>
        <text className="ma-label mc-row-num" x="436" y={y} textAnchor="end">{i + 1}</text>
        <text className="ma-label" x="442" y={y}><tspan className="ma-name">{n.name}</tspan></text>
        <text className="ma-label mc-km" x="590" y={y} textAnchor="end">{n.km ? `${n.km.toLocaleString("en-GB")} KM` : "—"}</text>
      </g>; })}
      <text className="ma-label mc-km-note" x="424" y="358">DISTANCE FROM JERUSALEM TO A CITY OF EACH,</text>
      <text className="ma-label mc-km-note" x="424" y="368">AS THE CROW FLIES</text>
    </g>
    <text className="hf-caption" x="300" y="410" textAnchor="middle">IN OUR TONGUES THE WONDERFUL WORKS OF GOD · ACTS 2:11</text>
  </svg>;
}

/* ---------- The Midst of the Nations: a T-O map, Jerusalem at the centre and the east at the top ---------- */

const CX = 230, CY = 212, R = 148;
const wavy = (r: number, waves: number, amp: number, phase = 0) => Array.from({ length: 361 }, (_, i) => { const a = (i * Math.PI) / 180, rr = r + Math.sin(a * waves + phase) * amp;
  return `${i ? "L" : "M"}${(CX + Math.cos(a) * rr).toFixed(1)} ${(CY + Math.sin(a) * rr).toFixed(1)}`; }).join("") + "Z";

function City({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <g className="mc-vignette" transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-12 0V-8H-9V-11H-6V-8H-2V-14H2V-8H6V-11H9V-8H12V0Z" /><path className="mc-dome" d="M-4 -14Q0 -21 4 -14" /><path className="mc-gate" d="M-2 0V-4a2 2 0 0 1 4 0V0" />
  </g>;
}

export function MidstScene() {
  const uid = useUid(), world = `mc-to-world-${uid}`;
  const stem = `M${CX - 6} ${CY + 7}L${CX + 6} ${CY + 7}L${CX + 15} ${CY + R - 1}A${R} ${R} 0 0 1 ${CX - 15} ${CY + R - 1}Z`;
  return <svg className="hf-scene mc-midst-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs><clipPath id={world}><circle cx={CX} cy={CY} r={R} /></clipPath></defs>
    <g className="hf-layer-ocean">
      <circle className="mc-to-border" cx={CX} cy={CY} r={R + 26} /><circle className="mc-to-border mc-to-border-fine" cx={CX} cy={CY} r={R + 21} />
      <path className="mc-beads" d={Array.from({ length: 72 }, (_, i) => { const a = (i * Math.PI) / 36; return `M${(CX + Math.cos(a) * (R + 23.5)).toFixed(1)} ${(CY + Math.sin(a) * (R + 23.5)).toFixed(1)}h0`; }).join("")} />
      <path className="mc-ocean" fillRule="evenodd" d={`M${CX - R - 20} ${CY}a${R + 20} ${R + 20} 0 1 0 ${2 * (R + 20)} 0a${R + 20} ${R + 20} 0 1 0 ${-2 * (R + 20)} 0ZM${CX - R} ${CY}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0Z`} />
      <g className="mc-tide"><path className="mc-wave" d={wavy(R + 6.5, 48, 1.6)} /><path className="mc-wave" d={wavy(R + 13.5, 48, 1.6, Math.PI)} /></g>
      <text className="mc-wind" x={CX} y={CY - R - 7} textAnchor="middle">ORIENS</text>
      <text className="mc-wind" x={CX} y={CY + R + 13} textAnchor="middle">OCCIDENS</text>
      <text className="mc-wind" transform={`translate(${CX - R - 7} ${CY}) rotate(-90)`} textAnchor="middle">SEPTENTRIO</text>
      <text className="mc-wind" transform={`translate(${CX + R + 7} ${CY}) rotate(90)`} textAnchor="middle">MERIDIES</text>
    </g>
    <g className="hf-layer-world">
      <circle className="mc-world" cx={CX} cy={CY} r={R} />
      <g clipPath={`url(#${world})`}>
        <path className="mc-water" d={`M${CX - R} ${CY - 5}H${CX + R}V${CY + 5}H${CX - R}Z`} /><path className="mc-water" d={stem} />
        <path className="mc-water-line" d={`M${CX - R} ${CY - 5}H${CX - 14}M${CX + 14} ${CY - 5}H${CX + R}M${CX - R} ${CY + 5}H${CX - 6}L${CX - 15} ${CY + R}M${CX + R} ${CY + 5}H${CX + 6}L${CX + 15} ${CY + R}`} />
        <path className="mc-ripple-line" d={`M${CX - R} ${CY}H${CX - 16}M${CX + 16} ${CY}H${CX + R}M${CX} ${CY + 16}V${CY + R}`} />
        <ellipse className="mc-isle" cx={CX - 2} cy={CY + 68} rx="4" ry="2" /><ellipse className="mc-isle" cx={CX + 3} cy={CY + 102} rx="5" ry="2.4" />
      </g>
      <text className="mc-river" x={CX - 82} y={CY - 9} textAnchor="middle">TANAIS</text><text className="mc-river" x={CX + 82} y={CY - 9} textAnchor="middle">NILUS</text>
      <text className="mc-river" transform={`translate(${CX + 2.4} ${CY + 98}) rotate(-90)`} textAnchor="middle">MARE MAGNUM</text>
      <g className="mc-continent"><text className="mc-land-name" x={CX} y={CY - 46} textAnchor="middle">ASIA</text><text className="mc-son" x={CX} y={CY - 32} textAnchor="middle">SHEM</text></g>
      <g className="mc-continent"><text className="mc-land-name" x={CX - 66} y={CY + 48} textAnchor="middle">EUROPA</text><text className="mc-son" x={CX - 66} y={CY + 61} textAnchor="middle">JAPHETH</text></g>
      <g className="mc-continent"><text className="mc-land-name" x={CX + 66} y={CY + 48} textAnchor="middle">AFRICA</text><text className="mc-son" x={CX + 66} y={CY + 61} textAnchor="middle">HAM</text></g>
      <g className="mc-eden">
        <circle className="mc-garden" cx={CX} cy={CY - R + 30} r="16" /><circle className="mc-garden-inner" cx={CX} cy={CY - R + 30} r="12.5" />
        <path className="mc-tree" d={`M${CX} ${CY - R + 38}V${CY - R + 28}`} /><circle className="mc-crown" cx={CX} cy={CY - R + 24} r="5.5" /><circle className="mc-fruit" cx={CX + 2} cy={CY - R + 23} r="1.3" />
        <path className="mc-rivers" d={`M${CX - 11} ${CY - R + 40}q-10 6 -24 8M${CX - 5} ${CY - R + 45}q-4 9 -12 15M${CX + 5} ${CY - R + 45}q4 9 12 15M${CX + 11} ${CY - R + 40}q10 6 24 8`} />
        <text className="mc-place" x={CX} y={CY - R + 70} textAnchor="middle">EDEN</text>
      </g>
      <g className="mc-vignette">
        <path d={`M${CX - 96} ${CY - 50}L${CX - 74} ${CY - 86}L${CX - 52} ${CY - 50}Z`} /><path className="mc-snow" d={`M${CX - 81} ${CY - 75}L${CX - 74} ${CY - 86}L${CX - 67} ${CY - 75}L${CX - 71} ${CY - 77}L${CX - 74} ${CY - 74}L${CX - 77} ${CY - 77}Z`} />
        <path className="mc-ark" d={`M${CX - 84} ${CY - 88}H${CX - 64}L${CX - 67} ${CY - 84}H${CX - 81}Z`} /><path className="mc-ark-house" d={`M${CX - 79} ${CY - 88}V${CY - 92}H${CX - 69}V${CY - 88}`} />
        <text className="mc-place" x={CX - 74} y={CY - 40} textAnchor="middle">ARARAT</text>
      </g>
      <g className="mc-vignette">
        <path d={`M${CX + 52} ${CY - 50}H${CX + 96}V${CY - 58}H${CX + 90}V${CY - 66}H${CX + 84}V${CY - 74}H${CX + 78}V${CY - 82}H${CX + 70}V${CY - 74}H${CX + 64}V${CY - 66}H${CX + 58}V${CY - 58}H${CX + 52}Z`} />
        <path className="mc-ramp" d={`M${CX + 62} ${CY - 50}L${CX + 74} ${CY - 70}`} />
        <text className="mc-place" x={CX + 74} y={CY - 40} textAnchor="middle">BABEL</text>
      </g>
      <City x={CX - 62} y={CY + 98} /><text className="mc-place" x={CX - 62} y={CY + 110} textAnchor="middle">ROMA</text>
      <g className="mc-vignette"><path d={`M${CX + 48} ${CY + 98}L${CX + 60} ${CY + 80}L${CX + 72} ${CY + 98}Z`} /><path d={`M${CX + 66} ${CY + 98}L${CX + 75} ${CY + 85}L${CX + 84} ${CY + 98}Z`} /><path className="mc-snow" d={`M${CX + 60} ${CY + 80}L${CX + 66} ${CY + 98}`} /></g>
      <text className="mc-place" x={CX + 66} y={CY + 110} textAnchor="middle">EGYPT</text>
      <g className="mc-jerusalem">
        <circle className="mc-jer-glow" cx={CX} cy={CY} r="22" />
        <circle className="mc-jer-wall" cx={CX} cy={CY} r="12" />
        {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <rect key={i} className="mc-jer-tower" x={CX + Math.cos(a) * 12 - 2.4} y={CY + Math.sin(a) * 12 - 2.4} width="4.8" height="4.8" />; })}
        <circle className="mc-jer-inner" cx={CX} cy={CY} r="7" /><path className="mc-jer-cross" d={`M${CX} ${CY - 5}V${CY + 5}M${CX - 3.5} ${CY - 1.5}H${CX + 3.5}`} />
        <text className="mx-stop-name" x={CX + 20} y={CY + 21} textAnchor="start">JERUSALEM</text>
      </g>
    </g>
    <g className="hf-layer-index">
      <text className="ma-verse mc-midst-verse" x="420" y="66">“This is Jerusalem:</text>
      <text className="ma-verse mc-midst-verse" x="420" y="84">I have set it in the midst</text>
      <text className="ma-verse mc-midst-verse" x="420" y="102">of the nations”</text>
      <text className="ma-ref" x="420" y="120">EZEKIEL 5:5</text>
      <path className="ma-rule" d="M420 132H590" />
      <Tag x={420} y={156} anchor="start" name="THE SONS OF NOAH" date="GENESIS 10:32" note="ASIA · EUROPE · AFRICA" />
      <Tag x={420} y={212} anchor="start" name="EAST AT THE TOP" date="GENESIS 2:8" note="A GARDEN EASTWARD IN EDEN" />
      <Tag x={420} y={268} anchor="start" name="AFTER THE T-O MAPS" date="ISIDORE OF SEVILLE" note="7TH CENTURY · PRINTED 1472" />
    </g>
    <text className="hf-caption" x="300" y="410" textAnchor="middle">THE WORLD AS THE MIDDLE AGES DREW IT · JERUSALEM IN THE MIDST</text>
  </svg>;
}

/* ---------- Jonah's Flight: sent east to Nineveh, fleeing west to Tarshish ---------- */

const JO_LOOP = 16;
const jo = (fraction: number) => delay(fraction * JO_LOOP - JO_LOOP);

function Fish({ x, y }: { x: number; y: number }) {
  const scales = Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 - r }, (_, c) => `M${-14 + c * 7 + r * 3.5} ${-6 + r * 4}q3.5 3 7 0`).join("")).join("");
  return <g className="mc-fish" transform={`translate(${x} ${y})`}>
    <path className="mc-fish-body" d="M-34 0C-26 -14 6 -17 24 -8L36 -16Q33 -2 37 12L24 6C6 15 -26 13 -34 0Z" />
    <path className="mc-fish-line" d={scales} /><path className="mc-fish-line" d="M24 -8Q20 0 24 6M-4 -13L2 -22L10 -13M-6 11L0 17L6 12" />
    <path className="mc-fish-mouth" d="M-34 0L-26 -2L-34 3" /><circle className="mc-fish-eye" cx="-24" cy="-5" r="1.8" />
    <path className="mc-spout" d="M-20 -14q-3 -8 0 -14M-20 -14q3 -7 9 -10M-20 -14q-6 -5 -11 -5" />
  </g>;
}

export function JonahScene() {
  const uid = useUid(), land = `mc-jo-land-${uid}`, neat = `mc-jo-neat-${uid}`, sea = `mc-jo-sea-${uid}`;
  const [rx, ry] = G.joRose, [sx, sy] = G.joStorm, [fx, fy] = G.joFish, P = G.joPlaces;
  return <svg className="hf-scene mc-jonah-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs>
      <path id={land} d={G.joLand} />
      <clipPath id={neat}><path d="M24 120H576V322H24Z" /></clipPath>
      <mask id={sea}><path d="M0 0H600V440H0Z" fill="#fff" /><use href={`#${land}`} fill="#000" /></mask>
    </defs>
    <g className="hf-layer-verse">
      <text className="ma-verse mc-call-verse" x="166" y="56" textAnchor="middle">“But Jonah rose up to flee unto Tarshish”</text>
      <text className="ma-verse mc-call-verse" x="436" y="56" textAnchor="middle">“Arise, go to Nineveh, that great city”</text>
      <path className="mc-heading mc-heading-west" d="M292 74H44M52 70L44 74L52 78" /><path className="mc-heading mc-heading-east" d="M308 74H556M548 70L556 74L548 78" />
      <path className="mc-heading-mark" d="M300 69l5 5l-5 5l-5 -5Z" />
      <text className="ma-ref" x="166" y="92" textAnchor="middle">JONAH 1:3 · WEST</text><text className="ma-ref" x="436" y="92" textAnchor="middle">JONAH 1:2 · EAST</text>
    </g>
    <g className="hf-layer-map" clipPath={`url(#${neat})`}>
      <path className="mx-sea" d="M24 120H576V322H24Z" />
      <g mask={`url(#${sea})`}><path className="mz-rhumb" d={rhumbs(rx, ry, 32)} /></g>
      <WaterLines land={land} widths={[8, 4.5]} />
      <use href={`#${land}`} className="mz-land" />
      <path className="mx-graticule" d={`M24 ${G.joGrid.lat30}H576M24 ${G.joGrid.lat35}H576M24 ${G.joGrid.lat40}H576${[G.joGrid.lon0, G.joGrid.lon10, G.joGrid.lon20, G.joGrid.lon30, G.joGrid.lon40].map((x) => `M${x} 120V322`).join("")}`} />
      <path className="mz-river" d={G.joTigris} />
      <g className="mx-region"><text className="mx-sea-name" x="246" y="196" textAnchor="middle">THE GREAT SEA</text><text x="526" y="196" textAnchor="middle">ASSYRIA</text></g>
    </g>
    <g className="hf-layer-rose"><Rose x={rx} y={ry} /></g>
    <g className="hf-layer-route">
      <path className="mc-onward" d={G.joOnward} />
      <path className="mc-flight" pathLength={1} style={jo(0)} d={G.joFlight} />
      <path className="mc-walk" pathLength={1} style={jo(0)} d={G.joWalk} />
      <g className="mc-tempest" style={jo(0)} transform={`translate(${sx} ${sy})`}>
        <path className="mc-swirl" d="M0 0m-3 0a3 3 0 1 1 6 0a6 6 0 1 1 -12 0a9 9 0 1 1 18 0a12 12 0 1 1 -24 0" />
        <path className="mc-bolt" d="M6 -26L1 -16H6L0 -5" />
      </g>
      <g className="mc-fish-wrap" style={jo(0)}><Fish x={fx} y={fy} /></g>
      <g className="mx-stop"><circle className="mx-roundel" cx={P.Joppa[0]} cy={P.Joppa[1]} r="5.5" /><circle className="mx-pin-core" cx={P.Joppa[0]} cy={P.Joppa[1]} r="1.8" />
        <text className="mx-stop-name" x={P.Joppa[0] - 9} y={P.Joppa[1] + 12} textAnchor="end">JOPPA</text></g>
      <g className="mx-town"><circle cx={P["Gath-hepher"][0]} cy={P["Gath-hepher"][1]} r="1.8" /><text x={P["Gath-hepher"][0] + 6} y={P["Gath-hepher"][1] - 3}>GATH-HEPHER</text></g>
      <g className="mx-stop"><circle className="mx-halo mc-nineveh-halo" style={jo(0)} cx={P.Nineveh[0]} cy={P.Nineveh[1]} r="10" /><circle className="mx-roundel" cx={P.Nineveh[0]} cy={P.Nineveh[1]} r="5.5" /><circle className="mx-pin-core" cx={P.Nineveh[0]} cy={P.Nineveh[1]} r="1.8" />
        <text className="mx-stop-name" x={P.Nineveh[0] - 9} y={P.Nineveh[1] + 3} textAnchor="end">NINEVEH</text></g>
      <g className="mx-stop"><circle className="mx-roundel mc-unknown" cx={P.Tarshish[0] + 6} cy={P.Tarshish[1]} r="6" /><text className="mx-num" x={P.Tarshish[0] + 6} y={P.Tarshish[1] + 2.8} textAnchor="middle">?</text>
        <text className="mx-stop-name" x={P.Tarshish[0] + 16} y={P.Tarshish[1] - 1}>TARSHISH<tspan className="mz-stop-ref" x={P.Tarshish[0] + 16} dy="9">FAR WEST · PLACE UNCERTAIN</tspan></text></g>
    </g>
    <g className="mc-flight-ship" style={{ offsetPath: `path("${G.joFlight}")`, ...jo(0) }}><Ship x={0} y={0} s={0.85} flip /></g>
    <g className="mx-furniture">
      <path className="mx-neat" d="M24 120H576V322H24Z" /><path className="mx-neat-outer" d="M20 116H580V326H20Z" />
      <text className="mx-degree" x="28" y={G.joGrid.lat35 - 3}>35°N</text><text className="mx-degree" x="28" y={G.joGrid.lat40 - 3}>40°N</text>
      {[[G.joGrid.lon0, "0°"], [G.joGrid.lon10, "10°E"], [G.joGrid.lon20, "20°E"], [G.joGrid.lon30, "30°E"], [G.joGrid.lon40, "40°E"]].map(([x, t]) => <text key={t} className="mx-degree" x={+x + 3} y="317">{t}</text>)}
      <path className="mx-scalebar" d={`M490 312H${490 + 500 * G.joGrid.km}M490 308V316M${490 + 500 * G.joGrid.km} 308V316`} /><text className="mx-degree" x={496 + 500 * G.joGrid.km} y="315">500 KM</text>
    </g>
    <g className="hf-layer-time">
      <path className="ma-axis" d="M40 342H560M553 338L560 342L553 346" />
      {[{ at: 0, name: "JOPPA", date: "JONAH 1:3", note: "A SHIP TO TARSHISH" }, { at: 0.3, name: "THE TEMPEST", date: "JONAH 1:4", note: "LIKE TO BE BROKEN" },
        { at: 0.45, name: "THE GREAT FISH", date: "JONAH 1:17", note: "THREE DAYS AND NIGHTS" }, { at: 0.78, name: "NINEVEH", date: "JONAH 3:3", note: "THAT GREAT CITY" }]
        .map((t, i) => { const x = 105 + i * 130; return <g key={t.name}>
          <circle className="mx-halo mz-halo" style={{ ...jo(t.at), animationDuration: `${JO_LOOP}s` } as CSSProperties} cx={x} cy={342} r="8" />
          <Dot x={x} y={342} r={3} /><Tag x={x} y={362} name={t.name} date={t.date} note={t.note} />
        </g>; })}
    </g>
    <text className="hf-caption" x="300" y="412" textAnchor="middle">SENT EAST · FLEEING WEST · JONAH 1–3</text>
  </svg>;
}
