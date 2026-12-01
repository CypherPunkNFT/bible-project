"""The second round of homepage atlas drawings: Natural Earth land (public domain; the 50m and 110m TopoJSON already in
design/apostle-directions/data) and OpenBible.info places (CC BY 4.0), projected into the 600x400 scene space.
Writes src/components/home/mockups/AtlasMoreMockups.geo.ts. Pure Python, no dependencies.
Run from the repository root: python design/home-atlas-drawings/atlas_geo_more.py"""
import json, math, os

from geo_kit import DAMIETTA, EUPHRATES, NILE, ROSETTA, SHATT, TIGRIS, fmt, frame, inside, land_path, line, places, rdp, route, smooth, topo_rings

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "src/components/home/mockups/AtlasMoreMockups.geo.ts")


DATA = os.path.join(ROOT, "design/apostle-directions/data")
LAND50, _ = topo_rings(os.path.join(DATA, "land-50m.json"))
LAND110, ARCS110 = topo_rings(os.path.join(DATA, "land-110m.json"))


out = {}

# ---------- The Voyage to Rome: Acts 27-28, as a sea chart ----------
voy = frame(43.25, 30.2, 34, 386, 11.0, 24)
out["voyLand"] = land_path(LAND50, voy, eps=.55, min_area=14)
V = [(34.891667, 32.5), (35.05, 33.1), (35.371944, 33.560985), (35.25, 34.55), (34.55, 35.75), (33.0, 35.98), (31.5, 36.3),
     (29.985278, 36.259167), (28.7, 36.5), (27.375, 36.685833), (26.75, 35.9), (26.31155, 35.31603), (25.6, 34.88),
     (24.800306, 34.929694), (24.45, 34.84), (24.083333, 34.833333), (22.0, 35.05), (19.0, 35.35), (16.6, 35.7),
     (14.411732, 35.933464), (14.85, 36.5), (15.293056, 37.063889), (15.6, 37.62), (15.64412, 38.1088), (15.15, 38.95),
     (14.6, 39.95), (14.120556, 40.826111), (13.6, 41.22), (12.9975, 41.46639), (12.873889, 41.561944), (12.4852, 41.8922)]
out["voyRoute"], out["voyStops"], out["voyLength"] = route(voy, V, [("Caesarea", 0), ("Sidon", 2), ("Myra", 7), ("Fair Havens", 13), ("Melita", 19), ("Syracuse", 21), ("Puteoli", 26), ("Rome", 30)])
out["voyPlaces"] = places(voy, {"Cnidus": (27.375, 36.685833), "Salmone": (26.31155, 35.31603), "Clauda": (24.083333, 34.833333),
                                "Rhegium": (15.64412, 38.1088), "Jerusalem": (35.234167, 31.776667)})
out["voyRose"] = [round(v, 1) for v in voy(20.2, 33.5)]
out["voyGrid"] = {"lat35": round(voy(20, 35)[1], 1), "lat40": round(voy(20, 40)[1], 1), "lon15": round(voy(15, 35)[0], 1), "lon20": round(voy(20, 35)[0], 1),
                  "lon25": round(voy(25, 35)[0], 1), "lon30": round(voy(30, 35)[0], 1), "lon35": round(voy(35, 35)[0], 1), "km": round(voy.ky / 111, 4)}

# ---------- The Seven Churches: Revelation 1:11, from Patmos round the circuit ----------
ch = frame(39.66, 36.85, 34, 386, 25.9, 24)
out["chLand"] = land_path(LAND50, ch, eps=.9, smooth_it=True, min_area=6)
C = [(26.541667, 37.325), (26.75, 37.5), (27.02, 37.66), (27.3407, 37.939125), (27.25, 38.2), (27.137778, 38.418889),
     (27.05, 38.8), (27.18421, 39.13216), (27.55, 39.05), (27.83655, 38.92021), (28.040278, 38.488333),
     (28.516667, 38.35), (28.85, 38.1), (29.1075, 37.835833)]
