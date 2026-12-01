import { BibleName, Verse } from "@/components/Verse";
import { TopicsArtwork } from "@/pages/topics/TopicsArtwork";
import { PlacesArtwork } from "@/pages/places/PlacesArtwork";

/** Five distinct miniature compositions for the opening collection cards. */
export function CollectionArtwork({ kind }: { kind: string }) {
  if (kind === "Atlas") return <PlacesArtwork kind="atlas" />;
  if (kind === "Study") return <PlacesArtwork kind="gospels" />;
  if (kind === "Topics") return <svg viewBox="0 0 480 185" fill="none" aria-hidden="true">
    <ellipse cx="240" cy="94" rx="162" ry="62" stroke="currentColor" opacity=".3" /><path d="M85 50Q240 160 394 50M85 137Q240 25 394 137" stroke="currentColor" opacity=".4" />
    {([[103, 48, "GRACE"], [377, 48, "FAITH"], [103, 140, "PRAYER"], [377, 140, "HOPE"]] as const).map(([x, y, label]) => <g key={label}><rect x={x - 45} y={y - 14} width="90" height="28" rx="5" fill="var(--surface)" stroke="currentColor" strokeOpacity=".6" /><text x={x} y={y + 4} textAnchor="middle" fontSize="10" letterSpacing="1.4" fill="currentColor">{label}</text></g>)}
    <circle cx="240" cy="94" r="35" fill="var(--surface)" stroke="currentColor" /><circle cx="240" cy="94" r="28" stroke="currentColor" opacity=".25" /><path d="M222 105V81Q231 77 240 82Q249 77 258 81V105Q249 101 240 106Q231 101 222 105ZM240 83V105" stroke="currentColor" strokeWidth="1.5" />
  </svg>;
  if (kind === "Resources") return <svg viewBox="0 0 480 185" fill="none" aria-hidden="true">
    <ellipse cx="240" cy="94" rx="162" ry="62" stroke="currentColor" opacity=".25" />
    <path d="M240 112C214 92 206 74 220 64C230 57 240 64 240 72C240 64 250 57 260 64C274 74 266 92 240 112Z" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="1.4" />
    <path d="M150 100Q146 88 156 87Q166 89 172 112Q190 138 240 140Q290 138 308 112Q314 89 324 87Q334 88 330 100Q322 132 290 148Q240 160 190 148Q158 132 150 100Z" fill="var(--surface)" stroke="currentColor" strokeWidth="1.4" />
    <path d="M172 112Q200 128 240 128Q280 128 308 112" stroke="currentColor" opacity=".4" />
    {[[78, 94], [240, 32], [402, 94]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="8" fill="var(--surface)" stroke="currentColor" /><circle cx={x} cy={y} r="2.5" fill="currentColor" /></g>)}
    <text x="240" y="178" fontSize="9" letterSpacing="1.5" fill="currentColor" textAnchor="middle">LEARN · GATHER · HELP</text>
  </svg>;
  if (kind === "Apologetics") return <svg viewBox="0 0 480 185" fill="none" aria-hidden="true">
    <circle cx="240" cy="94" r="65" stroke="currentColor" opacity=".35" /><circle cx="240" cy="94" r="44" stroke="currentColor" strokeDasharray="2 5" opacity=".5" /><ellipse cx="240" cy="94" rx="152" ry="44" transform="rotate(-16 240 94)" stroke="currentColor" opacity=".5" />
    <path d="M240 20V48M119 130L200 107M356 130L280 107" stroke="currentColor" opacity=".4" /><path d="M226 78H254M240 66V110" stroke="currentColor" strokeWidth="2" />
    {[[240, 20], [113, 131], [363, 131]].map(([x,y]) => <g key={x}><circle cx={x} cy={y} r="9" fill="var(--surface)" stroke="currentColor" /><circle cx={x} cy={y} r="3" fill="currentColor" /></g>)}
    <text x="82" y="163" fontSize="9" letterSpacing="1.5" fill="currentColor">REASON</text><text x="334" y="163" fontSize="9" letterSpacing="1.5" fill="currentColor">WITNESS</text>
  </svg>;
  return <svg viewBox="0 0 480 185" fill="none" aria-hidden="true">
    <path d="M83 41Q161 19 240 45Q319 19 397 41V149Q318 127 240 151Q161 127 83 149Z" fill="currentColor" fillOpacity=".07" stroke="currentColor" strokeWidth="1.6" /><path d="M74 52V158Q157 138 240 160Q323 138 406 158V52M240 46V150" stroke="currentColor" opacity=".55" />
    {[0,1,2,3,4].map((i) => <g key={i} stroke="currentColor" opacity={.65-i*.08}><path d={`M105 ${64+i*15}Q158 ${50+i*15} 218 ${68+i*15}`} /><path d={`M262 ${68+i*15}Q317 ${50+i*15} 375 ${64+i*15}`} /></g>)}
    <path d="M341 32V104L352 94 363 103V33" fill="currentColor" opacity=".75" />
  </svg>;
}

