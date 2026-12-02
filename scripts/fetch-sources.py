#!/usr/bin/env python3
"""Download every raw source the site is built from, from its original publisher, into sources/.

    python scripts/fetch-sources.py            # everything (~310 MB), skips files already present
    python scripts/fetch-sources.py --force    # download again

Then: python scripts/build-data.py && python scripts/build-study.py (see README.md).

Each file is checked against the checksum recorded in SOURCES.md. Publishers (eBible.org above all) update
files in place, so a fresh download can differ from the copy this site was built from; that is reported, and
the build scripts then stop unless BIBLE_ACCEPT_SOURCE_CHANGES=1 is set. The Names of God lists are the site
owner's own selection and are not published elsewhere, so they ship in bundled-sources/ and are copied in.
"""

import argparse
import contextlib
import hashlib
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bible.other_sources import OTHER_SOURCES  # noqa: E402
from bible.paths import SITE  # noqa: E402
from bible.translations import TRANSLATIONS  # noqa: E402

# When this checkout sits inside the Fortress vault, downloads from the sites its shared gate knows (GitHub's
# raw files here) take that site's machine-wide turn (fortress_polite, since 2026-11-20): one request at a time
# per site across every tool on the machine, and a "too many requests" makes every reader wait. Other
# publishers, and a checkout anywhere else, download exactly as before.
_POLITE_HOME = next((p / "Tools" / "PoliteFetch" for p in Path(__file__).resolve().parents
                     if (p / "Tools" / "PoliteFetch" / "fortress_polite" / "__init__.py").is_file()), None)
if _POLITE_HOME is not None and str(_POLITE_HOME) not in sys.path:
    sys.path.append(str(_POLITE_HOME))
try:
    import fortress_polite as polite  # noqa: E402
except ImportError:
    polite = None
POLITE_WAIT_S = 600
POLITE_LEASE_S = 180     # renewed while a download streams; a killed run frees the site after this
COOLING_DOWN = (polite.CoolingDown,) if polite is not None else ()

USER_AGENT = "bible-project-fetch-sources/1.0 (+https://github.com/CYPKNFT/bible-project)"

# The STEPBible-Data files below are pinned to one commit, so a later fetch gets exactly these bytes.
# (TIPNR still tracks master, as it has since it was first fetched; its recorded checksum guards it.
# The pinned files and TIPNR can therefore drift apart — see SOURCES.md before building on both.)
STEPBIBLE_COMMIT = "94802ced31e63882ab42a86d79eb0017df4545e3"  # 2026-10-16


def stepbible(path: str) -> str:
    """Raw URL for one file in STEPBible-Data at the pinned commit (its names contain spaces and +)."""
    return f"https://raw.githubusercontent.com/STEPBible/STEPBible-Data/{STEPBIBLE_COMMIT}/{urllib.parse.quote(path)}"


