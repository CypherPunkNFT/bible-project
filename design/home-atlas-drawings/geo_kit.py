"""Drawing helpers shared by the homepage atlas generators: projection, simplification, path strings, hachures."""
import json, math


def frame(lat_top, lat_bot, y_top, y_bot, lon_anchor, x_anchor):
    ky = (y_bot - y_top) / (lat_top - lat_bot)
    kx = ky * math.cos(math.radians((lat_top + lat_bot) / 2))
    def p(lon, lat):
        return (x_anchor + (lon - lon_anchor) * kx, y_top + (lat_top - lat) * ky)
    p.kx, p.ky = kx, ky
    return p


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy) or 1e-9
    best, idx = 0, 0
    for i in range(1, len(pts) - 1):
        x, y = pts[i]
        d = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / norm
        if d > best:
            best, idx = d, i
    if best > eps:
        return rdp(pts[: idx + 1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]


def rdp_ring(pts, eps):
    """A closed ring: split at the point farthest from the start, simplify both halves."""
    if pts[0] == pts[-1]:
        pts = pts[:-1]
    far = max(range(len(pts)), key=lambda i: math.hypot(pts[i][0] - pts[0][0], pts[i][1] - pts[0][1]))
    a = rdp(pts[: far + 1], eps)
    b = rdp(pts[far:] + [pts[0]], eps)
    return a[:-1] + b[:-1]


def fmt(v):
    s = f"{v:.1f}"
    return s[:-2] if s.endswith(".0") else s


def line(pts, closed=False):
    d = "M" + " L".join(f"{fmt(x)} {fmt(y)}" for x, y in pts)
    return d + ("Z" if closed else "")


def smooth(pts, closed=False):
    """Catmull-Rom through the points, as cubic Beziers."""
    n = len(pts)
    get = (lambda i: pts[i % n]) if closed else (lambda i: pts[max(0, min(n - 1, i))])
    d = f"M{fmt(pts[0][0])} {fmt(pts[0][1])}"
    for i in range(n if closed else n - 1):
        p0, p1, p2, p3 = get(i - 1), get(i), get(i + 1), get(i + 2)
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f"C{fmt(c1[0])} {fmt(c1[1])} {fmt(c2[0])} {fmt(c2[1])} {fmt(p2[0])} {fmt(p2[1])}"
    return d + ("Z" if closed else "")


def shrink(pts, k):
    cx = sum(x for x, _ in pts) / len(pts)
    cy = sum(y for _, y in pts) / len(pts)
    return [(cx + (x - cx) * k, cy + (y - cy) * k) for x, y in pts]


class Rand:
    def __init__(self, seed):
        self.s = seed
    def __call__(self):
        self.s = (self.s * 1103515245 + 12345) % 2147483648
        return self.s / 2147483648


def resample(pts, step):
    out = [pts[0]]
    carry = 0.0
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
        seg = math.hypot(x2 - x1, y2 - y1)
        t = step - carry
        while t <= seg:
            out.append((x1 + (x2 - x1) * t / seg, y1 + (y2 - y1) * t / seg, (x2 - x1) / seg, (y2 - y1) / seg))
            t += step
        carry = seg - (t - step)
    return [q for q in out if len(q) == 4]


def hachures(spine, step, lo, hi, side, seed, taper=True):
    """Short strokes off a ridge or scarp line: side +1 to the right of travel, -1 left, 0 both."""
    r = Rand(seed)
    pts = resample(spine, step)
    d = []
    n = len(pts)
    for i, (x, y, tx, ty) in enumerate(pts):
        nx, ny = -ty, tx  # left normal
        f = math.sin(math.pi * (i + .5) / n) if taper else 1
        for s in ([1, -1] if side == 0 else [-side]):
            length = (lo + (hi - lo) * r()) * (.45 + .55 * f)
            jx, jy = (r() - .5) * 1.2, (r() - .5) * 1.2
            sx, sy = x + nx * s * 1.5 + jx, y + ny * s * 1.5 + jy
            d.append(f"M{fmt(sx)} {fmt(sy)}l{fmt(nx * s * length)} {fmt(ny * s * length)}")
    return "".join(d)




def inside(pt, poly):
    x, y = pt
    c = False
    for (x1, y1), (x2, y2) in zip(poly, poly[1:] + poly[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


def topo_rings(path):
    """Every ring of the land MultiPolygons in a TopoJSON file, as lists of (lon, lat), and its arcs."""
    t = json.load(open(path))
    (sx, sy), (tx, ty) = t["transform"]["scale"], t["transform"]["translate"]
    arcs = []
    for arc in t["arcs"]:
        x = y = 0
        pts = []
        for dx, dy in arc:
            x += dx; y += dy
            pts.append((x * sx + tx, y * sy + ty))
        arcs.append(pts)
    rings = []
    for geom in t["objects"]["land"]["geometries"]:
        polys = geom["arcs"] if geom["type"] == "MultiPolygon" else [geom["arcs"]]
        for poly in polys:
            for ring in poly:
                pts = []
                for i in ring:
                    seg = arcs[i] if i >= 0 else arcs[~i][::-1]
                    pts.extend(seg if not pts else seg[1:])
                rings.append(pts)
    return rings, arcs


def land_path(rings, proj, box=(-40, -10, 640, 450), eps=.6, smooth_it=False, min_area=3):
    """The land in one path: rings outside the box dropped, points beyond it clamped onto it, then simplified."""
    x0, y0, x1, y1 = box
    out = []
    for ring in rings:
        pts = [proj(*p) for p in ring]
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
        if max(xs) < x0 or min(xs) > x1 or max(ys) < y0 or min(ys) > y1:
            continue
        clamped = []
        for x, y in pts:
            q = (min(max(x, x0), x1), min(max(y, y0), y1))
            if not clamped or q != clamped[-1]:
                clamped.append(q)
        if len(clamped) < 4:
            continue
        area = abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(clamped, clamped[1:] + clamped[:1]))) / 2
        if area < min_area:
            continue
        simple = rdp_ring(clamped, eps)
        if len(simple) < 3:
            continue
        out.append(smooth(simple, True) if smooth_it else line(simple, True))
    return "".join(out)


def route(proj, waypoints, stops):
    """A smooth path through the waypoints, and how far along it (0 to 1) each named stop falls."""
    pts = [proj(*w) for w in waypoints]
    d = smooth(pts)
    # Sample the same Catmull-Rom curve to measure lengths.
    n = len(pts)
    get = lambda i: pts[max(0, min(n - 1, i))]
    samples = [pts[0]]
    marks = [0]
    for i in range(n - 1):
        p0, p1, p2, p3 = get(i - 1), get(i), get(i + 1), get(i + 2)
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        for k in range(1, 21):
            t = k / 20
            u = 1 - t
            samples.append((u ** 3 * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * p2[0],
                            u ** 3 * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * p2[1]))
        marks.append(len(samples) - 1)
    cum = [0]
    for a, b in zip(samples, samples[1:]):
        cum.append(cum[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    total = cum[-1]
    out = []
    for name, idx in stops:
        x, y = pts[idx]
        out.append({"name": name, "x": round(x, 1), "y": round(y, 1), "t": round(cum[marks[idx]] / total, 3)})
    return d, out, round(total)


def places(proj, table):
    return {k: [round(v, 1) for v in proj(*ll)] for k, ll in table.items()}


def places(proj, table):
    return {k: [round(v, 1) for v in proj(*ll)] for k, ll in table.items()}


# Rivers set by hand from known points along their courses (Natural Earth's land file carries no rivers).
EUPHRATES = [(38.6, 38.5), (38.3, 38.25), (38.0, 37.6), (37.99, 37.03), (38.02, 36.83), (38.3, 36.2), (39.0, 35.95), (40.14, 35.33),
             (40.89, 34.55), (41.4, 34.42), (41.98, 34.37), (42.37, 34.13), (42.82, 33.64), (43.3, 33.42), (43.78, 33.35),
             (44.1, 33.0), (44.42, 32.54), (44.4, 32.03), (44.9, 31.6), (45.29, 31.31), (46.26, 31.04), (46.9, 31.0), (47.43, 31.0)]
TIGRIS = [(39.9, 38.4), (40.23, 37.91), (41.0, 37.75), (41.6, 37.6), (42.19, 37.33), (42.7, 36.9), (43.13, 36.34), (43.26, 35.46),
          (43.68, 34.6), (43.87, 34.2), (44.2, 33.75), (44.39, 33.34), (44.9, 33.0), (45.4, 32.65), (45.82, 32.5), (46.5, 32.2),
          (47.14, 31.84), (47.43, 31.0)]
SHATT = [(47.43, 31.0), (47.8, 30.5), (48.2, 30.2), (48.55, 29.95)]
NILE = [(30.85, 28.2), (30.8, 28.5), (30.75, 28.9), (31.0, 29.2), (31.1, 29.5), (31.25, 29.85), (31.25, 30.05), (31.15, 30.2)]
ROSETTA = [(31.15, 30.2), (30.9, 30.55), (30.65, 30.95), (30.42, 31.45)]
DAMIETTA = [(31.15, 30.2), (31.25, 30.6), (31.45, 30.95), (31.82, 31.45)]
