// The home page's "Scripture & Theology" drawing (owner, 2026-11-29): the Shield of the Trinity, each line backed by
// Scripture. Chosen from the /mockups round, so it shares that round's styles; its text is page text and is translated.
import "../mockups/academic-mockups.css";
import "../mockups/theology-mockups.css";
import { useSyncExternalStore } from "react";
import { useSiteLanguage } from "@/lib/language";
import { onPhrasesLearned, phrase, phraseListVersion } from "@/lib/phrase-memory";
import { SOURCE_LANGUAGE } from "@/lib/site-languages";
import { useUid } from "./scene-kit";
import { Tag } from "./SceneParts";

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
  // The word is drawn in the language's own wording: left to the page translator, "IS" was read as Spanish and
  // Portuguese "Is" (Isaiah) and stayed English there, and back in English it became "ISA" (job 1ee19a69). A word with
  // no phrase in a language is still swapped by the translator.
  const language = useSiteLanguage();
  useSyncExternalStore(onPhrasesLearned, () => phraseListVersion(language)); // drawn again when the language's phrases land
  const own = phrase(word, language);
  const held = own !== null || language === SOURCE_LANGUAGE.code;
  return <g className={outer ? "mt-link mt-link-outer" : "mt-link"}>
    <path className="mt-band" d={`M${x1 + nx} ${y1 + ny}L${x2 + nx} ${y2 + ny}M${x1 - nx} ${y1 - ny}L${x2 - nx} ${y2 - ny}`} />
    <path className="mt-band-core" d={`M${x1} ${y1}L${x2} ${y2}`} />
    <text className="mt-link-word" transform={`translate(${mx} ${my}) rotate(${angle})`} y="2.4" textAnchor="middle" translate={held ? "no" : undefined}>{own ?? word}</text>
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