# (checksum key in SOURCES.md, url, path under sources/, folder to unzip into or None)
DOWNLOADS = [
    (tid, f"https://ebible.org/Scriptures/{tid}_usfm.zip", f"ebible/{tid}/{tid}_usfm.zip", f"ebible/{tid}")
    for tid, *_ in TRANSLATIONS if tid not in OTHER_SOURCES
] + [
    (tid, url, f"converted/{tid}/{url.rsplit('/', 1)[-1]}", None) for tid, (_format, url) in OTHER_SOURCES.items()
] + [
    ("openbible", "https://a.openbible.info/data/cross-references.zip", "openbible/cross-references.zip", "openbible"),
    ("openbible-geo", "https://github.com/openbibleinfo/Bible-Geocoding-Data/archive/refs/heads/main.zip",
     "openbible-geo/Bible-Geocoding-Data.zip", "openbible-geo"),
    ("robertson-harmony", "https://www.gutenberg.org/files/36264/36264-h/36264-h.htm", "gutenberg/robertson-harmony-36264-h.htm", None),
    ("tipnr", "https://raw.githubusercontent.com/STEPBible/STEPBible-Data/master/Proper%20Nouns/"
     "TIPNR%20-%20Translators%20Individualised%20Proper%20Names%20with%20all%20References%20-%20STEPBible.org%20CC%20BY.txt",
     "stepbible/TIPNR.txt", None),
    ("torrey-xml", "https://ccel.org/ccel/t/torrey/ttt.xml", "ccel/ttt.xml", None),
    ("nave-xml", "https://ccel.org/ccel/n/nave/bible.xml", "ccel/bible.xml", None),
    ("easton-xml", "https://ccel.org/ccel/e/easton/ebd2.xml", "ccel/ebd2.xml", None),
    # Reference library, 2026-10-07 (SOURCES.md "Reference library"; how each is to be used: REFERENCE_LIBRARY.md beside this repository).
    ("isbe", "https://www.crosswire.org/ftpmirror/pub/sword/packages/rawzip/ISBE.zip", "crosswire/ISBE.zip", "crosswire/ISBE"),
    ("smith-xml", "https://ccel.org/ccel/s/smith_w/bibledict.xml", "ccel/smith-bibledict.xml", None),
    ("hitchcock-xml", "https://ccel.org/ccel/h/hitchcock/bible_names.xml", "ccel/hitchcock-bible-names.xml", None),
    ("fausset-ocr", "https://archive.org/download/bibleencyclopedi0000arfa_c4x1/bibleencyclopedi0000arfa_c4x1_djvu.txt",
     "archive-org/fausset-bible-encyclopedia-1900.txt", None),
    ("theographic", "https://github.com/robertrouse/theographic-bible-metadata/archive/refs/heads/master.zip",
     "theographic/theographic-bible-metadata.zip", "theographic"),
    ("openbible-topics", "https://a.openbible.info/data/topic-scores.zip", "openbible-topics/topic-scores.zip", "openbible-topics"),
    # Emoji stories reads this for each emoji's official name and qualification; build-emoji-stories.ts checks its
    # SHA-256 and stops if it differs. It was downloaded by hand until now, so a fresh clone could not build the game.
    ("unicode-emoji", "https://unicode.org/Public/emoji/15.1/emoji-test.txt", "unicode/emoji-test-15.1.txt", None),
    ("strongs", "https://github.com/openscriptures/strongs/archive/refs/heads/master.zip", "openscriptures/strongs.zip", "openscriptures/strongs"),
    ("hebrew-lexicon", "https://github.com/openscriptures/HebrewLexicon/archive/refs/heads/master.zip",
     "openscriptures/HebrewLexicon.zip", "openscriptures/HebrewLexicon"),
    ("thayer-ocr", "https://archive.org/download/thayer-lexicon/Thayer%20lexicon_djvu.txt", "archive-org/thayer-lexicon-1889.txt", None),
    ("josephus-antiquities", "https://www.gutenberg.org/cache/epub/2848/pg2848.txt", "gutenberg/josephus-antiquities-2848.txt", None),
    ("josephus-wars", "https://www.gutenberg.org/cache/epub/2850/pg2850.txt", "gutenberg/josephus-wars-2850.txt", None),
    ("josephus-life", "https://www.gutenberg.org/cache/epub/2846/pg2846.txt", "gutenberg/josephus-life-2846.txt", None),
    ("josephus-apion", "https://www.gutenberg.org/cache/epub/2849/pg2849.txt", "gutenberg/josephus-apion-2849.txt", None),
    # The rest of STEPBible-Data, 2026-10-17 (SOURCES.md "Build source checksum registry"; what each is
    # for: Pages/Study/ORIGINAL-LANGUAGES-PLAN.md). ~140 MB. Repo names keep their own quirks — two
    # spaces in "TFLSJ  0-5624", "Morphhology" in TEGMC, "CC-BY" in TAGNT where the rest say "CC BY".
    ("tahot-gen-deu", stepbible("Translators Amalgamated OT+NT/TAHOT Gen-Deu - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt"),
     "stepbible/TAHOT-Gen-Deu.txt", None),
    ("tahot-jos-est", stepbible("Translators Amalgamated OT+NT/TAHOT Jos-Est - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt"),
     "stepbible/TAHOT-Jos-Est.txt", None),
    ("tahot-job-sng", stepbible("Translators Amalgamated OT+NT/TAHOT Job-Sng - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt"),
     "stepbible/TAHOT-Job-Sng.txt", None),
    ("tahot-isa-mal", stepbible("Translators Amalgamated OT+NT/TAHOT Isa-Mal - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt"),
     "stepbible/TAHOT-Isa-Mal.txt", None),
    ("tagnt-mat-jhn", stepbible("Translators Amalgamated OT+NT/TAGNT Mat-Jhn - Translators Amalgamated Greek NT - STEPBible.org CC-BY.txt"),
     "stepbible/TAGNT-Mat-Jhn.txt", None),
    ("tagnt-act-rev", stepbible("Translators Amalgamated OT+NT/TAGNT Act-Rev - Translators Amalgamated Greek NT - STEPBible.org CC-BY.txt"),
     "stepbible/TAGNT-Act-Rev.txt", None),
    ("tbesh", stepbible("Lexicons/TBESH - Translators Brief lexicon of Extended Strongs for Hebrew - STEPBible.org CC BY.txt"),
     "stepbible/TBESH.txt", None),
    ("tbesg", stepbible("Lexicons/TBESG - Translators Brief lexicon of Extended Strongs for Greek - STEPBible.org CC BY.txt"),
     "stepbible/TBESG.txt", None),
    ("tflsj", stepbible("Lexicons/TFLSJ  0-5624 - Translators Formatted full LSJ Bible lexicon - STEPBible.org CC BY.txt"),
     "stepbible/TFLSJ-0-5624.txt", None),
    ("tflsj-extra", stepbible("Lexicons/TFLSJ extra - Translators Formatted full LSJ Bible lexicon - STEPBible.org CC BY.txt"),
     "stepbible/TFLSJ-extra.txt", None),
    ("tvtms", stepbible("Versification/TVTMS - Translators Versification Traditions with Methodology for Standardisation"
                        " for Eng+Heb+Lat+Grk+Others - STEPBible.org CC BY.txt"), "stepbible/TVTMS.txt", None),
    ("tehmc", stepbible("Morphology codes/TEHMC - Translators Expansion of Hebrew Morphology Codes - STEPBible.org CC BY.txt"),
     "stepbible/TEHMC.txt", None),
    ("tegmc", stepbible("Morphology codes/TEGMC - Translators Expansion of Greek Morphhology Codes - STEPBible.org CC BY.txt"),
     "stepbible/TEGMC.txt", None),
    # Apologetics fields, the Baptist footing, 2026-11-27 (SOURCES.md "Apologetics fields: the Baptist footing"; each is a
    # source record in content/apologetics/sources/ under the same key). The archive.org rows are its OCR text of the printed book; Gutenberg rows its plain-text edition.
    ("mcglothlin-confessions", "https://archive.org/download/baptistconfessio00mcgl/baptistconfessio00mcgl_djvu.txt",
     "archive-org/mcglothlin-baptist-confessions-1911.txt", None),
    ("mullins-why-true", "https://archive.org/download/whyischristianit00mull/whyischristianit00mull_djvu.txt",
     "archive-org/mullins-why-is-christianity-true-1905.txt", None),
    ("manly-inspiration", "https://archive.org/download/bibledoctrineofi00manl/bibledoctrineofi00manl_djvu.txt",
     "archive-org/manly-bible-doctrine-of-inspiration-1888.txt", None),
    ("dagg-theology", "https://archive.org/download/manualoftheology02dagg/manualoftheology02dagg_djvu.txt",
     "archive-org/dagg-manual-of-theology-1858.txt", None),
    ("clarke-demonstration", "https://archive.org/download/bim_eighteenth-century_a-demonstration-of-the-b_clarke-samuel_1706/bim_eighteenth-century_a-demonstration-of-the-b_clarke-samuel_1706_djvu.txt",
     "archive-org/clarke-demonstration-1706.txt", None),
    ("campbell-miracles", "https://archive.org/download/dissertationonmi00camp/dissertationonmi00camp_djvu.txt",
     "archive-org/campbell-dissertation-on-miracles-1762.txt", None),
    ("sherlock-tryal", "https://archive.org/download/bim_eighteenth-century_the-tryal-of-the-witness_sherlock-thomas_1729_0/bim_eighteenth-century_the-tryal-of-the-witness_sherlock-thomas_1729_0_djvu.txt",
     "archive-org/sherlock-tryal-of-the-witnesses-1729.txt", None),
    ("west-resurrection", "https://archive.org/download/observationsonhi00west/observationsonhi00west_djvu.txt",
     "archive-org/west-observations-resurrection-1747.txt", None),
    ("greenleaf-testimony", "https://archive.org/download/examinationoftes00gree/examinationoftes00gree_djvu.txt",
     "archive-org/greenleaf-testimony-of-the-evangelists-1846.txt", None),
    ("strauss-life-of-jesus", "https://archive.org/download/lifeofjesuscriti01stra/lifeofjesuscriti01stra_djvu.txt",
     "archive-org/strauss-life-of-jesus-eliot-1860-v1.txt", None),
    ("schweitzer-quest", "https://archive.org/download/questofhistorica00schwrich/questofhistorica00schwrich_djvu.txt",
     "archive-org/schweitzer-quest-1910.txt", None),
    ("westcott-hort-introduction", "https://archive.org/download/newtestamentinor82west/newtestamentinor82west_djvu.txt",
     "archive-org/westcott-hort-introduction-1882.txt", None),
    ("pusey-daniel", "https://archive.org/download/a604991500puseuoft/a604991500puseuoft_djvu.txt",
     "archive-org/pusey-daniel-the-prophet-1868.txt", None),
    ("sorley-moral-values", "https://archive.org/download/moralvaluesandth00sorluoft/moralvaluesandth00sorluoft_djvu.txt",
     "archive-org/sorley-moral-values-1918.txt", None),
    ("balfour-theism-humanism", "https://archive.org/download/theismandhumanis00balfuoft/theismandhumanis00balfuoft_djvu.txt",
     "archive-org/balfour-theism-and-humanism-1915.txt", None),
    ("anselm-proslogium", "https://archive.org/download/stanselmeproslog00anseuoft/stanselmeproslog00anseuoft_djvu.txt",
     "archive-org/anselm-deane-1903.txt", None),
    ("leibniz-monadology", "https://archive.org/download/monadologyotherp00gott/monadologyotherp00gott_djvu.txt",
     "archive-org/leibniz-monadology-latta-1898.txt", None),
    ("tacitus-annals", "https://archive.org/download/annalstranslated00taci/annalstranslated00taci_djvu.txt",
     "archive-org/tacitus-annals-church-brodribb-1884.txt", None),
    ("lucian-peregrinus", "https://archive.org/download/worksoflucianofs04luci/worksoflucianofs04luci_djvu.txt",
     "archive-org/lucian-works-fowler-1905-v4.txt", None),
    ("strauss-life-of-jesus-v2", "https://archive.org/download/lifeofjesuscriti02stra/lifeofjesuscriti02stra_djvu.txt",
     "archive-org/strauss-life-of-jesus-eliot-1860-v2.txt", None),
    ("lake-historical-evidence", "https://archive.org/download/historicaleviden00lakeuoft/historicaleviden00lakeuoft_djvu.txt",
     "archive-org/lake-historical-evidence-resurrection-1907.txt", None),
    ("racovian-catechism", "https://archive.org/download/racoviancatechis00rees/racoviancatechis00rees_djvu.txt",
     "archive-org/racovian-catechism-rees-1818.txt", None),
    ("grotius-satisfaction", "https://archive.org/download/defenceofcatholi00grot_0/defenceofcatholi00grot_0_djvu.txt",
     "archive-org/grotius-satisfaction-foster-1889.txt", None),
    ("kant-religion", "https://archive.org/download/religionwithin00kantuoft/religionwithin00kantuoft_djvu.txt",
     "archive-org/kant-religion-semple-1838.txt", None),
    ("campbell-nature-atonement", "https://archive.org/download/natureatonement01campgoog/natureatonement01campgoog_djvu.txt",
     "archive-org/campbell-nature-of-the-atonement-1867.txt", None),
    ("dale-atonement", "https://archive.org/download/atonementcongre00dalegoog/atonementcongre00dalegoog_djvu.txt",
     "archive-org/dale-atonement-1875.txt", None),
    ("troki-faith-strengthened", "https://archive.org/download/faithstrengthene00trok/faithstrengthene00trok_djvu.txt",
     "archive-org/troki-faith-strengthened-mocatta-1851.txt", None),
    ("driver-neubauer-isaiah-53", "https://archive.org/download/fiftythirdchapte02neub/fiftythirdchapte02neub_djvu.txt",
     "archive-org/driver-neubauer-isaiah-53-jewish-interpreters-v2-1877.txt", None),
    ("duncan-colloquia", "https://archive.org/download/colloquiaperipat00dunciala/colloquiaperipat00dunciala_djvu.txt",
     "archive-org/duncan-colloquia-peripatetica-knight-1871.txt", None),
    ("hume-enquiry", "https://www.gutenberg.org/cache/epub/9662/pg9662.txt",
     "gutenberg/hume-enquiry-9662.txt", None),
    ("hume-dialogues", "https://www.gutenberg.org/cache/epub/4583/pg4583.txt",
     "gutenberg/hume-dialogues-4583.txt", None),
    ("pascal-pensees", "https://www.gutenberg.org/cache/epub/18269/pg18269.txt",
     "gutenberg/pascal-pensees-trotter-18269.txt", None),
    ("pliny-letters", "https://www.gutenberg.org/cache/epub/2811/pg2811.txt",
     "gutenberg/pliny-letters-melmoth-2811.txt", None),
    ("suetonius-caesars", "https://www.gutenberg.org/cache/epub/6400/pg6400.txt",
     "gutenberg/suetonius-caesars-6400.txt", None),
    ("dostoevsky-karamazov", "https://www.gutenberg.org/cache/epub/28054/pg28054.txt",
     "gutenberg/dostoevsky-karamazov-garnett-28054.txt", None),
    ("james-varieties", "https://www.gutenberg.org/cache/epub/621/pg621.txt",
     "gutenberg/james-varieties-621.txt", None),
    ("aquinas-summa-part1", "https://www.gutenberg.org/cache/epub/17611/pg17611.txt",
     "gutenberg/aquinas-summa-part1-dominican-17611.txt", None),
    ("plato-euthyphro", "https://www.gutenberg.org/cache/epub/1642/pg1642.txt",
     "gutenberg/plato-euthyphro-jowett-1642.txt", None),
    ("kant-critique-pure-reason", "https://www.gutenberg.org/cache/epub/4280/pg4280.txt",
     "gutenberg/kant-critique-pure-reason-meiklejohn-4280.txt", None),
    ("kant-practical-reason", "https://www.gutenberg.org/cache/epub/5683/pg5683.txt",
     "gutenberg/kant-critique-practical-reason-abbott-5683.txt", None),
    ("draper-conflict", "https://www.gutenberg.org/cache/epub/1185/pg1185.txt",
     "gutenberg/draper-conflict-religion-science-1185.txt", None),
    ("white-warfare", "https://www.gutenberg.org/cache/epub/505/pg505.txt",
     "gutenberg/white-warfare-science-theology-505.txt", None),
    ("hodge-darwinism", "https://www.gutenberg.org/cache/epub/19192/pg19192.txt",
     "gutenberg/hodge-what-is-darwinism-19192.txt", None),
    ("darwin-origin", "https://www.gutenberg.org/cache/epub/1228/pg1228.txt",
     "gutenberg/darwin-origin-1859-1228.txt", None),
    ("darwin-life-letters", "https://www.gutenberg.org/cache/epub/2087/pg2087.txt",
     "gutenberg/darwin-life-letters-v1-2087.txt", None),
    ("paley-natural-theology", "https://archive.org/download/naturaltheologyo00pale/naturaltheologyo00pale_djvu.txt",
     "archive-org/paley-natural-theology-ware-1879.txt", None),
    # Apologetics step 10 (Suffering & doubt): Gutenberg was down for maintenance, so Las Casas is its #20321 as mirrored
    # on the Internet Archive; all three files match the held copies byte for byte.
    ("gregory-moralia", "https://archive.org/download/moralsonbookofjo01greguoft/moralsonbookofjo01greguoft_djvu.txt",
     "archive-org/gregory-moralia-v1-1844.txt", None),
    ("douglass-narrative", "https://archive.org/download/narrativeoflife1845doug/narrativeoflife1845doug_djvu.txt",
     "archive-org/douglass-narrative-1845.txt", None),
    ("las-casas-destruction", "https://archive.org/download/abriefaccountoft20321gut/20321.txt",
     "gutenberg/las-casas-destruction-20321.txt", None),
    # Apologetics step 11 (Faith & witness): both re-fetched and matched to the held copies byte for byte.
    ("spurgeon-soul-winner", "https://archive.org/download/soulwinnerorhowt00spur/soulwinnerorhowt00spur_djvu.txt",
     "archive-org/spurgeon-soul-winner-1895.txt", None),
    ("ryle-holiness", "https://archive.org/download/HolinessJ.C.Ryle1887/Holiness%20-%20J.C.%20Ryle%20-%201887_djvu.txt",
     "archive-org/ryle-holiness-1887.txt", None),
    # Apologetics step 12 (Reformed theology): all nine re-fetched and matched to the held copies byte for byte.
    ("schaff-creeds-3", "https://archive.org/download/creedsofchriste03scha/creedsofchriste03scha_djvu.txt",
     "archive-org/schaff-creeds-v3-1877.txt", None),
    ("vedder-short-history", "https://archive.org/download/shorthistoryofba00vedd/shorthistoryofba00vedd_djvu.txt",
     "archive-org/vedder-short-history-baptists-1907.txt", None),
    ("spurgeon-autobiography-v1", "https://archive.org/download/spurgeonsautobio01spuruoft/spurgeonsautobio01spuruoft_djvu.txt",
     "archive-org/spurgeon-autobiography-v1-1897.txt", None),
    ("spurgeon-autobiography-v4", "https://archive.org/download/spurgeonsautobio04spuruoft/spurgeonsautobio04spuruoft_djvu.txt",
     "archive-org/spurgeon-autobiography-v4-1900.txt", None),
    ("carey-enquiry", "https://archive.org/download/bim_eighteenth-century_an-enquiry-into-the-obli_carey-william_1792/"
     "bim_eighteenth-century_an-enquiry-into-the-obli_carey-william_1792_djvu.txt",
     "archive-org/carey-enquiry-1792.txt", None),
    ("owen-hebrews", "https://archive.org/download/expositionofepis184003owen/expositionofepis184003owen_djvu.txt",
     "archive-org/owen-hebrews-tegg-1840-v3.txt", None),
    ("warfield-beattie-introduction", "https://archive.org/download/apologeticsorrat01beat/apologeticsorrat01beat_djvu.txt",
     "archive-org/beattie-apologetics-warfield-1903.txt", None),
    ("flavel-providence", "https://archive.org/download/divineconductorm00flav/divineconductorm00flav_djvu.txt",
     "archive-org/flavel-mystery-providence-1840.txt", None),
    ("owen-death-of-death", "https://archive.org/download/saluselectorumsa00owen/saluselectorumsa00owen_djvu.txt",
     "archive-org/owen-death-of-death-1845.txt", None),
]
BUNDLED = [("faith-names", "cypherpunk-faith/faith-names.json"), ("faith-names-approved", "cypherpunk-faith/faith-names-approved.json")]