export function HomeArtwork({ kind }: { kind: string }) {
  if (kind === "cities" || kind === "journeys" || kind === "gospels" || kind === "atlas") return <PlacesArtwork kind={kind} />;
  if (kind === "connections") return <svg viewBox="0 0 480 185" fill="none" aria-hidden="true"><path d="M30 154H450" stroke="currentColor" strokeWidth="3" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M30 150Q${90 + i * 16} ${126 - i * 18} ${114 + i * 40} 150`} stroke="currentColor" strokeWidth="1.5" opacity={.28 + i * .08} />)}<circle cx="30" cy="151" r="4" fill="currentColor" /></svg>;
  if (kind === "structure") return <svg viewBox="0 0 480 185" aria-hidden="true">{Array.from({ length: 66 }, (_, i) => <rect key={i} x={31 + i % 22 * 19} y={55 + Math.floor(i / 22) * 26} width="14" height="19" rx="3" fill="currentColor" opacity={.25 + (i * 13 % 11) / 16} />)}</svg>;
  if (kind === "miracles") return <MiraclesArt />;
  if (kind === "people") return <PeopleArt />;
  if (kind === "letters") return <LettersArt />;
  if (kind === "versions") return <VersionsArt />;
  return <TopicsArtwork kind={kind} />;
}

/** An illustrated book, with the actual opening of John in the KJV. */
export function OpenBible() {
  return <div className="home-open-bible" aria-hidden="true">
    <div className="home-book-left"><small>THE GOSPEL ACCORDING TO</small><b>John</b><span>1</span><p><Verse id={43001001} /></p><i /><i /><i /><small className="home-book-ref">JOHN 1:1 · <span style={{ textTransform: "uppercase" }}><BibleName /></span></small></div>
    <div className="home-book-right"><span className="home-ribbon" /><small>THE WORD MADE FLESH</small><i /><i /><i /><i /><i /><i /><i /><i /><i /><div className="home-book-seal">α <span>✦</span> ω</div></div>
  </div>;
}

export function QuestionOrbit() {
  return <svg className="home-question-orbit" viewBox="0 0 540 360" fill="none" aria-hidden="true">
    <circle cx="270" cy="180" r="142" stroke="currentColor" opacity=".3" /><circle cx="270" cy="180" r="108" stroke="currentColor" strokeDasharray="2 7" opacity=".5" /><ellipse cx="270" cy="180" rx="226" ry="66" transform="rotate(-24 270 180)" stroke="currentColor" opacity=".2" />
    <path d="M270 41V104M137 263L206 220M402 263L334 220" stroke="currentColor" opacity=".5" />
    {([[270, 38, "SCRIPTURE"], [131, 270, "REASON"], [408, 270, "WITNESS"]] as const).map(([x, y, label]) => <g key={label}><circle cx={x} cy={y} r="5" fill="currentColor" /><text x={x} y={y + (label === "SCRIPTURE" ? -18 : 27)} textAnchor="middle" fill="currentColor" fontSize="10" letterSpacing="2">{label}</text></g>)}
    <text x="270" y="162" textAnchor="middle" fill="currentColor" fontSize="26">✦</text><text x="270" y="196" textAnchor="middle" fill="var(--ink)" fontFamily="Literata, Georgia, serif" fontSize="26">Faith seeking</text><text x="270" y="231" textAnchor="middle" fill="var(--ink)" fontFamily="Literata, Georgia, serif" fontSize="26">understanding.</text>
  </svg>;
}

/* ---- The second row of Study cards (owner, 2026-11-30), drawn like the first: line work in the card's colour, 480 x 185 ---- */

/** Five loaves and two fishes (John 6:9), with a few rays over them. */
function MiraclesArt() {
  const fish = "M-28 0C-17 -13 9 -13 19 0L31 -10V10L19 0C9 13 -17 13 -28 0Z";
  return <svg viewBox="0 0 480 185" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeLinecap="round" opacity=".45">{[-60, -30, 0, 30, 60].map((a) => { const r = (a * Math.PI) / 180;
      return <path key={a} d={`M${240 + Math.sin(r) * 40} ${40 - Math.cos(r) * 12}L${240 + Math.sin(r) * 58} ${40 - Math.cos(r) * 26}`} />; })}</g>
    {[128, 184, 240, 296, 352].map((x, i) => { const y = i % 2 ? 80 : 72; return <g key={x} stroke="currentColor" strokeWidth="1.3"><ellipse cx={x} cy={y} rx="26" ry="15" fill="color-mix(in srgb, currentColor 14%, transparent)" />
      <path d={`M${x - 13} ${y - 4}q5 -6 10 0M${x + 3} ${y - 4}q5 -6 10 0`} opacity=".6" /></g>; })}
    {[[196, 136], [284, 136]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y}) scale(${i ? -1.35 : 1.35} 1.35)`} stroke="currentColor">
      <path d={fish} fill="color-mix(in srgb, currentColor 10%, transparent)" /><path d="M-6 -7q4 7 0 14M2 -8q4 8 0 16" opacity=".5" /><circle cx="-19" cy="-2" r="1.6" fill="currentColor" /></g>)}
  </svg>;
}

