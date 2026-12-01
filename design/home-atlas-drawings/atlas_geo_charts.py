"""The third round of homepage atlas drawings, after The Voyage to Rome and The Uttermost Part: Paul's three journeys as
a sea chart, the Pentecost nations on a chart centred on Jerusalem, and Jonah's flight. Natural Earth land (public
domain) and OpenBible.info places (CC BY 4.0). Writes src/components/home/scenes/JourneysScene.geo.ts (Paul's Journeys, on the
home page) and src/components/home/mockups/AtlasChartMockups.geo.ts (the rest of the round).
Run from the repository root: python design/home-atlas-drawings/atlas_geo_charts.py"""
import json, math, os

from geo_kit import TIGRIS, frame, land_path, line, places, rdp, route, smooth, topo_rings

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "src/components/home/mockups/AtlasChartMockups.geo.ts")
OUT_PJ = os.path.join(ROOT, "src/components/home/scenes/JourneysScene.geo.ts")
LAND50, _ = topo_rings(os.path.join(ROOT, "design/apostle-directions/data/land-50m.json"))

# OpenBible.info identifications (modern.jsonl), lon/lat.
PL = {
    "Antioch": (36.171743, 36.226691), "Seleucia": (35.922, 36.124), "Salamis": (33.901944, 35.184944), "Paphos": (32.404167, 34.755667),
    "Perga": (30.853686, 36.960353), "Attalia": (30.703614, 36.881272), "Pisidian Antioch": (31.189167, 38.306111), "Iconium": (32.492331, 37.872202),
    "Lystra": (32.3384, 37.6017), "Derbe": (33.361453, 37.348569), "Tarsus": (34.892056, 36.913028), "Troas": (26.158611, 39.751944),
    "Samothracia": (25.583333, 40.45), "Neapolis": (24.415, 40.935), "Philippi": (24.284576, 41.012072), "Amphipolis": (23.847209, 40.820159),
    "Apollonia": (23.469685, 40.623703), "Thessalonica": (22.945767, 40.637771), "Berea": (22.2, 40.518333), "Athens": (23.726738, 37.971851),
    "Corinth": (22.878741, 37.905785), "Cenchrea": (22.996816, 37.884335), "Ephesus": (27.3407, 37.939125), "Assos": (26.336667, 39.490556),
    "Mitylene": (26.547048, 39.110475), "Chios": (26.1375, 38.3725), "Samos": (26.8333, 37.75), "Miletus": (27.275556, 37.531111),
    "Coos": (27.110278, 36.815278), "Rhodes": (28.2109, 36.4402), "Patara": (29.314167, 36.260278), "Tyre": (35.196111, 33.270833),
    "Ptolemais": (35.0692, 32.9214), "Caesarea": (34.891667, 32.5), "Jerusalem": (35.234167, 31.776667),
}
out = {}

# ---------- Paul's Journeys: Acts 13-21 as a sea chart ----------
pj = frame(42.15, 31.55, 34, 386, 17.6, 24)
out["pjLand"] = land_path(LAND50, pj, eps=.55, min_area=10)
P = PL
J1 = [P["Antioch"], P["Seleucia"], (35.0, 35.75), P["Salamis"], (33.1, 35.02), P["Paphos"], (31.7, 35.6), P["Perga"], P["Pisidian Antioch"],
      P["Iconium"], P["Lystra"], P["Derbe"], (32.9, 37.55), P["Iconium"], (31.9, 38.15), P["Pisidian Antioch"], (31.05, 37.6), P["Attalia"],
      (32.6, 36.15), (34.9, 35.95), P["Seleucia"], P["Antioch"]]
