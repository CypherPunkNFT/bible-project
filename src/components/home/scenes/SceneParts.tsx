// Drawn parts shared by the homepage drawings (scenes/) and the /mockups proposals, styled by mockups/academic-mockups.css (the ma- classes) so every
// proposal reads in the same hand as The Long Copy; the sea-chart parts (water-lining, compass rose) by mockups/atlas-more-mockups.css.

/** Paper shading laid over every page: darker at two corners, as on the Study page's door cards. */
export function Shade({ id }: { id: string }) {
  return <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    <stop stopColor="currentColor" stopOpacity=".12" /><stop offset=".55" stopColor="currentColor" stopOpacity=".02" /><stop offset="1" stopColor="currentColor" stopOpacity=".15" />
  </linearGradient>;
}

/** A page drawn twice: the shadow leaf offset behind it, then the leaf with its shading. */
export function Leaf({ d, shade, dx = 4, dy = 4 }: { d: string; shade: string; dx?: number; dy?: number }) {
  return <><path className="ma-under" d={d} transform={`translate(${dx} ${dy})`} /><path className="ma-page" d={d} /><path d={d} fill={`url(#${shade})`} /></>;
}

/** A small-caps label: a name, then a line in the block's tint, then an optional muted note. */
export function Tag({ x, y, name, date, note, anchor = "middle" }: { x: number; y: number; name: string; date?: string; note?: string; anchor?: "start" | "middle" | "end" }) {
  return <text className="ma-label" x={x} y={y} textAnchor={anchor}>
    <tspan className="ma-name">{name}</tspan>{date && <tspan className="ma-date" x={x} dy="12.5">{date}</tspan>}{note && <tspan x={x} dy="12">{note}</tspan>}
  </text>;
}

export const Dot = ({ x, y, r = 2.4 }: { x: number; y: number; r?: number }) => <circle className="ma-dot" cx={x} cy={y} r={r} />;

/** Engraved water-lining: the coast stroked wide in the tint, then a little narrower in the sea's colour, from the outside in. */
export function WaterLines({ land, widths }: { land: string; widths: number[] }) {
  return <g className="mz-waterlines">{widths.map((w, i) => <g key={w} style={{ opacity: 0.55 - i * 0.1 }}>
    <use href={`#${land}`} className="mz-wl" strokeWidth={w} /><use href={`#${land}`} className="mz-wl-erase" strokeWidth={w - 1.2} />
  </g>)}</g>;
}

/** A sixteen-point compass rose, each point half dark and half light as engravers drew them. */
export function Rose({ x, y }: { x: number; y: number }) {
  const point = (a: number, len: number, w: number) => {
    const r = (a * Math.PI) / 180, s = Math.sin(r), c = -Math.cos(r), px = -c * w, py = s * w;
    return { left: `M${x} ${y}L${x + s * len} ${y + c * len}L${x + px} ${y + py}Z`, right: `M${x} ${y}L${x + s * len} ${y + c * len}L${x - px} ${y - py}Z` };
  };
  return <g className="mz-rose">
    <circle cx={x} cy={y} r="30" className="mz-rose-ring" /><circle cx={x} cy={y} r="25" className="mz-rose-ring mz-rose-ring-fine" />
    {Array.from({ length: 16 }, (_, i) => { const a = i * 22.5, major = i % 4 === 0, len = major ? 34 : i % 2 === 0 ? 24 : 15, p = point(a, len, major ? 5 : 3.4);
      return <g key={i} className={major ? "mz-rose-major" : "mz-rose-minor"}><path className="mz-rose-dark" d={p.left} /><path className="mz-rose-light" d={p.right} /></g>; })}
    <circle cx={x} cy={y} r="2.2" className="mz-rose-hub" />
    <text x={x} y={y - 38} textAnchor="middle" className="mz-rose-n">N</text>
  </g>;
}
