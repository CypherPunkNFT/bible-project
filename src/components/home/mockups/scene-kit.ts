// Small helpers shared by the homepage mock-up drawings (TheologyMockups, AtlasMockups); the drawn parts are in SceneParts.tsx.
import { useId, type CSSProperties } from "react";

export const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties;
export const useUid = () => useId().replace(/[^a-zA-Z0-9]/g, "");

/** One path of ruled script: n rows from (x, y), `gap` apart, a little ragged at the line ends unless `even`. */
export const rows = (x: number, y: number, w: number, n: number, gap: number, even = false) =>
  Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}h${even ? w : w - ((i * 5) % 4) * (w / 14)}`).join("");

/** A quadratic arc from a to b, bowed sideways by `bend` times its length (positive bends to the left of travel). */
export function arc([ax, ay]: number[], [bx, by]: number[], bend: number) {
  const mx = (ax + bx) / 2, my = (ay + by) / 2, dx = bx - ax, dy = by - ay;
  return `M${ax} ${ay}Q${(mx + dy * bend).toFixed(1)} ${(my - dx * bend).toFixed(1)} ${bx} ${by}`;
}
