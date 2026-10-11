// The Atlas home's header picture (owner 2026-10-07, from the Meridian direction): three map layers tilted in 3D and
// floating apart (a latitude/longitude grid, the real coastline, and Paul's first journey drawing itself on top).
// The coastline is the site's own Natural Earth outline (src/data/atlas-map.json) in the same projection.
import { useId, type CSSProperties } from "react";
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
// A constant-length snake occupies 22% of the route. Its head and fading tail move together,
// wrapping from the route's end to its start without a pause or a whole-line fade.
const CYCLE_SECONDS = 10;
const SNAKE_LENGTH = 0.22;
const TAIL_SLICES = 24;
const SLICE_LENGTH = SNAKE_LENGTH / TAIL_SLICES;
const DOTS = [...new Map(ROUTE_POINTS.map(([x, y], i) => [`${x},${y}`, { x, y, end: i === 0 || i === ROUTE_POINTS.length - 1 }])).values()];
const snakeTiming = (offset: number) => ({ "--snake-offset": `${offset}px`, animationDuration: `${CYCLE_SECONDS}s` }) as CSSProperties;

const plane = (className: string, children: React.ReactNode) => <svg className={`atlas-plane ${className}`} viewBox={VIEW} preserveAspectRatio="xMidYMid slice" aria-hidden>{children}</svg>;

export function AtlasLayerStack() {
  const tailMask = useId();
  return <div className="atlas-iso" aria-hidden>
    <div className="atlas-stack">
      {plane("atlas-plane-grid", <path className="atlas-plane-graticule" d={GRID} />)}
      {plane("atlas-plane-land", <path className="atlas-plane-coast" d={map.land} />)}
      {plane("atlas-plane-route", <>
        <defs>
          <mask id={tailMask} maskUnits="userSpaceOnUse" x={x0} y={y0} width={x1 - x0} height={y1 - y0}>
            {Array.from({ length: TAIL_SLICES }, (_, i) => <path key={i} className="atlas-snake-slice" pathLength={1} d={ROUTE} strokeDasharray={`${SLICE_LENGTH} ${1 - SLICE_LENGTH}`} opacity={((i + 1) / TAIL_SLICES) ** 1.5} style={snakeTiming(-i * SLICE_LENGTH)} />)}
          </mask>
        </defs>
        <path className="atlas-plane-path" d={ROUTE} mask={`url(#${tailMask})`} />
        <path className="atlas-snake-head" pathLength={1} d={ROUTE} style={snakeTiming(-(SNAKE_LENGTH - 0.004))} />
        <g className="atlas-plane-dots">{DOTS.map(({ x, y, end }) => <circle key={`${x},${y}`} className={end ? "atlas-dot-end" : undefined} cx={x} cy={y} r={end ? 0.7 : 0.55} />)}</g>
      </>)}
    </div>
    <span className="atlas-iso-cap">Eastern Mediterranean · First journey</span>
  </div>;
}