J2 = [P["Antioch"], (35.6, 36.75), P["Tarsus"], (34.75, 37.35), P["Derbe"], P["Lystra"], P["Iconium"], P["Pisidian Antioch"], (30.3, 39.1),
      (28.4, 39.65), P["Troas"], P["Samothracia"], P["Neapolis"], P["Philippi"], P["Amphipolis"], P["Apollonia"], P["Thessalonica"], P["Berea"],
      (22.55, 39.9), (23.4, 38.9), P["Athens"], (23.25, 37.95), P["Corinth"], P["Cenchrea"], (24.6, 37.55), (26.3, 37.75), P["Ephesus"],
      (28.4, 36.3), (31.2, 34.6), P["Caesarea"], P["Jerusalem"], (35.75, 33.3), (36.3, 34.9), P["Antioch"]]
J3 = [P["Antioch"], (35.7, 36.85), P["Tarsus"], (34.75, 37.35), (33.2, 37.9), P["Pisidian Antioch"], (29.6, 38.4), P["Ephesus"], (27.3, 38.9),
      P["Troas"], (25.2, 40.6), P["Philippi"], P["Thessalonica"], P["Berea"], (22.6, 39.4), (22.75, 38.4), P["Corinth"], (22.6, 38.6), P["Berea"],
      P["Thessalonica"], P["Philippi"], P["Neapolis"], (25.5, 40.2), P["Troas"], P["Assos"], P["Mitylene"], P["Chios"], P["Samos"], P["Miletus"],
      P["Coos"], P["Rhodes"], P["Patara"], (31.5, 34.6), P["Tyre"], P["Ptolemais"], P["Caesarea"], P["Jerusalem"]]
for k, waypoints in (("pj1", J1), ("pj2", J2), ("pj3", J3)):
    out[k], _, _ = route(pj, waypoints, [])
out["pjPlaces"] = places(pj, PL)
out["pjRose"] = [round(v, 1) for v in pj(26.6, 33.55)]
out["pjGrid"] = {"lat35": round(pj(20, 35)[1], 1), "lat40": round(pj(20, 40)[1], 1), "lon20": round(pj(20, 35)[0], 1), "lon25": round(pj(25, 35)[0], 1),
                 "lon30": round(pj(30, 35)[0], 1), "lon35": round(pj(35, 35)[0], 1), "km": round(pj.ky / 111, 4)}

# ---------- Every Nation under Heaven: Acts 2:5-11 on an azimuthal chart centred on Jerusalem ----------
LON0, LAT0 = math.radians(35.234167), math.radians(31.776667)
EARTH = 6371.0
REACH = 2700.0  # km to the rim
NR, NCX, NCY = 158, 232, 208


def aeqd(lon, lat):
    lam, phi = math.radians(lon), math.radians(lat)
    cosc = math.sin(LAT0) * math.sin(phi) + math.cos(LAT0) * math.cos(phi) * math.cos(lam - LON0)
    c = math.acos(max(-1, min(1, cosc)))
    k = c / math.sin(c) if c > 1e-9 else 1
    x = k * math.cos(phi) * math.sin(lam - LON0)
    y = k * (math.cos(LAT0) * math.sin(phi) - math.sin(LAT0) * math.cos(phi) * math.cos(lam - LON0))
    s = NR / (REACH / EARTH)
    return NCX + x * s, NCY - y * s


def km_from_jerusalem(lon, lat):
    lam, phi = math.radians(lon), math.radians(lat)
    cosc = math.sin(LAT0) * math.sin(phi) + math.cos(LAT0) * math.cos(phi) * math.cos(lam - LON0)
    return EARTH * math.acos(max(-1, min(1, cosc)))


