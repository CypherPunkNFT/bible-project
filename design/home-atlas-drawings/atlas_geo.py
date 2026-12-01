"""Projects OpenBible.info geodata (CC BY 4.0) and hand-set coastline points into the 600x400 homepage scene space,
and writes src/components/home/mockups/AtlasMockups.geo.ts. Pure Python, no dependencies.
Run from the repository root: python design/home-atlas-drawings/atlas_geo.py"""
import json, math, os

from geo_kit import Rand, frame, hachures, inside, line, rdp, rdp_ring, shrink, smooth, fmt

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
GEO = os.path.join(ROOT, "sources/openbible-geo/Bible-Geocoding-Data-main/geometry/")
OUT = os.path.join(ROOT, "src/components/home/mockups/AtlasMockups.geo.ts")


def load(name):
    g = json.load(open(GEO + name))["geometry"]
    return g["coordinates"][0] if g["type"] == "Polygon" else g["coordinates"]


GALILEE = load("gdea47d.geometry.geojson")
DEAD = load("g2e7540.geometry.geojson")
JORDAN = load("ga8da80.geometry.geojson")

# The Mediterranean coast, south to north, from known coastal points (the OpenBible sea polygon is too coarse here).
COAST = [(33.95, 31.20), (34.22, 31.32), (34.33, 31.42), (34.43, 31.52), (34.55, 31.68), (34.63, 31.80), (34.69, 31.92),
         (34.745, 32.05), (34.79, 32.17), (34.85, 32.33), (34.885, 32.50), (34.915, 32.62), (34.94, 32.71), (34.952, 32.80),
         (34.958, 32.832), (34.985, 32.823), (35.02, 32.815), (35.045, 32.805), (35.07, 32.85), (35.068, 32.92),
         (35.09, 33.00), (35.10, 33.09), (35.17, 33.20), (35.195, 33.27), (35.25, 33.36), (35.30, 33.45), (35.37, 33.56)]


out = {}

# ---------- The Gospel Road: the land from Bethlehem to Capernaum, the sea on the left holding the key ----------
road = frame(33.06, 31.56, 34, 386, 36.0, 576)
coast = [road(*c) for c in COAST]
out["roadCoast"] = smooth(coast)
sea = coast + [(-40, coast[-1][1]), (-40, coast[0][1])]
out["roadSea"] = line([(x, y) for x, y in sea], closed=True)
out["roadLand"] = line(coast + [(700, coast[-1][1]), (700, coast[0][1])], closed=True)
out["roadWaterLines"] = [smooth([(x - d, y) for x, y in coast]) for d in (5, 10, 16, 23, 31, 40, 50)]
gal = rdp_ring([road(*p) for p in GALILEE], .5)
out["roadGalilee"] = line(gal, True)
out["roadGalileeLine"] = line(shrink(gal, .62), True)
dead = rdp_ring([road(*p) for p in DEAD], .6)
out["roadDead"] = line(dead, True)
out["roadDeadLines"] = [line(shrink(dead, k), True) for k in (.86, .7)]
north = [road(*p) for p in JORDAN if p[1] > 32.885]
south = [road(*p) for p in JORDAN if p[1] < 32.712]
out["roadJordan"] = line(rdp(north, .45)) + line(rdp(south, .45))
ridges = {
    "judea": [(35.08, 31.40), (35.12, 31.55), (35.18, 31.68), (35.22, 31.80), (35.23, 31.95), (35.26, 32.10), (35.28, 32.22), (35.31, 32.33), (35.37, 32.44), (35.43, 32.48)],
    "carmel": [(35.20, 32.55), (35.12, 32.63), (35.05, 32.70), (34.985, 32.80)],
    "galilee": [(35.22, 32.70), (35.30, 32.72), (35.37, 32.71), (35.41, 32.69)],
    "upper": [(35.24, 32.98), (35.32, 32.97), (35.40, 33.00), (35.47, 33.04), (35.52, 33.10)],
}
out["roadHills"] = "".join(hachures([road(*p) for p in pts], 3.2, 5, 12, 0, 7 + i) for i, pts in enumerate(ridges.values()))
scarp = [(35.62, 31.50), (35.615, 31.70), (35.62, 31.90), (35.63, 32.10), (35.645, 32.35), (35.665, 32.60), (35.675, 32.78), (35.68, 32.95), (35.70, 33.08)]
out["roadScarp"] = hachures([road(*p) for p in scarp], 3.4, 4, 10, 1, 31)
places = {
    "Bethlehem": (35.207639, 31.704306), "Nazareth": (35.29769, 32.70214), "Jordan": (35.550301, 31.837109),
    "Cana": (35.30269, 32.8222), "Capernaum": (35.575, 32.881111), "Jerusalem": (35.234167, 31.776667),
    "Joppa": (34.753039, 32.054481), "Caesarea": (34.891667, 32.5), "Jericho": (35.444564, 31.871719),
    "Samaria": (35.195, 32.276111), "Tiberias": (35.544167, 32.773611), "Sychar": (35.28897, 32.21776),
    "Gadara": (35.679352, 32.655998), "Tyre": (35.196111, 33.270833),
}
out["roadSection"] = line([road(*ll) for ll in [(34.753039, 32.054481), (35.234167, 31.776667), (35.444564, 31.871719), (35.53, 31.765), (35.725, 31.768)]])
out["roadPlaces"] = {k: [round(v, 1) for v in road(*ll)] for k, ll in places.items()}
out["roadGrid"] = {"lat32": round(road(35, 32)[1], 1), "lat33": round(road(35, 33)[1], 1), "lon34": round(road(34, 32)[0], 1), "lon35": round(road(35, 32)[0], 1), "km": round(road.ky / 111, 3)}

