"""Dark mode for the Chapter Summary Studio: a straight tab at the foot of the Pipelines panel switches between the light look and
a very dark one, and the choice is remembered in the browser (owner, 2026-11-11). Installed by
chapter_summary_studio.page() after the Scenes pipeline; the dark palette rewrites the page's colour variables and the
few rules that hardcode a light colour. The large-picture view is dark already and is left alone.
"""
from __future__ import annotations

CSS = r"""
/* Always in view at the foot of the Pipelines panel: straight edges, no rounding. */
.primary #dark-tab{margin-top:auto;border-radius:0;border-top:1px solid rgba(255,255,255,.14);padding:16px 14px 4px;font-size:11px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:#b9c6bd;outline:none;cursor:pointer}
.primary #dark-tab:hover{background:transparent;color:#fff}
html{background:var(--bg)}
html.dark{color-scheme:dark;--bg:#070908;--paper:#0f1211;--ink:#e3e8e2;--muted:#8a958d;--green:#1f4a3b;--line:#1f2622;--gold:#d2a655;--soft:#161b18}
html.dark aside{background:#0b0e0d}
html.dark .primary{background:#0a1511}html.dark .primary button{color:#b9c6bd}html.dark .primary button:hover{background:#15271f}
html.dark .primary button.on{background:#e3e8e2;color:#0a1511;box-shadow:none}
html.dark aside .nav{background:transparent}
html.dark .mark,html.dark .nav:not(aside .nav),html.dark .read-link,html.dark .toolbar .primary,html.dark .view-tabs button.on,html.dark #gallery-run{background:#245a47;border-color:#245a47}
html.dark .tile,html.dark .book-tile{background:#141917;border-color:#242b27;color:#b4bfb6}
html.dark .tile{border-bottom-color:#c4503f}  /* the unfinished red underline, kept under the dark border colour */
html.dark .book-tile:hover{background:#1b221e;border-color:#3a473f}
html.dark .tile.selected,html.dark .book-tile.selected{background:#2a6b53;border-color:#2a6b53;color:#fff;box-shadow:0 0 0 2px #1a3a2e}
html.dark .badge{background:#161d19;color:#b4bfb6}
html.dark select,html.dark .outline{border-color:#2a322d}
html.dark .side-foot{border-top-color:#1f2622}
html.dark .summary,html.dark .scripture{color:#c9d1ca}
html.dark .legend i:not(.gold):not(.red):not(.green){background:#2a322d}
html.dark .progress{background:#1a201d}
html.dark .preview-note,html.dark .scene-notes{background:#1d1a12;border-color:#3a3220;color:#d2b26f}
html.dark .toast{color:#e08a6a}
html.dark .verse-link{background:#1a2a23;color:#9fd1b8}
html.dark .scripture p.evidence{background:#2a2410;outline-color:#2a2410}
html.dark .prompt-box{background:#0b0e0d}
html.dark .scene-frame,html.dark .gallery-grid button.blank{border-color:#2a322d;background:linear-gradient(160deg,#121715,#0d110f)}
html.dark .theme-row img,html.dark .theme-row .blank{background:linear-gradient(160deg,#121715,#0d110f)}
html.dark .theme-row:hover{border-color:#3a473f}html.dark .theme-row.on{background:#121715;border-color:#2a6b53}
html.dark .gallery-grid button{background:#121715}
html.dark #gallery-run:disabled{background:#1a201d;color:#5f6a62}
html.dark .tile.pics-done,html.dark .tile.draft,html.dark .tile.approved{border-bottom-color:var(--gold)}
html.dark .tile.pics-wait{border-bottom-color:#5f93c7}html.dark .book-tile.pics-wait::after,html.dark .legend .blue{background:#5f93c7}
"""

# The choice travels as a cookie too, so the server sends the page already dark (see install's dark argument) and a new
# tab never paints light first; this script only covers a page cached from before the cookie existed.
EARLY = ('<script>try{if(localStorage.getItem("studio-dark")==="1")document.documentElement.classList.add("dark")}'
         'catch(e){}</script>')
COOKIE = "studio-dark"
TAB = '<button id="dark-tab" type="button" aria-pressed="false">☾ <span>Dark mode</span></button></nav><aside>'

JS = r"""
(()=>{const tab=document.getElementById('dark-tab'),root=document.documentElement;
function paint(){const dark=root.classList.contains('dark');tab.querySelector('span').textContent=dark?'Light mode':'Dark mode';tab.firstChild.textContent=dark?'☀ ':'☾ ';tab.setAttribute('aria-pressed',dark?'true':'false')}
const remember=dark=>{document.cookie='studio-dark='+(dark?'1':'0')+';path=/;max-age=31536000;SameSite=Lax'};
tab.onclick=()=>{const dark=root.classList.toggle('dark');try{localStorage.setItem('studio-dark',dark?'1':'0')}catch(e){}remember(dark);paint()};
if(root.classList.contains('dark')&&!/(^|; )studio-dark=1/.test(document.cookie))remember(true);  // a browser that chose dark before the cookie existed
paint()})();
"""

# The page script first: EARLY brings its own closing script tag, which must not be matched. The tab goes at the foot
# of the Pipelines panel the Scenes view builds, so install() runs after chapter_scenes_view.install().
REPLACEMENTS = [("</style>", CSS + "</style>"), ("</script>", JS + "</script>"), ("<body>", "<body>" + EARLY), ("</nav><aside>", TAB)]


def wants_dark(cookie_header: str | None) -> bool:
    """True when the browser's cookies say the owner chose dark mode."""
    return any(part.strip() == f"{COOKIE}=1" for part in (cookie_header or "").split(";"))


def install(html: str, dark: bool = False) -> str:
    """Adds the dark-mode tab to the studio page; with dark=True the page arrives dark, so nothing flashes light. Each
    anchor must appear exactly once."""
    for anchor, _ in REPLACEMENTS:
        if html.count(anchor) != 1:
            raise ValueError(f"Studio page changed: expected {anchor!r} once, found {html.count(anchor)} times")
    for anchor, replacement in REPLACEMENTS:
        html = html.replace(anchor, replacement)
    if dark:
        if html.count('<html lang="en">') != 1:
            raise ValueError("Studio page changed: expected one <html lang=\"en\"> tag")
        html = html.replace('<html lang="en">', '<html lang="en" class="dark">')
    return html