def recorded_checksums() -> dict[str, str]:
    table = (SITE / "SOURCES.md").read_text(encoding="utf-8")
    return {m.group(1): m.group(2) for m in re.finditer(r"^\| \[([\w-]+)\]\([^)]*\) \|.*\| ([0-9a-f]{16}) \|$", table, re.M)}


# Project Gutenberg rate-limits automated downloads with 503s (regardless of User-Agent), which used to
# abort the whole run part-way through. gutenberg.pglaf.org is one of its official mirrors and serves the
# same paths byte for byte, so a blocked file is simply fetched from there instead.
GUTENBERG = "https://www.gutenberg.org/"
GUTENBERG_MIRROR = "https://gutenberg.pglaf.org/"
ATTEMPTS = 5


def polite_turn(url: str):
    """The site's machine-wide turn when the shared gate is here and knows the site; otherwise no turn (None)."""
    if polite is None or polite.site_for(url).key not in {site.key for site in polite.SITES}:
        return contextlib.nullcontext()
    return polite.slot(url, max_wait_s=POLITE_WAIT_S, lease_s=POLITE_LEASE_S)


def record(turn, url: str, status: int, headers) -> None:
    """Tell the gate how the site answered (a 429 cools it down for every reader); not for a redirect elsewhere."""
    if turn is not None and polite.site_for(url).key == turn.site.key:
        turn.record(status, dict(headers.items()) if headers else {})