# ---------- The Lake: the Sea of Galilee close up ----------
lake = frame(32.94, 32.675, 44, 388, 35.583, 180)
lk = rdp_ring([lake(*p) for p in GALILEE], .45)
out["lakeShore"] = line(lk, True)
out["lakeLines"] = [line(shrink(lk, k), True) for k in (.9, .78, .64)]
ln = [lake(*p) for p in JORDAN if 32.885 < p[1] < 32.96]
ls = [lake(*p) for p in JORDAN if 32.64 < p[1] < 32.712]
out["lakeJordan"] = line(rdp(ln, .5)) + line(rdp(ls, .5))
lake_ridges = [
    ([(35.672, 32.66), (35.668, 32.72), (35.664, 32.78), (35.662, 32.83), (35.658, 32.88), (35.655, 32.94)], 1, 9, 17, 41),
    ([(35.47, 32.68), (35.482, 32.74), (35.49, 32.785), (35.497, 32.81), (35.50, 32.835)], -1, 7, 14, 42),
    ([(35.50, 32.935), (35.53, 32.93), (35.565, 32.94), (35.60, 32.945)], -1, 5, 10, 43),
    ([(35.505, 32.66), (35.53, 32.69), (35.545, 32.72)], -1, 5, 11, 44),
]
out["lakeHills"] = "".join(hachures([lake(*p) for p in pts], 3, lo, hi, side, seed) for pts, side, lo, hi, seed in lake_ridges)
lake_places = {
    "Capernaum": (35.575, 32.881111), "Chorazin": (35.563889, 32.911389), "Bethsaida": (35.63096, 32.91038),
    "Gennesaret": (35.507222, 32.860556), "Magdala": (35.513552, 32.827069), "Tiberias": (35.544167, 32.773611),
    "Gergesa": (35.650378, 32.826086),
}
out["lakePlaces"] = {k: [round(v, 1) for v in lake(*ll)] for k, ll in lake_places.items()}
out["lakeKm"] = round(lake.ky / 111, 3)

# ---------- Jerusalem, c. AD 30 ----------
jer = frame(31.78386, 31.76655, 72, 352, 35.2230, 128)
J = lambda pts: [jer(*p) for p in pts]
out["jerTemple"] = line(J([(35.2344, 31.7757), (35.2376, 31.7759), (35.2372, 31.7801), (35.2336, 31.7800)]), True)
out["jerStoa"] = line(J([(35.2344, 31.7757), (35.2376, 31.7759), (35.23758, 31.77612), (35.23439, 31.77592)]), True)
out["jerCourt"] = line(J([(35.2347, 31.7774), (35.2363, 31.7774), (35.2363, 31.7787), (35.2347, 31.7787)]), True)
out["jerSanctuary"] = line(J([(35.2350, 31.7778), (35.2357, 31.7778), (35.2357, 31.7783), (35.2350, 31.7783)]), True)
out["jerAntonia"] = line(J([(35.2328, 31.7800), (35.2342, 31.7800), (35.2342, 31.7808), (35.2328, 31.7808)]), True)
out["jerPalace"] = line(J([(35.2270, 31.7736), (35.2286, 31.7736), (35.2286, 31.7762), (35.2270, 31.7762)]), True)
out["jerTowers"] = [[round(v, 1) for v in jer(*p)] for p in [(35.2273, 31.7765), (35.2279, 31.7766), (35.2285, 31.7765)]]
first = [(35.2272, 31.7766), (35.2300, 31.7767), (35.2322, 31.7769), (35.2343, 31.7771), (35.2344, 31.7757),
         (35.2376, 31.7759), (35.2371, 31.7740), (35.2367, 31.7722), (35.2360, 31.7706), (35.2349, 31.7697),
         (35.2333, 31.7693), (35.2310, 31.7697), (35.2287, 31.7704), (35.2276, 31.7716), (35.2270, 31.7740)]