out["chRoute"], out["chStops"], out["chLength"] = route(ch, C, [("Patmos", 0), ("Ephesus", 3), ("Smyrna", 5), ("Pergamos", 7), ("Thyatira", 9), ("Sardis", 10), ("Philadelphia", 11), ("Laodicea", 13)])
out["chPlaces"] = places(ch, {"Miletus": (27.275556, 37.531111), "Hierapolis": (29.127375, 37.926616), "Colossae": (29.25994, 37.78664)})
out["chKm"] = round(ch.ky / 111, 3)
# Patmos is too small for Natural Earth at this scale: drawn from its outline (two bays, the long east arm).
patmos_ll = [(26.53, 37.37), (26.56, 37.36), (26.575, 37.345), (26.56, 37.33), (26.545, 37.32), (26.56, 37.30), (26.60, 37.285),
             (26.59, 37.27), (26.55, 37.28), (26.53, 37.30), (26.52, 37.32), (26.535, 37.335), (26.515, 37.35)]
out["chPatmos"] = smooth([ch(*p) for p in patmos_ll], True)

# ---------- Out of Ur: Genesis 11:31-13:18 across the Fertile Crescent ----------
ur = frame(38.3, 28.5, 34, 330, 28.05, 24)
out["urLand"] = land_path(LAND50, ur, box=(-40, -10, 640, 360), eps=.55)
out["urRivers"] = {k: smooth([ur(*p) for p in v]) for k, v in
                   {"euphrates": EUPHRATES, "tigris": TIGRIS, "shatt": SHATT, "nile": NILE, "rosetta": ROSETTA, "damietta": DAMIETTA}.items()}
U = [(46.104444, 30.962222), (45.4, 31.45), (44.6, 32.3), (43.9, 33.25), (42.9, 33.85), (41.9, 34.55), (40.9, 34.8), (40.0, 35.55),
     (39.2, 36.1), (39.032778, 36.864444), (37.6, 35.9), (36.8, 34.7), (36.30639, 33.511112), (35.6, 32.8), (35.281944, 32.213611),
     (35.241389, 31.922778), (34.9, 31.2), (33.6, 30.6), (32.2, 30.15), (31.253, 29.8488)]
out["urRoute"], out["urStops"], out["urLength"] = route(ur, U, [("Ur", 0), ("Haran", 9), ("Shechem", 14), ("Bethel", 15), ("Egypt", 19)])
out["urReturn"] = smooth([ur(*p) for p in [(31.253, 29.8488), (32.6, 30.55), (34.0, 31.05), (35.102220, 31.525087)]])
out["urPlaces"] = places(ur, {"Hebron": (35.10222, 31.525087), "Babylon": (44.422222, 32.543333), "Nineveh": (43.1528, 36.3594),
                              "Damascus": (36.30639, 33.511112), "Jerusalem": (35.234167, 31.776667)})
out["urCrescent"] = smooth([ur(*p) for p in [(48.0, 30.3), (46.2, 31.3), (44.2, 33.0), (42.3, 35.4), (40.0, 36.6), (37.6, 36.7), (36.3, 35.2), (35.6, 33.2), (34.9, 31.6), (33.2, 30.9), (31.2, 30.3)]])
out["urGrid"] = {"lat30": round(ur(40, 30)[1], 1), "lat35": round(ur(40, 35)[1], 1), "lon30": round(ur(30, 35)[0], 1), "lon35": round(ur(35, 35)[0], 1),
                 "lon40": round(ur(40, 35)[0], 1), "lon45": round(ur(45, 35)[0], 1), "km": round(ur.ky / 111, 4)}

# ---------- The Uttermost Part: an engraved globe centred on Jerusalem ----------
LON0, LAT0 = math.radians(35.234167), math.radians(31.776667)
R, CX, CY = 150, 218, 206


def ortho(lon, lat):
    lam, phi = math.radians(lon), math.radians(lat)
    cosc = math.sin(LAT0) * math.sin(phi) + math.cos(LAT0) * math.cos(phi) * math.cos(lam - LON0)
    x = R * math.cos(phi) * math.sin(lam - LON0)
    y = R * (math.cos(LAT0) * math.sin(phi) - math.sin(LAT0) * math.cos(phi) * math.cos(lam - LON0))
    return CX + x, CY - y, cosc