def fetch(url: str, target: Path) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    partial = target.with_suffix(target.suffix + ".part")
    # Each attempt download() makes takes its own turn, so a retry after a 429 waits out the site's cool-down.
    with polite_turn(url) as turn:
        try:
            with urllib.request.urlopen(request, timeout=120) as response, partial.open("wb") as out:
                record(turn, response.geturl(), response.status, response.headers)
                while chunk := response.read(1 << 20):
                    out.write(chunk)
                    if turn is not None:
                        turn.extend(POLITE_LEASE_S)
        except urllib.error.HTTPError as error:
            record(turn, error.geturl() or url, error.code, error.headers)
            raise
    partial.replace(target)


def download(url: str, target: Path) -> None:
    """Download one file, retrying transient failures and falling back to Gutenberg's mirror.

    Publishers go down, rate-limit or time out; one such blip used to lose every remaining file,
    and the next run started again from there. A missing file (404) still fails at once: that is
    the publisher withdrawing it, which no amount of retrying will fix.
    """
    urls = [url]
    if url.startswith(GUTENBERG):
        urls.append(GUTENBERG_MIRROR + url[len(GUTENBERG):])
    for attempt in range(1, ATTEMPTS + 1):
        for candidate in urls:
            try:
                return fetch(candidate, target)
            except urllib.error.HTTPError as err:
                if err.code == 404 and candidate == url:
                    raise  # only the publisher's own 404 is final; a mirror may simply not carry the file
                last = f"HTTP {err.code}"
            except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as err:
                last = type(err).__name__
            except COOLING_DOWN as err:
                # The gate has already waited POLITE_WAIT_S for the site; asking again sooner is what it forbids.
                raise SystemExit(f"{url}: {err}; try again later") from err
        if attempt == ATTEMPTS:
            raise SystemExit(f"{url}: {last} after {ATTEMPTS} attempts (the publisher may be down; try again later)")
        pause = 5 * attempt
        print(f"  {last}; retrying in {pause}s ({attempt}/{ATTEMPTS - 1})", flush=True)
        time.sleep(pause)