/** Three generations of one family, joined as genealogies are drawn. */
function PeopleArt() {
  const nodes = [[240, 44], [160, 96], [320, 96], [110, 148], [200, 148], [280, 148], [370, 148]];
  return <svg viewBox="0 0 480 185" fill="none" aria-hidden="true">
    <path d="M240 56V72H160V84M240 72H320V84M160 108V124H110V136M160 124H200V136M320 108V124H280V136M320 124H370V136" stroke="currentColor" opacity=".6" />
    {nodes.map(([x, y], i) => <g key={i} stroke="currentColor"><circle cx={x} cy={y} r="12" fill="var(--surface)" />
      <circle cx={x} cy={y - 3.5} r="3.2" fill="currentColor" stroke="none" opacity=".8" /><path d={`M${x - 6} ${y + 7}q6 -8 12 0`} opacity=".8" /></g>)}
    {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={52 + i * 31.3} cy="176" r="1.6" fill="currentColor" opacity=".35" />)}
  </svg>;
}

/** A letter written, folded and sealed, two more beneath it. */
function LettersArt() {
  const sheet = (x: number, y: number, a: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a})`} stroke="currentColor">
    <rect x="-62" y="-46" width="124" height="92" rx="3" fill="var(--surface)" />
    <path d={Array.from({ length: 7 }, (_, r) => `M-48 ${-30 + r * 10}h${r === 6 ? 52 : 96 - (r % 3) * 9}`).join("")} opacity=".45" />
  </g>;
  return <svg viewBox="0 0 480 185" fill="none" aria-hidden="true">
    {sheet(196, 98, -8, 0)}{sheet(284, 92, 7, 1)}{sheet(240, 96, -1, 2)}
    <circle cx="286" cy="128" r="11" fill="currentColor" opacity=".85" /><circle cx="286" cy="128" r="6.5" stroke="var(--surface)" opacity=".7" />
  </svg>;
}

/** The first letter of five scripts on one line: Hebrew, Greek, Latin, Cyrillic and Chinese. */
function VersionsArt() {
  const letters = ["א", "Α", "A", "Я", "道"];
  return <svg viewBox="0 0 480 185" fill="none" aria-hidden="true">
    <path d="M50 128H430" stroke="currentColor" opacity=".5" /><path d="M423 124L430 128L423 132" stroke="currentColor" opacity=".5" />
    {letters.map((ch, i) => { const x = 80 + i * 80; return <g key={ch}>
      <circle cx={x} cy="128" r="4" fill="var(--surface)" stroke="currentColor" />
      <rect x={x - 26} y="52" width="52" height="56" rx="6" stroke="currentColor" opacity=".35" />
      <text x={x} y="93" textAnchor="middle" fill="currentColor" fontFamily="Literata, Georgia, serif" fontSize="34">{ch}</text>
    </g>; })}
  </svg>;
}
