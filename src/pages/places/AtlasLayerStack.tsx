// The Atlas home's header picture (owner 2026-10-07, from the Meridian direction): three map layers tilted in 3D and
// floating apart (a latitude/longitude grid, the real coastline, and Paul's first journey drawing itself on top).
// The coastline is the site's own Natural Earth outline (src/data/atlas-map.json) in the same projection.
import type { CSSProperties } from "react";
import map from "@/data/atlas-map.json";
import { projectPlace } from "@/components/atlas/projection";
import type { Place } from "@/lib/types";
import { FIRST_JOURNEY, STACK_BOUNDS } from "./layer-stack-data";

const project = (lon: number, lat: number) => projectPlace({ lon, lat } as Place);
const [W, S, E, N] = STACK_BOUNDS;
const [x0, y0] = project(W, N);
const [x1, y1] = project(E, S);
const VIEW = `${x0.toFixed(1)} ${y0.toFixed(1)} ${(x1 - x0).toFixed(1)} ${(y1 - y0).toFixed(1)}`;

const GRID = (() => {
  let d = "";
  for (let lon = Math.ceil(W); lon <= E; lon++) { const [x] = project(lon, 0); d += `M${x.toFixed(1)} ${y0.toFixed(1)}V${y1.toFixed(1)}`; }
  for (let lat = Math.ceil(S); lat <= N; lat++) { const [, y] = project(0, lat); d += `M${x0.toFixed(1)} ${y.toFixed(1)}H${x1.toFixed(1)}`; }
  return d;
})();
const ROUTE_POINTS = FIRST_JOURNEY.map(([lon, lat]) => project(lon, lat));
const ROUTE = `M${ROUTE_POINTS.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;
// All marks share a ten-second cycle: draw immediately for eight seconds, fading on the final stretch.
const DRAW_SECONDS = 8;
const CYCLE_SECONDS = 10;
const HEAD_START = 0.01; // A short visible stroke on the very first painted frame.

const LENGTHS = ROUTE_POINTS.reduce<number[]>((acc, p, i) => [...acc, i ? acc[i - 1] + Math.hypot(p[0] - ROUTE_POINTS[i - 1][0], p[1] - ROUTE_POINTS[i - 1][1]) : 0], []);
const TOTAL = LENGTHS.at(-1) || 1;
/** Keep each stop at its first arrival, including the shared departure/return point. */
const DOTS = [...new Map(ROUTE_POINTS.map((p, i) => [p.join(","), { x: p[0], y: p[1], arrival: DRAW_SECONDS / CYCLE_SECONDS * Math.max(0, (LENGTHS[i] / TOTAL - HEAD_START) / (1 - HEAD_START)) * 100, end: i === 0 || i === ROUTE_POINTS.length - 1 }] as const).reverse()).values()].reverse();

const plane = (className: string, children: React.ReactNode) => <svg className={`atlas-plane ${className}`} viewBox={VIEW} preserveAspectRatio="xMidYMid slice" aria-hidden>{children}</svg>;

export function AtlasLayerStack() {
  return <div className="atlas-iso" aria-hidden>
    <style>{DOTS.map(({ arrival }, i) => `@keyframes atlas-stop-${i} {
      0%, ${arrival.toFixed(3)}% { opacity: 0; scale: 0; }
      ${Math.min(arrival + 3, 100).toFixed(3)}%, 100% { opacity: 1; scale: 1; }
    }`).join("\n")}</style>
    <div className="atlas-stack">
      {plane("atlas-plane-grid", <path className="atlas-plane-graticule" d={GRID} />)}
      {plane("atlas-plane-land", <path className="atlas-plane-coast" d={map.land} />)}
      {plane("atlas-plane-route", <g className="atlas-route-cycle" style={{ animationDuration: `${CYCLE_SECONDS}s` }}>
        <path className="atlas-plane-path" pathLength={1} d={ROUTE} style={{ "--atlas-route-start": 1 - HEAD_START, animationDuration: `${CYCLE_SECONDS}s` } as CSSProperties} />
        <g className="atlas-plane-dots">{DOTS.map(({ x, y, end }, i) => <circle key={`${x},${y}`} className={end ? "atlas-dot-end" : undefined} cx={x} cy={y} r={end ? 0.7 : 0.55} style={{ "--atlas-stop": `atlas-stop-${i}`, animationDuration: `${CYCLE_SECONDS}s` } as CSSProperties} />)}</g>
      </g>)}
    </div>
    <span className="atlas-iso-cap">Eastern Mediterranean · First journey</span>
  </div>;
}