out["jerFirstWall"] = line(J(first), True)
second = [(35.2298, 31.7767), (35.2302, 31.7780), (35.2308, 31.7792), (35.2320, 31.7800), (35.2328, 31.7804)]
out["jerSecondWall"] = line(J(second))
out["jerWallTowers"] = [[round(v, 1) for v in jer(*p)] for p in first[:4] + first[6:] + second[1:]]
valleys = {
    "kidron": [(35.2386, 31.7850), (35.2385, 31.7815), (35.2383, 31.7787), (35.2380, 31.7760), (35.2374, 31.7731), (35.2366, 31.7702), (35.2359, 31.7683), (35.2361, 31.7660)],
    "hinnom": [(35.2232, 31.7790), (35.2250, 31.7772), (35.2256, 31.7750), (35.2262, 31.7728), (35.2272, 31.7703), (35.2296, 31.7688), (35.2330, 31.7683), (35.2359, 31.7683)],
    "tyropoeon": [(35.2300, 31.7822), (35.2318, 31.7797), (35.2329, 31.7777), (35.2336, 31.7752), (35.2343, 31.7726), (35.2350, 31.7708)],
}
out["jerValleys"] = {k: smooth(J(v)) for k, v in valleys.items()}
out["jerValleyHachures"] = "".join(hachures(J(v), 3, lo, hi, 0, 60 + i) for i, (v, lo, hi) in enumerate([(valleys["kidron"], 2.5, 6.5), (valleys["hinnom"], 2.5, 6.5), (valleys["tyropoeon"][:-1], 1.5, 3.5)]))
# The Mount of Olives as a few contour rings round its summit, longer north to south along the ridge.
sx, sy = jer(35.2457, 31.7779)
rings = []
r = Rand(5)
for k, (rx, ry) in enumerate([(9, 16), (19, 32), (30, 50), (42, 70), (55, 92)]):
    pts = []
    for i in range(36):
        a = 2 * math.pi * i / 36
        wob = 1 + .07 * math.sin(3 * a + k) + .05 * math.cos(5 * a + 2 * k)
        pts.append((sx + rx * wob * math.cos(a), sy + ry * wob * math.sin(a)))
    rings.append(smooth(pts, True))
out["jerOlives"] = rings
out["jerSummit"] = [round(sx, 1), round(sy, 1)]
jp = {"Bethesda": (35.235833, 31.781389), "Siloam": (35.235, 31.770556), "Golgotha": (35.22975, 31.778444),
      "Gethsemane": (35.239425, 31.779419), "Sanctuary": (35.23535, 31.77805), "Antonia": (35.2335, 31.7804),
      "Palace": (35.2278, 31.7749), "Olives": (35.2457, 31.7779), "Upper": (35.2305, 31.7735), "David": (35.2357, 31.7728)}
out["jerPlaces"] = {k: [round(v, 1) for v in jer(*ll)] for k, ll in jp.items()}
# The triumphal entry: down the Mount of Olives, across the Kidron, in at the east gate (Luke 19:37, 45).
entry = J([(35.2500, 31.7790), (35.2468, 31.7786), (35.2440, 31.7788), (35.2412, 31.7789), (35.2392, 31.7788), (35.2381, 31.7786), (35.2372, 31.7785), (35.2362, 31.7783), (35.2357, 31.7781)])
out["jerEntry"] = smooth(entry)




city = J(first)
north_city = J([(35.2298, 31.7767), (35.2302, 31.7780), (35.2308, 31.7792), (35.2320, 31.7800), (35.2336, 31.7800), (35.2343, 31.7771)])
keep_out = [J([(35.2341, 31.7754), (35.2379, 31.7756), (35.2375, 31.7804), (35.2333, 31.7803)]), J([(35.2267, 31.7733), (35.2289, 31.7733), (35.2289, 31.7768), (35.2267, 31.7768)]), J([(35.2346, 31.7701), (35.2356, 31.7701), (35.2356, 31.7711), (35.2346, 31.7711)])]
r = Rand(11)
x0, y0 = jer(35.2266, 31.7808)
x1, y1 = jer(35.2380, 31.7690)
houses = []
gx = 7.5
y = y0
row = 0
while y < y1:
    x = x0 + (row % 2) * gx / 2
    while x < x1:
        cx, cy = x + (r() - .5) * 2.4, y + (r() - .5) * 2.4
        if (inside((cx, cy), city) or inside((cx, cy), north_city)) and not any(inside((cx, cy), k) for k in keep_out) and r() > .2:
            w, h = 3 + r() * 2.6, 2.6 + r() * 2.2
            houses.append(f"M{fmt(cx - w / 2)} {fmt(cy - h / 2)}h{fmt(w)}v{fmt(h)}h{fmt(-w)}Z")
        x += gx
    y += 6.6
    row += 1
out["jerHouses"] = "".join(houses)
out["jerScale"] = round(jer.ky / 111000, 4)  # px per metre

ts = ["// Generated from OpenBible.info geodata (CC BY 4.0; credited in NOTICE.md) and hand-set coastline, wall and valley",
      "// points, projected into the 600x400 homepage scene space by design/home-atlas-drawings/atlas_geo.py.", ""]
for k, v in out.items():
    ts.append(f"export const {k} = {json.dumps(v)};")
open(OUT, "w").write("\n".join(ts) + "\n")
print({k: (len(v) if isinstance(v, str) else v if not isinstance(v, list) else len(v)) for k, v in out.items()})
