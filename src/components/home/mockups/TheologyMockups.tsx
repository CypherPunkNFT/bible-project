// Four proposed drawings for the homepage block "Scripture & Theology": Psalm 119:105 read on the page, understood in
// its word, lived on the path; Romans laid out verse by verse and hinged at its "therefore" (12:1); the Shield of the
// Trinity with the Scriptures behind each line; and a study Bible open at John 1:14 with its references, its note on the
// word and a thumb index of the five subjects. Motion in theology-mockups.css.
import type { CSSProperties } from "react";
import "./academic-mockups.css";
import "./theology-mockups.css";
import { delay, rows, useUid } from "./scene-kit";
import { Dot, Leaf, Shade, Tag } from "./SceneParts";

/* ---------- Lamp and Path: Psalm 119:105, read, understood, lived ---------- */

const LINE = 214;
/** The travelling light (14s from x 36 to 564) reaches each part of the thread in turn, as in The Long Copy. */
const reach = (x: number) => delay(((x - 36) / 528) * 14 - 0.7 - 14);
const STEPS = Array.from({ length: 10 }, (_, i) => { const t = i / 9;
  return { x: 480 - Math.sin(t * 3) * 7 + (i % 2 ? 5 : -5) * (1 - t * 0.7), y: 276 - t * 118, s: 1 - t * 0.68, left: i % 2 === 0 }; });
const WAY = "M414 286C440 258 446 232 462 206S470 168 474 152H482C486 168 490 190 496 206S522 258 546 286Z";