near = []
for ring in LAND50:
    if min(km_from_jerusalem(*p) for p in ring[:: max(1, len(ring) // 400)]) < 3400:
        near.append(ring)
out["natLand"] = land_path(near, aeqd, box=(NCX - NR - 30, NCY - NR - 30, NCX + NR + 30, NCY + NR + 30), eps=.5, min_area=6)
NATIONS = [("PARTHIANS", (55.5, 36.5)), ("MEDES", (48.515, 34.798)), ("ELAMITES", (48.25778, 32.18922)), ("MESOPOTAMIA", (44.422222, 32.543333)),
           ("JUDÆA", (35.234167, 31.776667)), ("CAPPADOCIA", (34.839167, 38.670556)), ("PONTUS", (37.83, 40.68)), ("ASIA", (27.3407, 37.939125)),
           ("PHRYGIA", (31.0, 39.0)), ("PAMPHYLIA", (31.0, 37.0)), ("EGYPT", (29.8965, 31.1825)), ("LIBYA ABOUT CYRENE", (21.851229, 32.820946)),
           ("ROME", (12.4852, 41.8922)), ("CRETES", (24.893333, 35.309722)), ("ARABIANS", (35.4444, 30.3285))]
out["natPlaces"] = [{"name": n, "x": round(aeqd(*ll)[0], 1), "y": round(aeqd(*ll)[1], 1), "km": round(km_from_jerusalem(*ll) / 10) * 10} for n, ll in NATIONS]
out["natDisc"] = {"r": NR, "cx": NCX, "cy": NCY, "perKm": round(NR / REACH, 5)}

# ---------- Jonah's Flight: Joppa west toward Tarshish, Nineveh east ----------
jo = frame(44.4, 28.6, 120, 322, -8.0, 24)
out["joLand"] = land_path(LAND50, jo, box=(-40, 90, 640, 350), eps=.5, min_area=4)
out["joTigris"] = smooth([jo(*p) for p in TIGRIS])
JO = {"Joppa": (34.753039, 32.054481), "Nineveh": (43.1528, 36.3594), "Tarshish": (-6.95, 37.26), "Gath-hepher": (35.319722, 32.738056)}
out["joPlaces"] = places(jo, JO)
out["joFlight"] = smooth([jo(*p) for p in [(34.75, 32.054), (33.6, 32.4), (31.5, 33.1), (29.6, 33.5), (27.5, 33.7)]])
out["joOnward"] = smooth([jo(*p) for p in [(27.5, 33.7), (20.0, 35.2), (12.0, 37.0), (3.0, 37.4), (-3.0, 36.4), (-5.6, 36.0), (-6.95, 37.26)]])
out["joWalk"] = smooth([jo(*p) for p in [(34.9, 32.6), (35.6, 33.8), (36.6, 35.2), (38.2, 36.5), (40.4, 36.9), (42.3, 36.6), (43.1528, 36.3594)]])
out["joRose"] = [round(v, 1) for v in jo(16.5, 33.6)]
out["joStorm"] = [round(v, 1) for v in jo(27.5, 33.7)]
out["joFish"] = [round(v, 1) for v in jo(30.6, 32.75)]
out["joShore"] = [round(v, 1) for v in jo(34.9, 32.6)]
out["joGrid"] = {"lat30": round(jo(0, 30)[1], 1), "lat35": round(jo(0, 35)[1], 1), "lat40": round(jo(0, 40)[1], 1),
                 "lon0": round(jo(0, 35)[0], 1), "lon10": round(jo(10, 35)[0], 1), "lon20": round(jo(20, 35)[0], 1), "lon30": round(jo(30, 35)[0], 1),
                 "lon40": round(jo(40, 35)[0], 1), "km": round(jo.ky / 111, 4)}

for path, user, keep in ((OUT_PJ, "JourneysScene.tsx", lambda k: k.startswith("pj")), (OUT, "AtlasChartMockups.tsx", lambda k: not k.startswith("pj"))):
    ts = ["// Generated by design/home-atlas-drawings/atlas_geo_charts.py from Natural Earth land (public domain) and OpenBible.info",
          f"// places (CC BY 4.0; credited in NOTICE.md), projected into the 600x400 homepage scene space. Data for {user}.", ""]
    ts += [f"export const {k} = {json.dumps(v)};" for k, v in out.items() if keep(k)]
    open(path, "w").write("\n".join(ts) + "\n")
print({k: (len(v) if isinstance(v, (str, list)) else v) for k, v in out.items() if k not in ("pjPlaces",)})
print(out["natPlaces"])