def unortho(px, py):
    x, y = px - CX, CY - py
    rho = math.hypot(x, y)
    if rho < 1e-9:
        return math.degrees(LON0), math.degrees(LAT0)
    c = math.asin(min(1, rho / R))
    phi = math.asin(math.cos(c) * math.sin(LAT0) + y * math.sin(c) * math.cos(LAT0) / rho)
    lam = LON0 + math.atan2(x * math.sin(c), rho * math.cos(LAT0) * math.cos(c) - y * math.sin(LAT0) * math.sin(c))
    return (math.degrees(lam) + 540) % 360 - 180, math.degrees(phi)


polys = []
for ring in LAND110:
    xs = [p[0] for p in ring]; ys = [p[1] for p in ring]
    polys.append((min(xs), max(xs), min(ys), max(ys), ring))


def on_land(lon, lat):
    hits = 0
    for x0, x1, y0, y1, ring in polys:
        if x0 <= lon <= x1 and y0 <= lat <= y1 and inside((lon, lat), ring):
            hits += 1
    return hits % 2 == 1


step = 3.4
dots = {"near": [], "mid": [], "rim": [], "home": []}
row = 0
y = CY - R
while y <= CY + R:
    x = CX - R + (row % 2) * step / 2
    while x <= CX + R:
        rho = math.hypot(x - CX, y - CY) / R
        if rho < .985:
            lon, lat = unortho(x, y)
            if on_land(lon, lat):
                dist = math.degrees(math.acos(max(-1, min(1, math.cos(math.asin(min(1, rho)))))))
                key = "home" if dist < 14 else "near" if rho < .62 else "mid" if rho < .86 else "rim"
                dots[key].append(f"M{fmt(x)} {fmt(y)}h0")
        x += step
    y += step * .87
    row += 1
out["globeDots"] = {k: "".join(v) for k, v in dots.items()}


def visible_runs(pts_ll, cut=.03, eps=.5):
    runs, cur = [], []
    for lon, lat in pts_ll:
        x, y, c = ortho(lon, lat)
        if c > cut:
            cur.append((x, y))
        elif cur:
            runs.append(cur); cur = []
    if cur:
        runs.append(cur)
    return "".join(line(rdp(r, eps)) for r in runs if len(r) > 1)


out["globeCoast"] = "".join(visible_runs(a) for a in ARCS110)
grat = []
for lon in range(-180, 180, 15):
    grat.append(visible_runs([(lon, lat) for lat in range(-90, 91, 3)], cut=.0, eps=.3))
for lat in range(-75, 90, 15):
    grat.append(visible_runs([(lon, lat) for lon in range(-180, 181, 3)], cut=.0, eps=.3))
out["globeGrid"] = "".join(grat)
out["globePlaces"] = {k: [round(v, 1) for v in ortho(*ll)[:2]] for k, ll in {
    "Jerusalem": (35.234167, 31.776667), "Rome": (12.4852, 41.8922), "Athens": (23.726738, 37.971851), "Spain": (-3.7, 40.4),
    "Ethiopia": (33.75, 16.94), "Babylon": (44.422222, 32.543333), "Antioch": (36.171743, 36.226691), "Alexandria": (29.8965, 31.1825)}.items()}
out["globe"] = {"r": R, "cx": CX, "cy": CY}

ts = ["// Generated by design/home-atlas-drawings/atlas_geo_more.py from Natural Earth land (public domain) and OpenBible.info",
      "// places (CC BY 4.0; credited in NOTICE.md), projected into the 600x400 homepage scene space. Data for AtlasMoreMockups.tsx.", ""]
for k, v in out.items():
    ts.append(f"export const {k} = {json.dumps(v)};")
open(OUT, "w").write("\n".join(ts) + "\n")
print({k: (len(v) if isinstance(v, (str, list)) else v) for k, v in out.items()})
print({k: len(v) for k, v in dots.items()})