export function LampScene() {
  const uid = useUid(), shade = `mt-shade-${uid}`, glow = `mt-glow-${uid}`, dark = `mt-dark-${uid}`;
  const book = "M50 166Q86 158 123 166Q160 158 196 166V278Q160 270 123 278Q86 270 50 278Z";
  return <svg className="hf-scene mt-lamp-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs>
      <Shade id={shade} />
      <radialGradient id={glow}><stop stopColor="currentColor" stopOpacity=".34" /><stop offset=".45" stopColor="currentColor" stopOpacity=".12" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></radialGradient>
      <linearGradient id={dark} x1="0" y1="1" x2="0" y2="0"><stop offset=".35" stopColor="var(--ink)" stopOpacity="0" /><stop offset="1" stopColor="var(--ink)" stopOpacity=".16" /></linearGradient>
    </defs>
    <ellipse className="hf-orbit" cx="300" cy="216" rx="286" ry="96" />
    <g className="hf-layer-verse">
      <text className="ma-verse" x="300" y="72" textAnchor="middle">“Thy word is a lamp unto my feet, and a light unto my path.”</text>
      <text className="ma-ref" x="300" y="94" textAnchor="middle">PSALM 119:105</text>
    </g>
    <path className="ma-thread" d={`M36 ${LINE}H564`} />
    <g className="hf-layer-parts">
      <g className="mt-part">
        <Leaf d={book} shade={shade} dx={2} dy={4} /><path className="ma-gutter" d="M123 166V278" />
        <path className="ma-ink ma-print" d={rows(58, 178, 56, 16, 6)} />
        <path className="ma-ink ma-print" d={rows(131, 176, 56, 2, 6)} />
        <text className="mt-hebrew-head" x="152" y="201" textAnchor="end">נ</text><text className="mt-stanza" x="157" y="200">NUN</text>
        <path className="ma-ink ma-print" d={rows(131, 220, 56, 9, 6)} />
        <path className="mt-line" d={`M131 ${LINE}h56`} /><path className="ma-hi" style={reach(160)} d={`M131 ${LINE}h56`} />
        <g className="hf-ribbon"><path d="M164 162h7v34l-3.5 -4l-3.5 4Z" /></g>
      </g>
      <g className="mt-part">
        <circle className="mt-glow" cx="352" cy="160" r="48" fill={`url(#${glow})`} />
        <path className="ma-under" d="M242 194H366V284H242Z" transform="translate(4 4)" /><path className="ma-page" d="M242 194H366V284H242Z" /><path d="M242 194H366V284H242Z" fill={`url(#${shade})`} />
        <path className="mt-card-rule" d="M242 204H366M252 248H356" />
        <text className="mt-hebrew" x="304" y={LINE + 9} textAnchor="middle">נֵר</text>
        <path className="ma-hi" style={reach(300)} d={`M282 ${LINE + 15}h44`} />
        <text className="ma-label" x="304" y="262" textAnchor="middle"><tspan className="ma-name">NĒR · “LAMP”</tspan><tspan className="ma-date" x="304" dy="12">HEBREW 5216</tspan></text>
        <g className="mt-lamp">
          <path className="mt-clay" d="M272 188Q266 168 300 167Q324 167 331 177L349 172Q357 175 351 182L333 186Q328 188 318 188Z" />
          <ellipse className="mt-fill-hole" cx="298" cy="171" rx="5" ry="1.8" /><path className="mt-clay-line" d="M282 181q4 -4 8 0M296 182q4 -4 8 0M310 181q4 -4 8 0M276 188H326" />
          <path className="hs-flame" d="M352 173Q345 162 353 150Q359 162 352 173Z" />
        </g>
      </g>
      <g className="mt-part">
        <path className="mt-horizon" d="M404 152Q430 142 456 150T512 146T556 152" />
        <path className="mt-way" d={WAY} /><path d={WAY} fill={`url(#${dark})`} />
        <path className="mt-way-edge" d="M414 286C440 258 446 232 462 206S470 168 474 152M546 286C522 258 508 232 496 206S486 168 482 152" />
        <ellipse className="mt-pool" cx="480" cy="266" rx="64" ry="26" fill={`url(#${glow})`} />
        {STEPS.map((p, i) => <g key={i} className="mt-step" transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${p.s.toFixed(2)}) rotate(${p.left ? -8 : 8})`}>
          <g style={delay(i * 0.55 - 8)}><ellipse cx="0" cy="0" rx="3.4" ry="5.6" /><ellipse cx="0" cy="-8.4" rx="2.3" ry="1.6" /></g>
        </g>)}
      </g>
    </g>
    <circle className="ma-traveller" cx="0" cy={LINE} r="3.2" />
    <g className="hf-layer-time">
      <path className="ma-axis" d="M36 306H560M553 302L560 306L553 310" />
      {[{ x: 123, name: "READ IT", date: "PSALM 119:105", note: "THE NUN STANZA" }, { x: 304, name: "UNDERSTAND IT", date: "THE WORD “LAMP”", note: "PROV 6:23 · 2 PET 1:19" }, { x: 478, name: "LIVE IT", date: "UNTO MY FEET", note: "ONE STEP AT A TIME" }]
        .map((t) => <g key={t.name}><path className="ma-leader" d={`M${t.x} 290V302`} /><Dot x={t.x} y={306} r={3} /><Tag {...t} y={328} /></g>)}
    </g>
    <text className="hf-caption" x="300" y="404" textAnchor="middle">READ IT · UNDERSTAND IT · LIVE IT</text>
  </svg>;
}

/* ---------- The Therefore: Romans verse by verse, hinged at 12:1 ---------- */

const ROMANS = [32, 29, 31, 25, 21, 23, 25, 39, 33, 21, 36, 21, 14, 23, 33, 27];
const COL = (c: number) => 48 + c * 30 + (c >= 11 ? 22 : 0);
const TOP = 140;
const GAP = 3.55;
/** The verses the outline hangs on, each with the tag that names its part; `low` tags sit on the second row. */
const KEYS = [
  { c: 2, v: 23, x: COL(1) + 12, name: "SIN", date: "3:23", note: "ALL HAVE SINNED" },
  { c: 4, v: 1, x: COL(3) + 27, name: "GRACE", date: "5:1", note: "JUSTIFIED BY FAITH", low: true },
  { c: 7, v: 1, x: COL(6) + 12, name: "NEW LIFE", date: "8:1", note: "NO CONDEMNATION" },
  { c: 10, v: 33, x: COL(9) + 12, name: "ISRAEL", date: "11:33", note: "O THE DEPTH", low: true },
  { c: 11, v: 1, x: COL(13) + 12, name: "THEREFORE", date: "12:1", note: "A LIVING SACRIFICE" },
];
const sweep = (x: number) => delay(((x - 40) / 520) * 14 - 14);

export function ThereforeScene() {
  const hinge = COL(11) - 14;
  return <svg className="hf-scene mt-therefore-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <g className="hf-layer-verse">
      <text className="ma-verse" x="300" y="60" textAnchor="middle">“I beseech you <tspan className="mt-word">therefore</tspan>, brethren, by the mercies of God”</text>
      <text className="ma-ref" x="300" y="80" textAnchor="middle">ROMANS 12:1</text>
    </g>
    <g className="mt-half mt-half-done">
      <path className="mt-bracket" d={`M${COL(0)} 116V110H${COL(10) + 24}V116`} />
      <text className="ma-label" x={(COL(0) + COL(10) + 24) / 2} y="104" textAnchor="middle"><tspan className="ma-name">WHAT GOD HAS DONE</tspan><tspan className="ma-date"> · CHAPTERS 1–11</tspan></text>
      {ROMANS.slice(0, 11).map((n, c) => <g key={c}>
        <text className="mt-chapter" x={COL(c) + 12} y="131" textAnchor="middle">{c + 1}</text>
        <path className="mt-verses" d={rows(COL(c), TOP, 24, n, GAP)} />
      </g>)}
    </g>
    <g className="mt-half mt-half-live">
      <path className="mt-bracket" d={`M${COL(11)} 116V110H${COL(15) + 24}V116`} />
      <text className="ma-label" x={(COL(11) + COL(15) + 24) / 2} y="104" textAnchor="middle"><tspan className="ma-name">HOW THEN TO LIVE</tspan><tspan className="ma-date"> · 12–16</tspan></text>
      {ROMANS.slice(11).map((n, k) => { const c = k + 11; return <g key={c}>
        <text className="mt-chapter" x={COL(c) + 12} y="131" textAnchor="middle">{c + 1}</text>
        <path className="mt-verses mt-verses-live" d={rows(COL(c), TOP, 24, n, GAP)} />
      </g>; })}
    </g>
    <g className="mt-hinge"><path className="mt-hinge-line" d={`M${hinge} 100V286`} /><path className="mt-hinge-mark" d={`M${hinge} ${TOP - 4}l4 4l-4 4l-4 -4Z`} /></g>
    <rect className="mt-reader" x="38" y={TOP - 6} width="12" height="148" rx="6" />
    <g className="hf-layer-keys">
      {KEYS.map((k) => { const y = TOP + (k.v - 1) * GAP, ty = k.low ? 352 : 322;
        return <g key={k.name}>
          <path className="mt-key" style={sweep(COL(k.c))} d={`M${COL(k.c) - 3} ${y}h30`} /><Dot x={COL(k.c) - 5} y={y} r={1.9} />
          <path className="ma-leader" d={`M${k.x} ${k.low ? 312 : 290}V${ty - 14}`} />
          {!k.low && <Dot x={k.x} y={300} r={3} />}
          <Tag x={k.x} y={ty} name={k.name} date={k.date} note={k.note} />
        </g>; })}
      <path className="ma-axis" d="M40 300H560" />
      {KEYS.filter((k) => k.low).map((k) => <Dot key={k.name} x={k.x} y={300} r={3} />)}
    </g>
    <text className="hf-caption" x="300" y="404" textAnchor="middle">ROMANS · 433 VERSES · ONE “THEREFORE”</text>
  </svg>;
}

/* ---------- The Shield: one God in three persons, each line backed by Scripture ---------- */

const F = [194, 126], S = [406, 126], H = [300, 290], GOD = [300, 182];
/** A link between two nodes, trimmed back to their rims, drawn as a band with its word at the middle. */
function Link({ a, b, ra, rb, word, outer }: { a: number[]; b: number[]; ra: number; rb: number; word: string; outer?: boolean }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
  const x1 = a[0] + ux * ra, y1 = a[1] + uy * ra, x2 = b[0] - ux * rb, y2 = b[1] - uy * rb, nx = -uy * 5, ny = ux * 5;
  let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (angle > 90) angle -= 180;
  if (angle < -90) angle += 180;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return <g className={outer ? "mt-link mt-link-outer" : "mt-link"}>
    <path className="mt-band" d={`M${x1 + nx} ${y1 + ny}L${x2 + nx} ${y2 + ny}M${x1 - nx} ${y1 - ny}L${x2 - nx} ${y2 - ny}`} />
    <path className="mt-band-core" d={`M${x1} ${y1}L${x2} ${y2}`} />
    <text className="mt-link-word" transform={`translate(${mx} ${my}) rotate(${angle})`} y="2.4" textAnchor="middle">{word}</text>
  </g>;
}

function Person({ at: [x, y], r, name, latin, sub }: { at: number[]; r: number; name: string; latin: string; sub?: string }) {
  return <g className="mt-person">
    <circle className="mt-node-ring" cx={x} cy={y} r={r + 4} /><circle className="mt-node" cx={x} cy={y} r={r} />
    <text className="mt-node-name" x={x} y={y + (sub ? -3 : 1)} textAnchor="middle">{name}</text>
    <text className="mt-node-latin" x={x} y={y + (sub ? 9 : 13)} textAnchor="middle">{latin}</text>
    {sub && <text className="mt-node-latin" x={x} y={y + 17} textAnchor="middle">{sub}</text>}
  </g>;
}

export function ShieldScene() {
  const uid = useUid(), or = `mt-or-${uid}`, field = `mt-field-${uid}`, motto = `mt-motto-${uid}`;
  const shield = "M134 70H466V158C466 262 384 330 300 362C216 330 134 262 134 158Z";
  return <svg className="hf-scene mt-shield-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs>
      <pattern id={or} width="7" height="7" patternUnits="userSpaceOnUse"><circle className="mt-or-dot" cx="3.5" cy="3.5" r=".8" /><circle className="mt-or-dot" cx="0" cy="0" r=".8" /><circle className="mt-or-dot" cx="7" cy="7" r=".8" /></pattern>
      <clipPath id={field}><path d={shield} /></clipPath>
      <path id={motto} d="M150 384Q300 398 450 384" />
    </defs>
    <ellipse className="hf-orbit" cx="300" cy="206" rx="270" ry="160" />
    <text className="ma-ref" x="300" y="52" textAnchor="middle">SCUTUM FIDEI · THE SHIELD OF THE TRINITY</text>
    <g className="hf-layer-shield">
      <path className="mt-shield" d={shield} /><path className="mt-or" d={shield} fill={`url(#${or})`} clipPath={`url(#${field})`} />
      <path className="mt-shield-inner" d="M142 78H458V158C458 256 380 320 300 352C220 320 142 256 142 158Z" />
    </g>
    <g className="hf-layer-links">
      <Link a={F} b={S} ra={36} rb={36} word="IS NOT" outer /><Link a={S} b={H} ra={36} rb={36} word="IS NOT" outer /><Link a={H} b={F} ra={36} rb={36} word="IS NOT" outer />
      <Link a={F} b={GOD} ra={36} rb={40} word="IS" /><Link a={S} b={GOD} ra={36} rb={40} word="IS" /><Link a={H} b={GOD} ra={36} rb={40} word="IS" />
    </g>
    <g className="hf-layer-nodes">
      <Person at={F} r={30} name="Father" latin="PATER" /><Person at={S} r={30} name="Son" latin="FILIUS" />
      <Person at={H} r={30} name="Spirit" latin="SPIRITUS" sub="SANCTUS" />
      <g className="mt-god"><Person at={GOD} r={34} name="God" latin="DEUS" /></g>
    </g>
    <g className="hf-layer-notes">
      <path className="ma-leader" d="M158 112L140 104H128" /><Tag x={124} y={100} anchor="end" name="THE FATHER" date="1 COR 8:6" note="ONE GOD, THE FATHER" />
      <path className="ma-leader" d="M442 112L460 104H472" /><Tag x={476} y={100} anchor="start" name="THE SON" date="JOHN 1:1" note="THE WORD WAS GOD" />
      <path className="ma-leader" d="M336 300L380 316H394" /><Tag x={398} y={312} anchor="start" name="THE HOLY SPIRIT" date="ACTS 5:3–4" note="LIED UNTO GOD" />
      <path className="ma-leader" d="M266 196L178 240H128" /><Tag x={124} y={236} anchor="end" name="ONE GOD" date="DEUTERONOMY 6:4" note="THE LORD IS ONE" />
    </g>
    <g className="hf-layer-motto">
      <path className="mt-ribbon-end" d="M118 372H146V396H118L126 384Z" /><path className="mt-ribbon-end" d="M482 372H454V396H482L474 384Z" />
      <path className="mt-ribbon" d="M140 368Q300 382 460 368V392Q300 406 140 392Z" />
      <text className="mt-motto" textAnchor="middle"><textPath href={`#${motto}`} startOffset="50%">in the name of the Father, and of the Son, and of the Holy Ghost</textPath></text>
    </g>
  </svg>;
}

/* ---------- The Study Page: John 1:14 with its references, its note on the word and a thumb index ---------- */

const SUBJECTS = ["THE BOOKS", "JESUS CHRIST", "GOD & FAITH", "CHRISTIAN LIFE", "PEOPLE"];

export function StudyPageScene() {
  const uid = useUid(), shade = `mt-page-${uid}`;
  const spread = "M150 112Q225 102 300 112Q375 102 450 112V298Q375 288 300 298Q225 288 150 298Z";
  return <svg className="hf-scene mt-study-scene" viewBox="0 20 600 400" fill="none" aria-hidden="true">
    <defs><Shade id={shade} /></defs>
    <ellipse className="hf-orbit" cx="300" cy="206" rx="280" ry="118" />
    <g className="hf-layer-verse">
      <text className="ma-verse" x="300" y="58" textAnchor="middle">“And the Word was made flesh, and dwelt among us”</text>
      <text className="ma-ref" x="300" y="78" textAnchor="middle">JOHN 1:14</text>
    </g>
    <g className="hf-layer-tabs">
      {SUBJECTS.map((s, i) => { const y = 128 + i * 32; return <g key={s} className="mt-tab" style={{ "--i": i } as CSSProperties}>
        <path className="mt-tab-shape" style={{ opacity: 0.95 - i * 0.12 }} d={`M444 ${y}H456Q462 ${y} 462 ${y + 6}V${y + 16}Q462 ${y + 22} 456 ${y + 22}H444Z`} />
        <path className="ma-leader" d={`M465 ${y + 11}H478`} />
        <text className="ma-label mt-tab-label" style={delay(i * 1.2 - 6)} x="482" y={y + 14}><tspan className="ma-name">{s}</tspan></text>
      </g>; })}
    </g>
    <g className="hf-layer-book">
      <Leaf d={spread} shade={shade} dx={3} dy={5} /><path className="ma-gutter" d="M300 107V298" />
      <text className="mt-running" x="225" y="122" textAnchor="middle">JOHN 1</text><text className="mt-running" x="375" y="122" textAnchor="middle">JOHN 1</text>
      <path className="mt-heading" d="M162 132h40" />
      <text className="mt-dropcap" x="160" y="158">1</text>
      <path className="ma-ink ma-print" d={rows(176, 141, 34, 3, 5.6) + rows(162, 158, 48, 23, 5.6)} />
      <path className="mt-refs" d={rows(216, 136, 12, 30, 5.4)} />
      <path className="ma-ink ma-print" d={rows(236, 136, 54, 28, 5.6)} />
      <path className="mt-line" d="M236 214h54" /><path className="mt-verse-hi" d="M236 214h54" />
      <path className="mt-ref-hi" d="M216 214h12" />
      <path className="ma-ink ma-print" d={rows(310, 136, 54, 18, 5.6) + rows(374, 136, 52, 18, 5.6)} />
      <path className="ma-rule" d="M310 240H426" /><text className="mt-running" x="312" y="236">NOTES</text>
      <path className="ma-ink ma-fine" d={rows(310, 248, 54, 8, 4.6) + rows(374, 248, 52, 8, 4.6)} />
      <path className="mt-note-hi" d="M310 252.6h54" />
      <g className="hf-ribbon"><path d="M392 106h7v52l-3.5 -4.5l-3.5 4.5Z" /></g>
    </g>
    <circle className="mt-runner" r="2.8" style={{ offsetPath: 'path("M290 214C300 214 300 252.6 310 252.6")' }} />
    <g className="hf-layer-notes">
      <path className="ma-leader" d="M234 214L180 180H140" /><Dot x={234} y={214} r={1.8} />
      <Tag x={136} y={176} anchor="end" name="THE TEXT" date="JOHN 1:14" note="READ IT" />
      <path className="ma-leader" d="M216 222L180 262H140" /><Dot x={216} y={221} r={1.8} />
      <Tag x={136} y={258} anchor="end" name="CROSS-REFERENCES" date="GAL 4:4 · PHIL 2:7" note="HEB 2:14" />
      <path className="ma-leader" d="M337 256V318" /><Dot x={337} y={256} r={1.8} />
      <text className="ma-label" x="337" y="332" textAnchor="middle"><tspan className="ma-name">THE WORD</tspan><tspan className="mt-greek" x="337" dy="15">ἐσκήνωσεν, “dwelt”</tspan><tspan x="337" dy="13">PITCHED HIS TENT</tspan></text>
      <path className="ma-leader" d="M226 296V318" />
      <Tag x={226} y={332} name="THE TEACHING" date="THE INCARNATION" note="UNDERSTAND IT" />
      <text className="ma-label mt-tabs-head" x="482" y="114"><tspan className="ma-date">FIVE SUBJECTS</tspan></text>
    </g>
    <text className="hf-caption" x="300" y="404" textAnchor="middle">BEGIN WITH THE PASSAGE · FOLLOW IT THROUGH SCRIPTURE</text>
  </svg>;
}
