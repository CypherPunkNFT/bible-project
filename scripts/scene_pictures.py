"""Pictures of the key scenes, by theme (art style): the theme list, the exact text each picture is drawn from, its
hash, the file names and the pictures table in scenes.sqlite3. Standard library only, because the Studio (system Python)
and the picture maker (the image venv) both use it.
Docs: initiatives/chapter-scenes/README.md (sections Pictures; Themes and the gallery).
"""
from __future__ import annotations

import hashlib
import json
import re
from contextlib import closing
from pathlib import Path

import chapter_scenes

THEMES_FILE = chapter_scenes.DOCS / "themes.json"
THEME_ID = re.compile(r"[a-z0-9][a-z0-9-]{0,30}")
RESERVED = {"con", "prn", "aux", "nul", *(f"com{i}" for i in range(10)), *(f"lpt{i}" for i in range(10))}
WIDTH, HEIGHT, STEPS = 1344, 768, 16
THUMB_SIZE = (480, 270)  # 16:9 at the gallery's tile size
# How every picture is made; part of each picture's hash, so a change here redraws them all. Keep this exact text:
# the photographic pictures of 2026-11-07 were hashed with it.
RECIPE = f"FLUX.3 Image Klein bf16 (unsloth mirror) | {WIDTH}x{HEIGHT} | {STEPS} steps"
# A theme with "engine": "codex" is drawn by headless Codex's built-in image tool (ChatGPT login), not by the FLUX
# maker; codex_pictures.py brings those pictures in. Its own recipe keeps the two kinds of hash apart.
ENGINES = {"flux": RECIPE, "codex": f"Codex built-in image_gen (ChatGPT login) | centre-cropped to 16:9, {WIDTH}x{HEIGHT}"}
SCHEMA = ("CREATE TABLE IF NOT EXISTS pictures (key TEXT, writer TEXT, scene INTEGER, theme TEXT, file TEXT NOT NULL, "
          "prompt_sha256 TEXT NOT NULL, seed INTEGER NOT NULL, recipe TEXT NOT NULL, seconds REAL, made_at TEXT NOT NULL, "
          "PRIMARY KEY (key, writer, scene, theme))")
# The owner's look at each picture: "ok" (moved on from it in the large view) or "flagged" (marked wrong, with an
# optional note). A review belongs to one drawing: it counts only while made_at matches the picture's row, so a
# redrawn picture is unreviewed again.
REVIEWS_SCHEMA = ("CREATE TABLE IF NOT EXISTS picture_reviews (key TEXT, writer TEXT, scene INTEGER, theme TEXT, "
                  "made_at TEXT NOT NULL, verdict TEXT NOT NULL, note TEXT NOT NULL, reviewed_at TEXT NOT NULL, "
                  "PRIMARY KEY (key, writer, scene, theme))")
VERDICTS = ("ok", "flagged")
NOTE_LIMIT = 1000


def load_themes(path: Path = THEMES_FILE) -> list[dict]:
    """themes.json, checked: every id is safe as a folder name and in a URL, and unique."""
    themes = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(themes, list) or not themes:
        raise ValueError(f"{path.name}: expected a non-empty list of themes")
    seen: set[str] = set()
    for theme in themes:
        if not isinstance(theme, dict) or not all(isinstance(theme.get(f), str) for f in ("id", "name", "description", "style")):
            raise ValueError(f"{path.name}: each theme needs text fields id, name, description and style; got {theme!r}")
        tid = theme["id"]
        if not THEME_ID.fullmatch(tid) or tid in RESERVED or tid in seen:
            raise ValueError(f"{path.name}: theme id {tid!r} is repeated or not lowercase letters, digits and dashes")
        if theme.get("engine", "flux") not in ENGINES:
            raise ValueError(f"{path.name}: theme {tid!r} has engine {theme['engine']!r}; expected one of {sorted(ENGINES)}")
        seen.add(tid)
    return themes


def recipe_for(theme: dict) -> str:
    return ENGINES[theme.get("engine", "flux")]


def picture_text(style: str, prompt: str) -> str:
    """The exact text the image model reads. With no style it is the prompt alone (the photographic pictures)."""
    return f"{style}\n\nScene: {prompt}" if style else prompt


def picture_hash(text: str, recipe: str = RECIPE) -> str:
    return hashlib.sha256(f"{recipe}\n{text}".encode("utf-8")).hexdigest()


def seed_for(key: str, writer: str, scene: int) -> int:
    """One seed per scene, the same in every theme, so themes differ by style alone."""
    return int.from_bytes(hashlib.sha256(f"{key}|{writer}|{scene}".encode("utf-8")).digest()[:4], "big")