def checksum(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:16]


def sources_root() -> Path:
    """Where downloads go: BIBLE_SOURCES, else whichever sources/ the build scripts already read.

    bible/paths.py prefers a sources/ inside this repository and falls back to one beside it (the
    original project layout). Downloading must land in whichever of the two already holds the files:
    creating the other one builds a second copy that then shadows the real one for every build
    script. A fresh clone has neither and gets sources/ inside the repository, as README.md says.
    """
    if os.environ.get("BIBLE_SOURCES"):
        return Path(os.environ["BIBLE_SOURCES"]).resolve()
    inside, beside = SITE / "sources", SITE.parent / "sources"
    has_inside, has_beside = inside.is_dir(), beside.is_dir()
    if has_inside and has_beside:
        print(f"warning: a sources/ folder exists both inside ({inside}) and beside ({beside}) the repository. "
              f"Using the one inside; the builds read that one too, so {beside} is now ignored.")
    return beside if has_beside and not has_inside else inside


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--force", action="store_true", help="download files that are already present again")
    args = parser.parse_args()
    root = sources_root()
    root.mkdir(parents=True, exist_ok=True)
    recorded = recorded_checksums()
    changed = []
    for key, url, relative, unzip_to in DOWNLOADS:
        target = root / relative
        if args.force or not target.exists():
            print(f"downloading {key} …", flush=True)
            download(url, target)
        if unzip_to:
            with zipfile.ZipFile(target) as archive:
                archive.extractall(root / unzip_to)
        if checksum(target) != recorded.get(key):
            changed.append(key)
    for key, relative in BUNDLED:
        source = SITE / "bundled-sources" / relative
        (root / relative).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, root / relative)
        if checksum(root / relative) != recorded.get(key):
            changed.append(key)
    subprocess.run([sys.executable, str(Path(__file__).with_name("convert-other-bibles.py"))], check=True)
    print(f"sources ready in {root}")
    if changed:
        print(f"{len(changed)} file(s) differ from the copies this site was built from (the publisher updated them): {', '.join(changed)}")
        print("Build anyway with BIBLE_ACCEPT_SOURCE_CHANGES=1 set; the text may differ slightly from the live site.")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