def picture_name(theme: str, key: str, writer: str, scene: int, thumb: bool = False) -> str:
    """e.g. flat-cartoon/haiku/1SA-17-0.webp, or flat-cartoon/haiku/thumbs/1SA-17-0.webp (scene is 0-based)."""
    code, chapter = key.split(":")
    return f"{theme}/{writer}/{'thumbs/' if thumb else ''}{code}-{chapter}-{scene}.webp"


class Pictures:
    """The pictures table beside the scenes. Refuses the table as it was before themes (no theme column)."""

    def __init__(self, store: chapter_scenes.Store | None = None, themes: list[dict] | None = None):
        self.store = store or chapter_scenes.Store()
        self.dir = self.store.path.parent / "pictures"
        self.themes = themes or load_themes()
        self.ids = [t["id"] for t in self.themes]
        self.flux_ids = [t["id"] for t in self.themes if t.get("engine", "flux") == "flux"]  # the FLUX maker's themes
        with closing(self.store.connect()) as db, db:
            columns = [row[1] for row in db.execute("PRAGMA table_info(pictures)")]
            if columns and "theme" not in columns:
                raise RuntimeError("The pictures table has no theme column yet; run the one-off themes migration "
                                   "(initiatives/chapter-scenes/README.md) with the Studio stopped.")
            db.execute(SCHEMA)
            db.execute(REVIEWS_SCHEMA)
            db.execute("PRAGMA journal_mode=WAL")  # the picture maker writes while the Studio reads

    def theme(self, theme_id) -> dict:
        for theme in self.themes:
            if theme["id"] == theme_id:
                return theme
        raise ValueError(f"Unknown theme {theme_id!r}; expected one of {', '.join(self.ids)}")

    def save(self, *, theme: str, key: str, writer: str, scene: int, sha: str, seed: int, seconds: float,
             made_at: str) -> None:
        with closing(self.store.connect()) as db, db:
            db.execute("INSERT OR REPLACE INTO pictures (key, writer, scene, theme, file, prompt_sha256, seed, recipe, "
                       "seconds, made_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
                       (key, writer, scene, theme, picture_name(theme, key, writer, scene), sha, seed,
                        recipe_for(self.theme(theme)),
                        seconds, made_at))

    def review(self, *, theme: str, key: str, writer: str, scene: int, verdict: str, note: str = "") -> dict:
        """Record the owner's verdict on the picture as drawn now. The note is kept only with a flag."""
        self.theme(theme)
        if verdict not in VERDICTS:
            raise ValueError(f"Verdict {verdict!r}; expected one of {VERDICTS}")
        if not isinstance(scene, int) or isinstance(scene, bool) or not isinstance(note, str) or len(note) > NOTE_LIMIT:
            raise ValueError(f"Expected a whole scene number and a note of at most {NOTE_LIMIT} characters")
        note = note.strip() if verdict == "flagged" else ""
        with closing(self.store.connect()) as db, db:
            row = db.execute("SELECT made_at FROM pictures WHERE key=? AND writer=? AND scene=? AND theme=?",
                             (key, writer, scene, theme)).fetchone()
            if not row:
                raise ValueError(f"No {theme} picture for {key} {writer} scene {scene} to review")
            db.execute("INSERT OR REPLACE INTO picture_reviews (key, writer, scene, theme, made_at, verdict, note, "
                       "reviewed_at) VALUES (?,?,?,?,?,?,?,datetime('now'))", (key, writer, scene, theme, row[0], verdict, note))
        return {"verdict": verdict, "note": note}

    def reviews(self, theme_id: str) -> dict:
        """{(key, writer, scene): (verdict, note)} for the theme's pictures as drawn now."""
        with closing(self.store.connect()) as db:
            rows = db.execute("SELECT r.key, r.writer, r.scene, r.verdict, r.note FROM picture_reviews r JOIN pictures p "
                              "ON p.key=r.key AND p.writer=r.writer AND p.scene=r.scene AND p.theme=r.theme "
                              "AND p.made_at=r.made_at WHERE r.theme=?", (theme_id,)).fetchall()
        return {row[:3]: row[3:] for row in rows}

    def states(self, key: str | None = None, theme_ids: list[str] | None = None):
        """Every scene in every theme as a dict: theme, key, writer, scene, title, verses, text, sha, fresh. A picture
        is fresh only while its row's hash matches the text it would be drawn from now and its file exists."""
        where, args = ("WHERE key=?", (key,)) if key else ("", ())
        with closing(self.store.connect()) as db:
            made = {row[:4]: row[4] for row in
                    db.execute(f"SELECT theme, key, writer, scene, prompt_sha256 FROM pictures {where}", args)}
            rows = db.execute(f"SELECT key, writer, payload FROM scenes {where}", args).fetchall()
        for theme in self.themes:
            if theme_ids and theme["id"] not in theme_ids:
                continue
            for k, writer, payload in rows:
                for index, scene in enumerate(json.loads(payload)["scenes"]):
                    text = picture_text(theme["style"], scene["prompt"])
                    sha = picture_hash(text, recipe_for(theme))
                    fresh = (made.get((theme["id"], k, writer, index)) == sha
                             and (self.dir / picture_name(theme["id"], k, writer, index)).is_file())
                    yield {"theme": theme["id"], "key": k, "writer": writer, "scene": index, "title": scene["title"],
                           "verses": [scene["verse_start"], scene["verse_end"]], "text": text, "sha": sha,
                           "fresh": fresh}

    def pending(self, theme_ids: list[str] | None = None) -> list[dict]:
        return [s for s in self.states(theme_ids=theme_ids) if not s["fresh"]]

    def urls(self, state: dict) -> dict:
        """The picture's URL and its small version's (the full one until a small one exists); ?v= changes on a redraw.
        Relative, so the page works at / on 8947 and at /office/ on the preview."""
        name = picture_name(state["theme"], state["key"], state["writer"], state["scene"])
        thumb = picture_name(state["theme"], state["key"], state["writer"], state["scene"], thumb=True)
        version = f"?v={state['sha'][:8]}"
        full = f"pictures/{name}{version}"
        return {"full": full, "thumb": f"pictures/{thumb}{version}" if (self.dir / thumb).is_file() else full}

    def chapter(self, key: str) -> dict:
        """{writer: {scene index: {theme: urls}}} for the chapter's fresh pictures."""
        result: dict = {}
        for state in self.states(key):
            if state["fresh"]:
                result.setdefault(state["writer"], {}).setdefault(state["scene"], {})[state["theme"]] = self.urls(state)
        return result

    def summary(self) -> list[dict]:
        """Each theme with its counts and a sample picture, for the side panel (one pass; not for polling)."""
        counts = {tid: {"made": 0, "total": 0, "sample": None} for tid in self.ids}
        for state in self.states():
            count = counts[state["theme"]]
            count["total"] += 1
            if state["fresh"]:
                count["made"] += 1
                count["sample"] = count["sample"] or self.urls(state)["thumb"]
        return [{"id": t["id"], "name": t["name"], "description": t["description"], **counts[t["id"]]}
                for t in self.themes]

    def progress(self) -> dict:
        """{theme id: {chapter key: [scenes, drawn, approved, flagged]}} behind the page's Finished and Unfinished:
        a chapter is finished when every drawn picture has been looked at, approved or flagged alike; a drawn (or
        redrawn) picture not yet looked at leaves it unfinished, and pictures not drawn yet do not count (owner,
        2026-11-11)."""
        result: dict = {tid: {} for tid in self.ids}
        reviews = {tid: self.reviews(tid) for tid in self.ids}
        for state in self.states():
            row = result[state["theme"]].setdefault(state["key"], [0, 0, 0, 0])
            row[0] += 1
            if state["fresh"]:
                row[1] += 1
                verdict = reviews[state["theme"]].get((state["key"], state["writer"], state["scene"]), (None,))[0]
                if verdict == "ok":
                    row[2] += 1
                elif verdict == "flagged":
                    row[3] += 1
        return result

    def gallery(self, theme_id: str) -> list[list]:
        """Every scene in the theme in Bible order (chapter, then verse): [key, writer, scene, title, first verse, last verse, full, thumb,
        verdict, note]. full and thumb are None for a scene whose picture is not drawn (or not fresh) yet; verdict is
        "ok", "flagged" or None (not looked at)."""
        self.theme(theme_id)
        order = {k: i for i, k in enumerate(chapter_scenes.all_keys())}
        # Bible order: by chapter, then by verse (not by scene number: the writer lists the main scene first).
        items = sorted(self.states(theme_ids=[theme_id]),
                       key=lambda s: (order.get(s["key"], 0), s["writer"], *s["verses"], s["scene"]))
        reviews = self.reviews(theme_id)
        return [[s["key"], s["writer"], s["scene"], s["title"], *s["verses"],
                 *(self.urls(s).values() if s["fresh"] else (None, None)),
                 *(reviews.get((s["key"], s["writer"], s["scene"]), (None, None)) if s["fresh"] else (None, None))]
                for s in items]
