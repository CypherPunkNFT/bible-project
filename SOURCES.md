## Shareable verse cards — registered 10 November 2026 (local preview only; nothing published)

The verse card pages at `/verse-cards` and the shared card generator in `src/lib/verse-card/` (design:
[docs/features/verse-cards/design.md](docs/features/verse-cards/design.md)). **No new source.** The words are the
Berean Standard Bible (already listed, public domain), printed on every card with "Berean Standard Bible ·
bibleguide.io"; the lettering is the site's own Literata and Archivo (already listed, SIL Open Font Licence); the
star, olive sprig, low sun and rule are line drawings made for this feature in `src/lib/verse-card/ornaments.ts`, not
downloaded pictures. Pictures are drawn on the visitor's own device; nothing is uploaded.

## Your name in Hebrew, Greek and Aramaic — registered 9 November 2026 (local preview only; nothing published)

The name tool at `/name-in-hebrew` (design: [docs/features/name-in-hebrew/design.md](docs/features/name-in-hebrew/design.md)).
Spelling by sound is rule-based code with no source. Bible spellings and meanings come from the site's own Biblical baby
names files (registered below); [scripts/name-in-hebrew/build_name_forms.py](scripts/name-in-hebrew/build_name_forms.py)
adds two small files from the Strong's dictionaries already in this register. One font file is new.

| What | How it was used | Licence / terms | Credit on the page |
|---|---|---|---|
| Strong's Hebrew dictionary, Open Scriptures `HebrewStrong.xml` (already listed) | `hebrew-behind.json`: the Hebrew name behind 25 New Testament names (John: יוֹחָנָן), only entries Strong's tags as proper names, with the first word of Strong's usage as the English name (6 changed to the Berean's spelling, e.g. Nethanel); `bible-words.json`: the Hebrew of 11 Bible words people use as names (Grace חֵן) and of God's name, shown unpointed as יהוה | Text public domain; this edition **CC BY 4.0**, credit Open Scriptures | "Hebrew and Greek spellings: Strong's Concordance (Open Scriptures edition)" |
| Strong's Greek dictionary, Ulrik Petersen's `strongsgreek.xml` (already listed) | `bible-words.json`: the Greek of those words (χάρις) | Public domain | as above |
| **Noto Sans Syriac** 400, Syriac subset only, from npm `@fontsource/noto-sans-syriac` 5.3.0 (published 2026-07-19), file `noto-sans-syriac-syriac-400-normal.woff2`, 16,932 bytes, SHA-256 `b3cd4308cd4ea3677d722f1dddff516dace4edaa34c9a158529f76914168ba23` | Copied into `src/pages/name-in-hebrew/fonts/` with its licence (`OFL-noto-sans-syriac.txt`); loaded only by the name page and only for Syriac letters (U+0700–074F). No npm dependency was added | Font: **SIL Open Font License 1.1**, © 2022 The Noto Project Authors (may be bundled and served) | "Syriac letters: Noto Sans Syriac (SIL Open Font License)" |

The four Aramaic names Scripture itself gives (Yeshua, Cephas, Thomas, Tabitha) are written by hand in
`src/pages/name-in-hebrew/aramaic-names.json`, each with the Berean verse that names it; no Peshitta text was used or
claimed. Verse references are to the Berean Standard Bible (already listed, public domain).

## Biblical converter — registered 9 November 2026 (local preview only; nothing published)

The converter at `/converter` (design: [docs/features/biblical-converter/design.md](docs/features/biblical-converter/design.md)).
It uses no new source and downloads nothing. Every unit's modern size comes from the Berean Standard Bible's own
footnotes, kept word for word in [src/pages/converter/units.ts](src/pages/converter/units.ts) with their verses and
checked against the project's USFM copy by `units.test.ts`; the examples' verses are read from the Berean files the
site already serves.

| What | How it was used | Licence / terms | Credit on the page |
|---|---|---|---|
| Berean Standard Bible USFM footnotes (already listed, [engbsb](../sources/ebible/engbsb/)) | 37 footnotes quoted word for word as each unit's source (for example Judges 3:16, "A cubit is approximately 18 inches or 45.7 centimeters."); the ratios Scripture states (Exodus 30:13, 16:36, 38:25–26; Ezekiel 40:5, 45:11–14) | **Public domain** (dedicated 2023) | "Scripture quotations are from the Berean Standard Bible (public domain)." |
| Berean Standard Bible plain text (already listed, `data/plain/bsb/`) | The 21 examples' verses, quoted when a reader opens one | Public domain | as above |

## Biblical baby names — registered 7 November 2026 (local preview only; nothing published)

The name pages at `/baby-names` (design: [docs/features/baby-names/design.md](docs/features/baby-names/design.md)).
[scripts/bible/build_baby_names.py](scripts/bible/build_baby_names.py) builds `data/baby-names/` (one index and one file
per name) and `src/data/baby-names/person-links.json` from sources already listed in this register; no new download was
made. Verse wording is never copied into these files: the pages quote it from the Berean files the site already serves.

| What | How it was used | Licence / terms | Credit on the page |
|---|---|---|---|
| STEP Bible TIPNR (already listed, `tipnr`) | Who bears each name, their sex, period and every reference; the Hebrew or Greek form and its Strong's number | **CC BY 4.0** | "People data: STEP Bible", linked to www.STEPBible.org |
| Strong's Hebrew dictionary, Open Scriptures `HebrewStrong.xml` inside `hebrew-lexicon` (already listed) | Only Strong's own `<w>`, `<source>`, `<meaning>` and `<usage>` text: the meaning, the root word, the origin language. Not the abridged BDB lines in `StrongHebrewG.xml` | Text public domain; this edition **CC BY 4.0**, credit Open Scriptures | "Meanings: Strong's Concordance, Open Scriptures edition" |
| Strong's Greek dictionary, Ulrik Petersen's `strongsgreek.xml` inside `strongs` (already listed) | The same, for New Testament names | Public domain | as above |
| Berean Standard Bible USFM and plain text (already listed) | The Strong's-tagged names in each verse; the Berean's own name notes ("Naomi means pleasant"); the quoted verses | Public domain | "Scripture quotations are from the Berean Standard Bible (public domain)." |
| Hitchcock's *Bible Names Dictionary* (already listed, `hitchcock-xml`) | Only a closed "Older dictionary meaning" line where it differs; never a headline | Text public domain | Named on a page only when that line is shown |
| Easton's *Illustrated Bible Dictionary* (1897), CCEL plain text (already listed, `easton-txt`) | Quoted, word for word, only in the citation of a hand-checked meaning where Strong's alone is silent or ambiguous (Esther "star", Elijah, Elisha, Matthew, Michal), and in the explanation of three names left uncertain (Mary, Miriam, Jesse); never read by the build and never a headline on its own | Text public domain | "Also cited: Easton's Illustrated Bible Dictionary (1897), public domain." on pages that cite it |
| US Social Security Administration national baby-name file, `names.zip` | **Optional and not on this PC.** ssa.gov refused the scripted download (HTTP 403), so it is not in `scripts/fetch-sources.py`. When saved by hand to `../sources/ssa/names.zip`, the build adds "Popular today" ranks; without it that sort is hidden. Record its data year and checksum here when it is added | US government work, public domain | "US popularity: Social Security Administration, <year>" |

## Bible Wordle — registered 7 November 2026 (local preview only; nothing published)

The daily word game at `/games/wordle` (design: [docs/features/bible-wordle/design.md](docs/features/bible-wordle/design.md)).
Its answers, verses and schedule are the site's own hand-made selection, checked against the Berean Standard Bible already
listed here; the allowed guesses add one outside word list. [scripts/build-wordle.ts](scripts/build-wordle.ts) builds
`src/data/wordle/answers.json`, `daily.json` and `guesses.json`; only those three ship.

| What | How it was used | Licence / terms | Checksum |
|---|---|---|---|
| **ENABLE** word list ("Enhanced North American Benchmark Lexicon"), `enable1.txt`, downloaded 2026-11-07 from https://raw.githubusercontent.com/dolph/dictionary/master/enable1.txt into the project's raw sources folder, `../sources/enable/enable1.txt` from the site (172,823 words) | Its 8,636 five-letter words are most of the game's allowed guesses (9,450 in all, with the five-letter words of the BSB, WEB, KJV and ASV and every answer, minus a short block list). The build script checks the checksum and stops if the file differs. | **Public domain**; credit "ENABLE word list (public domain)" | sha256 `3f16130220645692ed49c7134e24a18504c2ca55b3c012f7290e3e77c63b1a89` |
| Berean Standard Bible, World English Bible, King James Version, American Standard Version (already listed below) | Every answer's verse is a BSB verse containing the word; the four Bibles' five-letter words join the allowed guesses | Public domain | — |

## Bible crossword — registered 9 November 2026 (local preview only; nothing published)

The crossword game at `/games/crossword` (design: [docs/features/bible-crossword/design.md](docs/features/bible-crossword/design.md)).
It adds **no new source**: [scripts/build-crossword.ts](scripts/build-crossword.ts) builds `src/data/crossword/clues.json`
(the only file that ships) once, with no model and no network, from data already listed here: the people records
(`data/study/people.json` and each person's file), the curated places of Map quest (`src/data/map-quest/places.json`, with
`data/places.json` for their books), Bible Wordle's 455 words, and the question bank (`data/questions/bank.json`, trivia and
lesson questions only). Place and word clues quote the Berean Standard Bible (public domain) with the answer blanked. The
grid is laid out in the browser by the shared puzzle generator in `src/lib/puzzles/`, also used by the puzzle maker.

## Emoji stories — registered 9 November 2026 (local preview only; nothing published)

The emoji puzzle game at `/games/emoji-stories` (design: [docs/features/emoji-stories/design.md](docs/features/emoji-stories/design.md)).
Its 106 puzzles, clue words, titles and Daily schedule are the site's own hand-made selection; every clue word is checked
against the Berean Standard Bible already listed here. [scripts/build-emoji-stories.ts](scripts/build-emoji-stories.ts)
builds `src/data/emoji-stories/emoji.json`, `daily.json` and the review sheet; `stories.json`, `emoji.json` and
`daily.json` ship.

| What | How it was used | Licence / terms | Checksum |
|---|---|---|---|
| Unicode **emoji-test.txt**, Emoji 15.1, from https://unicode.org/Public/emoji/15.1/emoji-test.txt, kept in the project's raw sources folder as `../sources/unicode/emoji-test-15.1.txt` from the site (5,325 lines) | Only the official name, Emoji version and qualification of the emoji the puzzles use are copied into `emoji.json` (names read aloud by screen readers and shown under a picture a device cannot draw); the tests and the build refuse an emoji not in it, newer than 13.0, or not fully qualified. The build script checks the checksum and stops if the file differs. | Unicode License v3 (free use, copying and modification with Unicode's copyright and permission notice kept; recorded in [NOTICE.md](NOTICE.md)); file header "© 2023 Unicode®, Inc." | sha256 `d876ee249aa28eaa76cfa6dfaa702847a8d13b062aa488d465d0395ee8137ed9` |
| Berean Standard Bible (already listed below) | Every clue word is a word of the puzzle's BSB passage; the reveal quotes the key verse from the site's own BSB text | Public domain | — |

## Audio Bible verse timings — registered 25 October 2026 (local preview only; nothing published)

The Read alongside panel on `/listen/asv` highlights the verse being read. The verse start times were worked out
once, on this PC, from the public-domain LibriVox ASV recording and the public-domain ASV text already listed here.
The tools below made them and are not part of the site; only the resulting times
(`src/data/listen/asv-timing/`, about 400 KB) are. How: [Plans/AUDIO-FOLLOW-ALONG.md](../Plans/AUDIO-FOLLOW-ALONG.md).

| What | How it was used | Licence / terms |
|---|---|---|
| Qwen3-ASR-1.7B (Alibaba Qwen, Hugging Face `Qwen/Qwen3-ASR-1.7B`, revision `7278e1e70fe2`) | Speech-to-text of the recording, run locally | **Apache 2.0** |
| Qwen3-ForcedAligner-0.6B (`Qwen/Qwen3-ForcedAligner-0.6B`, revision `c7cbfc2048c4`) | The time of every spoken word, run locally | **Apache 2.0** |
| `qwen-asr` 0.0.6 (Python package from QwenLM) | Runs the two models | **Apache 2.0** |
| Whisper large-v3 (OpenAI) through `faster-whisper` 1.2.1 | An independent check of sampled verse starts | **MIT** (model and package) |

## Bible Guide phone app — registered 2026-10-24 (on the PC and the test emulator only; nothing published)

The app in [App/](../App/DESIGN.md) ships its own copy of six Bible texts, built from this site's generated
`data/text/` by `App/scripts/build-bible-db.py` into `App/assets/bible/bible.db`. Each text is already registered
below in the build source checksum registry. The app adds no new text and shows the same words as the site.

| Version in the app | Source file (registry row below) | Licence | Checksum |
|---|---|---|---|
| Berean Standard Bible (BSB, the default) | [engbsb](sources/ebible/engbsb/) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | `b77cc2d5161b0361…` |
| King James Version (KJV), with the Apocrypha | [eng-kjv](sources/ebible/eng-kjv/) | **Public domain** (in the US) | `0e0359e9e488582a…` |
| World English Bible (WEB) | [engwebp](sources/ebible/engwebp/) | **Public domain** | `99ea438ef8a6a20a…` |
| American Standard Version (ASV) | [eng-asv](sources/ebible/eng-asv/) | **Public domain** (1901) | `a9420074e1d96f87…` |
| Young's Literal Translation (YLT) | [engylt](sources/ebible/engylt/) | **Public domain** (1898) | `e50e55320bd5352e…` |
| Majority Standard Bible (MSB) | [engmsb](sources/ebible/engmsb/) | **Public domain** (dedicated 2023) | `fdaab9c32190ba0b…` |

What the app adds, all free to use and ship inside an app:

| What | Used for | Licence |
|---|---|---|
| **Literata** reading font (Type Together for Google), through `@expo-google-fonts/literata` 0.4.3 | The Bible text, as on the site | Font: **SIL Open Font License 1.1** (font may be bundled; credit shown in the app's Settings). Package code: MIT |
| **Archivo** (Omnibus-Type, for Google), through `@expo-google-fonts/archivo` 0.4.2 (added 2026-11-10) | The site's word font for headers, menus, eyebrows and buttons, so the app's frame matches bibleguide.io | Font: **SIL Open Font License 1.1** (may be bundled). Package code: MIT |
| **Noto Serif Hebrew** (Google), through `@expo-google-fonts/noto-serif-hebrew` 0.4.2 (added 2026-11-10) | Hebrew words, in the same face the site uses | Font: **SIL Open Font License 1.1** (may be bundled). Package code: MIT |
| **JetBrains Mono** (JetBrains), through `@expo-google-fonts/jetbrains-mono` 0.4.1 (added 2026-11-11) | The site's small mono labels ("JetBrains Mono Variable" in printables.css, life.css, sermon-notes.css…), first the Resources page's "Printables" label | Font: **SIL Open Font License 1.1** (may be bundled). Package code: MIT |
| `lucide-react-native` 1.11.0 (added 2026-11-10) | The same line icons the site draws with `lucide-react` (header, menu, page links, buttons) | **ISC** |
| Expo SDK 58 (`expo` 58.0.19, `expo-router` 58.0.26, `expo-sqlite` 58.0.14, `expo-font`, `expo-splash-screen`) | The app framework, pages, on-phone databases | MIT. SQLite itself is public domain |
| React 19.3 and React Native 0.88 | Drawing the app | MIT |
| Uniwind 1.13 and Tailwind CSS 4.3 | The site's palette and styling classes | MIT |
| Zustand 5.0 | Remembering the reading place and settings | MIT |
| `react-native-svg` 15.16.0, `@expo/vector-icons` 15.1.1 (Feather and Material Community icons) | Library charts, Home card art, icons | MIT |
| `expo-audio` 58.0.10, `@react-native-community/slider` 5.2.1 | Playing the ASV recording, with its seek bar | MIT |
| `react-native-webview` 14.0.1 | Showing the Streetlights videos through YouTube's privacy-enhanced embed, as the site does | MIT |
| `maplibre-gl` 6.12.0, `pmtiles` 4.5.0, `@protomaps/basemaps` 5.7.2 (the site's own copies, bundled into the app's street-map page, 2026-10-29) | The atlas's street map, Ancient Cities and Paul's journey, drawn by the site's map code inside the app; the map pieces load from bibleguide.io/atlas-tiles/ | BSD-3-Clause |
| `d3-geo` 3.1.1 | The globe and flat map of the Muslim world on the Islam page (map projections only), as on the site | ISC |
| `expo-file-system` 58.0.12, `expo-sharing` 58.0.20 | Saving the Scholars page's source index as a CSV file and handing it to the phone's share sheet, where the site downloads it | MIT |
| `@shopify/react-native-skia` 2.14.0 (the version Expo SDK 58 pairs with; added 2026-10-30) | Drawing the Connections page's cross-reference arcs, 141,709 faint strokes whose colour builds up where they cross, as the site's canvas draws them. Adds about 3–4 MB to the Android download | MIT |
| `d3-hierarchy` 3.1.2 (added 2026-11-11) | Laying out the Testimonies page's invitation tree, with the same library and spacing the site uses | ISC |
| `qrcode` 1.5.4 (added 2026-11-11) | Drawing an invitation's QR code on the Testimonies page, with the same library and settings the site uses (level M, four modules of margin) | MIT |
| `expo-clipboard` ~58.0.4 (added 2026-11-11) | "Copy link" for an invitation or private access link on the Testimonies page, where the site uses the browser's clipboard | MIT |
| `expo-crypto` ~58.0.7 (added 2026-11-11) | Random bytes for a new private access key on the Testimonies page, where the site uses the browser's crypto | MIT |
| `minisearch` 7.2.0 and `stemmer` 2.0.1 (added 2026-11-12) | The Apologetics question library's word search, the same two libraries and settings the site's search uses (whole words, English word forms, one wrong letter forgiven on longer words) | MIT |

Second round (2026-10-24): the Library, the reader's extras and Listen use the site's own registered data
(chapter figures, AI chapter summaries, OpenBible.info cross-references, places, topics, hymns, who ruled),
copied into the app's Bible database. Listen also uses two outside sources, the same ones the site's `/listen` uses:

| What | How the app uses it | Licence / terms |
|---|---|---|
| Complete ASV read by Ron Altman, LibriVox (`bible_asv_complete_2112_librivox`), 129 MP3 files | Streamed from archive.org when the listener presses play; nothing downloaded or bundled | **Public domain** (LibriVox recordings are dedicated to the public domain). Credit: *Ron Altman, LibriVox* |
| Streetlights videos on YouTube (the owner's selections, as on the site) | Played in YouTube's own embedded player; the app stores only video ids and playlist links | YouTube's embed terms; the videos remain Streetlights'. Credit shown beside the player |

Reading, search, the Library and everything you save work fully offline and send nothing anywhere. Only Listen
needs a connection, and it contacts only YouTube and archive.org, when you press play.

<!-- open-workbooks:start -->
## Open workbooks — registered 2026-10-24 (local preview only; nothing published)

Free study materials made by other people whose own terms let anyone share them, handed out on the learning page's doors with their makers' credit. The table, with the exact wording that allows sharing, is `Research/Resources/OpenWorkbooks/open-workbooks.json`; files are held in `Research/Resources/OpenWorkbooks/files/` (manifest.json there has every file's URL, size and SHA-256), fetched by `scripts/fetch-open-workbooks.py` and placed by `scripts/publish-open-workbooks.mjs`. Checksum: the first 16 hex of a SHA-256 over that title's sorted `name sha256` lines.

| Title | By | Licence | Files / bytes | Checksum |
|---|---|---|---|---|
| [Open Bible Stories (50 illustrated stories, Creation to Revelation)](https://www.openbiblestories.org/l/en/) | unfoldingWord / Door43 World Missions Community | CC BY-SA 4.0 (text); illustrations CC BY-SA 3.0 (Sweet Publishing) | 1 / 28,188,819 | 9dd072bdd08046e5 |
| [Open Bible Stories Study Questions](https://git.door43.org/unfoldingWord/en_obs-sq) | unfoldingWord / Door43 World Missions Community | CC BY-SA 4.0 | 1 / 53,842 | 5fb2fd31a1bfedf5 |
| [Sweet Publishing Bible Illustrations (Read'n Grow Picture Bible art)](https://unfoldingword.org/sweet-publishing/) | Jim Padgett (illustrator) | CC BY-SA 3.0 Unported | 1 / 464,738,208 | a3e853bf5faae179 |
| [Bible for Children — illustrated Bible story booklets (66 stories)](https://bibleforchildren.org/languages/english/stories.php) | Edward Hughes (writer); Byron Unger, Lazarus and others (illustrators) | Publisher permission | 66 / 21,410,377 | 03e78174e6745788 |
| [Bible for Children — colouring books (one per story)](https://bibleforchildren.org/languages/english/stories.php) | Edward Hughes (writer); Bible for Children illustrators | Publisher permission | 60 / 22,814,238 | 3508ba6398be778b |
| [100 Short Bible Memory Verses for Kids (BSB) — cut-apart cards and 52-week plan](https://ministry-to-children.com/bible-memory-verses/) | Ministry-to-Children (Tony Kummer) | CC BY-SA 4.0 (Scripture text BSB, public domain) | 1 / 1,224,886 | b0659d3b4941afe4 |
| [Books of the Bible colouring pages: New Testament (27 books)](https://kids-bible-lessons.org/old-testament-coloring-pages/) | Ministry-to-Children / Kids Bible Lessons (Tony Kummer) | CC BY-SA 4.0 | 1 / 2,934,535 | 9129221f8c32f284 |
| [A Catechism for Boys and Girls](https://www.chapellibrary.org/book/cfba/catechism-for-boys-and-girls-a-hulseerroll) | Erroll Hulse (simplified from the Baptist / Keach catechism line) | Publisher permission | 1 / 410,308 | 81db8d63c45afb93 |
| [Spurgeon's Catechism (A Puritan Catechism, 1855)](https://www.chapellibrary.org/book/scat/spurgeons-catechism-spurgeoncharlesh) | Charles H. Spurgeon | Public domain text (UK, 1855); Chapel Library edition by publisher permission | 1 / 174,606 | f10e17e70c2eea92 |
| [Watts' First Catechism (for a young child of three or four) and Second Catechism](https://archive.org/details/bim_eighteenth-century_the-first-catechism-of-t_watts-isaac_1788) | Isaac Watts | Public domain (1788) | 1 / 19,246,980 | fe5925d1d5c5791f |
| [The Peep of Day](https://www.gutenberg.org/ebooks/53894) | Favell Lee Mortimer | Public domain (first published 1833) | 2 / 2,714,884 | 2a43304aa6ac33e1 |
| [Line upon Line (second series of the earliest religious instruction)](https://archive.org/details/lineuponline00mortuoft) | Favell Lee Mortimer | Public domain (first published 1837) | 1 / 9,616,119 | 7ca41c14c5135df6 |
| [First Steps for Little Feet in Gospel Paths](https://archive.org/details/firststepsforlit00fost) | Charles Foster | Public domain (US, 1882) | 1 / 13,689,668 | cbcf8425d8f9b989 |
| [The Story of the Bible from Genesis to Revelation](https://archive.org/details/storyofbiblefrom00fost_1) | Charles Foster | Public domain (US, 1884/1901) | 1 / 64,351,828 | 248d8bfa217c43d3 |
| [Hurlbut's Story of the Bible (168 stories)](https://archive.org/details/cihm_76911) | Jesse Lyman Hurlbut | Public domain (US, 1904) | 1 / 32,141,522 | 8291a61a48587216 |
| [Hurlbut's Bible Lessons for Boys and Girls](https://www.gutenberg.org/ebooks/29067) | Jesse Lyman Hurlbut | Public domain (US, 1907) | 2 / 19,394,973 | 45d5e52750252a22 |
| [Hurlbut's Life of Christ for Young and Old](https://www.gutenberg.org/ebooks/40460) | Jesse Lyman Hurlbut | Public domain (US, 1915) | 2 / 31,437,405 | 329882d51e51ca92 |
| [Child's Story of the Bible](https://www.gutenberg.org/ebooks/25309) | Mary A. Lathbury | Public domain (US, 1898) | 2 / 58,518,273 | 1e5ad152568352aa |
| [The Boyhood of Jesus](https://www.gutenberg.org/ebooks/44531) | Anonymous (poem by Lillian Payson) | Public domain (US, 1905) | 2 / 2,140,126 | 9c45979d8fb3460c |
| [Divine Songs Attempted in Easy Language for the Use of Children](https://www.gutenberg.org/ebooks/13439) | Isaac Watts | Public domain (first published 1715) | 2 / 199,724 | 067f4f5f58ae7b9e |
| [The Pilgrim's Progress in Words of One Syllable](https://www.gutenberg.org/ebooks/7088) | Mary Godolphin (Lucy Aikin), after John Bunyan | Public domain (19th century) | 2 / 280,796 | 41e415864500677e |
| [Methods of Bible Study, Part 1 (Course MB1)](https://www.chapellibrary.org/pdf/forms/courses/mzbi-course-catalog.pdf) | Chapel Library (compiled) | Publisher permission (Chapel Library reprint notice) | 1 / 471,361 | 632a0ba86c0b899a |
| [The London Confession of Faith of 1689 (Course LBC)](https://www.chapellibrary.org/pdf/forms/courses/mzbi-course-catalog.pdf) | Chapel Library (text: 1689 Second London Baptist Confession) | Publisher permission (Chapel Library reprint notice) | 1 / 877,143 | 251730d4161d2fa3 |
| [Church Officers (Course COF)](https://www.chapellibrary.org/pdf/forms/courses/mzbi-course-catalog.pdf) | Nehemiah Coxe (d. 1688); questions by Chapel Library | Publisher permission (Chapel Library reprint notice) | 1 / 625,277 | 9ec8e10cf11fbf85 |
| [Guide to Bible Study (Course GBS)](https://www.chapellibrary.org/pdf/forms/courses/mzbi-course-catalog.pdf) | Harvey Newcomb (1803-1863); questions by Chapel Library | Publisher permission (Chapel Library reprint notice) | 1 / 465,750 | c7b01b06e59997b9 |
| [Minister's Self-Watch (Course MSW)](https://www.chapellibrary.org/pdf/forms/courses/mzbi-course-catalog.pdf) | C. H. Spurgeon (1834-1892); questions by Chapel Library | Publisher permission (Chapel Library reprint notice) | 1 / 578,953 | 0c155f239d34f772 |
| [Spiritual Foundations of Ministry (Course SFM)](https://www.chapellibrary.org/pdf/forms/courses/mzbi-course-catalog.pdf) | Horatius Bonar (1866 text 'Words to Winners of Souls'); guide by Chapel Library | Publisher permission (Chapel Library reprint notice) | 1 / 391,508 | 6d77f0bd71efea59 |
| [The New Covenant in Christ: A Survey of the New Testament (Course NT1)](https://www.chapellibrary.org/pdf/forms/courses/mzbi-course-catalog.pdf) | Stanford E. Murrell | Publisher permission (Chapel Library reprint notice) | 1 / 346,985 | 2e6fa6e10c43ef82 |
| [The Attributes of God (Course ATR)](https://www.chapellibrary.org/pdf/forms/courses/mzbi-course-catalog.pdf) | A. W. Pink (1886-1952); guide by Chapel Library | Publisher permission (Chapel Library reprint notice) | 1 / 374,639 | 945399794fcb0d08 |
| [You Can Understand the Bible! Study Guide Commentary Series](https://www.freebiblecommentary.org/) | Dr. Bob Utley | Publisher permission (copyright notice in each volume) | 13 / 16,820,048 | 8a6105022981f348 |
| [unfoldingWord Translation Words](https://git.door43.org/unfoldingWord/en_tw/releases) | unfoldingWord contributors | CC BY-SA 4.0 | 1 / 10,249,111 | 854bd0075ad181aa |
| [Convention Normal Manual for Sunday-School Workers (Baptist First Standard Course)](https://archive.org/details/conventionnormal01spil) | B. W. Spilman, L. P. Leavell and H. C. Moore | Public domain (US, 1909) | 1 / 17,888,972 | e97084b1505c9be2 |
| [The Seven Laws of Teaching](https://archive.org/details/sevenlawsofteach00gregrich) | John Milton Gregory | Public domain (US, 1886) | 1 / 6,291,544 | 12622bae299a6115 |
| [Teaching and Teachers: The Sunday-School Teacher's Teaching Work](https://archive.org/details/teachingandteac00trumgoog) | H. Clay Trumbull | Public domain (US, 1884) | 1 / 15,468,219 | 5cdadbc870aac2ae |
| [Syllabus for New Testament Study: A Guide for Lessons in the Class-room](https://archive.org/details/syllabusfornewte00robe) | A. T. Robertson | Public domain (US, 1915) | 1 / 7,621,622 | b36802e82f1b5925 |
| [Synthetic Bible Studies](https://archive.org/details/syntheticbiblest00gray) | James M. Gray | Public domain (US, 1906) | 1 / 19,844,846 | adac59e384ea56a5 |
| [How to Master the English Bible](https://www.gutenberg.org/ebooks/41900) | James M. Gray | Public domain (US, c.1904-1907) | 2 / 226,908 | f19647bc0b17ad26 |
| [How to Bring Men to Christ](https://archive.org/details/howtobringmentoc00torrrich) | R. A. Torrey | Public domain (US, 1893) | 1 / 5,352,417 | d622c61cc6413e28 |
| [What the Bible Teaches](https://archive.org/details/whatthebibletea00torruoft) | R. A. Torrey | Public domain (US, 1898) | 1 / 39,967,498 | db2200379c46f315 |
| [Lectures to My Students](https://archive.org/details/lecturestomystu00spuruoft) | C. H. Spurgeon | Public domain (US, 1875) | 1 / 13,602,350 | 7efe8bacac2566a5 |
| [A Treatise on the Preparation and Delivery of Sermons](https://archive.org/details/treatiseonprepar00broa) | John A. Broadus | Public domain (US, 1870) | 1 / 38,056,011 | 0f228dae220565a2 |
| [Abstract of Systematic Theology](https://archive.org/details/abstractofsystem00boyc_0) | James P. Boyce | Public domain (US, 1887) | 1 / 41,033,402 | 2e68a291b0180aaf |
| [The Great Doctrines of the Bible](https://www.gutenberg.org/ebooks/6038) | William Evans | Public domain (US, 1912) | 2 / 521,393 | 83ff4f4eae1b408d |
| [The Scofield Bible Correspondence School Course of Study, Vol. 1: The Old Testament](https://archive.org/details/scofieldbiblecor00scof) | C. I. Scofield | Public domain (US, 1907) | 1 / 15,838,271 | 95c6adb15d24df68 |
| [Thoughts on Family-Worship](https://archive.org/details/thoughtsonfami00alex) | James W. Alexander | Public domain (US, 1847) | 1 / 13,233,410 | 4a4bac07adcaae6a |
| [A Church in the House: or, Family Religion](https://archive.org/details/churchinhouseorf00henr) | Matthew Henry | Public domain (sermon 1704; this edition US 1824) | 1 / 2,837,164 | 2e81528bc50ae0b1 |
| [Family Worship](https://www.chapellibrary.org/) | J. H. Merle d'Aubigné | Publisher permission (Chapel Library; underlying 19th-c. text public domain) | 1 / 208,697 | 6f9b4fca1cc3978f |
| [A Book for Boys and Girls; or, Temporal Things Spiritualized](http://www.chapellibrary.org/book/bubfba) | John Bunyan | Public domain (England 1686/1701; author died 1688) | 1 / 122,855 | 86098ebe38cbfeff |
| [A Puritan Catechism, with Proofs](https://www.philmorgan.org/wp-content/uploads/2012/09/APuritanCatechism.pdf) | C. H. Spurgeon | Public domain (UK 1855; author died 1892) | 1 / 455,726 | 6a574581dc5ac80b |
| [The Baptist Catechism (Keach's Catechism)](https://archive.org/details/MN40248ucmf_4) | Attributed to Benjamin Keach and William Collins | Public domain (1693; American reprints 18th-19th c.) | 1 / 793,360 | b2584b63e17efc90 |
| [M'Cheyne Bible Reading Calendar (one-page and two-page printables, bookmarks)](http://www.edginet.org/mcheyne/printables.html) | Robert Murray M'Cheyne (plan, 1842); formatted by Ben Edgington; bookmarks by Dru Martin | CC0 1.0 (Ben Edgington's formatting); underlying 1842 plan public domain | 1 / 14,384 | 91afa7185fca5f7e |
| [Navigators Bible Reading Plan](https://www.ligonier.org/posts/bible-reading-plans) | The Navigators (adapted from the Discipleship Journal plan) | Publisher permission (The Navigators) | 1 / 463,212 | 320736c2839b9b47 |
| [Navigators Book-at-a-Time Bible Reading Plan](https://www.ligonier.org/posts/bible-reading-plans) | The Navigators | Publisher permission (The Navigators) | 1 / 250,106 | b901c5ea0ed5e3a0 |
| [Navigators 5x5x5 New Testament Bible Reading Plan](https://www.ligonier.org/posts/bible-reading-plans) | The Navigators (adapted from Discipleship Journal) | Publisher permission (The Navigators) | 1 / 499,862 | 68a886f306fc345d |
| [The Beginners Family Worship Handbook](https://ministry-to-children.com/family-worship/) | Tony Kummer | CC BY-SA 4.0 (site-wide) plus explicit permission in the PDF | 1 / 206,104 | 634b712a59409166 |
| [Kids Can! Devotions (six months of daily devotions)](https://ministry-to-children.com/kids-can-devotion-1/) | Ministry-To-Children.com writers | CC BY-SA 4.0 | 2 / 137,466 | 547de975d94589d3 |
| [Printable Bible Reading Chart for Kids](https://ministry-to-children.com/printable-bible-reading-chart-for-kids/) | Felicia Mollohan | CC BY-SA 4.0 (site-wide footer) | 1 / 142,769 | 5da5b2a7be22bd28 |
| [Morning and Evening: Daily Readings](https://www.ccel.org/ccel/spurgeon/morneve.html) | C. H. Spurgeon | Public domain (19th c.; author died 1892) | 1 / 4,757,810 | dcdb5b5869fa6445 |
| [Daily Light on the Daily Path](https://ccel.org/ccel/anonymous/daily_light) | Jonathan Bagster and family (Samuel Bagster & Sons) | Public domain (UK c.1875; US edition 1875; 1901 edition scanned) | 1 / 5,478,950 | 5ae19c214611abcd |
| [The Duties of Parents](https://www.monergism.com/thethreshold/sdg/dutiesofparents.html) | J. C. Ryle | Public domain (UK 1888; author died 1900) | 1 / 302,955 | f8be9486bebe56e9 |
| [Bible Mapper, Jr. (maps and map lessons for kids)](https://biblemapper.com/jr/maplist/) | David P. Barrett | Publisher permission (non-commercial) | 11 / 172,397,301 | 3ebc7614eb53cab8 |
| [Bible Atlas: A Manual of Biblical Geography and History](https://www.gutenberg.org/ebooks/41140) | Jesse Lyman Hurlbut (introduction by John H. Vincent) | Public domain (US, 1910 and earlier) | 1 / 18,954,981 | a0aaf539a8a24cbe |
| [Thoughts for Young Men (Course TYM)](https://www.chapellibrary.org/course/tym) | J. C. Ryle (1816-1900) | Publisher permission (notice printed inside the PDF) - Copyright 2006 Chapel Library: annotations, questions | 1 / 608,800 | d7e88862578a3391 |
| [Thoughts for Young Men (Christian Classic Series booklet)](https://www.chapellibrary.org/book/tfym) | J. C. Ryle (1816-1900) | Publisher permission (notice printed inside the PDF) - Copyright 2006 Chapel Library | 1 / 463,984 | fac078cca01ca1d9 |
| [All of Grace (Course AOG) - study guide](https://www.chapellibrary.org/course/aog) | Charles H. Spurgeon (1834-1892) | Publisher permission (notice printed inside the PDF) - Copyright 2000 Chapel Library | 1 / 383,549 | 5af002e67b291f58 |
| [Life of Jesus Christ - complete (Course LC3)](https://www.chapellibrary.org/course/lc3) | Chapel Library (compiled; Gospel readings) | Publisher permission (notice printed inside the PDF) - Copyright 2001 Chapel Library | 1 / 753,579 | 1a768191e9016aa4 |
| [What Is a Biblical Christian? (Course WBC)](https://www.chapellibrary.org/course/wbc) | Albert N. Martin (1934-2026) | Publisher permission (notice printed inside the PDF) - Copyright 2015 Chapel Library | 1 / 476,776 | a78df9dca6b17bb6 |
| [The Deity of Christ (Course DOC)](https://www.chapellibrary.org/course/doc) | William S. Plumer (1802-1880) | Publisher permission (notice printed inside the PDF) - Copyright 2015 Chapel Library: annotations, questions | 1 / 529,687 | 8321f5b4638f7117 |
| [Look to Jesus (Course LTJ)](https://www.chapellibrary.org/course/ltj) | William Reid (1822-1881) | Publisher permission (notice printed inside the PDF) - Copyright 1999 Chapel Library: annotations, questions | 1 / 819,785 | b5b89c21b533aa9e |
| [The Pilgrim's Progress (Course PL1P) - study guide](https://www.chapellibrary.org/course/pl1p) | John Bunyan (1628-1688) | Publisher permission (notice printed inside the PDF) - Copyright 2001 Chapel Library | 1 / 518,085 | a50dcde6311545cf |
| [Seek the Lord Early](https://www.chapellibrary.org/book/stle) | J. C. Ryle (1816-1900) | Publisher permission (notice printed inside the PDF) - Copyright 2018 Chapel Library: annotations (original text public domain) | 1 / 239,733 | cb6567086bb7186f |
| [How to Study the Bible for Greatest Profit](https://archive.org/details/howtostudybiblef00torr) | R. A. Torrey | Public domain (US, published 1896) | 1 / 8,952,639 | 510b50ce0695e2c0 |
| [How to Succeed in the Christian Life](https://www.gutenberg.org/ebooks/55743) | R. A. Torrey | Public domain (US, published 1906) | 2 / 236,269 | 7d1b92654cd77aa1 |
| [How to Pray](https://archive.org/details/howtopray00torr) | R. A. Torrey | Public domain (US, published 1900) | 1 / 5,460,741 | 1a3f65a18984c962 |
| [The Way of Life](https://archive.org/details/wayoflife00hodg) | Charles Hodge | Public domain (US, published 1841) | 1 / 14,994,828 | 26bd8c8e291ce338 |
| [The Life of Jesus Christ](https://archive.org/details/lifeofjesuschri00stal) | James Stalker | Public domain (US, published 1880) | 1 / 9,565,981 | 83791662e52f4fee |
| [The Life of St. Paul](https://www.gutenberg.org/ebooks/21828) | James Stalker | Public domain (US, published 1884) | 2 / 1,868,004 | 3ead1d38b7ceb74a |
| [The Pleasantness of a Religious Life](https://archive.org/details/pleasantnessare00henrgoog) | Matthew Henry | Public domain (US, published 1714) | 1 / 2,933,056 | 0fce6676aec48328 |
| [The Young Man from Home](https://archive.org/details/theyoungmanfromh00jameuoft) | John Angell James | Public domain (US, published 1844) | 1 / 7,692,135 | c5d547ab70434685 |
| [The Way to God and How to Find It](https://archive.org/details/waytogodhowtofin00mood) | D. L. Moody | Public domain (US, published 1884) | 1 / 7,728,949 | f56251fbe85dd8c3 |

<!-- open-workbooks:end -->

## Theology articles — registered 23 October 2026 (local only; nothing published)

The new Theology section (`/study/theology-articles`) and its first article, *The Trinity*
(`/study/theology-articles/the-trinity`), with its Study card in God & Christian Faith. **Built and
checked on the local preview only. Nothing here has been deployed.**

**No files were added to the repository for this.** Every quotation is typed into the article modules
under `src/pages/study/theology-articles/articles/`, each one carrying the work, the author, the
translation it was read in, a locator precise enough to look up, and a link to the edition. The
section's whole source register is the `SOURCES` array in
`src/pages/study/theology-articles/model.ts`, and it is shown to the reader at the foot of both the
landing and the article.

| Source | What was taken | Licence | Read in / checked against | Checksum |
|---|---|---|---|---|
| Augustine, *On the Trinity*, tr. Arthur West Haddan, Nicene and Post-Nicene Fathers (NPNF) first series vol. 3 | Five short extracts: V.9.10, VIII.10.14, X.11.18, XV.23.43, XV.28.51 | Translation published 1887, **public domain** | This project's held CCEL text export, `sources/library/source-patristic-ccel/npnf103.txt` (3,357,503 bytes) | `cc8d3ff7ce4d4ba2…` |
| Socrates Scholasticus, *Ecclesiastical History*, NPNF second series vol. 2 | The creed and anathemas of Nicaea 325 and Eusebius's report of them (I.8); the hundred and fifty bishops at Constantinople 381 (V.8) | Translation published 1890, **public domain** | `sources/library/source-patristic-ccel/npnf202.txt` (3,002,300 bytes) | `b78d178bd79b6264…` |
| Gregory of Nyssa, *On "Not Three Gods", to Ablabius*, tr. H. A. Wilson, NPNF second series vol. 5 | Four short extracts, including Ablabius's objection and the one-operation argument | Translation published 1893, **public domain** | `sources/library/source-patristic-ccel/npnf205.txt` (3,490,499 bytes) | `cef974043e48a52d…` |
| Gregory of Nazianzus, *Oration 31* (the fifth Theological Oration), tr. Browne and Swallow, NPNF second series vol. 7 | Five short extracts: §30, and §§31–33 rejecting the spring/fountain/river and sun/ray/light pictures | Translation published 1894, **public domain** | `sources/library/source-patristic-ccel/npnf207.txt` (3,388,014 bytes) | `56d84cfa94dee313…` |
| Basil of Caesarea, *On the Holy Spirit* and *Letter 236*, tr. Blomfield Jackson, NPNF second series vol. 8 | Two short extracts: 18.44–45 on not counting by addition, and Letter 236.6 on essence and hypostasis | Translation published 1895, **public domain** | `sources/library/source-patristic-ccel/npnf208.txt` (2,645,735 bytes) | `4f21a589be54f0c1…` |
| Thomas Aquinas, *Summa Theologiae*, First Part, tr. the Fathers of the English Dominican Province | Four short extracts: q. 27 a. 1 and a. 3 on the two processions; q. 32 a. 1 and its reply to objection 2 on what reason cannot prove | Translation second edition 1920, **public domain** | The published edition at [newadvent.org/summa/1027.htm](https://www.newadvent.org/summa/1027.htm) and `1032.htm` | — |
| Philip Schaff, *The Creeds of Christendom* | The Latin of the creed of 381 (Dionysius Exiguus) and Schaff's note on verse 4 of the Athanasian Creed | Published 1877, **public domain** | This site's own creeds collection, which already holds both pages: `/study/creeds/nicene-creed-381-schaff` and `/study/creeds/athanasian-creed-quicunque-schaff` | registered with the creeds collection |
| The Athanasian Creed and the Niceno-Constantinopolitan Creed | §§3–4 of the former; the article on the Holy Spirit from the latter | **Public domain** | This site's own copies, `/study/creeds/athanasian-creed-800` and `/study/creeds/nicene-creed-381` | registered with the creeds collection |
| *The Holy Bible, Berean Standard Bible* | 13 passages, quoted in full | **Public domain**, dedicated 2023 | This site's own `data/plain/bsb/`, re-checked verse by verse on every test run by `src/pages/study/theology-articles/theology.test.ts` | registered with the Bible data |
| C. S. Lewis, *Mere Christianity*, Book IV ("Beyond Personality") | **Nothing.** Three passages of his argument are described in our own words, labelled on the page as our summary, and cited by book and chapter | **Still in copyright** — described and cited, never reproduced | The published edition, cited for the reader to open | — |

**The CCEL question, stated plainly.** The five volumes above are this project's held text exports
from the Christian Classics Ethereal Library, whose own entry in this register records
personal/educational/non-profit electronic-edition terms and says that "public publication requires a
separate decision". What is published on the page is not CCEL's electronic edition: it is short
extracts of the underlying NPNF translations, every one of them published between 1887 and 1895 and so
in the public domain in their own right, with the translator named beside each quotation exactly as
that entry requires. The CCEL files were used to verify wording, and the link offered to the reader is
to ccel.org. The same corpus already supplies the published creeds collection on this site. **This is
the owner's call to confirm before anything is deployed, and nothing has been.**

**Copyright is enforced in code, not by good intentions.** Each source in `model.ts` carries a
`checked` field: `corpus` (verified against our held copy of the named edition), `edition` (verified
against the published edition linked) or `none` (in copyright — described, never reproduced). A test
asserts that no source marked `none` is ever used by a quotation block, and that any source so marked
appears only as a labelled summary. Adding a quotation from a work in copyright fails the suite.

## Old maps — registered 19 October 2026 (local only; nothing published)

The Atlas home's ninth card ("Old maps", `/study/atlas/old-maps`) and its Study card in History & archaeology. The counts on the
card come from the historical maps corpus in `Research/HistoricalMaps/` (every source, licence and checksum is in its
`MANIFEST.md`), as re-tagged by `design/old-maps-directions/build-data.py` and copied into
`src/pages/places/old-maps-summary.json`. Until the owner chooses the collection page's design, only the three maps below are
shown, as small previews.

| Source | What was taken | Licence | Files / bytes | Checksum |
|---|---|---|---|---|
| Historical maps corpus, `Research/HistoricalMaps/normalized/catalogue.json` (built 2026-10-17 from Wikimedia Commons, the Internet Archive incl. the David Rumsey Map Collection, the Library of Congress and the New York Public Library) | Counts only: 1,093 maps of the biblical world by title, 343 mapmakers, 10 libraries, dated 680–1928 | Per record; see the corpus `MANIFEST.md`. Counts are facts | 1 / 2,713,941 | `164ff533a1791b39…` |
| Library of Congress, Geography and Map Division: *Palestine*, Rudimentum Novitiorum, Lübeck 1475 ([2021668403](https://www.loc.gov/item/2021668403/)) | A 340 px preview, `public/images/old-maps/m0009.jpg` | **Public domain.** Courtesy credit: *Library of Congress, Geography and Map Division* | 1 / 21,289 | `06b055dd475259bc…` |
| Library of Congress, Geography and Map Division: Nicolaes Visscher, *Terra sancta sive promissionis*, 1659 ([2006629146](https://www.loc.gov/item/2006629146/)) | A 340 px preview, `public/images/old-maps/m0125.jpg` | **Public domain.** Courtesy credit as above | 1 / 14,611 | `da3a59a17af37afa…` |
| Library of Congress, Geography and Map Division: Johann Baptist Homann, *Ivdaea sev Palaestina*, 1748 ([99466737](https://www.loc.gov/item/99466737/)) | A 340 px preview, `public/images/old-maps/m0225.jpg` | **Public domain.** Courtesy credit as above | 1 / 24,970 | `78466ccdbca53ba5…` |
| Same corpus, matched to the Atlas map's places by `scripts/old-maps-places.py` (titles only, with old spellings as aliases; American towns, photographs and modern border maps left out) | The "Old maps of <place>" bar in the map's place panel: per place, how many maps name it and the earliest year (`src/components/atlas/old-maps-by-place.json`), and up to four 220 px previews, `public/images/old-maps/places/` | Previews only from maps that are **public domain, CC0 or with no known restrictions**; each keeps its holder's courtesy credit in its tooltip and links to its library page | 82 / 660,952 images; 1 / 45,668 data | images `de454525b76fd1bf…` (in name order), data `f164d552314a680c…` |

## Museum-Grade Archaeology — registered 17 October 2026 (local only; nothing published)

The museum and archive records behind `/study/museum-archaeology` and its 39 collection pages. **This
page is built and verified on the local preview only. Nothing here has been deployed.** The corpus is
`Research/Artifacts/` (built by Fortress job 34dfa4d0); the page data is generated from it by
`scripts/build-museums.py` into `data/museums/`, and nothing in `Research/` is written to by the
website build.

The corpus's own manifest records every downloaded file's URL, size and SHA-256:
`Research/Artifacts/manifest.json` (SHA-256 `10fbb1940f098bc5…`). The "checksum" column below is a
SHA-256 over that source's sorted `path sha256` lines from `Research/Artifacts/checksums/`, so a
whole source's downloads can be re-verified in one value.

| Source | What was taken | Licence | Files / bytes | Checksum |
|---|---|---|---|---|
| [The Metropolitan Museum of Art, Open Access](https://github.com/metmuseum/openaccess), retrieved 2026-10-17 | The Open Access CSV over git-LFS, verified against the SHA-256 in its own LFS pointer, then 400 objects asked of the per-object API. 35,836 records | **CC0 1.0** for all collection metadata; images CC0 for objects the museum flags public domain. Courtesy credit: *The Metropolitan Museum of Art, Open Access* | 708 / 342,191,482 | `79a1e624900b4335…` |
| [The Cleveland Museum of Art, Open Access API](https://openaccess-api.clevelandart.org/), retrieved 2026-10-17 | 24 pages of the public API, with the museum's own date filter. 2,377 records | **CC0 1.0** for metadata; images CC0 where the record's `share_license_status` says so. Courtesy credit: *The Cleveland Museum of Art, Open Access* | 24 / 12,308,328 | `13d951c37543228b…` |
| [The Art Institute of Chicago, Open Access API](https://api.artic.edu/api/v1/artworks), retrieved 2026-10-17 | The public search endpoint, filtered to the period locally. 1,035 records | **CC0 1.0** for metadata; images CC0 for public-domain works. Courtesy credit: *The Art Institute of Chicago, Open Access* | 256 / 42,629,503 | `14d55346a606e9fa…` |
| [Smithsonian Open Access](https://www.si.edu/openaccess), retrieved 2026-10-17 | The search API using api.data.gov's published `DEMO_KEY`, a documented demo token rather than a secret. 10 records | **CC0 1.0** for records the Smithsonian flags Open Access. Courtesy credit: *Smithsonian Open Access* | 10 / 8,746,749 | `60015cbe05d72319…` |
| [Europeana](https://api.europeana.eu/record/v2), retrieved 2026-10-17 | The record search API with the published `api2demo` key, thirty named queries. 111 records | Europeana metadata **CC0 1.0**; **each item keeps its own rights statement**, recorded per record, and that statement governs its image. Credit: *Europeana, and the data provider named in each record* | 53 / 5,119,088 | `f249d680e4d32408…` |
| [Wikidata](https://www.wikidata.org/w/api.php) and [Wikimedia Commons](https://commons.wikimedia.org/w/api.php), retrieved 2026-10-17 | Each of the 51 named objects resolved once to a Wikidata item, checked against its expected label, and its Commons photographs read. 50 records | Wikidata structured data **CC0 1.0**; **each Commons photograph carries its own licence and its own photographer**, recorded per file. Credit: *Wikidata (CC0) and the photographer named on each file* | 164 + 265 / 864,316 | `a31693e9b3f2914f…` · `a45eb9ae5643be81…` |
| [ORACC, the Open Richly Annotated Cuneiform Corpus](https://oracc.museum.upenn.edu/), retrieved 2026-10-17 | The published per-project JSON exports, taken only for projects this repository does not already hold, read in memory without unzipping. 4,883 records | **CC BY-SA 3.0 — credit and share-alike.** Each text's own credit line in its project's `catalogue.json` says "The annotated edition is released under the Creative Commons Attribution Share-Alike license 3.0", and Oracc's reuse page (`doc/help/visitingoracc/reusingoracc`, read 2026-11-27) makes CC BY-SA its default. Every JSON file in the export also starts with the line "This data is released under the CC0 license". That line is the same on every file of every project, whatever the edition says, so it reads as a generic export header rather than the editions' terms; where the two disagree this register follows the texts. Credit: *Oracc, http://oracc.museum.upenn.edu, and the project editors named per corpus* | 10 + 14 / 58,007,895 | `3403aa4e8ec1f4ed…` · `d77c55e8357abcf1…` |
| [Oracc](https://oracc.museum.upenn.edu/) projects held in `KnowledgeBase/Biblical Historical Sources/` (02 Assyrian Archives; 05 Canaanite and Egyptian Background): RINAP, SAAo, RIAo, RIBo and AEMW's Amarna letters | The per-project JSON exports, one text per held file, **7,709 of them shown in full on the library pages** (`/teachers/works/…`) as plain transliteration with Oracc's word glosses (5,055 SAAo, 1,034 RINAP, 904 RIAo, 411 RIBo, 305 AEMW) | **CC BY-SA 3.0**, as each text's own credit line states (8 texts whose credit names no licence take Oracc's default, also CC BY-SA). Until 2026-11-27 these pages printed the export's generic CC0 header as both licence and credit; each page now credits Oracc, the project and the editors named in the text's own catalogue entry, and its first page's `LICENSE:` line names CC BY-SA 3.0 (`scripts/oracc_credits.py`, used by `scripts/build-acquired-teachers.py`). Where a text appears in two held exports with different credit wording, the newer export's wording is used. Credit: *"From Oracc, the Open Richly Annotated Cuneiform Corpus: <project>, text <id>. <the text's own credit line>"* | 45 / 290,443,125 | `8797193114b0b983…` |
| [CDLI, the Cuneiform Digital Library Initiative](https://github.com/cdli-gh/data), retrieved 2026-10-17 | The published bulk catalogue dump over git-LFS, verified against the SHA-256 in its own pointer. Their robots.txt sets a 60-second crawl delay, so **their pages were not harvested at all**. 11,145 records | **CC BY-SA 4.0 — credit and share-alike.** Credit: *Cuneiform Digital Library Initiative, https://cdli.earth* | 1 / 154,768,722 | `4f2d3d6d96d5b183…` |
| This project's own archaeology catalogue, `KnowledgeBase/Biblical Archaeology/discovery-catalog.json` | Rows BA-001 to BA-140: each one's category, the proposition it supports, the extension it does not, and its claim assessment. 50 rows are matched to an object on these pages | The project's own research. Read only; the catalogue is not written to | 1 / 206,962 | — |

**The photographs.** 2,500 image files are held in the corpus, 0.61 GB, git-ignored. **158 resized
derivatives of 79 of them are committed** under `public/images/museums/`, 4.92 MB in total, each one
recorded with its licence, credit, byte count and the SHA-256 of the original in
`public/images/museums/manifest.json`. By licence: 25 CC0, 20 public domain, 13 CC BY 4.0, 11 CC BY-SA
4.0, 5 CC BY-SA 3.0, 2 CC BY 3.0, 2 GFDL and 1 CC BY-SA 2.0 fr. **19 of the 79 carry a share-alike
obligation and are marked as such on the page, beside their own credit** — the licences differ file by
file, so the credit sits with the record and never with the page.

**The test for showing an image is deny-by-default.** A file is shown only when the corpus recorded it
as downloaded *and* its own `image.licence` exactly matches that list. The record-level licence field
is never consulted for an image decision, because for the restricted Europeana items it contains the
text "CC0" while the item itself is not open. An attribution licence with no recorded photographer is
a build failure rather than an uncredited photograph.

**Deliberately not taken, and not shown.** Eight Europeana records state item rights that are not
open — six CC BY-NC-ND, one CC BY-NC-SA 4.0 and one rightsstatements.org "No Copyright — Other Known
Legal Restrictions". **No image was downloaded for any of the eight**, and the one asserting an explicit
restriction must not be fetched later without re-reading that statement. Nothing at all was requested
from britishmuseum.org, whose robots.txt reserves AI collection and whose own object photography is
CC BY-NC-SA; nothing from the Israel Antiquities Authority, which answers a Cloudflare challenge and
reserves all rights; nothing from the Israel Museum, which has no open API; and nothing from the
Rijksmuseum, whose old API is gone and whose replacement needs a registered key. The Art Institute's
image server refuses a non-browser client, so its 1,016 public-domain image addresses are stored and
no file was copied — spoofing a browser to get around that was not done.

**No museum logo appears anywhere on these pages.** A museum's name and mark are its trademarks and
almost none are openly licensed, so every emblem is this project's own line drawing.

## Christian writers corpus additions to the acquisition desk — 16 October 2026

Added to `/data_acquisition/` by `scripts/build-corpus-additions.py` and `scripts/apply-corpus-additions.mjs`, taken from `D:/FortressOfSolitude/christian-writers-corpus` (moved 2026-11-29 to `D:/FortressOfSolitude/HyperVault/ReligiousTexts/christian-writers-corpus`; Fortress job 727d55dd; every file's URL, size, SHA-256 and licence is in that corpus's `manifest.json`). Only what the desk lacked: McClintock & Strong supplement volumes 11 and 12 (Internet Archive OCR, public domain); Catholic Encyclopedia volume 6, replacing the desk's failed download (English Wikisource dump; 1913 text public domain, Wikisource markup CC BY-SA 4.0, credited to Wikisource contributors; 4 of 723 articles are only scanned-page pointers and are marked); and 10,946 candidate people from Wikidata (CC0) with Wikipedia titles and the Wikipedia "List of Christian theologians" (CC BY-SA 4.0).

## Theological reference acquisition desk — 16 October 2026

**Latest reader presentation:** At the owner's request, every volume displays its full saved TXT continuously after its title, with Find and a top-right link to that exact TXT. Pagination and supplementary reader panels/notices were removed; underlying text, credits, source identities and review metadata remain preserved. Missing TXT has only a source download/open action. Six previously identified Schaff IA TXT witnesses (4, 5, 7, 8, 10, 11; 23,721,580 bytes) were downloaded for reading and remain unreviewed; only 3, 6 and 12 have sample comparisons. No new OCR or complete-coverage verdict was issued. The explicitly referenced held Catholic volume 6 Wikisource text is included with its existing source/attribution and four-article-gap metadata; other concurrent corpus additions remain local to their owner.

**Wace & Piercy bounded comparison:** The owner requested direct extraction of this held PDF and comparison of the reported French index issue. `scripts/extract-wace-text.py` extracted existing text from all 2,265 PDF pages in 36.382 seconds, without OCR. Canonical TXT, per-page offsets, source identity and evidence: `../Data/TheologicalReferenceLibrary/Extracted/Wace-Piercy/`. Three rendered body pages (PDF pages 100, 1133 and 2168) were visually inspected, with two normalized passage matches per page against the saved TXT. All seven French index phrases match after whitespace/apostrophe normalization. The PDF preserves index references 913/499; the original TXT uses hyperlink references `[4948]1`/`[4949]1`. Both cited French passages remain present in the TXT. PDF file pages 918/504 contain the passages; 913/499 are the CCEL PDF's displayed page numbers, not the file's page indices or original print edition's page numbers.

The original TXT's SHA-256 matches acquisition, decodes strictly as UTF-8 and contains correct `chargé`/`mérovingienne`; no `Ã` or replacement-character markers were found. The main public reader and served TXT were also checked: the response declares `text/plain; charset=utf-8` and displays the quoted accents correctly. The user's garbled example is not present in these saved bytes. PDF extraction retains running headers, side-page labels and line-break hyphens. These samples do not certify complete coverage or historical accuracy. The desk prefers the page-located PDF extraction while retaining the original TXT and provenance. `scripts/apply-wace-review.mjs` binds the evidence to the same two source IDs; coverage remains INCOMPLETE with comparison marked Samples only. No work was promoted to Reliable from these samples.

**Schaff completeness review:** The owner authorized extracting existing text layers from New Schaff–Herzog first, then comparing a few IA OCR witnesses. `scripts/extract-schaff-text.py` processed the 13 receipt-bound PDFs sequentially (8,557 PDF pages; 63.076 seconds total extraction runtime) with no new OCR. Outputs and page offsets are under `../Data/TheologicalReferenceLibrary/Extracted/Schaff-Herzog/`. Processing all files does not mean clean or complete text: volumes 3–8 and 10–12 have confirmed article-body gaps in the text layer; volumes 1, 2, 9 and 13 have substantial selectable text whose full coverage remains unverified. PDF preview images were rendered from the held CCEL PDFs; their scan layout is inherited from those files.

Only the already identified IA TXT witnesses for volumes 3, 6 and 12 were downloaded (12,522,423 bytes combined), preserving original bytes and separate SHA-256 receipts under `Extracted/Schaff-Herzog/IA/`. Three rendered PDF-page samples per volume were inspected, with located phrase checks against the IA and CCEL texts. The IA contains sampled prose absent from CCEL's text layers. This is not full-volume certification. Volume 12 has an unresolved appendix pagination difference (IA ending at printed page 599; CCEL's TXT page index ending at 576). Title OCR records 1910 for IA volume 6 and 1912 for volume 12; the earlier acquisition plan's blanket 1908 dates remain explicitly inherited and unverified. Separate printing identities and page locators are preserved.

`completeness-review.json` and CSV record the evidence and outstanding checks. The desk now presents COMPLETE/INCOMPLETE per reading representation, with text-saved, coverage, comparison and completion stages. INCOMPLETE distinguishes known gaps from unfinished checks. No Schaff representation has passed COMPLETE; sample matches, download success and nonempty extraction cannot pass that gate. Original acquisition statuses remain source provenance. The three sampled IA witnesses are preferred for reading their volumes, without changing the verdict on the original CCEL representations. `scripts/apply-completeness-review.mjs` applies the bounded evidence to existing IDs and validates the completion gate; the existing exporter invokes it after reference derivatives.

**Short-list author table:** `scripts/build-acquisition-authors.mjs` reads four existing derivatives, in ascending list length: IVP's 11 chapter subjects, Routledge's 47 contents entries, Carolina's 100 name/date rows, and Brad East's 153 main entries plus 25 additions. The era table accounts for all 336 source entries: 332 individual-name occurrences grouped into 290 provisional name rows, plus four book/collective/paired entries kept outside the author table. Exact spellings and exact existing `scholars.json` name/short-name aliases are grouped; other name variants remain separate. Existing profile IDs and inherited dates are explicit. Source dates and disagreements remain visible; grouping uses recorded birth year, not intellectual movement. No rank, verified identity census or holdings count is inferred. Canonical exports: `../Data/TheologicalReferenceLibrary/Derived/Author-Review/short-lists-by-era.{json,csv}`; public review copies: `public/data_acquisition/authors-by-era.{json,csv}`. No encyclopedias were processed.

The five formerly non-readable held reference entries now have attributed TXT derivatives under `../Data/TheologicalReferenceLibrary/Derived/`: Brad East's 153 main names/dates plus 25 suggested additions; all 100 name/date rows of the Carolina University handout (credited to Prof. Moore, with PDF page locators); Routledge's 47 named contents entries for *Fifty Key Christian Thinkers*; IVP's eleven chapter-subject names for *The Great Theologians*; and Lifeway's bibliographic facts for *131 Christians Everyone Should Know*. Publisher overviews are independently worded summaries. These derivatives expose factual lists and reference details, not complete commercial books or complete modern article prose. Exact source URLs, original-file hashes, derivative hashes, counts and scope are recorded beside the derivatives. Source names, spellings and dates remain as recorded, without identity reconciliation. Scripts: `extract-brad-east-list.mjs`, `extract-carolina-reference.py`, `extract-publisher-references.mjs`, with `apply-reference-texts.mjs` maintaining the existing reader bindings. No new downloads or OCR were run.

`/data_acquisition/` exposes the saved reference acquisition catalogue and 39 unmodified historical TXT files. Canonical originals, download hashes and receipts remain under `../Data/TheologicalReferenceLibrary/`. `scripts/build-data-acquisition.mjs` exports only that receipt and the nine identified alternatives; it does not start downloads or process the larger library. Counts represent files, not distinct works or authors. A successful download does not certify text completeness.

Text providers: [CCEL New Schaff–Herzog](https://www.ccel.org/ccel/schaff/encyc01.html), [CCEL Wace/Piercy](https://www.ccel.org/ccel/wace/biodict.html), and Internet Archive OCR for the historical Catholic Encyclopedia and McClintock–Strong Cyclopaedia. Individual exact source URLs and inherited edition notes are preserved in `public/data_acquisition/catalogue.json`; original notices remain in the TXT. Nine short CCEL files are explicitly marked as coverage unverified. Catholic material is identified as a historical Catholic reference, without implied doctrinal endorsement.

Modern scholar lists and commercial publisher pages are linked and described rather than republished in full: Brad East, Carolina University, Routledge, IVP and Lifeway. Their saved HTML/PDF status does not imply possession of a complete commercial book. St Andrews connection failures and the failed Catholic Encyclopedia volume 6 attempt remain visible. Owner explicitly authorized a fully open acquisition interface; no login is required.

## Parables final verification - 11 October 2026

The ten-step local revision is complete. See [Final review](docs/parables/FINAL-REVIEW.md) for source-link checks, Scripture validation, interface verification and limits. Current collection: 57 studies / 96 ranges / 610 verse references; 13 distinct public commentary/inventory links responded successfully. No publication. Earlier entries below remain the historical review trail.

## Parables Gospel parallels reviewed - 11 October 2026

Implementation-plan step 5: added Luke 11:33 to the lamp and Matthew 12:33-37 to the tree/fruit study. Each occurrence has its own setting note and full-reference selector. See [Gospel parallels](docs/parables/GOSPEL-PARALLELS.md) for Scripture and commentary checks. Current coverage is 57 studies / 96 passage ranges / 610 verse references. This supersedes earlier passage totals below. Steps 6 through 10 await authorization; no publication.

## Parables difficult passages reviewed - 11 October 2026

Implementation-plan step 4 completed: seven studies now have deeper explanations, reasons for their adopted readings, significant attributed alternatives and named source links. See [Difficult passages](docs/parables/DIFFICULT-PASSAGES.md) for the exact texts, independently authored treatments and limits. The source register adds Bock and a clearly identified comparative Catholic application from Benedict XVI. The collection remains 57 studies / 94 passage ranges / 604 verse references. Steps 5 through 10 await authorization. No publication.

# Sources

## Hymns — registered 17 October 2026 (local preview only; nothing published)

The hymn texts and the hymnal metadata behind `/study/hymns` and its 1,169 hymn pages (1,228 first lines; 59 are a second spelling of a hymn already held). Every hymn text here was first
published between 1707 and 1779 and is long out of copyright; what is credited is the **edition each was transcribed
from**. The corpus is `Research/Hymns/`; its manifest records every file's URL, size and SHA-256
(`Research/Hymns/manifest.json`, SHA-256 `d172ee8120482e59…`). The page data is generated from it by
`scripts/hymns/` and `scripts/build-hymn-pages.py` into `data/hymns/` (generated, not in git). The corpus's
`normalized/` and `raw/` folders are only read; the pipeline's own in-between files go to `Research/Hymns/pipeline/`.

The checksum column is the SHA-256 of the one downloaded file, or for Hymnary.org a SHA-256 over its sorted
`path sha256` lines, so the whole set can be re-verified in one value.

| Source | What was taken | Licence | Files / bytes | Checksum |
|---|---|---|---|---|
| [*Olney Hymns, in Three Books*](https://ccel.org/ccel/newton/olneyhymns), John Newton and William Cowper (London, 1779), Christian Classics Ethereal Library ThML edition 0.7, retrieved 2026-10-17 | The ThML XML: all 349 hymns (Newton 281, Cowper 68), with each hymn's author, metre, book and the passage printed above it | **Public domain** (1779; Newton died 1807, Cowper 1800). CCEL distributes it as a public-domain title. Courtesy credit: *Christian Classics Ethereal Library* | 1 / 1,205,373 | `de616012b61f32fe…` |
| [*The Psalms and Hymns of Isaac Watts*](https://ccel.org/ccel/watts/psalmshymns), Christian Classics Ethereal Library ThML edition, retrieved 2026-10-17 | The ThML XML of *The Psalms of David Imitated* (1719) and the three books of *Hymns and Spiritual Songs* (1707). Its passage markup is the first source for each Watts hymn's heading verse; its words are shown only for hymns the Gutenberg books below do not hold | **Public domain** (Watts died 1748). Courtesy credit: *Christian Classics Ethereal Library* | 1 / 2,644,854 | `b44344215aa5e177…` |
| [*Divine Songs Attempted in Easy Language for the Use of Children*](https://ccel.org/ccel/watts/divsongs), Isaac Watts (1715), Christian Classics Ethereal Library ThML edition, retrieved 2026-10-17 | The ThML XML: 44 divine and moral songs | **Public domain** (1715). Courtesy credit: *Christian Classics Ethereal Library* | 1 / 113,047 | `708e7bd752c24cc5…` |
| Project Gutenberg eBook [#13166](https://www.gutenberg.org/ebooks/13166), Watts, *The Psalms of David Imitated in the Language of the New Testament* (1719), retrieved 2026-10-17 | The plain-text eBook: the words of Watts's 391 psalm settings, each with its metre and the verses it sets | **Public domain in the United States.** The raw file keeps Project Gutenberg's header and footer; only the text between the start and end markers is used, so the pages carry the 1719 work and **credit the underlying hymn book, not Project Gutenberg**, as Project Gutenberg asks | 1 / 383,205 | `833372ea59a43d3d…` |
| Project Gutenberg eBook [#13341](https://www.gutenberg.org/ebooks/13341), Watts, *Hymns and Spiritual Songs* (1707), retrieved 2026-10-17 | The plain-text eBook: the words of the hymns of all three books | **Public domain in the United States**, on the same terms as #13166 | 1 / 366,780 | `da345a262661c9b2…` |
| [Hymnary.org](https://hymnary.org/) scripture-reference API (Calvin Institute of Christian Worship and the Hymn Society), queried 2026-10-17 | **Metadata only, no lyrics:** for each hymn, the passages hymnal editors attach to it and how many hymnals print it. Shown on the 24 of our hymns it covers ("Where hymnals place it"). Hymnary's robots.txt disallows its full-text pages, so none were fetched | Factual bibliographic metadata from a public API; no hymn text taken. Each hymn page links back to its Hymnary entry. Courtesy credit: *Hymnary.org* | 216 / 2,714,148 | `c763c78cd7633518…` |
| King James Version — **only to find** which verses a hymn's lines share wording with | The verse text from the site's generated `data/plain/kjv/`. These authors read and quoted the KJV, so matching is done in its wording; **no KJV text is shown on the hymn pages** | **Public domain** outside the United Kingdom (Crown copyright in the UK) | — | — |
| Berean Standard Bible — every verse **shown** on the hymn pages | The verse text from the site's generated `data/plain/bsb/` (from the project's own [engbsb](sources/ebible/engbsb/) copy, build checksum `b77cc2d5161b0361`) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | — | `b77cc2d5161b0361…` |

**How the verses beside a hymn's lines were found.** A script (`scripts/hymns/hymn-matcher.py`) scores every line
against every KJV verse by the rare words and phrases they share, and keeps up to three strong candidates per line;
no model is involved in that. One bare call per hymn to Claude Haiku 5.5 then chooses **only among those candidates**
(or none), and a check script drops any answer that names a verse it was not offered or is not marked high
confidence. The model writes no page text. Each page labels these as *verses that share wording with a line, found by
matching the words and checked; not the author's own notes*, kept apart from the heading verse the author printed.

**Held but not used.** The corpus also holds Project Gutenberg's *Otterbein Hymnal* (eBook #16455) and the Internet
Archive scan of the 1912 *Psalter*; neither is on these pages (no reliable per-hymn text). Four printed heading verses
point at verses that do not exist (for example *Glorious things of thee are spoken*, printed as "Isaiah 33:27"); they
are left off the pages and listed for the owner, never corrected by hand.

## Question Bank — registered 22 October 2026 (local preview only; nothing published)

The twelve sources behind the site's official Question Bank, shown at `/study/questions` (local preview only until
approved). The corpus is [content/questions/sources/](content/questions/sources/README.md) (moved there from `Research/BibleQuizCorpus/` on 24 October 2026; Fortress jobs 64bc483e and b88ef04a, 16–17 October 2026); the bank
is generated from its normalized files by `scripts/build-question-bank.py` into [content/questions/bank/question-bank.json](content/questions/bank/README.md)
(the official record, every question carrying its own licence and credit line) and `data/questions/bank.json` (the
page's copy). Nothing in the sources folder is written to by the build. Publishability follows the owner's rule of 17 October
2026, recorded in [content/questions/sources/MANIFEST.md](content/questions/sources/MANIFEST.md); the page lists every source's credit under the table.

The corpus manifest records every file's size and SHA-256: [content/questions/sources/manifest.json](content/questions/sources/manifest.json). The checksum below
is the first 16 hex of a SHA-256 over that source's sorted `path sha256` lines. "Questions" is how many of the bank's
4,962 questions are credited to that source after duplicates are folded together.

| Source | Questions | Licence and credit owed | Files / bytes | Checksum |
|---|---:|---|---|---|
| [Sunday school and catechism question books, 1692-1914 (Project Gutenberg)](https://www.gutenberg.org — 8 ebooks, each listed below), retrieved 2026-10-17 | 1,215 | Public domain in the United States — Project Gutenberg hosts nothing else.  | 16 / 3,907,186 | `d7fd68b56b4999a0` |
| [Bible trivia, Alpaca-formatted (liaaron1/bibile_trivia_alpaca)](https://huggingface.co/datasets/liaaron1/bibile_trivia_alpaca), revision `079b588e8c6a`, retrieved 2026-10-17 | 1,058 | apache-2.0, in the dataset card YAML and in the Hub's licence tag. Unsettled. If used at all, credit Ministry-To-Children.com for the overlapping questions; the provenance of the rest is unknown. | 3 / 178,040 | `a01021b4fbfbc7f3` |
| [Scripture Buzzer question set (AyandaNgubane/Bible-Quiz)](https://github.com/AyandaNgubane/Bible-Quiz), revision `f2341765d251`, retrieved 2026-10-17 | 1,005 | None. No licence states terms. Credit AyandaNgubane/Bible-Quiz if permission is ever obtained. | 45 / 541,777 | `f8d90e11a985f475` |
| [Reformed catechisms from Creeds.json](https://github.com/NonlinearFruit/Creeds.json), revision `2ae21a4c5387`, retrieved 2026-10-17 | 734 | Quoted from README.md: "This repo as a whole is not licensed for reuse due to the copyright right status of several texts (listed below) . The Unlicense requires nothing. Crediting NonlinearFruit/Creeds.json for the transcription is courteous. | 8 / 758,281 | `41827d672885cdf7` |
| [300 Bible Trivia Questions and Answers for Kids](https://ministry-to-children.com/kids-bible-trivia/), retrieved 2026-10-17 | 289 | CC BY-SA 4.0. Required by CC BY-SA 4.0: credit Ministry-To-Children.com (Tony Kummer) and license any adaptation under the same or a compatible licence. | 3 / 315,337 | `3eaaa6b6c7ef4ed9` |
| [OpenTriviaQA religion-faith category, Bible questions only](https://github.com/uberspot/OpenTriviaQA), revision `dcc1cdf36c29`, retrieved 2026-10-17 | 246 | CC BY-SA 4.0, stated in README.md, carried in full in the LICENSE file, and detected as CC-BY-SA-4.0 by GitHub's own licence API. Required by CC BY-SA 4.0: credit uberspot/OpenTriviaQA and license any adaptation under the same or a compatible licence. | 3 / 133,603 | `d701b63739699327` |
| [Westminster Shorter and Larger Catechisms with the Assembly's proof texts](https://github.com/Sundar1205/westminster-catechism), revision `8e7351d8e642`, retrieved 2026-10-17 | 122 | None. No licence states terms. The repository traces its own sources to a public gist of the 1647 Shorter Catechism text and to the Free Presbyterian Church of Scotland's edition of the 1648 Larger Catechism. | 6 / 1,842,981 | `a0ea5c12db1de567` |
| [Bible Quiz question bank (BRIANCHANDA/Bible-Quiz)](https://github.com/BRIANCHANDA/Bible-Quiz), revision `8d586f2661e2`, retrieved 2026-10-17 | 106 | MIT, with a full LICENSE file: 'MIT License, Copyright (c) 2025 Eric Sakala'. MIT requires the copyright notice and permission notice to be included: Copyright (c) 2025 Eric Sakala. | 3 / 50,830 | `7a7a264ce1ba208b` |
| [Bible Trivia Game question bank (DanielKorsah03/Bible-Trivia-Game)](https://github.com/DanielKorsah03/Bible-Trivia-Game), revision `6d7a71f5a63a`, retrieved 2026-10-17 | 97 | MIT, with a full LICENSE file: 'MIT License, Copyright (c) 2026 Daniel Korsah'. MIT requires the copyright notice and permission notice to be included: Copyright (c) 2026 Daniel Korsah. | 4 / 57,514 | `424f956423ae7b53` |
| [Know the Truth: 60 Questions and Answers on Christian Beliefs](https://baptiststudiesonline.com/wp-content/uploads/2007/11/catechism-bfm-2000.pdf), retrieved 2026-10-17 | 60 | Quoted from the PDF: "You may make copies and distribute freely. Credit: Know the Truth: 60 Questions and Answers on Christian Beliefs, Edition 2.1, used at First Baptist Church, Tallassee, Alabama; based on the 2000 Baptist Faith and Message. Permissions contact: Pastor Derek Gentle. | 4 / 466,697 | `105507c24bf350cb` |
| [el-cms Open-trivia-database, Bible questions only](https://github.com/el-cms/Open-trivia-database), revision `6026af588466`, retrieved 2026-10-17 | 27 | No licence. The README asks for a citation and a link to the repository. That is its own stated wish, not a licence condition, because there is no licence. | 3 / 5,683,840 | `eae95e8587836412` |
| [Open Trivia Database, Bible questions from the public API](https://opentdb.com/api.php), retrieved 2026-10-17 | 3 | CC BY-SA 4.0, as stated by opentdb.com for the Open Trivia Database. Required by CC BY-SA 4.0: credit the Open Trivia Database (opentdb.com) and license any adaptation under the same or a compatible licence. | 11 / 143,785 | `808677037769dd87` |

**Left out of the bank, still in the corpus:** the 67 scanned Internet Archive question books (machine-read, need
proofreading), the el-cms "uncategorized" trivia (pub quiz, often wrong), two Gutenberg books printed without answers,
the Roman Catholic Baltimore catechisms and the Seventh-day Adventist *Bible Readings for the Home Circle*
(outside the site's doctrinal scope, owner 2026-10-22; kept to mine for content later), and all of batch 1. Reasons per bank are in the bank file's `left_out` list.

**Written for the site (registered 23 October 2026, none published yet):** the bank `written-bsb` ("Written for the site
from the BSB") takes no outside source. Each question is written by Claude from one section of the Berean Standard
Bible (public domain; the project's own `data/text/bsb/` copy, the one every page reads), and its record names the
section, the cited verses and every model that reviewed it. Written by `scripts/question_writing.py` into
[content/questions/written/written.json](content/questions/written/README.md); see its README.

**Children's sources (registered 24 October 2026, local preview only; nothing published):** seven sources written for
children, banks `children-assu`, `children-boston`, `children-manly`, `children-little`, `children-boyce`,
`children-mtc` and `children-uw`. Their questions were extracted on 23 October 2026 into
[content/questions/children/children-batch4.json](content/questions/children/README.md) and, on 24 October 2026,
reworded by Claude Opus to the BSB and for a child of about 6 to 11, with four choices, then checked against the BSB
by a second Opus call (`scripts/question_children_sources.py`). Each question's record keeps the source's own wording
beside the new one. The checksum is worked out as for the table above, over the files in the folder named.
"In the bank" counts questions after exact duplicates are folded together; "shown" leaves out repeats of other
questions and the questions dropped as unfit for children.

| Source | In the bank / shown | Licence and credit owed | Folder (under `content/questions/sources/raw/`) / files / bytes | Checksum |
|---|---:|---|---|---|
| [Ministry-to-Children Sunday school lessons](https://ministry-to-children.com/), review questions from 768 lessons, retrieved 2026-10-23 | 2,478 / 1,427 | CC BY-SA 4.0. Required: credit Ministry-To-Children.com (Tony Kummer) and license any adaptation under the same or a compatible licence. The lessons quote Bible versions whose own terms the CC licence does not cover; the site's questions are reworded to the BSB. | `ministry-to-children-lessons` / 1,531 / 201,019,614 | `89785b883bb39e8f` |
| [*The Child's Scripture Question-Book* (American Sunday-School Union, 1907)](https://archive.org/details/childsscriptureq00amer), retrieved 2026-10-17 | 2,146 / 1,188 | Public domain in the United States: published before 1929. | `internet-archive-sunday-school-question-books/childsscriptureq00amer` / 3 / 7,462,038 | `1aa2a107cf4f9ad1` |
| [*The Child's Bible Question Book* (Massachusetts Sabbath School Society, Boston, 1880)](https://archive.org/details/childsbiblequest00bost), retrieved 2026-10-23 | 1,067 / 514 | Public domain in the United States: published before 1929. | `internet-archive-sunday-school-question-books/childsbiblequest00bost` / 3 / 7,186,359 | `9f1f8628aa8a4e1d` |
| [unfoldingWord *Open Bible Stories* translation questions](https://git.door43.org/unfoldingWord/en_tq), retrieved 2026-10-23 | 658 / 261 | CC BY-SA 4.0. Required: credit unfoldingWord (Open Bible Stories translation questions) and license any adaptation under the same or a compatible licence. | `unfoldingword-obs-tq` / 6 / 93,837 | `9e72265330e3c77e` |
| [Manly, *The Child's Question Book on the Four Gospels* (Southern Baptist Sunday School Board, 1864)](https://archive.org/details/childsquestionbo11manl), retrieved 2026-10-17 | 498 / 325 | Public domain in the United States: published before 1929. | `internet-archive-sunday-school-question-books/childsquestionbo11manl` / 3 / 1,847,493 | `a7509110771ccee2` |
| [*A Catechism for Little Children* (Baptist State Convention of North Carolina, 1864)](https://archive.org/details/catechismforlitt01bapt), retrieved 2026-10-23 | 181 / 89 | Public domain in the United States: published before 1929. | `internet-archive-sunday-school-question-books/catechismforlitt01bapt` / 3 / 1,213,625 | `b884d664787117e7` |
| [Boyce, *A Brief Catechism of Bible Doctrine* (1885)](https://repository.sbts.edu/handle/10392/5301), retrieved 2026-10-23 | 161 / 124 | Public domain in the United States: published before 1929. | `baptist-childrens-catechisms` / 5 / 1,050,259 | `fcbee6232799c663` |

## Catechisms & Creeds — published 17 October 2026

The 66 creeds, confessions and catechisms behind [/study/creeds](https://bibleproject.io/study/creeds). Every document
is a historic text long out of copyright; what is credited here is the **edition each one was transcribed from**. The
corpus itself is `Research/Creeds/` (built by Fortress job 425); the page data is generated from it by
`scripts/build-creeds.py` into `data/creeds/` and nothing in `Research/` is written to by the website build.

The corpus's own manifest records every file's URL, size and SHA-256: `Research/Creeds/manifest.json`
(SHA-256 `9d9642c758dd9ee2…`). The "checksum" column below is a SHA-256 over that source's sorted `path sha256` lines,
so the whole set of downloaded files can be re-verified in one value.

| Source | What was taken | Licence | Files / bytes | Checksum |
|---|---|---|---|---|
| [Creeds.json](https://github.com/NonlinearFruit/Creeds.json) (NonlinearFruit), revision `2ae21a4c5387ecc91f474c9d3d67c826d2a6b9d5`, retrieved 2026-10-17 | The structured JSON of 35 creeds, confessions and catechisms | **The Unlicense** (public-domain dedication) for every retained file. The repository README declines to license the repo as a whole because eight texts carry third-party copyright; **those eight were not copied** | 36 / 4,347,809 | `414ef0c82b0dbdd2…` |
| [Philip Schaff, *The Creeds of Christendom*, vols I–III](https://ccel.org/ccel/schaff/creeds1), Christian Classics Ethereal Library, ThML edition of the sixth edition revised by David S. Schaff (1931 printing), retrieved 2026-10-17 | The ThML XML and plain-text renderings of all three volumes | **Public domain** (first published 1877; the 1931 sixth edition's copyright was not renewed). CCEL distributes it as a public-domain text | 6 / 25,496,527 | `1191cd4fb64c5649…` |
| Project Gutenberg eBooks [#273](https://www.gutenberg.org/ebooks/273) (*The Smalcald Articles*) and [#1722](https://www.gutenberg.org/ebooks/1722) (*Luther's Large Catechism*), both the Bente and Dau translation from *Triglot Concordia* (Concordia Publishing House, 1921), retrieved 2026-10-17 | The two plain-text eBooks | **Public domain in the United States.** The raw files keep Project Gutenberg's header and footer; the normalized text is taken from between the start and end markers, so it carries only the public-domain 1921 translation. Project Gutenberg asks that its trademark not be used once its boilerplate is stripped, so the **public pages credit the underlying 1921 translation, not Project Gutenberg** | 2 / 386,237 | `93bf98cedae08960…` |
| Berean Standard Bible — every Scripture quotation and proof-text on these pages | The verse text, read from the project's own [engbsb](sources/ebible/engbsb/) copy (registered in the build source checksum registry below, checksum `b77cc2d5161b0361`) and from the site's generated `data/plain/bsb/` | **Public domain** (dedicated 2023); no attribution is legally required. Courtesy credit: *Berean Standard Bible, berean.bible* | — | `b77cc2d5161b0361…` |

**The modern Scripture layer.** Where one of these documents quotes a Bible verse in older English, the quotation is
shown in the Berean Standard Bible — 2,727 places. The matching was done by code alone (reference parsing plus token
alignment against eight older public-domain translations, used only to recognise *which* verse is quoted; none of their
wording is stored or shown). No language model was involved. Where the match could not be made without guessing, the
document keeps its own older wording and the page says so on the spot. Layer index SHA-256 `1210259aa99acd31…`; method
and counts: `Research/Creeds/normalized-modern/README.md` (SHA-256 `8af6ed77a339aacd…`).

**Deliberately not published.** Eight Creeds.json files were never copied into the corpus because they carry
third-party copyright — among them the Chicago Statement on Biblical Inerrancy (Alliance of Confessing Evangelicals)
and five short confessions whose only upstream English wording is the English Standard Version (Crossway). **No ESV
text is held anywhere in this project.** Those five confessions appear on the site with their passage supplied from the
public-domain Berean Standard Bible by reference; their titles, dates and Scripture references are not copyrightable.
Eleven proof-text references are to the Apocrypha or to verses the Berean text does not carry; each is shown as a
reference with no verse words rather than filled in from another translation.

## Parables content review — 11 October 2026

Implementation-plan step 3: [content review and study ledger](docs/parables/CONTENT-REVIEW.md). All 57 studies checked against their Gospel passages and setting anchors; 45 revised and 12 retained. The record distinguishes direct textual corrections, qualified interpretations and applications, and identifies the Christian commentary sections actually consulted. The seven deeper treatments remain for step 4. Collection counts and passage ranges are unchanged; this is a local revision with no publication.

## Parables inventory review — 11 October 2026

Implementation-plan step 2 completed locally: [inventory reconciliation and classification ledger](docs/parables/INVENTORY-REVIEW.md). The current collection has 57 studies in seven themes: 24 narrative parables, 31 brief comparisons and two related figurative teachings. Seven additions were checked against the Gospel text; 94 passage ranges / 604 verse references passed local KJV validation. This supersedes the historical collection counts below. No universal total or completed theological review is claimed. Steps 3–10 await their own authorization; no publication performed.


## Parables source policy review 11 October 2026

Implementation-plan step 1 completed: [source policy](docs/parables/SOURCE-POLICY.md) and [reviewed source register](docs/parables/SOURCE-REGISTER.md). These govern subsequent parables revisions and qualify the source roles in the historical acquisition notes below. No additional studies or public content changes are part of this step.

## Parables of Christ expansion ? 11 October 2026

Expanded to 50 original studies across six editorial themes, including shorter comparisons. This is a collection size, not a universal total. Validated 77 passage ranges / 546 verse references against the same KJV inputs recorded below. Content: `src/data/parables.ts` and `src/data/parables-expanded.ts`. Compact category icons use the existing Lucide dependency.

Inventory references (checked 11 October 2026):

- [R. C. Trench, Notes on the Parables of Our Lord, 1847](https://archive.org/details/notesonparableso00tren): all thirty numbered chapters are represented. Held public-domain text at `../sources/library/bulk/ia/notesonparableso00tren.txt`, SHA-256 `4704a7a226757a252adaa7cc3bea9bae88f6fdd1f66c7d06cd2874916e8c8eb1`. Original source notices retained.
- [Arland Hultgren, Preaching the Parables, Part One](https://www.workingpreacher.org/theology-and-interpretation/preaching-the-parables-part-one): counting varies with the definition and inclusion of short comparisons.
- [Crossway Gospel reference chart](https://www.esv.org/resources/esv-global-study-bible/chart-40-03/): supplementary reference comparison. We distinguish the talents/minas, royal wedding/great supper and growing seed/weeds.

No external commentary text is reproduced. Notes are original readings of the linked passages. John's shepherd and vine discourses are linked separately; no claim to enumerate every biblical figure of speech.


## Parables of Jesus study — 11 October 2026

Sixteen original editorial reading guides at `/study/gospels?guide=parables`, based on the already registered eBible KJV corpus (`eng-kjv`, public-domain text under the existing source terms). No new external text or artwork is reproduced. Four original SVG scenes and thematic groupings are project-authored. The notes distinguish textual observations, reading suggestions and interpretive cautions; no historical reconstruction or scholarly consensus is claimed.

Inputs: `data/plain/kjv/MAT.json`, `MRK.json`, `LUK.json`; 23 passage ranges and 205 referenced verses checked by `scripts/check-parables.ts`. SHA-256 fingerprints of the prepared text inputs:

- Matthew: `2b1c7219e7f3e72ae9f64aae00132142787b90cc8b8cacca4cff0ca870854895`
- Mark: `cf9ccb7d831b350c3ac5767be6a9da121b99d02abc4d70e808b3a1932c4349d9`
- Luke: `0f38e2a4658588636fcd0d044a054589fc44e6d96b69936e0b1b4c060f16baed`

Content: `src/data/parables.ts`. Public passage links open the existing Bible reader. These selected stories are not presented as a complete inventory of all parables.

## Reasonable Faith writings PDFs — RF01, 11 October 2026

Extraction completed: **177 PDFs, 2,597 pages, 1,092,719 word tokens**, using local CPU embedded-text extraction (33.4 seconds; no OCR/GPU/API). Per-document TXT and page-level JSONL retain source URLs, page boundaries and original checksums. All output files passed readback verification; 13 sparse/blank final pages were visually reviewed with no OCR needed. [Extraction report and text index](../Research/Apologetics/ReasonableFaith/EXTRACTION.md).

William Lane Craig is registered as `author-william-lane-craig`, placed in Scholars with an Apologetics tag, and linked from the Apologetics navigation to `/teachers/scholars/william-lane-craig/writings`. The website catalogue contains 177 source records with original PDF/article links; local PDF/text holdings remain outside public website assets. Biography and life dates: [Reasonable Faith biography/CV](https://www.reasonablefaith.org/william-lane-craig/), checked 11 October 2026. Registry `context-only` means inclusion as a scholar/apologist, not classification as a core Reformed preacher.

At the owner's request, catalogued the six Popular and seven Scholarly writings categories and downloaded every offered PDF sequentially: **183 article listings, 177 distinct PDF files, 28,255,742 bytes, 2,597 pages**. Five listings have no PDF offer; one PDF is shared by two article listings. All 177 files have distinct SHA-256 hashes. No retrieval failures remain.

Publisher/source: [Reasonable Faith](https://www.reasonablefaith.org/writings/popular-writings/apologetics/) and its linked ministry CDN hosts. The [catalogue](../Research/Apologetics/ReasonableFaith/CATALOGUE.md), [per-file acquisition manifest](../Research/Apologetics/ReasonableFaith/catalogue.json) and [verification](../Research/Apologetics/ReasonableFaith/verification.json) record every title, category, article/PDF URL, resolved URL, retrieval time, byte count, SHA-256, page count and local path. Originals: `sources/reasonable-faith-writings/pdfs/`, outside this Website repository.

Rights: author/ministry-offered downloads; copyright and edition-specific publisher notices retained. No blanket public redistribution licence inferred. Intended use: the owner's Bible Project source library. This acquisition did not publish full text or run database intake/embedding. Integrity checks: all checksums matched, every page opened in a second PDF engine, first/last-page text was sampled, three first pages were visually inspected, and every PDF link in all 13 category snapshots was accounted for.

Reconciled **7 October 2026** from the held-file stocktake and retained acquisition/policy records. Each acquisition provider has one canonical profile below. Source aliases, mirrors and ministry CDN hosts are consolidated; edition and translator notices remain in the original manifests. Counts refer to the stocktake snapshot, not later downloads.

**Private local indexing:** the owner authorizes importing and embedding all lawfully held text. Credit and licence fields remain metadata; no new evidenceOnly holds are created. This documentation grants no public hosting, redistribution or AI-training permission and does not override source terms. Missing policy evidence is recorded as a documentation task, not an automatic import hold.

**Inventory distinctions:** complete text, articles/sermons, item metadata, catalogue caches, images, ZIP/module packages and extracted derivatives remain separate. An offered page, preview, worksheet or advertisement is not automatically a book. CrossWire packages are not separately embedded when their text export is used. Catalogue/API caches under `../sources/bulk-catalogues/` document discovery/access rather than additional works.

[Source reconciliation report](content/library/reports/campaign-reconciliation/sources/REPORT.md) · [machine-readable source documentation](content/library/reports/campaign-reconciliation/sources/source-documentation.json) · [complete historical notes](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md).

## Canonical acquisition sources

<a id="source-9marks-org"></a>
### 9Marks

**Official channel:** [https://www.9marks.org/journal/archives/](https://www.9marks.org/journal/archives/). Official offered journal PDFs and article pages; the bulk archive/API 403 was deferred without bypass.
**Held formats:** .html, .json, .pdf; **20 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Recorded historical journal issue permissions are conditional and issue-specific. Modern books can carry additional retrieval/distribution restrictions; no publisher-wide open licence is inferred.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/sources.json).

<a id="source-aomin-org"></a>
### Alpha and Omega Ministries

**Official channel:** [https://www.aomin.org/aoblog/](https://www.aomin.org/aoblog/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **4,097 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consultation_failed](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-archive-org"></a>
### Internet Archive

**Official channel:** [https://archive.org/services/docs/api/metadata.html](https://archive.org/services/docs/api/metadata.html). Official search/metadata/download APIs; institutional and microfilm collections; held existing TXT/EPUB/PDF and item metadata. No new OCR.
**Held formats:** .html, .json, .pdf, .txt, .xml, extensionless; **10,775 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Edition-specific historical public-domain assessments and item notices are recorded. Public availability or an unrestricted item flag alone is not a blanket licence. Retain digitizing-library, sponsor, publisher and contributor metadata.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/reformed-baptist-overnight/).

<a id="source-baptistcatechism-org"></a>
### SVRBC Baptist Catechism / Symbolics

**Official channel:** [https://baptistcatechism.org/](https://baptistcatechism.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **4 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consultation_failed](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-baptistdogmatics-com"></a>
### Baptist Dogmatics

**Official channel:** [https://www.baptistdogmatics.com/](https://www.baptistdogmatics.com/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consultation_failed](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-baptisthistoryhomepage-com"></a>
### Baptist History Homepage

**Official channel:** [https://baptisthistoryhomepage.com/](https://baptisthistoryhomepage.com/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **54 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consultation_failed](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-bcsmn-edu"></a>
### Bethlehem College and Seminary

**Official channel:** [https://bcsmn.edu/](https://bcsmn.edu/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .json, .pdf; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consultation_failed](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-bible-helloao-org"></a>
### HelloAO Free Use Bible API

**Official channel:** [https://bible.helloao.org/docs/](https://bible.helloao.org/docs/). Official JSON API chapter/commentary endpoints; metadata responses are distinguished from text-bearing chapters.
**Held formats:** .json; **753 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** The official Free Use Bible API describes unrestricted API use, including modification/commercial use, with changed translations renamed. Retain the specific historical commentary/translation identity and do not extend that statement to unrelated linked content.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/campaign-reconciliation/sources/web-consultations.json); [consultation_failed](content/library/reports/campaign-reconciliation/sources/official-consultations.json).

<a id="source-billygraham-org"></a>
### Billy Graham Evangelistic Association

**Official channel:** [https://billygraham.org/](https://billygraham.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .json, .pdf; **8 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consultation_failed](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

**Local sermon transcripts (2026-10-10):** 23 completed user-provided Billy Graham audio transcriptions from `C:\Users\lcladm\Desktop\YT_Transcriber\transcripts`, produced with Whisper large-v3; accuracy is unverified. Original TXT bodies are staged under `sources/library/source-billy-graham/yt-transcripts`; timestamped subtitles, segment/word metadata and review flags are preserved under `sources/billy-graham-transcripts/archive`. One unfinished transcription remains pending. No additional licence or original video URL is inferred. [Transcript manifest](content/library/reports/graham-transcripts-20261010/acquisition-manifest.json).

<a id="source-capitolhillbaptist-org"></a>
### Capitol Hill Baptist Church

**Official channel:** [https://www.capitolhillbaptist.org/](https://www.capitolhillbaptist.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **12 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/capitolhillbaptist.org/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-careycenter-wmcarey-edu"></a>
### William Carey Center

**Official channel:** [https://careycenter.wmcarey.edu/](https://careycenter.wmcarey.edu/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/careycenter.wmcarey.edu/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-ccel-org"></a>
### Christian Classics Ethereal Library (CCEL)

**Official channel:** [https://ccel.org/about/copyright.html](https://ccel.org/about/copyright.html). The official author catalogue and offered ThML/XML, TXT and other recorded editions.
**Held formats:** .html, .json, .txt, .xml, extensionless; baseline stocktake **526 files** including support/metadata representations, with subsequent Fathers additions recorded below. These are file counts, not book counts.
**Licence/terms and credit:** Recorded personal/educational/non-profit electronic-edition terms; underlying historical text and CCEL markup/editorial material have distinct rights. Preserve book/translator/editor and CCEL notices.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/modern-texts/ccel-expansion-policy-evidence.json).

**Fathers completion, 2026-10-09:** The [official Early Church Fathers catalogue](https://www.ccel.org/fathers) offers ANF text volumes 1–9 and NPNF Series I/II volumes 1–14 each; the unreproduced general-index volume is not counted as a body text. Existing whole-volume originals are reused by source ID; missing offered TXT exports are acquired with the shared robots-aware rate limiter, without retries. Volume contributors and CCEL notices remain in each original. [Acquisition manifest and completion status](content/library/reports/patristic-expansion-20261009/acquisition-manifest.json).

**Local PDF additions (2026-10-10):** Owner-provided ANF01 PDF (additional representation of the held anthology) and Thomas Aquinas, Summa Theologica. Aquinas is included with a Roman Catholic doctrinal-review label in the title, credit and metadata; philosophical contributions are assessed separately from theological endorsement. Original edition notices remain attached. [Local-download manifest](content/library/reports/local-downloads-20261010/acquisition-manifest.json). [Owner source-policy update](content/library/reports/local-downloads-20261010/source-policy-update.json).

<a id="source-chapellibrary-org"></a>
### Chapel Library

**Official channel:** [https://www.chapellibrary.org/literature](https://www.chapellibrary.org/literature). Official public literature catalogue, multilingual book pages and offered EPUB/PDF download endpoints.
**Held formats:** .epub, .json, .pdf; **1,683 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Official freely offered ebook editions; author, publisher, editor/abridgment and translator notices remain authoritative. Free downloads are distinguished from print ordering and from a general open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/sources.json).

<a id="source-content-cbtseminary-org"></a>
### Covenant Baptist Theological Seminary

**Official channel:** [https://content.cbtseminary.org/](https://content.cbtseminary.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **14 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/content.cbtseminary.org/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-crossway-org"></a>
### Crossway

**Official channel:** [https://www.crossway.org/permissions/](https://www.crossway.org/permissions/). Official public HTML pages recorded in the Kruger bibliography acquisition; these are not automatically books.
**Held formats:** .html; **4 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Official permissions distinguish limited quotation from permissions required for larger reproduction/translation. The held public HTML pages retain publisher/author notices; no whole-book or blanket reuse licence is inferred.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/campaign-reconciliation/sources/evidence/crossway.org/policy.html); [consulted_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/crossway.org/official.html); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/crossway.org/policy.html).

<a id="source-crosswire-org"></a>
### CrossWire SWORD

**Official channel:** [https://www.crosswire.org/ftpmirror/pub/sword/packages/rawzip/](https://www.crosswire.org/ftpmirror/pub/sword/packages/rawzip/). Official mods.d catalogue and rawzip packages; text exports are derivatives, not additional books.
**Held formats:** .zip; **102 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Each module’s mods.d DistributionLicense and copyright/credit fields govern the module. Held declarations include public domain; there is no blanket licence for all SWORD content.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/reformed-baptist-overnight/RB03/acquisition-manifest.json).

<a id="source-cslewisinstitute-org"></a>
### C. S. Lewis Institute

**Official channel:** [https://www.cslewisinstitute.org/](https://www.cslewisinstitute.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .json, .pdf; **18 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/cslewisinstitute.org/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-desiringgod-org"></a>
### Desiring God

**Official channel:** [https://www.desiringgod.org/permissions](https://www.desiringgod.org/permissions). Official John Piper written message/article archive, free offered books and authorized translation pages.
**Held formats:** .epub, .html, .json, .pdf; **14,785 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Recorded personal/noncommercial permissions for John Piper resources have exceptions; other contributors and third-party/translation editions must retain their own notices. Contributor-wide policy coverage remains incomplete.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/modern-texts/piper-access.json).
**Unresolved evidence:** Contributor/third-party and translation exceptions need edition-specific coverage; the existing Piper permission is not a grant for all contributors.

<a id="source-earlychristianwritings-com"></a>
### Early Christian Writings

**Official channel:** [https://www.earlychristianwritings.com/](https://www.earlychristianwritings.com/). Official offered HTML transcriptions; named Lightfoot/Roberts/Donaldson translators remain attached.
**Held formats:** .html; **4 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Named historical translations are identified in the LC01 manifest; historical underlying text does not establish a blanket website/markup licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/letters-cited/LC01/acquisition-manifest.json); [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/earlychristianwritings.com/official.html).

<a id="source-en-wikisource-org"></a>
### Wikisource

**Official channel:** [https://en.wikisource.org/wiki/Wikisource:Copyright_policy](https://en.wikisource.org/wiki/Wikisource:Copyright_policy). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [robots_disallowed](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-founders-org"></a>
### Founders Ministries / Founders Journal

**Official channel:** [https://founders.org/journals/](https://founders.org/journals/). Official journal archive, offered complete PDFs and public article/media API records.
**Held formats:** .html, .json, .pdf; **211 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Recorded offered issue PDFs/HTML and historical public-domain witnesses; modern journal contributors retain copyright. Issue and contributor notices remain authoritative; no blanket open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/sources.json).

<a id="source-frame-poythress-org"></a>
### Frame–Poythress

**Official channel:** [https://frame-poythress.org/](https://frame-poythress.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json, .pdf; **12 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/frame-poythress.org/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-freechristianebooks-org"></a>
### Free Christian Ebooks

**Official channel:** [https://www.freechristianebooks.org/](https://www.freechristianebooks.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .epub, .json, .pdf; **8 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/freechristianebooks.org/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-github-lwalen"></a>
### lwalen Second London Baptist Confession

**Official channel:** [https://github.com/lwalen/lbcf/blob/235da776742a7956ebb678ec236382813dbe2c33/LICENSE](https://github.com/lwalen/lbcf/blob/235da776742a7956ebb678ec236382813dbe2c33/LICENSE). The pinned lwalen/lbcf public GitHub repository.
**Held formats:** .json, .md, extensionless; **4 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** CC0 dedication for the pinned repository witnesses; JSON and Markdown remain separate manifestations.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/sources.json).

<a id="source-github-nonlinearfruit"></a>
### NonlinearFruit Creeds.json

**Official channel:** [https://github.com/NonlinearFruit/Creeds.json/blob/2ae21a4c5387ecc91f474c9d3d67c826d2a6b9d5/README.md](https://github.com/NonlinearFruit/Creeds.json/blob/2ae21a4c5387ecc91f474c9d3d67c826d2a6b9d5/README.md). The pinned NonlinearFruit/Creeds.json public repository.
**Held formats:** .json, .md; **7 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Recorded Unlicense applies only to eligible named files; listed exceptions, including Savoy, and modern translations need their own evidence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/sources.json).

<a id="source-github-textcreationpartnership"></a>
### Text Creation Partnership (EEBO, ECCO and Evans)

**Official channel:** [https://github.com/textcreationpartnership/Texts](https://github.com/textcreationpartnership/Texts). The official TCP catalogue and per-text public repositories; EEBO/ECCO/Evans collection identifiers remain separate.
**Held formats:** .json, .xml, extensionless; **20,353 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** TCP CC0-1.0 encoded transcriptions; this does not cover facsimile images. Original TEI contributor/header credits remain attached.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](../sources/bulk-catalogues/tcp.json).

<a id="source-gutenberg-org"></a>
### Project Gutenberg

**Official channel:** [https://www.gutenberg.org/policy/license.html](https://www.gutenberg.org/policy/license.html). Offline catalogue and documented robot-harvest/static mirrors; mirrorservice.org and mirrors.xmission.com are distribution channels for this source, not separate publishers.
**Held formats:** .htm, .json, .txt; **73 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Recorded underlying U.S. public-domain editions plus the Project Gutenberg electronic licence/notices; do not describe the trademark or every edition as unrestricted.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/sources.json).

<a id="source-history-hanover-edu"></a>
### Hanover College Historical Texts

**Official channel:** [https://history.hanover.edu/texts/](https://history.hanover.edu/texts/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html; **1 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [invalid_robots_response](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-jimhamilton-info"></a>
### James M. Hamilton Jr.

**Official channel:** [https://jimhamilton.info/](https://jimhamilton.info/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .json, .pdf; **4 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/jimhamilton.info/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-ligonier-org"></a>
### Ligonier Ministries / Tabletalk

**Official channel:** [https://www.ligonier.org/copyright-policy](https://www.ligonier.org/copyright-policy). Official Ligonier/learn pages and Tabletalk articles actually held.
**Held formats:** .html; **3 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Existing policy evidence records hyperlink-based sharing and limits on re-upload/distribution, attribution, derivatives and revenue. Held Kruger HTML/Tabletalk pages retain contributor notices; no open licence is inferred.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/sources.json).

**Local study-guide addition (2026-10-10):** R. C. Sproul, What Did Jesus Do? Understanding the Work of Christ, original WHA31PDF1.pdf; copyright 2011 Ligonier and all source notices retained. Owner-provided private local indexing; counted as a study guide, not a book. [Local-download manifest](content/library/reports/local-downloads-20261010/acquisition-manifest.json).

<a id="source-london1644-info"></a>
### London 1644

**Official channel:** [https://www.london1644.info/](https://www.london1644.info/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .json, .pdf; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/london1644.info/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-lwf-org"></a>
### Love Worth Finding

**Official channel:** [https://www.lwf.org/about-us/contact-us/copyright-information](https://www.lwf.org/about-us/contact-us/copyright-information). Official offered transcript/resource PDFs.
**Held formats:** .json, .pdf; **1,220 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Recorded offered private reading copies; retain Adrian Rogers and Love Worth Finding copyright/credit notices. No open licence or broader redistribution grant is inferred.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/modern-texts/rogers-access.json).

<a id="source-michaeljkruger-com"></a>
### Michael J. Kruger / Canon Fodder

**Official channel:** [https://michaeljkruger.com/](https://michaeljkruger.com/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **675 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consultation_failed](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-monergism-com"></a>
### Monergism

**Official channel:** [https://www.monergism.com/monergism-copyright-permissions](https://www.monergism.com/monergism-copyright-permissions). Official complete free-ebook index and offered EPUB/PDF files; the whole-library page was checked and exposed no active ZIP link.
**Held formats:** .epub, .html, .json; **3,188 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Recorded freely offered personal study, family, church and classroom reading editions; restrictions on external republication and curated external corpora remain recorded. Preserve publisher, original author and edition notices.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/modern-texts/monergism-library-policy-evidence.json).

<a id="source-onthewing-org"></a>
### On the Wing

**Official channel:** [https://www.onthewing.org/Copyright.html](https://www.onthewing.org/Copyright.html). Official offered text/PDF reading editions.
**Held formats:** .json, .pdf; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** The official notice permits free personal use and prohibits sale for profit, with some reimbursement restrictions. It describes its modernization of public-domain works as public domain while requiring no modification, sale, fundraising or false authorship claims. Preserve the author, modernizer and original notice.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/campaign-reconciliation/sources/evidence/onthewing.org/policy.html); [consulted_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/onthewing.org/official.html); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/onthewing.org/policy.html).

<a id="source-penelope-uchicago-edu"></a>
### LacusCurtius

**Official channel:** [https://penelope.uchicago.edu/Thayer/E/Roman/home.html](https://penelope.uchicago.edu/Thayer/E/Roman/home.html). LacusCurtius official HTML historical texts.
**Held formats:** .html; **1 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** The LC01 record identifies the historical 1914 Rolfe translation and local reading copy; host presentation and notices remain separate from underlying text rights.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/letters-cited/LC01/acquisition-manifest.json); [consulted_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/penelope.uchicago.edu/official.html).

<a id="source-reformedontheweb-com"></a>
### Reformed on the Web

**Official channel:** [https://www.reformedontheweb.com/](https://www.reformedontheweb.com/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .json, .pdf; **4 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [official_page_unavailable](content/library/reports/campaign-reconciliation/sources/official-consultations.json).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-reformedreader-org"></a>
### The Reformed Reader

**Official channel:** [https://www.reformedreader.org/](https://www.reformedreader.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **180 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/reformedreader.org/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-romans45-org"></a>
### Phil Johnson’s Bookmarks / Romans45

**Official channel:** [https://www.romans45.org/](https://www.romans45.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json; **4 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/romans45.org/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-sermonindex-net"></a>
### SermonIndex

**Official channel:** [https://www.sermonindex.net/md/copying-permissions/](https://www.sermonindex.net/md/copying-permissions/). Official held written sermon page; an archive index is not itself a downloaded sermon corpus.
**Held formats:** .html, .json; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** The official policy describes free personal/ministry and noncommercial sharing use; commercial packaging/sale is excluded. Retain each preacher/source identity and message integrity.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/campaign-reconciliation/sources/evidence/sermonindex.net/policy.html); [consulted_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/sermonindex.net/official.html); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/sermonindex.net/policy.html).

<a id="source-spurgeongems-org"></a>
### Spurgeon Gems

**Official channel:** [https://www.spurgeongems.org/about-us/](https://www.spurgeongems.org/about-us/). Official individual sermons, collected volume PDFs and Spanish translation catalogue.
**Held formats:** .html, .json, .pdf, .txt; **7,757 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Recorded free, unchanged, attributed use; restricted permission rather than an unrestricted open licence. Preserve Spurgeon/source credit, numbered sermon identity, guest authors and named translators.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/spurgeon/source-access.json).

<a id="source-thecalvinist-net"></a>
### The Calvinist

**Official channel:** [https://thecalvinist.net/](https://thecalvinist.net/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .json, .pdf; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/thecalvinist.net/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-thegospelcoalition-org"></a>
### The Gospel Coalition / Themelios

**Official channel:** [https://thegospelcoalition.org/](https://thegospelcoalition.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .html, .json, .pdf; **755 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-truthforlife-org"></a>
### Truth For Life

**Official channel:** [https://www.truthforlife.org/about/policies/](https://www.truthforlife.org/about/policies/). Official written sermon/resource pages and offered reading files; bibliographic pages are not automatically complete transcripts.
**Held formats:** .html, .json, extensionless; **3,066 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Recorded private noncommercial reading copies; preserve Alistair Begg, ministry and publication notices. No public hosting or AI-training permission is inferred.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/modern-texts/begg-policy-evidence.json).
**Whole sermon archive (2026-11-26):** 1,351 more sermon pages from the official sermon sitemap (3,082 pages; 1,343 new Begg sermons, mostly audio-only pages carrying their stated text), held under `source-truth-for-life/asset-sermons-begg-*` with provenance; policy and robots.txt re-read first, 2 s between requests. [Report](content/library/reports/sermons-campaign/begg/README.md), [terms](content/library/reports/sermons-campaign/begg/TERMS.md).

<a id="source-tyndale-tms-edu"></a>
### The Master’s Seminary Journal

**Official channel:** [https://tyndale.tms.edu/](https://tyndale.tms.edu/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .json, .pdf; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/tyndale.tms.edu/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-tyndalebulletin-org"></a>
### Tyndale Bulletin

**Official channel:** [https://www.tyndalebulletin.org/](https://www.tyndalebulletin.org/). Official offered pages/downloads actually recorded in the held-file manifests; recorded source aliases are retained in the source inventory.
**Held formats:** .json, .pdf; **2 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** No source-wide reuse licence established in the available records. Preserve named author, editor, translator, publisher/ministry and all original copyright notices; source availability is not an open licence.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/tyndalebulletin.org/official.html).
**Unresolved evidence:** Establish a scoped policy/edition notice from the official source; record the specific allowed use and exceptions without inventing a blanket licence.

<a id="source-zwemercenter-com"></a>
### Zwemer Center for Muslim Studies

**Official channel:** [https://www.zwemercenter.com/](https://www.zwemercenter.com/). Official historic book PDFs, with impression and source notices preserved.
**Held formats:** .pdf; **3 files** including support/metadata representations. These are file counts, not book counts.
**Licence/terms and credit:** Three historic PDFs were officially offered for reading/download; two dated editions have recorded U.S. public-domain assessments. The undated ATS impression retains a narrower download-permission record and unresolved public reuse.
**Private use:** owner-authorized local indexing of lawfully held text; edition/source notices retained; public publication requires a separate decision.
**Evidence:** [retained policy or edition evidence](content/library/reports/islam-studies/acquisition-manifest.json); [consulted_official_page_no_policy_link](content/library/reports/campaign-reconciliation/sources/official-consultations.json); [official-page snapshot](content/library/reports/campaign-reconciliation/sources/evidence/zwemercenter.com/official.html).

## Scripture, reference data, imagery and software sources

These sources are documented in the older source register outside the library stocktake. Their dataset/component counts are not added to the library-file totals.

<a id="source-ebible"></a>
### eBible.org

**Official channel:** [https://ebible.org/](https://ebible.org/). **Held formats:** USFM/USFX and edition copr.htm notices.
**Licence/terms and credit:** Edition-specific copr.htm is authoritative: recorded public-domain declarations, Hindi IRV CC BY-SA 4.0, and separate annotation/edition qualifications remain intact. Credit each translation and its named rights holder.
**Evidence:** [retained source/component records](../sources/ebible/); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-openbible"></a>
### OpenBible.info

**Official channel:** [https://www.openbible.info/](https://www.openbible.info/). **Held formats:** cross-reference TSV/ZIP, geographical data and topic-score ZIP.
**Licence/terms and credit:** Recorded cross-references/topics CC BY; geographical dataset CC BY 4.0. Credit OpenBible.info. Topic verse quotations do not inherit dataset permission.
**Evidence:** [retained source/component records](../sources/openbible/); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.
**Derived for Map quest (2026-11-07):** `src/data/map-quest/places.json`, `disputed.json` and `daily.json`, built by `scripts/build-map-quest.py` from the geographical dataset (`ancient.jsonl`): place names, proposed-site coordinates and verse references, filtered and tiered for the game. They are available under their sources' terms: CC BY 4.0 (credit OpenBible.info), and ODbL 1.0 for coordinates OpenBible derived from OpenStreetMap. The game page credits "Place locations: OpenBible.info (CC BY 4.0)". The disputed-site notes in `src/data/map-quest/curation.json` are the site's own drafts, awaiting the owner's review.

<a id="source-stepbible"></a>
### STEPBible Data

**Official channel:** [https://github.com/STEPBible/STEPBible-Data](https://github.com/STEPBible/STEPBible-Data). **Held formats:** TIPNR proper-name/reference TXT; TAHOT tagged Hebrew Old Testament and TAGNT tagged Greek New Testament TXT; TBESH/TBESG brief lexicon TXT; TFLSJ full Liddell-Scott-Jones lexicon TXT; TVTMS versification TXT; TEHMC/TEGMC morphology-code expansion TXT.
**Licence/terms and credit:** Recorded CC BY 4.0 source data; retain STEP Bible / Tyndale House credit and the dataset licence/header. Every page built on any of it must credit "STEP Bible" with a link to [www.STEPBible.org](https://www.STEPBible.org).
**Do not re-publish the raw files.** Each file's own header asks readers to "refer others to github.com/STEPBible as the source of the data. Please do not redistribute it yourself." This repository honours that: `sources/` is in [.gitignore](.gitignore), so no STEP file is committed or served — [fetch-sources.py](scripts/fetch-sources.py) downloads them from STEP on demand, exactly as it already did for TIPNR.
**Two licence qualifications inside otherwise CC BY 4.0 files.** (1) TBESH/TBESG's long *Meaning* column is "based on the Abridged BDB by Online Bible, © Larry Pierce of OnlineBible.net … for guidance only. Permission should be gained from Online Bible before these are applied." The short Tyndale *Gloss* column carries no such note. For long Hebrew definitions prefer the full public-domain BDB the project already holds at [BrownDriverBriggs.xml](../sources/openscriptures/HebrewLexicon/HebrewLexicon-master/BrownDriverBriggs.xml). (2) TFLSJ's Greek *Meaning* text is Abbott-Smith / Middle Liddell / the full LSJ as formatted by Tyndale House, with Mounce's Teknia dictionary used by permission where the others have no entry.
**STEP's own descriptive prose is not a source.** The explanatory paragraphs in these files and on STEPBible.org are treated as commentary, not as data this site quotes or builds on.
**Pinned, unlike TIPNR.** The thirteen files added on 2026-10-17 are fetched at commit `94802ced31e63882ab42a86d79eb0017df4545e3` (2026-10-16), so a later fetch returns the same bytes. TIPNR still tracks `master`, as it has since 2026-10-03, guarded only by its recorded checksum — so the pinned files and TIPNR can drift apart over time. Nothing checks that the person and place identifiers they share still agree; anyone joining TIPNR to TAHOT/TAGNT should check that first.
**Evidence:** [retained source/component records](../sources/stepbible/); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-theographic"></a>
### Theographic Bible Metadata

**Official channel:** [https://github.com/robertrouse/theographic-bible-metadata](https://github.com/robertrouse/theographic-bible-metadata). **Held formats:** repository ZIP/CSV/JSON.
**Licence/terms and credit:** Recorded CC BY-SA 4.0; credit Robert Rouse/Theographic and retain share-alike notice.
**Evidence:** [retained source/component records](../sources/theographic/theographic-bible-metadata-master/LICENSE); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-openscriptures"></a>
### Open Scriptures

**Official channel:** [https://github.com/openscriptures](https://github.com/openscriptures). **Held formats:** Strong’s/Hebrew lexicon ZIP/XML and Hebrew annotation data.
**Licence/terms and credit:** Recorded Strong’s text public domain; HebrewLexicon edition CC BY 4.0; separate Hebrew annotation data CC BY-SA. Preserve the specific dataset licence rather than extending one across the organization.
**Evidence:** [retained source/component records](../sources/openscriptures/); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-nasa"></a>
### NASA GIBS / Blue Marble

**Official channel:** [https://earthdata.nasa.gov/](https://earthdata.nasa.gov/). **Held formats:** JPG imagery and request records.
**Licence/terms and credit:** Recorded NASA public-domain imagery; retain NASA/Blue Marble attribution and request provenance. This is imagery, not library prose.
**Evidence:** [retained source/component records](../sources/nasa-bluemarble/); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-osm-protomaps"></a>
### OpenStreetMap / Protomaps distribution

**Official channel:** [https://www.openstreetmap.org/copyright](https://www.openstreetmap.org/copyright). **Held formats:** PMTiles, map extracts, fonts and sprites.
**Licence/terms and credit:** Recorded map data ODbL 1.0: © OpenStreetMap contributors; Protomaps distribution credit. Fonts SIL OFL, icons MIT and code licences are separate. This is mapping data, not book acquisition.
**Evidence:** [retained source/component records](../AtlasTiles/README.md); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-natural-earth"></a>
### Natural Earth

**Official channel:** [https://www.naturalearthdata.com/about/terms-of-use/](https://www.naturalearthdata.com/about/terms-of-use/). **Held formats:** GeoJSON world outlines.
**Licence/terms and credit:** Recorded public-domain geography; retain source attribution. This is map geometry, not library prose.
**Evidence:** [retained source/component records](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-census-jacksonville"></a>
### US Census Bureau TIGER/Line and population estimates (14 cities)

**Official channel:** [https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html](https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html) and [https://www.census.gov/programs-surveys/popest.html](https://www.census.gov/programs-surveys/popest.html). **Held formats:** zipped shapefiles (TIGER/Line 2026, cartographic boundary 2025) and CSV (Vintage 2025 estimates); Jacksonville's files downloaded 2026-10-08, those for Miami-Dade, Hillsborough and Orange counties (and their neighbours' water) 2026-10-20.
**Licence/terms and credit:** US Government work, public domain; credit "US Census Bureau". Used on the Help for life page (/resources/life): each city's zoomable county map (land, water, roads, town labels) and the sourced facts beside the USA map (the county, county and city population for July 1, 2025, land and water area). Built by [scripts/build-city-maps.py](scripts/build-city-maps.py) into src/data/resources/jax-, mia-, tpa-, orl-, atl-, chs-, clt-, bna-, mem-, bhm-, sdf-, dal-, hou- and okc-map.json and -facts.json; the script refuses any file whose sha256 differs from [scripts/city-map-inputs.json](scripts/city-map-inputs.json), which is the table below.
**Evidence:** sha256 of each file read:

| File | What it is | sha256 |
|---|---|---|
| [cb_2025_us_county_500k.zip](https://www2.census.gov/geo/tiger/GENZ2025/shp/cb_2025_us_county_500k.zip) | Cartographic Boundary File 2025, counties 1:500,000 (shoreline-clipped) | `aa976c00b181939755d0da757f4c7c2dc0103c3b3b4530fb2a91c2bb62fc777c` |
| [tl_2026_12_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_12_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, Florida | `05d6fbc00795555ce9b909a10a3f05d83067f449ffab6d5210a46b97319ab324` |
| [tl_2026_12031_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_12031_roads.zip) | TIGER/Line 2026, all roads, Duval County | `8d29fc4a6f40f7d6246aa351239325ac0e10c02cc858fb8e0f400e75cecb7577` |
| [tl_2026_12_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_12_place.zip) | TIGER/Line 2026, places, Florida (town labels) | `38a86feeb17300f9991d5c89b5fb1d61c42823cc4bacb1f7f0738605a22ed8ec` |
| [tl_2026_12031_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12031_areawater.zip) | TIGER/Line 2026, area water, Duval County | `bbb7f8b5f0f8d52d1585e7b0fdf28064907bb64242f70123416d64aba2c5e8d3` |
| [tl_2026_12089_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12089_areawater.zip) | TIGER/Line 2026, area water, Nassau County | `9cd005ef5b1f581296d8301054d789a989b333845d73bd3d8c7b25bfe8a89ec7` |
| [tl_2026_12003_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12003_areawater.zip) | TIGER/Line 2026, area water, Baker County | `9be0c494112ae281a82c463df738050ebcbbfbf4afba19293914ff98bc876a95` |
| [tl_2026_12019_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12019_areawater.zip) | TIGER/Line 2026, area water, Clay County | `52bf3a5a92dfbaa75c2360d2caa7589977457625b43a79755340a31b4685fd94` |
| [tl_2026_12109_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12109_areawater.zip) | TIGER/Line 2026, area water, St. Johns County | `dfcfa9924dbc721a4dc0ce1eca8f533a5c00df41396855c3880f00dafec5d2b6` |
| [co-est2025-alldata.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/counties/totals/co-est2025-alldata.csv) | Vintage 2025 county population estimates | `4f5a499d851e2cb48fd7a5405e5a9235453a8a66933657aacd10df0e264f35d5` |
| [sub-est2025_12.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_12.csv) | Vintage 2025 city and town population estimates, Florida | `7742b3514362d7b2a7c5301cb9e6e722eec40d8a76a817ba6e12ab073f21dab9` |
| [tl_2026_12086_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_12086_roads.zip) | TIGER/Line 2026, all roads, county FIPS 12086 | `6d81cb621110048bb86b0b6f81302c5d2fdda854591b2a0ae635004203305ba2` |
| [tl_2026_12086_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12086_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12086 | `52d86f8d3820542d97f1b13082690a0d26e3509b6e28f39ba4b4d90cda5bfe6d` |
| [tl_2026_12011_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12011_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12011 | `2faef746fb3a127074c91b5a838405437b96f10697af2f9319671522f420190e` |
| [tl_2026_12087_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12087_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12087 | `3edda0550b1bee47f210346c234480512d262af2bd0c3f4f8db1be4d899b736b` |
| [tl_2026_12095_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_12095_roads.zip) | TIGER/Line 2026, all roads, county FIPS 12095 | `b3ebecab4b34bec3a37ffd4ba4544c75a1fd62b8c7066cbcbd0b6d792abc37d1` |
| [tl_2026_12095_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12095_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12095 | `60805c3e0f8d1d0ee3dc2197ec1ea5fb105b1ea4fcfaf70cc85f2e941ebfa312` |
| [tl_2026_12117_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12117_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12117 | `205aa6529b7963998846fb22ce47222581e17116aa00ecef5f01082060f7ec75` |
| [tl_2026_12097_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12097_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12097 | `1d9ea4e1137b62284ba5ade4430603245c60439cc88eef3feadeea564171bcf7` |
| [tl_2026_12069_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12069_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12069 | `8ab1b83a12752a13447e3424c98dad878c8f2ef5ec9ebfbbeea90e1897e7df51` |
| [tl_2026_12057_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_12057_roads.zip) | TIGER/Line 2026, all roads, county FIPS 12057 | `30121cf935e408a10923c6e861b7ca2780016b1905eec5fd15743a23394e0dda` |
| [tl_2026_12103_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_12103_roads.zip) | TIGER/Line 2026, all roads, county FIPS 12103 | `15c20139dda3b952af845f826bca586a3ac16c6036d8a5d289e7213c313f3c6e` |
| [tl_2026_12057_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12057_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12057 | `68203113cd27726bedea67ff9e39db0a893d9f36bbcbc6653c677d8b3aa916b5` |
| [tl_2026_12103_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12103_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12103 | `c335275167e40b135f622bb3212dbd8bf7799f1694d9a4d09a242a2c0a9da92b` |
| [tl_2026_12101_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12101_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12101 | `98e8e98c4843cab0b7c5a738f25cb007ca05d17818ecb5ae1c9ed61a1956d3ce` |
| [tl_2026_12081_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12081_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12081 | `352b95dd976a6a34c73aa64e530019c3d9f3238dcf1a8bf0421f31d62536379d` |
| [tl_2026_12105_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12105_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12105 | `b2e5fb5650890e3dab79c3d22020c0bbdc945e9cb3dfad6233057ce4e41b7679` |
| [sub-est2025_13.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_13.csv) | Vintage 2025 city and town population estimates, state FIPS 13 | `55b20f811cc023177d556a6058029e516e9c5b79cd9ac39343fd29c6ac168972` |
| [tl_2026_13_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_13_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 13 | `e69c1eb2848c3375e26d9f6acf58c3ce5798716fe39570693d6cb896772af02f` |
| [tl_2026_13_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_13_place.zip) | TIGER/Line 2026, places, state FIPS 13 (town labels) | `1325e424664f8c0f517c0aa155e3806ca299785ccca4e1badc9fe4f3f4173e09` |
| [tl_2026_13067_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_13067_roads.zip) | TIGER/Line 2026, all roads, county FIPS 13067 | `f493ec9debb5fa5c717d57cac7f7736a41e51ba9f023c250a0d80a911324007c` |
| [tl_2026_13089_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_13089_roads.zip) | TIGER/Line 2026, all roads, county FIPS 13089 | `eb833fef81c517793271c3f64cdcd1a84fbf67f638f78d91dbe2f5f839e2b410` |
| [tl_2026_13121_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_13121_roads.zip) | TIGER/Line 2026, all roads, county FIPS 13121 | `0b51ddeb574a0424e3a0ed5d79b3046b389e983f3bafb58c156ee3d96a3f8c9a` |
| [tl_2026_13135_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_13135_roads.zip) | TIGER/Line 2026, all roads, county FIPS 13135 | `561eb844fa14a98639b2c1d7cba6d3e92824e73f4bd8c7ddc6ba863662d864cd` |
| [tl_2026_13067_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13067_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13067 | `beef8968bd5e748a0d1092150b98a592acd8d79ce05a1d8dbe8d996e8f42222b` |
| [tl_2026_13151_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13151_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13151 | `13486b8206a588de867e75ad4922c6b8d7cdd40157b0d8b2184cd53d52b7de86` |
| [tl_2026_13121_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13121_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13121 | `5136abc5f9e00aa00ccec96136578a1a852aff106b6ee78621e380aff025498a` |
| [tl_2026_13063_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13063_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13063 | `7598394a144284bc8ece96d938fff00e755b87c2dd3d3515ee7af118c43181ef` |
| [tl_2026_13247_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13247_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13247 | `baa161d8fd6e993d864db84dfdf8ef54dda6d59e4a9a45faadc7724b623bd2c3` |
| [tl_2026_13089_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13089_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13089 | `71bc1b1f0f93cc1fb77ac930a4b55df90735b484bb21d1f91f728af37cf24d4a` |
| [tl_2026_13097_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13097_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13097 | `e82251d1db616ba70a540b8c988f51c265edc5725ac1fb7f3bdcd610f2427f8e` |
| [tl_2026_13057_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13057_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13057 | `b50b91bebd30fe6267b6926981f742703b548c83ac0acec6a4073aa33f837224` |
| [tl_2026_13117_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13117_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13117 | `9cc939f7db3e1e9b010bed6020086f09f0349e2239283137135b1ad312dcf28b` |
| [tl_2026_13135_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13135_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13135 | `a8632bf172aa63fe12a6ab94ec2770b02590556e154ac955ab58dfaebad35097` |
| [sub-est2025_45.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_45.csv) | Vintage 2025 city and town population estimates, state FIPS 45 | `210321823d220644eb1bbbfc16aadb43029e9157680eea4cf1390343dace95b5` |
| [tl_2026_45_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_45_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 45 | `2ba35a2e821edf07b72760301efcdfdc9888a30c85f163971c742bbf3542c9fc` |
| [tl_2026_45_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_45_place.zip) | TIGER/Line 2026, places, state FIPS 45 (town labels) | `6311fd1255b1658f6f06de096840c6f121530d8922c63eadc035f55a49b6a579` |
| [tl_2026_45019_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_45019_roads.zip) | TIGER/Line 2026, all roads, county FIPS 45019 | `9fa116439be0e0e30ae7d86213a9d0e2f95df7522aafc196319156b6dc93dda3` |
| [tl_2026_45019_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_45019_areawater.zip) | TIGER/Line 2026, area water, county FIPS 45019 | `23ef680180907275b9b00066d797f4e1f71285c98918b6679cfe2024fbe0293c` |
| [tl_2026_45035_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_45035_areawater.zip) | TIGER/Line 2026, area water, county FIPS 45035 | `05107b2ae2d4cc05f93ec9dde8c8de8dbc93a13847945b0ca6b8e418de48a404` |
| [tl_2026_45015_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_45015_areawater.zip) | TIGER/Line 2026, area water, county FIPS 45015 | `be11345e47fe8f412c486b68c113d04c1dcecf02ee8298babd57a1e88be54dfc` |
| [sub-est2025_37.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_37.csv) | Vintage 2025 city and town population estimates, state FIPS 37 | `72dfbfd8fb4b6bf94ec64ed3c868d8a70e14d810f484725be12f531dead5ad14` |
| [tl_2026_37_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_37_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 37 | `41cb97bb0334b736b79eab40001f6788e3c81f19f41f2b80d7dc780c05f4daae` |
| [tl_2026_37_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_37_place.zip) | TIGER/Line 2026, places, state FIPS 37 (town labels) | `d309e8969e5535c3c66245fdd2ba194af9210128e4ab6e0716ec238bfb180328` |
| [tl_2026_37119_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_37119_roads.zip) | TIGER/Line 2026, all roads, county FIPS 37119 | `936abbac436e1dc8a94cac850a48785b4bafe3da623f46881090316609e9cf18` |
| [tl_2026_37119_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_37119_areawater.zip) | TIGER/Line 2026, area water, county FIPS 37119 | `ccb305892284dba9a593838a6d25450a3a891d1eabc1a847910f104f26350472` |
| [tl_2026_45091_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_45091_areawater.zip) | TIGER/Line 2026, area water, county FIPS 45091 | `113c92ea8a11361c0f9fe655326254116aaf09298c2a1757424f395825a01f7f` |
| [tl_2026_45057_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_45057_areawater.zip) | TIGER/Line 2026, area water, county FIPS 45057 | `6111807de90ef9f08391d27a8c73afd44143578ef3db49a8d0dd790c552aadc0` |
| [tl_2026_37159_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_37159_areawater.zip) | TIGER/Line 2026, area water, county FIPS 37159 | `d9a18f1388d8a9f309f17395c2f390bbd55371349d93e1e4ea35fd82dbbcb068` |
| [tl_2026_37025_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_37025_areawater.zip) | TIGER/Line 2026, area water, county FIPS 37025 | `449326aa32980e8e887e64da5dfcaed889bff9d4be74c85001d371cacad08350` |
| [tl_2026_37179_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_37179_areawater.zip) | TIGER/Line 2026, area water, county FIPS 37179 | `1331c2d4abf72b02314aef911792fbf5889da2499637a571b8b0d0437b14703b` |
| [tl_2026_37035_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_37035_areawater.zip) | TIGER/Line 2026, area water, county FIPS 37035 | `88e7c6a70f24b4be334001301d7c8977788847d4bc53c6d9de7f0187a7ea29e4` |
| [tl_2026_37097_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_37097_areawater.zip) | TIGER/Line 2026, area water, county FIPS 37097 | `cbaf694782743fa6a99eed4c9808343f647cb15fb42532eb452df8636cd51412` |
| [tl_2026_37109_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_37109_areawater.zip) | TIGER/Line 2026, area water, county FIPS 37109 | `520e37d0b4a6a59a6c6295f8ce5287bc1f9fb8cf73270c949334b6c612a5fe25` |
| [tl_2026_37071_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_37071_areawater.zip) | TIGER/Line 2026, area water, county FIPS 37071 | `93a042ffc2cca2b890ac5cf34c9e165a1de55b72b3a6444026df2fb1c6988d08` |
| [sub-est2025_47.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_47.csv) | Vintage 2025 city and town population estimates, state FIPS 47 | `783acb2b1da5bb1ae32bd4f1adcbac364d351e9045c2d31b344f162917592b68` |
| [tl_2026_47_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_47_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 47 | `6273fbb40232c2734984394d2c0d3c70b4988a00d8c710ca011d8d76fbdf62f6` |
| [tl_2026_47_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_47_place.zip) | TIGER/Line 2026, places, state FIPS 47 (town labels) | `c35ab60215badbb0e10e1ad2c5893e87497e20b98ea75c5a8473936513c4e3a0` |
| [tl_2026_47037_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_47037_roads.zip) | TIGER/Line 2026, all roads, county FIPS 47037 | `caba815df08c125bb4492fe7105ef125c0df06bb62de6edb7c9b612420d4821b` |
| [tl_2026_47147_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_47147_areawater.zip) | TIGER/Line 2026, area water, county FIPS 47147 | `6c65ceea6e0ac4bcb7581739fc0a55faa67339d03da8e4f92e4fc36700f0d109` |
| [tl_2026_47149_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_47149_areawater.zip) | TIGER/Line 2026, area water, county FIPS 47149 | `de5da108b9efa099db43302b00b19b83b9be0e36cdda607c8a20cfb4ce100001` |
| [tl_2026_47165_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_47165_areawater.zip) | TIGER/Line 2026, area water, county FIPS 47165 | `df2b85895450cb4069ed5dc0d9426e288a81bb1028a1ed210bbb5ec7e16a70d8` |
| [tl_2026_47189_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_47189_areawater.zip) | TIGER/Line 2026, area water, county FIPS 47189 | `73b3d4dfc10025a6fb9f306145b5c648ee99426ae75362f6b710210be334f3d0` |
| [tl_2026_47021_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_47021_areawater.zip) | TIGER/Line 2026, area water, county FIPS 47021 | `e6f1b5099849126452e2e4e77ef5160cf4ab87dd2f5ff7a187494e464625dc98` |
| [tl_2026_47187_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_47187_areawater.zip) | TIGER/Line 2026, area water, county FIPS 47187 | `d5ec40cd7d1caa5cc62b802bf64291a4c217bee5a8903f5ec2db03198484d7bf` |
| [tl_2026_47037_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_47037_areawater.zip) | TIGER/Line 2026, area water, county FIPS 47037 | `e0ce6af2582d1e8b6f36682d9fab46bcf9f2433412cf3823dc620f30dfa8eed1` |
| [tl_2026_05_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_05_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 05 | `1788782da99117e1a1f5d1407c96c2249114636b4244e0e4bf89d2251ca1c164` |
| [tl_2026_05_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_05_place.zip) | TIGER/Line 2026, places, state FIPS 05 (town labels) | `8a5af8be4f644ee1c72aa702bf538338b5ad4f1c02d0291522f7e40c3dfaba92` |
| [tl_2026_28_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_28_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 28 | `042b8ecf5d05cde9a6f49e207bfad83874eb2769e23470d63b5de5acdd4561ed` |
| [tl_2026_28_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_28_place.zip) | TIGER/Line 2026, places, state FIPS 28 (town labels) | `46c2945ff4ac58db2583f019e57574a96e76ced9fe0d02e81c165a632025de57` |
| [tl_2026_47157_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_47157_roads.zip) | TIGER/Line 2026, all roads, county FIPS 47157 | `494af7d1a26b9abdcb3a047bae5dd79ae9cb2947b360885e3929a39efdcec61b` |
| [tl_2026_28093_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_28093_areawater.zip) | TIGER/Line 2026, area water, county FIPS 28093 | `7898459d36415ff3f417501be75f15ade4a6f0582d0ca10b97b7ebb1b42a5955` |
| [tl_2026_28033_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_28033_areawater.zip) | TIGER/Line 2026, area water, county FIPS 28033 | `a4a276a259d664503f37b2e395845afa2a2000755a0a7d139d6a143af8cd4763` |
| [tl_2026_47157_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_47157_areawater.zip) | TIGER/Line 2026, area water, county FIPS 47157 | `42faba596958f8539124c4206ca90aefebfba72edb26d9946257d1092ee251f5` |
| [tl_2026_05035_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_05035_areawater.zip) | TIGER/Line 2026, area water, county FIPS 05035 | `ab38bf48ab134fe1dad4032a611099cf6a5a04636e374f37e5719301c3221874` |
| [sub-est2025_1.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_1.csv) | Vintage 2025 city and town population estimates, state FIPS 1 | `220436709a033c74b0f880198da0b24f96b6c51121ff064bfe4ccfc85e44c378` |
| [tl_2026_01_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_01_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 01 | `3be8deb8fe75a54b8f72d05bf81944241ff68a87ce896982265e335346f79a64` |
| [tl_2026_01_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_01_place.zip) | TIGER/Line 2026, places, state FIPS 01 (town labels) | `b47351eb605640dc81ab7fa569be9a0d9e0500fc51d58f26230586805c8f6219` |
| [tl_2026_01073_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_01073_roads.zip) | TIGER/Line 2026, all roads, county FIPS 01073 | `9fdde75de5a1544854678b6cf02bc023fd6b92e31a8449203741368b8ea05b77` |
| [tl_2026_01115_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_01115_areawater.zip) | TIGER/Line 2026, area water, county FIPS 01115 | `14beb595f7378680c26519fd5033bb1a9b3d6007a71ee61671b351615b4f9884` |
| [tl_2026_01073_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_01073_areawater.zip) | TIGER/Line 2026, area water, county FIPS 01073 | `f9897f5c10fe02afd584b5a2a8974a56ddc529fbfc74b8b3aeae2f950dcaa900` |
| [tl_2026_01117_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_01117_areawater.zip) | TIGER/Line 2026, area water, county FIPS 01117 | `46606a960aaf3825f7f7bc430235e794587bd78037d2c06e37d39f4920ee6e94` |
| [sub-est2025_21.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_21.csv) | Vintage 2025 city and town population estimates, state FIPS 21 | `9a15d3def94f90ba1e9f29004cf10c2967026da6b196f382df21e596e4215412` |
| [tl_2026_21_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_21_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 21 | `a38493d84d78bd59175613c1a09a213e3db824541dde253829903215bfcec76a` |
| [tl_2026_21_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_21_place.zip) | TIGER/Line 2026, places, state FIPS 21 (town labels) | `52e6b6876f49991d366936715a9251f7128734ed189376620f2543d41a87dbfd` |
| [tl_2026_18_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_18_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 18 | `d46ced97f7903cb141db495b16dcd443fcf3800b5949b7f0412d6a75cf64dec1` |
| [tl_2026_18_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_18_place.zip) | TIGER/Line 2026, places, state FIPS 18 (town labels) | `459568c61726b0fbeba8dba7435eff0a9ae20d33f196320754e4615257b8e015` |
| [tl_2026_21111_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_21111_roads.zip) | TIGER/Line 2026, all roads, county FIPS 21111 | `f8b2f9acc09ee8b0a2f0f6d3e4381035de632850229adec5f4295818e54597c6` |
| [tl_2026_18061_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_18061_areawater.zip) | TIGER/Line 2026, area water, county FIPS 18061 | `5545187c7f7754b20af84020cac08ec83ef8e81250fc975a99e50042d4fea939` |
| [tl_2026_21029_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_21029_areawater.zip) | TIGER/Line 2026, area water, county FIPS 21029 | `dd60ba7577b2c2d2caf2c97e920c0c8d240ec218892ff4f85b7025e76cb96913` |
| [tl_2026_21111_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_21111_areawater.zip) | TIGER/Line 2026, area water, county FIPS 21111 | `d6de356e022c18afb5595f74a6732e476468569eacf013c47230425c07c6e877` |
| [tl_2026_21211_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_21211_areawater.zip) | TIGER/Line 2026, area water, county FIPS 21211 | `ad7ed38efe9f0a41458981e4eb2391a440ba34b718df01e2978c355a8e927d3e` |
| [tl_2026_18043_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_18043_areawater.zip) | TIGER/Line 2026, area water, county FIPS 18043 | `b7387800c57ed2c9908f1c1c4433acef7444487f20fc95940cd20099dabd12d3` |
| [tl_2026_21215_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_21215_areawater.zip) | TIGER/Line 2026, area water, county FIPS 21215 | `d4c1c0bef3dc90aaeda8069a1ca833c3290ebdc212d8297d686415f2dacbcb4f` |
| [tl_2026_21185_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_21185_areawater.zip) | TIGER/Line 2026, area water, county FIPS 21185 | `05dfe464394fbcf7f8f9f6921877f3a00f89b47df36cf824bb28c5b57d0d9be8` |
| [tl_2026_18019_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_18019_areawater.zip) | TIGER/Line 2026, area water, county FIPS 18019 | `4badf44232d730499f741a2480618664f0f430b367cccaed6ae4d411bbe3b203` |
| [sub-est2025_48.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_48.csv) | Vintage 2025 city and town population estimates, state FIPS 48 | `744d8e1c5b480efbc3f0039ba6fbcd87d084c184f33e6639a03d2401625adf02` |
| [tl_2026_48_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_48_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 48 | `81cc61c06c126bb7c9f068f660c9e45a9fbfd030382f734d40ede489a21e139e` |
| [tl_2026_48_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_48_place.zip) | TIGER/Line 2026, places, state FIPS 48 (town labels) | `d6bbad505fd9b6b2e2c35512d05bf30858dfdfdf3dabf037537e28f0fbbc5269` |
| [tl_2026_48113_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_48113_roads.zip) | TIGER/Line 2026, all roads, county FIPS 48113 | `c39acdd3270a4d56c7dc3e22585615f6606f6c2e175feb6a2e07e409300efdc1` |
| [tl_2026_48257_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48257_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48257 | `dc7d3aa38cda82cb8b22deb29e2faecc4b66fb23c503539766a15122fc51cdcb` |
| [tl_2026_48121_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48121_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48121 | `21b27edd076e0cbe96ad482e916a9097f32b5c11bbb50241f5772e1f53ed7dbe` |
| [tl_2026_48397_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48397_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48397 | `c9ff3ae95778e067c7a0ff8b59bc65ff07c8f6dea846ed211b4d144fc9a05f49` |
| [tl_2026_48139_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48139_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48139 | `86e3d3088b9567ac79254234d41243db1facedf54d35e2ceb0ce1b6da30a6976` |
| [tl_2026_48439_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48439_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48439 | `71ab5d8959fd72df5d86ef863a5bd5c02225943109b5b8003b3dcd6fa2526268` |
| [tl_2026_48085_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48085_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48085 | `25cb9b334887bb831c6f533d40876982b9f6fda2124ade280b17ee9fec1ed17d` |
| [tl_2026_48113_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48113_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48113 | `e51bd0010054be326d234c73318edc5635e1655fde4ec4b5d273a1763f872bc7` |
| [tl_2026_48201_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_48201_roads.zip) | TIGER/Line 2026, all roads, county FIPS 48201 | `c72029decb19346c4fd58c4d21f43c3caa714f31690a11a07f5aea89bbb6a292` |
| [tl_2026_48039_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48039_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48039 | `a137fdb3c6e923a587ccb0608f88f1672628b80a1d15332f9960efff2504ae5b` |
| [tl_2026_48201_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48201_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48201 | `a6850a6d09b93638bbe5ae8f6772ee286373c3cdb6f6bf5dd0a6e55e2ffbbefe` |
| [tl_2026_48157_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48157_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48157 | `10c88485c1b629c98cc20a32ff0cddc2ede77491ea5caef6417b194f24620b7b` |
| [tl_2026_48167_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48167_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48167 | `2b10f998bfd629b59370436e84ed102bfc58fdec9aef7b4447ae83a57daca80a` |
| [sub-est2025_40.csv](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_40.csv) | Vintage 2025 city and town population estimates, state FIPS 40 | `34c5b9e2e21dc0b7b2382b0c967c7cc3d0b4efc034c66cfc56459f1548c2564a` |
| [tl_2026_40_prisecroads.zip](https://www2.census.gov/geo/tiger/TIGER2026/PRISECROADS/tl_2026_40_prisecroads.zip) | TIGER/Line 2026, primary and secondary roads, state FIPS 40 | `9ac1546e2cd65e60986e7681c42c2e59def1dec6059ccb4f76bdca761a802b32` |
| [tl_2026_40_place.zip](https://www2.census.gov/geo/tiger/TIGER2026/PLACE/tl_2026_40_place.zip) | TIGER/Line 2026, places, state FIPS 40 (town labels) | `f54da470cce075bf68cbfefc0022de16e7e3d7acc4fde8a3af0fb0ce65bf1b6f` |
| [tl_2026_40027_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_40027_roads.zip) | TIGER/Line 2026, all roads, county FIPS 40027 | `0aae41b602233f58458db6f9a35d764af6fe51113285a438d4eb348cff794749` |
| [tl_2026_40109_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_40109_roads.zip) | TIGER/Line 2026, all roads, county FIPS 40109 | `2ffc134bbf6fb2dc8b26a1544c1a05482ea252277f0783f6f32b8eb2045bc8cb` |
| [tl_2026_40027_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_40027_areawater.zip) | TIGER/Line 2026, area water, county FIPS 40027 | `478df76b3af2e41f7e002dcb82c7b95ee76fe3b9d2c1414ea3663850eba05402` |
| [tl_2026_40087_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_40087_areawater.zip) | TIGER/Line 2026, area water, county FIPS 40087 | `901e45159cd69539ff1f906fdccf432f4ae654644b0df34a5595c17cf51e737c` |
| [tl_2026_40083_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_40083_areawater.zip) | TIGER/Line 2026, area water, county FIPS 40083 | `619dc09740cf1d7cd6d25fc63674e92a3452f5ae257cfcf50510f71da204f805` |
| [tl_2026_40109_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_40109_areawater.zip) | TIGER/Line 2026, area water, county FIPS 40109 | `183e0d90e1bc7c29c2fb0b6373eeca04bc766cb38e1316e9d80e7fe242c79d0d` |
| [tl_2026_40017_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_40017_areawater.zip) | TIGER/Line 2026, area water, county FIPS 40017 | `23d1950a8584ecdab96e174eb457b1639d78d157baee7875fffe8e7d5e2688f1` |
| [tl_2026_40051_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_40051_areawater.zip) | TIGER/Line 2026, area water, county FIPS 40051 | `c2ce593f038be70f6f06e34099fbc76b1cf171e838661e9c2f87a144ae3e7e15` |
| [tl_2026_40073_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_40073_areawater.zip) | TIGER/Line 2026, area water, county FIPS 40073 | `156340a28e1c1ab637f13b563286ca50cd6b6340989a282a78af8e1b4b4a3235` |
| [tl_2026_12019_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_12019_roads.zip) | TIGER/Line 2026, all roads, county FIPS 12019 | `90322808d89fd1a848aa715e5722afcc8a8acaf8da706c2620cc7f08090556ab` |
| [tl_2026_12089_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_12089_roads.zip) | TIGER/Line 2026, all roads, county FIPS 12089 | `25eadb572c2d9fad42d79a05810388bd7efe7c1015e90f9d0034c8945201fab7` |
| [tl_2026_12007_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12007_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12007 | `5fba40a12edc029032679350893c64b7baf16b99d6badb6ea37233787321f5ed` |
| [tl_2026_12049_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_12049_areawater.zip) | TIGER/Line 2026, area water, county FIPS 12049 | `a59c3ada20978a2ddef86df6b8d83576be142499efe279eb5edb1b4f15bc3880` |
| [tl_2026_12097_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_12097_roads.zip) | TIGER/Line 2026, all roads, county FIPS 12097 | `0c7c4b37636c1aa897f9a7fad3ba325718e007c3771837bca6a8cdcc9b0d5a0c` |
| [tl_2026_12117_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_12117_roads.zip) | TIGER/Line 2026, all roads, county FIPS 12117 | `3744ee8917cf6e15d59afe73021fa98c2798d2277f03b77b099f005048752f73` |
| [tl_2026_13063_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_13063_roads.zip) | TIGER/Line 2026, all roads, county FIPS 13063 | `a22c71b3edd5a66ca3e2f8e791b154fc018d96246c68ac7e731ad78ffe57cb64` |
| [tl_2026_13113_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13113_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13113 | `2f3f4d155bff392ea55aefdea5f24f4c249ec3de33763471dc60a120432a217f` |
| [tl_2026_13217_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13217_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13217 | `5e1d18604866b04d49742bbab3a08da62ced12e9e86f63f21ea677ea16d3b052` |
| [tl_2026_13077_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13077_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13077 | `240a47893b66ee013c37d439181e53c7b6742188bfe8c417b003ba3e0b0c2767` |
| [tl_2026_13015_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_13015_areawater.zip) | TIGER/Line 2026, area water, county FIPS 13015 | `4ca9ac1ac1990e365cd2690e8baa6fe7be90880b8458635a96dc0662089cee2f` |
| [tl_2026_45015_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_45015_roads.zip) | TIGER/Line 2026, all roads, county FIPS 45015 | `43d7998c545a264d3407648030572ea216b555ec68489a99825f7f23276ecf3a` |
| [tl_2026_45035_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_45035_roads.zip) | TIGER/Line 2026, all roads, county FIPS 45035 | `2826dd0f32ccc29b1615f90fc78fcf19d51ed44af8dffd3faa672b054ab13313` |
| [tl_2026_37097_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_37097_roads.zip) | TIGER/Line 2026, all roads, county FIPS 37097 | `2d4d23067b1e6b6fde7b59f8ee5de5f933679c23129240d6f0569245aa4f96ff` |
| [tl_2026_37179_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_37179_roads.zip) | TIGER/Line 2026, all roads, county FIPS 37179 | `01d5485d30a563a8b3146dc6b26f60e4961a4531bee9384d3ba9c00f809032ed` |
| [tl_2026_37167_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_37167_areawater.zip) | TIGER/Line 2026, area water, county FIPS 37167 | `b9e0c0119a4f79c262f8c17298084582fefd1f44fd47a3e51a0da30c58cea5c7` |
| [tl_2026_01127_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_01127_areawater.zip) | TIGER/Line 2026, area water, county FIPS 01127 | `0d31c88eb6ccd1242a22dab0c862eac48b8ed634c06caff06d9dd2a70c030250` |
| [tl_2026_48251_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48251_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48251 | `35d7ce8917e1ad2f5fad697fb97993b50c212e5e732d4305d73e7cca85e63b5e` |
| [tl_2026_48157_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_48157_roads.zip) | TIGER/Line 2026, all roads, county FIPS 48157 | `61de9c6df4b52719d625759bfc315be21ce6cd93ee4c12cec5d517134b48553f` |
| [tl_2026_48339_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48339_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48339 | `479c0f026778ac86ca84a2dcf8341353fb7a52bbab721e6738803bc3718506f0` |
| [tl_2026_48291_areawater.zip](https://www2.census.gov/geo/tiger/TIGER2026/AREAWATER/tl_2026_48291_areawater.zip) | TIGER/Line 2026, area water, county FIPS 48291 | `6ca33569f7f87ee6df7c5e1583bd9a053dcd92199254d24e32fc8c249e489a7b` |
| [tl_2026_40017_roads.zip](https://www2.census.gov/geo/tiger/TIGER2026/ROADS/tl_2026_40017_roads.zip) | TIGER/Line 2026, all roads, county FIPS 40017 | `c12b03bb4ac9b8c5eb846a2dd7d60b6d7085df7bd2643dc938e2f247f23b3742` |

<a id="source-qwen-model"></a>
### Qwen embedding model

**Official channel:** [https://huggingface.co/Qwen/Qwen3-Embedding-4B](https://huggingface.co/Qwen/Qwen3-Embedding-4B). **Held formats:** cached model weights/tokenizer.
**Licence/terms and credit:** Apache-2.0 model; current local configuration identifies Qwen3-Embedding-4B and its pinned revision. Retain model identity/licence. Model weights are implementation assets, not acquired theology texts.
**Evidence:** [retained source/component records](knowledge/config.json); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-lancedb-engine"></a>
### LanceDB search engine

**Official channel:** [https://github.com/lancedb/lancedb](https://github.com/lancedb/lancedb). **Held formats:** installed search software.
**Licence/terms and credit:** Recorded Apache-2.0 core; preserve component licence notices. Software installation is not a book or text acquisition.
**Evidence:** [retained source/component records](knowledge/README.md); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-granite-model"></a>
### IBM Granite browser embedding model

**Official channel:** [https://huggingface.co/ibm-granite/granite-embedding-small-english-r2](https://huggingface.co/ibm-granite/granite-embedding-small-english-r2). **Held formats:** int8 ONNX weights/tokenizer and browser model pack.
**Licence/terms and credit:** Recorded Apache-2.0 model and onnx-community conversion; retain both model/conversion identities, revision and licence. This is a software/model asset, not library prose.
**Evidence:** [retained source/component records](../MeaningPack/); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-onnx-runtime"></a>
### ONNX Runtime Web

**Official channel:** [https://github.com/microsoft/onnxruntime](https://github.com/microsoft/onnxruntime). **Held formats:** browser JavaScript/WASM engine.
**Licence/terms and credit:** Recorded MIT runtime; retain Microsoft/component licence notices. This is an implementation asset, not an acquired book.
**Evidence:** [retained source/component records](../MeaningPack/); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-transformers-js"></a>
### Hugging Face Transformers.js

**Official channel:** [https://github.com/huggingface/transformers.js](https://github.com/huggingface/transformers.js). **Held formats:** installed browser tokenizer/runtime package.
**Licence/terms and credit:** Recorded Apache-2.0 package; retain component licence notices. Software is not a theological source or acquired book.
**Evidence:** [retained source/component records](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

<a id="source-owner-selection"></a>
### Owner’s CypherPunk Faith selection

**Official channel:** local owner repository. **Held formats:** JSON snapshots of names and approved groupings.
**Licence/terms and credit:** Owner-authored selection; public-domain historical reference inputs retain their own identities. No third-party open licence is invented for the owner’s compilation.
**Evidence:** [retained source/component records](../sources/cypherpunk-faith/); exact request, checksum and edition tables remain in the historical notes. Private local use follows the standing authorization; this task adds no publication permissions.

## Build source checksum registry

The data builders read these source IDs and SHA-256 prefixes directly from this file. Restored from the pre-reconciliation ledger; licence and edition notes are retained. These rows describe files, not additional acquisition providers.

| File | What | Licence | Checksum |
|---|---|---|---|
| [eng-kjv](sources/ebible/eng-kjv/) | King James Version (1769 text) with Apocrypha, with Strong's numbers | English | 39/27/14 | 2026-09-26 | 0e0359e9e488582a |
| [eng-kjv2006](sources/ebible/eng-kjv2006/) | King James Version, no Apocrypha, with Strong's numbers | English | 39/27/0 | 2026-09-26 | 2e698d1c6e865341 |
| [enggnv](sources/ebible/enggnv/) | Geneva Bible (1599) | English | 39/27/0 | 2024-03-16 | bbbd83ac1b3f019e |
| [engtnt](sources/ebible/engtnt/) | Tyndale New Testament (1534) | English | 0/27/0 | 2020-12-20 | f9ccffa0956bcad8 |
| [engWycliffe](sources/ebible/engWycliffe/) | Wycliffe Bible — five books of Moses and the Gospels only | Middle English | 5/4/0 | 2016-11-08 | eb71616d28ddf05b |
| [engDRA](sources/ebible/engDRA/) | Douay-Rheims (1899 American edition), Catholic, from the Latin Vulgate | English | 39/27/7 | 2022-11-03 | 2a4bbd180de4a7ca |
| [engwebster](sources/ebible/engwebster/) | Noah Webster Bible (1833) | English | 39/27/0 | 2024-08-01 | 505370352413cdf7 |
| [engylt](sources/ebible/engylt/) | Young's Literal Translation (1898) | English | 39/27/0 | 2019-10-20 | e50e55320bd5352e |
| [engDBY](sources/ebible/engDBY/) | Darby Translation (1890) | English | 39/27/0 | 2019-11-15 | 93fc531ac7f06d9a |
| [eng-rv](sources/ebible/eng-rv/) | Revised Version (1895) with Apocrypha | English | 39/27/14 | 2026-10-02 | ed587388c6a1935a |
| [eng-asv](sources/ebible/eng-asv/) | American Standard Version (1901) | English | 39/27/0 | 2026-10-02 | a9420074e1d96f87 |
| [engjps](sources/ebible/engjps/) | JPS Tanakh (1917), the Jewish Publication Society's Hebrew Bible | English | 39/0/0 | 2023-09-19 | 0161ec45dbb8eea4 |
| [eng-Brenton](sources/ebible/eng-Brenton/) | Brenton's English Septuagint (1844), the Greek Old Testament in English | English | 37/0/16 | 2024-09-17 | 03e4fc1f728326e8 |
| [engBBE](sources/ebible/engBBE/) | Bible in Basic English (1949/1964) | English | 39/27/0 | 2020-04-17 | b745b95462920b41 |
| [engwebp](sources/ebible/engwebp/) | World English Bible (modern English) | English | 39/27/0 | 2026-10-02 | 99ea438ef8a6a20a |
| [eng-web](sources/ebible/eng-web/) | World English Bible Classic, with Deuterocanon | English | 39/27/15 | 2026-10-02 | b09f8b9f197d05d5 |
| [engbsb](sources/ebible/engbsb/) | Berean Standard Bible (modern English; public domain since 2023) | English | 39/27/0 | 2026-10-02 | b77cc2d5161b0361 |
| [engmsb](sources/ebible/engmsb/) | Majority Standard Bible (the BSB following the Majority Greek text) | English | 39/27/0 | 2026-10-02 | fdaab9c32190ba0b |
| [hboWLC](sources/ebible/hboWLC/) | Westminster Leningrad Codex — the Hebrew Old Testament. ⚠ The *words* are public domain; the Strong's and grammar tags in the files are **CC BY-SA** (Open Scriptures Hebrew Bible) and are dropped by the build | Hebrew | 39/0/0 | 2017-12-27 | 8d59e50b9b576be8 |
| [grcbrent](sources/ebible/grcbrent/) | The Greek Septuagint (Brenton's edition) | Greek | | 2026-04-08 | cc6591b067fa69e0 |
| [grctr](sources/ebible/grctr/) | Textus Receptus — the Greek New Testament behind the KJV | Greek | 0/27/0 | 2026-10-02 | 723bd84183018497 |
| [grcmt](sources/ebible/grcmt/) | Byzantine / Majority Text Greek New Testament (Robinson-Pierpont 2018) | Greek | 0/27/0 | 2024-01-09 | c8b97cd0ace2d35e |
| [grcbyz](sources/ebible/grcbyz/) | 1904 Patriarchal Greek New Testament (Greek Orthodox) | Greek | 0/27/0 | 2026-08-08 | a39e54cf1cd228c4 |
| [grc-tisch](sources/ebible/grc-tisch/) | Tischendorf's 8th edition Greek New Testament | Greek | 0/27/0 | 2014-01-11 | 4bb15ed25a23d73e |
| [latVUC](sources/ebible/latVUC/) | Clementine Latin Vulgate (1598) | Latin | 39/27/7 | 2014-08-23 | f31ec8c0e1c38e07 |
| [spaRV1909](sources/ebible/spaRV1909/) | Reina-Valera 1909 — the classic Spanish Protestant Bible | Spanish | 39/27/0 | 2013-12-13 | 932c23472b2a919c |
| [fraLSG](sources/ebible/fraLSG/) | Louis Segond 1910 — the classic French Protestant Bible (numbers Psalm titles as verse 1) | French | 39/27/0 | 2026-10-03 | 3fc18c37af692d95 |
| [deu1912](sources/ebible/deu1912/) | Lutherbibel 1912 — Luther's German Bible, 1912 revision | German | 39/27/0 | 2025-12-29 | 8f6675ea399c3202 |
| [arb-vd](sources/ebible/arb-vd/) | Van Dyck (Smith–Van Dyck, 1865) — the standard Arabic Protestant Bible, right to left | Arabic | 39/27/0 | 2020-08-03 | 952c7e9725aeafdc |
| [cmn-cu89s](sources/ebible/cmn-cu89s/) | Chinese Union Version 和合本, simplified script, with the 1989 new punctuation. ⚠ eBible marks it Public Domain; the punctuation edition may carry a Hong Kong Bible Society copyright — settle before publishing | Chinese | 39/27/0 | 2021-10-15 | 9ddb4d15a4b85d3f |
| [cmnswcb](sources/ebible/cmnswcb/) | World Chinese Bible 世界中文圣经, simplified script — a new modern translation that follows the World English Bible closely; public domain beyond doubt. eBible calls it a draft (译本草稿) and has not yet certified it | Chinese | 39/27/0 | 2026-09-07 | dbdd2aa8b2896980 |
| [hin2017](sources/ebible/hin2017/) | Indian Revised Version (IRV) Hindi, 2019 — a revision of the long-standing Hindi Bible. ⚠ **Not public domain: CC BY-SA 4.0, © 2017, 2018, 2019 Bridge Connectivity Solutions** (the one openly licensed text; see NOTICE.md) | Hindi | 39/27/0 | 2023-04-11 | b32eac3abdda77d3 |
| [porbrbsl](sources/ebible/porbrbsl/) | Bíblia Portuguesa Mundial — Brazilian Portuguese, a translation of the World English Bible with the Deuterocanon; eBible calls it a draft still under review | Portuguese | 39/27/15 | 2026-08-19 | 9ba723320cc6eee3 |
| [russyn](sources/ebible/russyn/) | Russian Synodal Bible (1876) — the standard Russian Bible; Psalms numbered the Greek way, Psalm titles as verse 1 | Russian | 39/27/0 | 2022-11-25 | 9a61f073951b236b |
| [jpnm](sources/ebible/jpnm/) | Japanese Freedom Bible (フリーダム・バイブル) — a new modern translation; eBible calls it a draft | Japanese | 39/27/0 | 2026-08-19 | 4d48d03495728163 |
| [vie1934](sources/ebible/vie1934/) | Vietnamese Bible 1923 (Kinh Thánh) — the standard Vietnamese Protestant Bible | Vietnamese | 39/27/0 | 2022-06-09 | adf7ec3a944a822c |
| [pesOPV](sources/ebible/pesOPV/) | Old Persian Version (ترجمه قدیم, 1895) — the classic Persian Bible, right to left | Persian | 39/27/0 | 2015-04-21 | fe33d897e1eaaf48 |
| [ita1927](sources/ebible/ita1927/) | Riveduta 1927 — Giovanni Luzzi's revision of the Italian Diodati Bible | Italian | 39/27/0 | 2019-12-17 | e95a11617ef36d0c |
| [ach_abr](sources/converted/ach_abr/) | Acoli Bible Revision (Acoli), from HelloAO catalogue. public domain. 31093 verses; numbering: english | Acoli | 66 books | 2026-10-31 | 07d350f773020db2 |
| [twi](sources/ebible/twi/) | Akuapem Twi Bible (Akan), from eBible.org. CC BY-SA 4.0, Copyright © 1996, 2020 Biblica, Inc.. 31100 verses; numbering: english | Akan | 66 books | 2026-10-31 | 81f944c75f982185 |
| [msy2020](sources/ebible/msy2020/) | Holy Bible (Aruamu), from eBible.org. CC BY-SA 4.0, Copyright © 2020 Pioneer Bible Translators. 29926 verses; numbering: english | Aruamu | 66 books | 2026-10-31 | c60dfd843f293bb9 |
| [asmfb](sources/ebible/asmfb/) | Indian Revised Version (Assamese), from eBible.org. CC BY-SA 4.0, Copyright © 2017, 2018 Bridge Connectivity Solutions. 31092 verses; numbering: english | Assamese | 66 books | 2026-10-31 | b2f458bfb6f6069a |
| [bba](sources/ebible/bba/) | Holy Bible (Baatonum), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2013 SIM. 30587 verses; numbering: hebrew | Baatonum | 66 books | 2026-10-31 | 1a7ec7249a1372cc |
| [beo](sources/ebible/beo/) | Holy Bible (Beami), from eBible.org. CC BY-SA 4.0, Copyright © 2000 Tom Hoey. 30059 verses; numbering: english | Beami | 66 books | 2026-10-31 | 281336e870fd3f98 |
| [bel](sources/ebible/bel/) | Antoni Bokun translation (Belarusian), from eBible.org. CC BY-NC 4.0, Copyright © 2016-2023 John the Forerunner Church of Christians of Evangelical Faith of Minsk City. 31170 verses; numbering: mixed | Belarusian | 66 books | 2026-10-31 | 4d1272ea07c4196f |
| [benirv](sources/ebible/benirv/) | Indian Revised Version (Bengali), from eBible.org. CC BY-SA 4.0, Copyright © 2018, 2019 Bridge Connectivity Solutions Pvt. Ltd.. 31096 verses; numbering: english | Bengali | 66 books | 2026-10-31 | 40e1f234dad674de |
| [bis_obb](sources/converted/bis_obb/) | Open Bislama Bible (Bislama), from HelloAO catalogue. CC BY-SA 4.0, © Bible Society of the South Pacific. 29870 verses; numbering: mixed | Bislama | 66 books | 2026-10-31 | 445a4c7ee2767055 |
| [bqcsim](sources/ebible/bqcsim/) | Holy Bible (Boko), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2010 SIM International. 30984 verses; numbering: hebrew | Boko | 66 books | 2026-10-31 | 85ee07507d983636 |
| [gax](sources/ebible/gax/) | Guji Oromo Bible (Borana-Arsi-Guji Oromo), from eBible.org. CC BY-SA 4.0, Copyright © 2025 The Word for the World International. 31068 verses; numbering: english | Borana-Arsi-Guji Oromo | 66 books | 2026-10-31 | b3bf03b9603038fa |
| [myajvb](sources/ebible/myajvb/) | Judson Bible (Burmese), from eBible.org. public domain. 31102 verses; numbering: english | Burmese | 66 books | 2026-10-31 | e00c1790b67d8dac |
| [rmc](sources/ebible/rmc/) | Holy Bible (Carpathian Romani), from eBible.org. CC BY-ND 4.0, Copyright © 2019 The Word for the World International and The Word for the World Slovakia. 31089 verses; numbering: mixed | Carpathian Romani | 66 books | 2026-10-31 | c66da12773e8c949 |
| [cebulb](sources/ebible/cebulb/) | Unlocked Literal Bible (Cebuano), from eBible.org. CC BY-SA 4.0, Copyright © 2019 Door43 World Missions Community. 31103 verses; numbering: english | Cebuano | 66 books | 2026-10-31 | 7c2fd7b8925784f9 |
| [nchBl](sources/ebible/nchBl/) | Holy Bible (Central Huasteca Nahuatl), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2005 Wycliffe Bible Translators, Inc.. 30813 verses; numbering: english | Central Huasteca Nahuatl | 66 books | 2026-10-31 | 1dfe5daeaa22c8ef |
| [ckb](sources/ebible/ckb/) | Kurdish Sorani Bible (Central Kurdish), from eBible.org. CC BY-SA 4.0, Copyright © 2020 anonymous. 31103 verses; numbering: english | Central Kurdish | 66 books | 2026-10-31 | 666fdb33a9777f3e |
| [hne](sources/ebible/hne/) | Holy Bible (Chhattisgarhi), from eBible.org. CC BY-SA 4.0, Copyright © 2012, 2016, 2021, 2024 Biblica, Inc.. 31103 verses; numbering: english | Chhattisgarhi | 66 books | 2026-10-31 | 6747b39655bb924c |
| [nya](sources/ebible/nya/) | Holy Bible (Chichewa), from eBible.org. CC BY-SA 4.0, Copyright © 2016, 2002 Biblica, Inc.. 31104 verses; numbering: english | Chichewa | 66 books | 2026-10-31 | 76f5f8b5bf117d0c |
| [cac](sources/ebible/cac/) | San Mateo Bible (Chuj), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2007 Sociedad Bíblica de Guatemala. 29990 verses; numbering: english | Chuj | 66 books | 2026-10-31 | 449e0b08c1e0a2ef |
| [chk](sources/ebible/chk/) | Holy Bible (Chuukese), from eBible.org. CC BY-ND 4.0, Copyright © 1984, 1989, 1991, 2001 Liebenzel Mission. 31098 verses; numbering: english | Chuukese | 66 books | 2026-10-31 | 35af074e8aff579b |
| [hrv_hrsdc](sources/converted/hrv_hrsdc/) | Šarić translation (Croatian), from HelloAO catalogue. CC BY-NC-ND 4.0, © Croatian Bible Society. 31173 verses; numbering: hebrew | Croatian | 66 books | 2026-10-31 | c90c19a615e712f0 |
| [ces1613](sources/ebible/ces1613/) | Kralice Bible (Czech), from eBible.org. public domain. 31172 verses; numbering: mixed | Czech | 66 books | 2026-10-31 | 1a30017b76f3120f |
| [mps](sources/ebible/mps/) | Holy Bible (Dadibi), from eBible.org. CC BY-ND 4.0, Copyright © 1987, 2001 Wycliffe Bible Translators, Inc.. 30314 verses; numbering: english | Dadibi | 66 books | 2026-10-31 | ec351d6a647dc5c8 |
| [dwrENT](sources/ebible/dwrENT/) | Holy Bible (Dawro), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2011 Wycliffe Bible Translators, Inc.. 30815 verses; numbering: english | Dawro | 66 books | 2026-10-31 | 59597f96dde66407 |
| [tbzsim](sources/ebible/tbzsim/) | Holy Bible (Ditammari), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2001 SIM International. 30873 verses; numbering: hebrew | Ditammari | 66 books | 2026-10-31 | 2f8ccbf69d0a8e3e |
| [nld](sources/ebible/nld/) | De Heilige Schrift 1917 (Dutch), from eBible.org. public domain. 31102 verses; numbering: english | Dutch | 66 books | 2026-10-31 | 7c76b55b64078930 |
| [nheBl](sources/ebible/nheBl/) | Holy Bible (Eastern Huasteca Nahuatl), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2005 Wycliffe Bible Translators, Inc.. 30813 verses; numbering: english | Eastern Huasteca Nahuatl | 66 books | 2026-10-31 | fac2b37c1de36611 |
| [cekak](sources/ebible/cekak/) | Asang Khongca Bible (Eastern Khumi Chin), from eBible.org. public domain. 31075 verses; numbering: english | Eastern Khumi Chin | 66 books | 2026-10-31 | 0c118fbedba65388 |
| [epo](sources/ebible/epo/) | London Bible (Esperanto), from eBible.org. public domain. 31102 verses; numbering: english | Esperanto | 66 books | 2026-10-31 | 53fa3d898fb73b5a |
| [ewe](sources/ebible/ewe/) | Holy Bible (Ewe), from eBible.org. CC BY-SA 4.0, Copyright © 1988, 2006, 2020 Biblica, Inc.. 31103 verses; numbering: english | Ewe | 66 books | 2026-10-31 | d16eaa6f5d2cbd7b |
| [FinBiblia](sources/converted/FinBiblia/) | Biblia 1776 (Finnish), from CrossWire. public domain. 31104 verses; numbering: english | Finnish | 66 books | 2026-10-31 | d0ffb25568548226 |
| [gmve](sources/ebible/gmve/) | Holy Bible (Gamo), from eBible.org. CC BY-SA 4.0, Copyright © 2024 The Word for the World International. 30906 verses; numbering: english | Gamo | 66 books | 2026-10-31 | c88f2ff80abcd935 |
| [cab_sblg](sources/converted/cab_sblg/) | Sandu Bürütu Lau Garifuna (Garifuna), from HelloAO catalogue. CC BY-NC-ND 4.0, © Bible Society of Honduras. 30763 verses; numbering: english | Garifuna | 66 books | 2026-10-31 | 51587f6608431b60 |
| [drs_wft](sources/converted/drs_wft/) | Woyyichchaa Maxaafa (Gedeo), from HelloAO catalogue. CC BY-SA 4.0, © The Word for the World International. 31097 verses; numbering: english | Gedeo | 66 books | 2026-10-31 | b63024318db1a8ae |
| [gofe](sources/ebible/gofe/) | Holy Bible (Gofa), from eBible.org. CC BY-SA 4.0, Copyright © 2024 The Word for the World International. 30977 verses; numbering: english | Gofa | 66 books | 2026-10-31 | 9e60e763f1449ef3 |
| [gubBl](sources/ebible/gubBl/) | Holy Bible (Guajajára), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2007 Wycliffe Bible Translators, Inc.. 30186 verses; numbering: english | Guajajára | 66 books | 2026-10-31 | 04950b5fbeda73de |
| [guj2017](sources/ebible/guj2017/) | Indian Revised Version (Gujarati), from eBible.org. CC BY-SA 4.0, Copyright © 2019 Bridge Connectivity Solutions. 31104 verses; numbering: english | Gujarati | 66 books | 2026-10-31 | fc23d5b99d6591f4 |
| [hat](sources/ebible/hat/) | Bib La 1985 (Haitian Creole), from eBible.org. public domain. 31102 verses; numbering: english | Haitian Creole | 66 books | 2026-10-31 | 3b7090bb3fc09483 |
| [hausa](sources/ebible/hausa/) | Contemporary Bible (Hausa), from eBible.org. CC BY-SA 4.0, Copyright © 2009, 2020 Biblica, Inc.. 31087 verses; numbering: english | Hausa | 66 books | 2026-10-31 | 429d431c5cd1583f |
| [haw1868](sources/ebible/haw1868/) | Baibala Hemolele 1868 (Hawaiian), from eBible.org. public domain. 31102 verses; numbering: english | Hawaiian | 66 books | 2026-10-31 | 63fd9c80bda25561 |
| [hil](sources/ebible/hil/) | Holy Bible (Hiligaynon), from eBible.org. CC BY-SA 4.0, Copyright © 1996, 2006, 2011, 2022 Biblica, Inc.. 30334 verses; numbering: english | Hiligaynon | 66 books | 2026-10-31 | 42b7400420698602 |
| [hmo](sources/ebible/hmo/) | Holy Bible (Hiri Motu), from eBible.org. CC BY-NC-ND 4.0, Copyright © 1964, 1982, 1994 The Bible Society of Papua New Guinea. 30877 verses; numbering: english | Hiri Motu | 66 books | 2026-10-31 | f5165d4cc4f979a9 |
| [qub](sources/ebible/qub/) | Holy Bible (Huallaga Huánuco Quechua), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2011 Wycliffe Bible Translators, Inc.. 30871 verses; numbering: english | Huallaga Huánuco Quechua | 66 books | 2026-10-31 | 1bea403c07a1699c |
| [hch](sources/ebible/hch/) | Holy Bible (Huichol), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2020 Wycliffe Bible Translators, Inc.. 31072 verses; numbering: english | Huichol | 66 books | 2026-10-31 | 68066bb97b49629c |
| [hui](sources/ebible/hui/) | Holy Bible (Huli), from eBible.org. CC BY-NC-ND 4.0, Copyright © 1983, 1991, 2002 Bible Society of Papua New Guinea. 34306 verses; numbering: english | Huli | 66 books | 2026-10-31 | 9ca784c8e79cff24 |
| [hun-karoli](sources/converted/hun-karoli/) | Károli Bible (Hungarian), from seven1m/open-bibles. public domain. 31170 verses; numbering: mixed | Hungarian | 66 books | 2026-10-31 | 91f9b0c1447d9640 |
| [ibb_bib](sources/converted/ibb_bib/) | Contemporary Bible (Ibibio), from HelloAO catalogue. CC BY-SA 4.0, © Biblica, Inc.. 31103 verses; numbering: english | Ibibio | 66 books | 2026-10-31 | cb6d204a0160801d |
| [ibo](sources/ebible/ibo/) | Holy Bible (Igbo), from eBible.org. CC BY-SA 4.0, Copyright © 2020 Biblica, Inc.. 31103 verses; numbering: english | Igbo | 66 books | 2026-10-31 | c09fbb5be227f5c1 |
| [iloulb](sources/ebible/iloulb/) | Unlocked Literal Bible (Ilocano), from eBible.org. CC BY-SA 4.0, Copyright © 2019 Door43 World Missions Community. 31102 verses; numbering: english | Ilocano | 66 books | 2026-10-31 | 3458be70fa6264aa |
| [indayt](sources/ebible/indayt/) | AYT Bible (Indonesian), from eBible.org. CC BY-NC 4.0, Copyright © 2011-2024 YLSA-AYT. 31102 verses; numbering: english | Indonesian | 66 books | 2026-10-31 | 4b60e977c02e24ff |
| [kbq](sources/ebible/kbq/) | Kamano-Kafe Bible (Kamano), from eBible.org. CC BY-SA 4.0, Copyright © 2022 Tyndale Bible Translators. 31092 verses; numbering: english | Kamano | 66 books | 2026-10-31 | b22f611915b2218a |
| [kanirv](sources/ebible/kanirv/) | Indian Revised Version (Kannada), from eBible.org. CC BY-SA 4.0, Copyright © 2017, 2019 Bridge Connectivity Solutions. 31031 verses; numbering: english | Kannada | 66 books | 2026-10-31 | 4b682754e37e9d1c |
| [kpg](sources/ebible/kpg/) | Holy Bible (Kapingamarangi), from eBible.org. CC BY-ND 4.0, Copyright © 1996, 2014 The Kapingamarangi Bible translation committee. 30240 verses; numbering: english | Kapingamarangi | 66 books | 2026-10-31 | 91cbe34ac3f1a48a |
| [kik](sources/ebible/kik/) | Holy Bible (Kikuyu), from eBible.org. CC BY-SA 4.0, Copyright © 2013 Biblica, Inc.. 31101 verses; numbering: english | Kikuyu | 66 books | 2026-10-31 | 9bb18cbcd462ba67 |
| [kij](sources/ebible/kij/) | Holy Bible (Kilivila), from eBible.org. CC BY-NC-ND 4.0, Copyright © 1984 Bible Society of Papua New Guinea. 30172 verses; numbering: english | Kilivila | 66 books | 2026-10-31 | 1eb36a89d04d5bcc |
| [mkw](sources/ebible/mkw/) | Holy Bible (Kituba), from eBible.org. CC BY-SA 4.0, Copyright © 2025 Wycliffe Bible Translators, Inc.. 31165 verses; numbering: hebrew | Kituba | 66 books | 2026-10-31 | 9dbdf0c33a35871b |
| [kos](sources/ebible/kos/) | Bible Mutal (Kosraean), from eBible.org. public domain. 30946 verses; numbering: english | Kosraean | 66 books | 2026-10-31 | 150d8c303cf5d899 |
| [rop](sources/ebible/rop/) | Holy Bible (Kriol), from eBible.org. CC BY-NC-ND 4.0, Copyright © 1990, 2005, 2006, 2015, 2018 Wycliffe Bible Translators, Inc.. 29308 verses; numbering: english | Kriol | 66 books | 2026-10-31 | c8a2cc342a0ed914 |
| [ksd](sources/ebible/ksd/) | Holy Bible (Kuanua), from eBible.org. CC BY-NC-ND 4.0, Copyright © 1882-1983 Bible Society of Papua New Guinea. 31095 verses; numbering: english | Kuanua | 66 books | 2026-10-31 | 435627127f690b8d |
| [kfx_osj](sources/converted/kfx_osj/) | Kulvi Outer Seraji Bible (Kullu Pahari), from HelloAO catalogue. CC BY-SA 4.0, © Beyond Translation. 30243 verses; numbering: mixed | Kullu Pahari | 66 books | 2026-10-31 | 5b7d7167bc3121b9 |
| [lao_bib](sources/converted/lao_bib/) | Open Lao Contemporary Version (Lao), from HelloAO catalogue. CC BY-SA 4.0, © Biblica, Inc.. 31103 verses; numbering: english | Lao | 66 books | 2026-10-31 | 9c91cb480e5d2592 |
| [LvGluck8](sources/converted/LvGluck8/) | Glück Bible (Latvian), from CrossWire. public domain. 31102 verses; numbering: english | Latvian | 66 books | 2026-10-31 | c7803506a031119d |
| [lin](sources/ebible/lin/) | Holy Bible (Lingala), from eBible.org. CC BY-SA 4.0, Copyright © 2020 Biblica, Inc.. 31169 verses; numbering: hebrew | Lingala | 66 books | 2026-10-31 | b2abdb02b5d923d8 |
| [lug](sources/ebible/lug/) | Holy Bible (Luganda), from eBible.org. CC BY-SA 4.0, Copyright © 1984, 1986, 1993, 2014 Biblica, Inc.. 31104 verses; numbering: english | Luganda | 66 books | 2026-10-31 | 1397852b3d3143e3 |
| [luo](sources/ebible/luo/) | Holy Bible (Luo), from eBible.org. CC BY-SA 4.0, Copyright © 2020 Biblica, Inc.. 31103 verses; numbering: english | Luo | 66 books | 2026-10-31 | 6a547ac3e10ee5e0 |
| [Mg1865](sources/converted/Mg1865/) | Baiboly 1865 (Malagasy), from CrossWire. public domain. 31105 verses; numbering: mixed | Malagasy | 66 books | 2026-10-31 | 10ccc3a7518864ec |
| [mal](sources/ebible/mal/) | Indian Revised Version (Malayalam), from eBible.org. CC BY-SA 4.0, Copyright © 2017, 2019 Bridge Communication Systems. 31102 verses; numbering: english | Malayalam | 66 books | 2026-10-31 | 5194f227f9a0ef7a |
| [mdyeth](sources/ebible/mdyeth/) | Maale Bible (Male), from eBible.org. CC BY-SA 4.0, Copyright © 2008 The Word for the World International and The Bible Society of Ethiopia. 30506 verses; numbering: english | Male | 66 books | 2026-10-31 | 4d08dbde11d34c33 |
| [mam_ost](sources/converted/mam_ost/) | Ostuncalco Bible (Mam), from HelloAO catalogue. CC BY-NC-ND 4.0, © Bible Society in Guatemala. 30462 verses; numbering: english | Mam | 66 books | 2026-10-31 | d2319ecb7019edf7 |
| [mri2012](sources/ebible/mri2012/) | Paipera Tapu 2012 (Māori), from eBible.org. CC BY-NC 4.0, Copyright © 2012 Bible Society New Zealand Charitable Trust. 31103 verses; numbering: english | Māori | 66 books | 2026-10-31 | ebfcbfb399164fab |
| [mar](sources/ebible/mar/) | Indian Revised Version (Marathi), from eBible.org. CC BY-SA 4.0, Copyright © 2017, 2019 Bridge Connectivity Solutions. 31087 verses; numbering: english | Marathi | 66 books | 2026-10-31 | 3f946e503992aca9 |
| [mhr_mmu](sources/converted/mhr_mmu/) | Meadow Mari Bible (Mari), from HelloAO catalogue. CC BY-NC-ND 4.0, © Institute for Bible Translation, Finland. 31224 verses; numbering: mixed | Mari | 66 books | 2026-10-31 | 575f6128850b8cdf |
| [hlt](sources/ebible/hlt/) | Matupi Chin Standard Bible (Matu Chin), from eBible.org. public domain. 31104 verses; numbering: english | Matu Chin | 66 books | 2026-10-31 | 58b412afe7b229e9 |
| [gun](sources/ebible/gun/) | Holy Bible (Mbyá Guaraní), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2004 Wycliffe Bible Translators, Inc.. 31101 verses; numbering: english | Mbyá Guaraní | 66 books | 2026-10-31 | 4cd87b9f006d3414 |
| [GreVamvas](sources/converted/GreVamvas/) | Vamvas Bible (Modern Greek), from CrossWire. public domain. 31102 verses; numbering: english | Modern Greek | 66 books | 2026-10-31 | 3e1593fab993ad18 |
| [meu](sources/ebible/meu/) | Holy Bible (Motu), from eBible.org. CC BY-NC-ND 4.0, Copyright © 1959-1973 Bible Society of Papua New Guinea. 31089 verses; numbering: english | Motu | 66 books | 2026-10-31 | feae49d93d8f21c4 |
| [nme_nz](sources/converted/nme_nz/) | Northern Zeme Bible (Mzieme Naga), from HelloAO catalogue. CC BY-SA 4.0, © Bridge Connectivity Solutions Pvt. Ltd.. 31103 verses; numbering: english | Mzieme Naga | 66 books | 2026-10-31 | 80a1517b3c77ccdd |
| [npioncb](sources/ebible/npioncb/) | Nepali Contemporary Bible (Nepali), from eBible.org. CC BY-SA 4.0, Copyright © 1998, 2006, 2021, 2024 Biblica, Inc.. 31094 verses; numbering: english | Nepali | 66 books | 2026-10-31 | 2a8c01addc389506 |
| [nde](sources/ebible/nde/) | Holy Bible (North Ndebele), from eBible.org. CC BY-SA 4.0, Copyright © 2003, 2006, 2022 Biblica, Inc.. 31103 verses; numbering: english | North Ndebele | 66 books | 2026-10-31 | 44a6d4fd252c689a |
| [Norsk](sources/converted/Norsk/) | Bibelen 1930 (Norwegian), from CrossWire. public domain. 31101 verses; numbering: english | Norwegian | 66 books | 2026-10-31 | 1c6a4bc74a137f23 |
| [nyn_bsu](sources/converted/nyn_bsu/) | Runyankore-Rukiga Bible (Nyankole), from HelloAO catalogue. public domain. 31101 verses; numbering: english | Nyankole | 66 books | 2026-10-31 | 219d3d6668f57f60 |
| [ory](sources/ebible/ory/) | Indian Revised Version (Odia), from eBible.org. CC BY-SA 4.0, Copyright © 2017, 2019, 2021 Bridge Connectivity Solutions. 31104 verses; numbering: english | Odia | 66 books | 2026-10-31 | 44138f840728b668 |
| [pon2006](sources/ebible/pon2006/) | Holy Bible (Pohnpeian), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2006 Bible Society of the South Pacific. 30207 verses; numbering: english | Pohnpeian | 66 books | 2026-10-31 | 4a3d6764d2d39d06 |
| [polubg](sources/ebible/polubg/) | Updated Gdańsk Bible (Polish), from eBible.org. CC BY-ND 4.0, Copyright © 2018 Fundacja Wrota Nadziei. 31102 verses; numbering: english | Polish | 66 books | 2026-10-31 | e86daaba9b420123 |
| [poh_pok](sources/converted/poh_pok/) | Santo Laj Huuj (Poqomchi'), from HelloAO catalogue. CC BY-NC-ND 4.0, © Bible Society in Guatemala. 31104 verses; numbering: english | Poqomchi' | 66 books | 2026-10-31 | b90f515bedccaee3 |
| [pan](sources/ebible/pan/) | Indian Revised Version (Punjabi), from eBible.org. CC BY-SA 4.0, Copyright © 2017, 2019 Bridge Connectivity Solutions. 31104 verses; numbering: english | Punjabi | 66 books | 2026-10-31 | d8ff560445227e70 |
| [ron-rccv](sources/converted/ron-rccv/) | Corrected Cornilescu Version (Romanian), from seven1m/open-bibles. public domain. 31102 verses; numbering: english | Romanian | 66 books | 2026-10-31 | c0da17b46dcfc4aa |
| [rug](sources/ebible/rug/) | Holy Bible (Roviana), from eBible.org. CC BY-ND 4.0, Copyright © 2016 Wycliffe Bible Translators, Inc.. 30341 verses; numbering: english | Roviana | 66 books | 2026-10-31 | eaa5f9da232c1df8 |
| [run_bib](sources/converted/run_bib/) | Open Kirundi Contemporary Bible (Rundi), from HelloAO catalogue. CC BY-SA 4.0, © Biblica, Inc.. 31103 verses; numbering: english | Rundi | 66 books | 2026-10-31 | 87f97222c55e5cee |
| [cuk](sources/ebible/cuk/) | Holy Bible (San Blas Kuna), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2014 Wycliffe Bible Translators, Inc.. 31100 verses; numbering: english | San Blas Kuna | 66 books | 2026-10-31 | 29a9ed8b670526c5 |
| [srp1868](sources/ebible/srp1868/) | Daničić-Karadžić Bible (Serbian), from eBible.org. public domain. 31111 verses; numbering: english | Serbian | 66 books | 2026-10-31 | ff301782373925fe |
| [shr](sources/ebible/shr/) | Mashi Bible (Shi), from eBible.org. CC BY 4.0, Copyright © 2024 BUKAVU Mashi and other Kivu Languages Bible. 35453 verses; numbering: mixed | Shi | 66 books | 2026-10-31 | 1175c9262133a451 |
| [sna](sources/ebible/sna/) | Holy Bible (Shona), from eBible.org. CC BY-SA 4.0, Copyright © 2005, 2018 Biblica, Inc.. 31103 verses; numbering: english | Shona | 66 books | 2026-10-31 | 7a24484ee14c4edd |
| [som](sources/ebible/som/) | Holy Bible (Somali), from eBible.org. CC BY-NC-ND 4.0, Copyright © 1979, 2008 Society for International Ministries -- Kenya. 31103 verses; numbering: english | Somali | 66 books | 2026-10-31 | 0d30a2e3041de34e |
| [azb](sources/ebible/azb/) | Holy Bible (South Azerbaijani), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2008 Müqəddəs Kitab Sirkəti. 31072 verses; numbering: english | South Azerbaijani | 66 books | 2026-10-31 | fe4a17c9ea4e028c |
| [suzBl](sources/ebible/suzBl/) | Holy Bible (Sunwar), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2011 Wycliffe Bible Translators, Inc.. 31104 verses; numbering: english | Sunwar | 66 books | 2026-10-31 | d704a9dc0fe3b3f9 |
| [sus](sources/ebible/sus/) | Holy Bible (Susu), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2015 Mission Evangélique Reformée Néerlandaise et les Traducteurs Pionniers de la Bible. 31153 verses; numbering: hebrew | Susu | 66 books | 2026-10-31 | e8f4311bca153216 |
| [swhonen](sources/ebible/swhonen/) | Kiswahili Contemporary Version (Swahili), from eBible.org. CC BY-SA 4.0, Copyright © 1984, 1989, 2009, 2015 Biblica, Inc.. 31103 verses; numbering: english | Swahili | 66 books | 2026-10-31 | 9ad97f89077ba8a0 |
| [Swe1917](sources/converted/Swe1917/) | Bibeln 1917 (Swedish), from CrossWire. public domain. 31069 verses; numbering: english | Swedish | 66 books | 2026-10-31 | cbee2b4301a6b6b9 |
| [tglulb](sources/ebible/tglulb/) | Unlocked Literal Bible (Tagalog), from eBible.org. CC BY-SA 4.0, Copyright © 2018 Door43 World Missions Community. 31103 verses; numbering: english | Tagalog | 66 books | 2026-10-31 | 05094b8218a03b50 |
| [tam2017](sources/ebible/tam2017/) | Indian Revised Version (Tamil), from eBible.org. CC BY-SA 4.0, Copyright © 2017, 2019 Bridge Connectivity Solutions. 31103 verses; numbering: english | Tamil | 66 books | 2026-10-31 | 1c9f85019ebe9eb6 |
| [tdx](sources/ebible/tdx/) | Tandroy Bible (Tandroy-Mahafaly Malagasy), from eBible.org. CC BY-SA 4.0, Copyright © 2023 Steve Lellelid. 31081 verses; numbering: mixed | Tandroy-Mahafaly Malagasy | 66 books | 2026-10-31 | ea4ce058200b7371 |
| [rifl](sources/ebible/rifl/) | Tarifit Bible (Tarifit), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2020 www.tarifit.info. 31171 verses; numbering: hebrew | Tarifit | 66 books | 2026-10-31 | b0e0577815d200d5 |
| [tel2017](sources/ebible/tel2017/) | Indian Revised Version (Telugu), from eBible.org. CC BY-SA 4.0, Copyright © 2017, 2019 Bridge Connectivity Solutions. 31004 verses; numbering: english | Telugu | 66 books | 2026-10-31 | 2c90088101dc6144 |
| [tczchongthu](sources/ebible/tczchongthu/) | Chongthu Bible (Thado Chin), from eBible.org. CC BY-SA 4.0, Copyright © 2020 Chongthu Bible Translation Team. 31063 verses; numbering: english | Thado Chin | 66 books | 2026-10-31 | 6ef99197ee94a7ce |
| [thafb](sources/ebible/thafb/) | Thai Freedom Bible (Thai), from eBible.org. public domain. 31103 verses; numbering: english | Thai | 66 books | 2026-10-31 | fafbef5ba9cc4f9e |
| [cth](sources/ebible/cth/) | Thai Phum Bible (Thaiphum Chin), from eBible.org. CC BY-SA 4.0, Copyright © 2020 Batupuei Christian Fellowship. 31104 verses; numbering: english | Thaiphum Chin | 66 books | 2026-10-31 | e6df7b414bcb3dd9 |
| [bodn](sources/ebible/bodn/) | New Tibetan Bible (Tibetan), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2016-2023 New Tibetan Bible Translation Committee. 31053 verses; numbering: english | Tibetan | 66 books | 2026-10-31 | 9479ee749231220e |
| [tpiOTNT](sources/ebible/tpiOTNT/) | Buk Baibel (Tok Pisin), from eBible.org. CC BY-NC-ND 4.0, Copyright © 1969–2008 The Bible Society of Papua New Guinea. 30362 verses; numbering: english | Tok Pisin | 66 books | 2026-10-31 | b71fb1883483abb5 |
| [tod](sources/ebible/tod/) | Holy Bible (Toma), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2023 Pioneer Bible Translators and The Bible Society in Guinea-Conakry. 31170 verses; numbering: hebrew | Toma | 66 books | 2026-10-31 | 842d3170a322290b |
| [ton](sources/ebible/ton/) | Revised West Version (Tongan), from eBible.org. public domain. 31102 verses; numbering: english | Tongan | 66 books | 2026-10-31 | d217d40dd70eafcd |
| [turytc](sources/ebible/turytc/) | Turkish WEB (Turkish), from eBible.org. CC BY-ND 4.0, Copyright © 2023-2025 İsmail Serinken and eBible.org. 31064 verses; numbering: english | Turkish | 66 books | 2026-10-31 | e26b56500d624f16 |
| [ukr1871](sources/ebible/ukr1871/) | Kulish Bible (Ukrainian), from eBible.org. public domain. 31082 verses; numbering: mixed | Ukrainian | 66 books | 2026-10-31 | df5f0a70ed972035 |
| [urdoucv](sources/ebible/urdoucv/) | Open Urdu Contemporary Version (Urdu), from eBible.org. CC BY-SA 4.0, Copyright © 1999, 2005, 2022, 2024 Biblica, Inc.. 31099 verses; numbering: english | Urdu | 66 books | 2026-10-31 | 0f3a03f00741f1eb |
| [uigara](sources/ebible/uigara/) | Mukeddes Kalam (Uyghur), from eBible.org. CC BY-SA 4.0, Copyright © 2010 Mukeddes Kalam - Uyghur Bible Translation Committee. 30826 verses; numbering: english | Uyghur | 66 books | 2026-10-31 | e0d574c983e32f0f |
| [gaz](sources/ebible/gaz/) | New Oromo Contemporary Version (West Central Oromo), from eBible.org. CC BY-SA 4.0, Copyright © 2022 Biblica, Inc.. 31102 verses; numbering: english | West Central Oromo | 66 books | 2026-10-31 | 6d1a6a66636c74b2 |
| [nhwBl](sources/ebible/nhwBl/) | Holy Bible (Western Huasteca Nahuatl), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2005 Wycliffe Bible Translators, Inc.. 30813 verses; numbering: english | Western Huasteca Nahuatl | 66 books | 2026-10-31 | 1aedcf4f2759f2a8 |
| [wolmbs](sources/ebible/wolmbs/) | Baptist Mission Bible (Wolof), from eBible.org. CC BY-NC 4.0, Copyright © 2025 La Mission Baptiste du Sénégal. 31128 verses; numbering: hebrew | Wolof | 66 books | 2026-10-31 | 70e6f746e2add171 |
| [yal](sources/ebible/yal/) | Holy Bible (Yalunka), from eBible.org. CC BY-NC-ND 4.0, Copyright © 2012 Pioneer Bible Translators. 31168 verses; numbering: hebrew | Yalunka | 66 books | 2026-10-31 | 4b04bfa9351b9694 |
| [yap](sources/ebible/yap/) | Holy Bible (Yapese), from eBible.org. CC BY-ND 4.0, Copyright © 2007 Bible Society of Micronesia. 30321 verses; numbering: english | Yapese | 66 books | 2026-10-31 | 917b031ac79543f7 |
| [yor](sources/ebible/yor/) | Holy Bible (Yoruba), from eBible.org. CC BY-SA 4.0, Copyright © 2009, 2017 Biblica, Inc.. 31087 verses; numbering: english | Yoruba | 66 books | 2026-10-31 | a47a5d9a77d33903 |
| [czt_zb](sources/converted/czt_zb/) | Zotung Bible (Zotung Chin), from HelloAO catalogue. CC BY-NC 4.0, © Bible Society of Myanmar. 31048 verses; numbering: english | Zotung Chin | 66 books | 2026-10-31 | efb555f3769818fc |
| [openbible](sources/openbible/) | Crowd-voted verse-to-verse cross-references, seeded from the public-domain Treasury of Scripture Knowledge | 344,799 | 224f28aae59812b7 |
| [openbible-geo](sources/openbible-geo/) | Bible places: 1,341 ancient places with their likely modern locations and the verses that mention them (licence **CC-BY 4.0**) | 1,341 | 2dfa8440f2da1f54 |
| [robertson-harmony](sources/gutenberg/robertson-harmony-36264-h.htm) | A. T. Robertson, *A Harmony of the Gospels for Students of the Life of Christ* (1922), Project Gutenberg #36264 — its contents list gives every part and numbered event with its Gospel references | Public domain in the US (published 1922); Project Gutenberg licence for the file | 105aac29a024f977 |
| [tipnr](sources/stepbible/TIPNR.txt) | STEP Bible's *Translators Individualised Proper Names with all References* — every person, place and other proper name, with description, family, tribe, era and every verse | **CC BY 4.0** — the page must credit "STEP Bible" with a link to www.STEPBible.org | 63a129dac8c34177 |
| [torrey-xml](sources/ccel/ttt.xml) | R. A. Torrey, *The New Topical Text Book* (1897), CCEL's marked-up edition with parsed references | Book public domain; CCEL claims its electronic markup, so only the book's facts (topics, references) are used | e49a064b857b186c |
| [torrey-txt](sources/ccel/ttt.txt) | Same, plain text | as above | 0999ab464a05a1d1 |
| [nave-xml](sources/ccel/bible.xml) | Orville J. Nave, *Nave's Topical Bible* (1896/1903), CCEL edition | as above | dc58dd4e37d5af63 |
| [nave-txt](sources/ccel/bible.txt) | Same, plain text | as above | d78906aead3f71b8 |
| [easton-xml](sources/ccel/ebd2.xml) | M. G. Easton, *Illustrated Bible Dictionary* (3rd ed., 1897), CCEL edition | as above | 10e3f432e38ee819 |
| [easton-txt](sources/ccel/ebd2.txt) | Same, plain text | as above | 291260d29a0ddef7 |
| [faith-names](sources/cypherpunk-faith/faith-names.json) | The owner's Names of God list from his CypherPunk NFT Faith page (322 names with KJV verses, compiled by the owner from Torrey's Topical Textbook and other references) — snapshot taken 2026-10-03 of the file last changed in CypherpunkNFT commit `cf44968` (2026-10-01) | Torrey public domain; the owner's own selection | 6f4a81addb2fb18c |
| [faith-names-approved](sources/cypherpunk-faith/faith-names-approved.json) | The owner's approved grouping (Father / Son / Holy Spirit, 302 names), display names and removals, from the same page | the owner's own | eefc8b30bb085be4 |
| [isbe](sources/crosswire/ISBE.zip) | James Orr (ed.), *International Standard Bible Encyclopedia* (1915), about 9,000 articles; CrossWire SWORD module, version 2.2 · **the in-depth article on person, place and topic pages** | Public domain (CrossWire: "DistributionLicense=Public Domain") | 4de747545d9c349a |
| [smith-xml](sources/ccel/smith-bibledict.xml) | William Smith, *Smith's Bible Dictionary* (1863/1884), CCEL edition · a second classic-dictionary voice on person, place and topic pages | Book public domain; CCEL claims its electronic markup, so the text is used, not CCEL's markup | f0aa85b544f70384 |
| [hitchcock-xml](sources/ccel/hitchcock-bible-names.xml) | Roswell D. Hitchcock, *Bible Names Dictionary* (1869), CCEL edition · shown only as a labelled older meaning (a closed "Older dictionary meaning" line) on the Biblical baby-name pages, never as the main meaning | as above | 43390f72248bb368 |
| [fausset-ocr](sources/archive-org/fausset-bible-encyclopedia-1900.txt) | A. R. Fausset, *Bible Encyclopaedia and Dictionary, Critical and Expository* (1900 printing), Internet Archive item `bibleencyclopedi0000arfa_c4x1`, machine-read (OCR) text · a third dictionary voice, **after cleaning** | Public domain (1900; author died 1910) | 1dd222ab3f21cb1f |
| [theographic](sources/theographic/theographic-bible-metadata.zip) | Robert Rouse, *Theographic Bible Metadata*: people, places, events, periods and dates linked to verses (GitHub `robertrouse/theographic-bible-metadata`, master) · dates for the people periods, events on person pages, a timeline, a cross-check of family links | **CC BY-SA 4.0**: credit Theographic; anything built from it is shared under the same licence | 16b4def7d1bf491a |
| [openbible-topics](sources/openbible-topics/topic-scores.zip) | OpenBible.info *Topical Bible*: modern topics with verse references ranked by reader votes (generated 2026-10-05; updated weekly) · today's topics beside Torrey's and Nave's, verses ranked by votes; **references only** (its quotations are ESV, which is under copyright) | **CC BY**: credit OpenBible.info | ba9c95ecc5377ca0 |
| [unicode-emoji](sources/unicode/emoji-test-15.1.txt) | Unicode's *emoji-test.txt* for Emoji 15.1: the official name, version and qualification of every emoji, so Emoji stories can name the ones it uses and refuse any that is newer than 13.0 or not fully qualified | **Unicode License v3** — free use with Unicode's copyright and permission notice kept (recorded in [NOTICE.md](NOTICE.md)); file header "© 2023 Unicode®, Inc." | d876ee249aa28eaa |
| [strongs](sources/openscriptures/strongs.zip) | James Strong's Hebrew and Greek dictionaries, Open Scriptures edition (GitHub `openscriptures/strongs`, master) · **word study pages**, keyed by the Strong's numbers already in our KJV | Public domain (files: "rights: Public Domain") | b462cb85fd7e825f |
| [hebrew-lexicon](sources/openscriptures/HebrewLexicon.zip) | Brown, Driver & Briggs, *Hebrew and English Lexicon* (1906) with Strong's Hebrew, Open Scriptures' Hebrew Lexicon (GitHub `openscriptures/HebrewLexicon`, master) · word study pages (Hebrew) | Text public domain; this edition **CC BY 4.0**: credit Open Scriptures | 907bcdcd507b40b9 |
| [thayer-ocr](sources/archive-org/thayer-lexicon-1889.txt) | Joseph Henry Thayer, *Greek-English Lexicon of the New Testament* (1889 printing), Internet Archive item `thayer-lexicon`, OCR text · word study pages (Greek), **after cleaning** | Public domain (Internet Archive marks it CC0) | 345d42ff7be84bdf |
| [josephus-antiquities](sources/gutenberg/josephus-antiquities-2848.txt) | Flavius Josephus, *Antiquities of the Jews*, tr. William Whiston, Project Gutenberg #2848 · "outside the Bible" history notes on person and place pages | Public domain in the US (Project Gutenberg edition) | bb2e32da8ba3adc1 |
| [josephus-wars](sources/gutenberg/josephus-wars-2850.txt) | Josephus, *The Wars of the Jews*, tr. Whiston, Project Gutenberg #2850 · as above | as above | 9a72663aefa6b22b |
| [josephus-life](sources/gutenberg/josephus-life-2846.txt) | Josephus, *The Life of Flavius Josephus*, tr. Whiston, Project Gutenberg #2846 · as above | as above | 7c4408526f781f67 |
| [josephus-apion](sources/gutenberg/josephus-apion-2849.txt) | Josephus, *Against Apion*, tr. Whiston, Project Gutenberg #2849 · as above | as above | b6791c018b1033ea |
| [tahot-gen-deu](sources/stepbible/TAHOT-Gen-Deu.txt) | STEP Bible *Translators Amalgamated Hebrew OT* (TAHOT), Genesis–Deuteronomy — the Leningrad Hebrew text one word per line, each word carrying its disambiguated Strong's number, ETCBC grammar code, English gloss and any scribal or manuscript variant · planned use: the Hebrew behind every Old Testament verse, for word tap, interlinear and original-beside-translation reading ([plan](../Pages/Study/ORIGINAL-LANGUAGES-PLAN.md)) | **CC BY 4.0** — credit "STEP Bible" with a link to www.STEPBible.org; do not redistribute the raw file | e9b8546ee48fe0bf |
| [tahot-jos-est](sources/stepbible/TAHOT-Jos-Est.txt) | Same, Joshua–Esther (STEP splits TAHOT into four files because one would be too large for GitHub) | as above | 195fee1dc3653bab |
| [tahot-job-sng](sources/stepbible/TAHOT-Job-Sng.txt) | Same, Job–Song of Songs | as above | bb508af3af07822f |
| [tahot-isa-mal](sources/stepbible/TAHOT-Isa-Mal.txt) | Same, Isaiah–Malachi | as above | f3ded203d2a74d63 |
| [tagnt-mat-jhn](sources/stepbible/TAGNT-Mat-Jhn.txt) | STEP Bible *Translators Amalgamated Greek NT* (TAGNT), Matthew–John — the Greek New Testament one word per line with Strong's number, full parsing, gloss, **which printed editions contain that word** (NA28, NA27, Tyndale, SBL, Westcott-Hort, Tregelles, Textus Receptus, Byzantine) and the reading each gives where they differ · planned use: the Greek behind every New Testament verse, plus the manuscript-variant notes | as above | ab8eaaeb68e17a1d |
| [tagnt-act-rev](sources/stepbible/TAGNT-Act-Rev.txt) | Same, Acts–Revelation | as above | 524e32375361e6d3 |
| [tbesh](sources/stepbible/TBESH.txt) | STEP Bible *Translators Brief lexicon of Extended Strongs for Hebrew* — 11,682 Hebrew/Aramaic entries: Tyndale gloss, Hebrew form, transliteration, simple grammar and a short definition · planned use: the word card shown when a reader taps a Hebrew word. ⚠ its long *Meaning* column is Abridged BDB © Online Bible and needs their permission; the short *Gloss* does not | **CC BY 4.0** as above, except the *Meaning* column — see the STEPBible Data section | 464dccadd95fd862 |
| [tbesg](sources/stepbible/TBESG.txt) | Same for Greek — 9,550 entries, definitions from Abbott-Smith, Middle Liddell and (by permission) Mounce's Teknia | as above | 312f723d7b8ef263 |
| [tflsj](sources/stepbible/TFLSJ-0-5624.txt) | STEP Bible *Translators Formatted full LSJ* — Liddell-Scott-Jones, the full scholarly Greek lexicon, 5,709 entries for Strong's 0–5624, formatted by Tyndale House with abbreviations expanded and citation dates added · planned use: the "go deeper" Greek entry behind the brief one | **CC BY 4.0** — credit "STEP Bible" with a link to www.STEPBible.org; do not redistribute the raw file | fcc2845412132a7b |
| [tflsj-extra](sources/stepbible/TFLSJ-extra.txt) | Same, the remaining 3,840 entries beyond Strong's 5624 | as above | fdb2840067faa113 |
| [tvtms](sources/stepbible/TVTMS.txt) | STEP Bible *Translators Versification Traditions with Methodology for Standardisation* — 28,049 mapping lines saying where the English, Hebrew, Latin, Greek and other traditions number the same verse differently (the Psalm-title problem, 3 John 14/15, Romans 16:25-27, and the rest) · planned use: making a reference work across every translation on the site, and showing the reader when a verse is numbered differently elsewhere | as above | 63058e0f20201af4 |
| [tehmc](sources/stepbible/TEHMC.txt) | STEP Bible *Translators Expansion of Hebrew Morphology Codes* — 921 grammar codes, each with a structured breakdown, a readable label, **a plain-English explanation and a worked example** · planned use: turning "HVqp3ms" into a sentence an ordinary reader understands | as above | 78779bea824b31d4 |
| [tegmc](sources/stepbible/TEGMC.txt) | Same for Greek — 1,644 codes (STEP's own filename spells it "Morphhology") | as above | 5f0416f7617019a6 |

## Discovery-only sources and historical mission references

[The existing source registry](content/library/sources.json) also contains discovery/link-only providers such as PRDL, publisher catalogues and MLJ Trust. Discovery entries are not proof of acquired full texts or permission to collect them. The historic Muslim-primary-text comparison references remain historical research records, not approved teaching-source acquisitions.

The headings below preserve earlier mission/reference anchors and link to the complete historical text. Historical counts and earlier indexing limitations describe those earlier runs; current private indexing follows the standing owner authorization above.

## LC01: works cited by the Letters study (2026-10-07)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#lc01-works-cited-by-the-letters-study-2026-10-07).

## Same-day private intake

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#same-day-private-intake).

## RB12 historical text acquisition

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb12-historical-text-acquisition).

## 2026-10-07: RB11 prayer and worship acquisitions

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#2026-10-07-rb11-prayer-and-worship-acquisitions).

## RB10: Christian ethics, conscience and practical obedience (2026-10-07)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb10-christian-ethics-conscience-and-practical-obedience-2026-10-07).

## RB09: genres, context and difficult passages (2026-10-07)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb09-genres-context-and-difficult-passages-2026-10-07).

## Reference directory and corpus dashboard (2026-10-06, local preview)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#reference-directory-and-corpus-dashboard-2026-10-06-local-preview).

## Bible texts — all from eBible.org, all marked "Public Domain" in their own copr.htm except the Hindi IRV (CC BY-SA 4.0)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#bible-texts--all-from-ebibleorg-all-marked-public-domain-in-their-own-coprhtm-except-the-hindi-irv-cc-by-sa-40).

## Cross-references — OpenBible.info, licence CC-BY

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#cross-references--openbibleinfo-licence-cc-by).

## Atlas satellite imagery — NASA, public domain

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#atlas-satellite-imagery--nasa-public-domain).

## Atlas street map — OpenStreetMap data via Protomaps, licence ODbL

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#atlas-street-map--openstreetmap-data-via-protomaps-licence-odbl).

## Meaning search model and engine — Apache 2.0 and MIT (added 2026-10-07)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#meaning-search-model-and-engine--apache-20-and-mit-added-2026-10-07).

## Testimonies world map outlines — Natural Earth, public domain (added 2026-10-07)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#testimonies-world-map-outlines--natural-earth-public-domain-added-2026-10-07).

## Resources USA map outline — Natural Earth, public domain (added 2026-10-08)

| File | What | Licence | Checksum |
|---|---|---|---|
| [ne_50m_admin_1_states_provinces_lakes.geojson](../sources/natural-earth/ne_50m_admin_1_states_provinces_lakes.geojson) | **Natural Earth** 1:50m admin-1 states and provinces (with lakes), v5.1.2, downloaded 2026-10-08 from the Natural Earth repository (`https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_1_states_provinces_lakes.geojson`). Only the 50 US states and DC are kept; [scripts/build-us-states.mjs](scripts/build-us-states.mjs) checks the checksum and pre-draws them on an Albers USA projection into [src/data/resources/us-states.json](src/data/resources/us-states.json), the outline of the USA map on [/resources/life](https://bibleproject.io/resources/life) | **Public domain** ([terms](https://www.naturalearthdata.com/about/terms-of-use/)); credit Natural Earth | sha256 b92c3f709b691240 |

## Study resources — downloaded 2026-10-03 for the Study pages (TODO section G)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#study-resources--downloaded-2026-10-03-for-the-study-pages-todo-section-g).

## Reference library — downloaded 2026-10-07 (owner: "let's get everything")

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#reference-library--downloaded-2026-10-07-owner-lets-get-everything).

## Four Gospel portraits (2026-10-04)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#four-gospel-portraits-2026-10-04).

## Christian library collection desk (2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#christian-library-collection-desk-2026-10-05).

## Spurgeon published sermons acquired 2026-10-05

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#spurgeon-published-sermons-acquired-2026-10-05).

## Modern preaching source inventory (L04, 2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#modern-preaching-source-inventory-l04-2026-10-05).

## Sermon coverage research (L05, 2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#sermon-coverage-research-l05-2026-10-05).

## Commentary and biblical-theology collection (L06, 2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#commentary-and-biblical-theology-collection-l06-2026-10-05).

## Doctrinal collection (L07, 2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#doctrinal-collection-l07-2026-10-05).

## Historical standards (L08, 2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#historical-standards-l08-2026-10-05).

## Christianity and Islam collection (L10, 2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#christianity-and-islam-collection-l10-2026-10-05).

## Historical lives and missionary testimony (L13, 2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#historical-lives-and-missionary-testimony-l13-2026-10-05).

## Church, preaching and missions (L12, 2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#church-preaching-and-missions-l12-2026-10-05).

## Modern sermon text acquisition (2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#modern-sermon-text-acquisition-2026-10-05).

## Annotated study paths (L14, 2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#annotated-study-paths-l14-2026-10-05).

## Ordinary-print OCR and font repair (2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#ordinary-print-ocr-and-font-repair-2026-10-05).

## Historical collection-level ready text (2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#historical-collection-level-ready-text-2026-10-05).

## Considered and left out

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#considered-and-left-out).

## L11 pastoral care — text-first acquisition (2026-10-05)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#l11-pastoral-care--text-first-acquisition-2026-10-05).

## RB01 Baptist doctrinal and confessional acquisition (2026-10-07)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb01-baptist-doctrinal-and-confessional-acquisition-2026-10-07).

## 2026-10-07: RB02 Baptist covenants and ordinances

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#2026-10-07-rb02-baptist-covenants-and-ordinances).

## RB03: sustained commentary gaps (7 October 2026)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb03-sustained-commentary-gaps-7-october-2026).

## RB04: salvation, justification, assurance and sanctification (7 October 2026)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb04-salvation-justification-assurance-and-sanctification-7-october-2026).

## RB05: church membership, polity, discipline and ministry (7 October 2026)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb05-church-membership-polity-discipline-and-ministry-7-october-2026).

## RB06 pastoral care, prayer and households - 2026-10-07

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb06-pastoral-care-prayer-and-households---2026-10-07).

## RB07: Baptist missions, evangelical proclamation and historical witnesses (7 October 2026)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb07-baptist-missions-evangelical-proclamation-and-historical-witnesses-7-october-2026).

## RB08: Scripture authority, canon and focused apologetics (7 October 2026)

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb08-scripture-authority-canon-and-focused-apologetics-7-october-2026).

## RB00 shared bulk acquisition channels

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb00-shared-bulk-acquisition-channels).

## RB01 re-run: Baptist doctrine and confessions ? bulk channels

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb01-re-run-baptist-doctrine-and-confessions--bulk-channels).

## RB02 re-run: covenants, baptism and ordinances - bulk channels

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb02-re-run-covenants-baptism-and-ordinances---bulk-channels).

## RB03 re-run: commentaries - bulk channels

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb03-re-run-commentaries---bulk-channels).

## RB04 re-run: salvation, justification, assurance and sanctification

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb04-re-run-salvation-justification-assurance-and-sanctification).

## RB09 re-run: interpreting genres and difficult passages - bulk channels

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb09-re-run-interpreting-genres-and-difficult-passages---bulk-channels).

## RB10 re-run: Christian ethics - bulk channels

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb10-re-run-christian-ethics---bulk-channels).

## RB13: catechisms, children, families and new believers - bulk channels

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb13-catechisms-children-families-and-new-believers---bulk-channels).

## RB11 re-run: Prayer and worship - bulk channels

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb11-re-run-prayer-and-worship---bulk-channels).

## RB12 re-run: Baptist history and primary records

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb12-re-run-baptist-history-and-primary-records).

## RB06 re-run: Christian life, prayer, family and pastoral care

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb06-re-run-christian-life-prayer-family-and-pastoral-care).

## RB05 re-run: church, polity, discipline and ministry

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb05-re-run-church-polity-discipline-and-ministry).

## RB14: authorized translations

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb14-authorized-translations).

## RB07 re-run: Missions, preaching and history

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb07-re-run-missions-preaching-and-history).

## RB08 re-run: Scripture authority and apologetics - bulk channels

[Preserved historical acquisition notes, URLs, hashes, mission reports and qualifications](content/library/reports/campaign-reconciliation/sources/HISTORICAL-SOURCES.md#rb08-re-run-scripture-authority-and-apologetics---bulk-channels).


## Teachers pages — library catalogue, Natural Earth outlines, checked facts (added 2026-10-08)

The two Teachers subpages ([/teachers/preachers-and-authors](https://bibleproject.io/teachers/preachers-and-authors), [/teachers/scholars](https://bibleproject.io/teachers/scholars)) are built by [scripts/build-teacher-pages.ts](scripts/build-teacher-pages.ts) into [src/data/teachers/](src/data/teachers/) from:

| Source | Used for | Licence / terms |
|---|---|---|
| The Christian library catalogue ([content/library/](content/library/)): works, editions, assets, author registry, publication list | Works per person, genres, the Bible passage each work takes as its main text, Spurgeon's delivery dates, and the address where each work can be read. Every "Read ↗" link opens the work at its original host (Spurgeon Gems, CCEL, Internet Archive, Desiring God, Truth For Life, Ligonier and others); nothing is re-hosted. | As recorded per source in this file and in the catalogue |
| [content/teachers/lives.json](content/teachers/lives.json) and [content/teachers/scholars.json](content/teachers/scholars.json) | Life years, places with arrival years, one-line descriptions, best-known works, the documented teacher/colleague links, the scholars' faith labels and fields, the seven discoveries and the chain of the text. Written for the site, then fact-checked on 2026-10-08 against Wikipedia, Britannica, the Stanford Encyclopedia of Philosophy and other references; 17 errors corrected. | Site content (MIT with the code) |
| **Natural Earth** land outlines (1:50m and 1:110m) via the `world-atlas` 2.0.2 package | The maps on both pages, projected at build time. The Dead Sea and Sea of Galilee outlines are simplified shapes drawn for the site. | **Public domain** ([terms](https://www.naturalearthdata.com/about/terms-of-use/)); credit Natural Earth |
| [data/stats.json](data/stats.json) (the site's KJV book and chapter lengths) | The 1,189 chapter squares and the 66 book spokes | Public domain text |

## OpenGreekAndLatin — Corpus Scriptorum Ecclesiasticorum Latinorum (CSEL)

[Official repository](https://github.com/OpenGreekAndLatin/csel-dev), acquired 2026-10-09 at commit `2813e3a52b4206df0324299e5110e5bd0d95cee4`: historical Latin ecclesiastical texts in machine-corrected EpiDoc/TEI XML. The 271 work-level text headers explicitly specify [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); original editors, digital contributors, publishers, source-scan links, CTS identifiers and licence notices are retained in the XML and [acquisition manifest](content/library/reports/csel-20261009/acquisition-manifest.json). New work XML is held under `sources/library/source-ogl-csel/data` for private local intake. The complete upstream payload, including 81 volume-level XML texts, images and support files, is preserved under `sources/ogl-csel/repository`; these overlapping volumes and support assets are outside body intake. This historical subset does not contain every edition in the supplied CSEL bibliography through volume 107. No new OCR was performed; upstream transcription quality is not represented as fully proofread. [Holdings comparison and acquisition report](content/library/reports/csel-20261009/REPORT.md). No public full-text publication is authorized by this acquisition.

**Local older-release supplement (2026-10-10):** The owner supplied release directory csel-dev-v1.0/OpenGreekAndLatin-csel-dev-a485395. Ten additional CTS edition IDs are staged, preserving CC BY-SA 4.0 notices and upstream credits; 265 matching edition IDs and one exact-hash repository file are reused. Older bytes are not claimed equal to newer editions. New support files are archived outside body intake. [Local-download manifest](content/library/reports/local-downloads-20261010/acquisition-manifest.json).

## OpenGreekAndLatin — First Thousand Years of Greek

[Official First1KGreek repository](https://github.com/OpenGreekAndLatin/First1KGreek), acquired 2026-10-09 through its Git bulk channel. Ancient Greek literature, including biblical and patristic authors, with Latin and other-language editions where offered; original EpiDoc/TEI texts and CTS metadata are preserved. Repository licence: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); individual header notices, source editions, editors and digital contributors remain authoritative metadata. The full checkout is held under `sources/patristic-bulk/first1k/repository`; readable work XML is staged under `sources/library/source-patristic-first1k`, with local catalogues and exact-hash reuse. No new OCR is performed, and transcription quality is not represented as uniformly proofread. [Commit-pinned provenance, manifest and acquisition report](content/library/reports/patristic-expansion-20261009/REPORT.md). Private local intake only; public full-text publication requires a separate decision.

## Patristic Text Archive

[Official PTA data repository](https://github.com/PatristicTextArchive/pta_data) and [project](https://pta.bbaw.de/), acquired 2026-10-09 from the public Git branch. Ancient Christian source editions and translations, including biblical material, in TEI XML. Individual files carry different Creative Commons licences, including attribution, share-alike and noncommercial variants; exact licence URLs and statements are retained alongside editors, translators and contributors. Original `data` texts are used for private local study and embedding; duplicate tokenized/analyzed versions and support metadata remain in the archive under `sources/patristic-bulk/pta/repository`. Ready originals are under `sources/library/source-patristic-pta`. [Commit-pinned provenance, manifest and acquisition report](content/library/reports/patristic-expansion-20261009/REPORT.md). No new OCR or public full-text publication is performed.

## OpenGreekAndLatin — Greek Fathers' New Testament catenae

[Official catenae-dev repository](https://github.com/OpenGreekAndLatin/catenae-dev), acquired 2026-10-09 through its Git bulk channel. Eight XML volumes of *Catenae Graecorum Patrum in Novum Testamentum*, with Greek commentary and Latin editorial material. TEI headers explicitly specify [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); John Anthony Cramer's printed editions, source-scan links and digital contributors are retained. The full checkout is under `sources/patristic-bulk/catenae/repository`; readable originals are staged under `sources/library/source-patristic-catenae`. [Commit-pinned provenance, manifest and acquisition report](content/library/reports/patristic-expansion-20261009/REPORT.md). Existing upstream transcription is reused without new OCR; private local intake only, with any public full-text publication requiring a separate decision.


## Muslim-world country explorer (2026-10-09)

The Islam collection's rotating country globe uses a bundled, attributed snapshot of demographic and people-group facts. [Data, definitions and refresh procedure](content/missions/README.md). [Checksums and byte counts](content/missions/source-manifest.json). Immutable original inputs are held at `../sources/missions/muslim-world/2026-10-09`; raw Pew application code and the full IMB input are not served by the site.

| Source | Licence / terms | Use |
|---|---|---|
| [Pew Research Center: Religious Composition by Country, 2010–2020](https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/), public interactive dataset, published 2025 | [Pew terms](https://www.pewresearch.org/about/terms-and-conditions/); attributed statistical facts, not re-hosted narrative or interactive code | Select 53 places above 50% Muslim identification in 2020; display dated population estimates and rounded religious shares |
| [IMB Global Research / People Group Points](https://www.arcgis.com/home/item.html?id=4480316ef90c467ba30517809180c536), public `imbGIS` service, CaptureDate 2026-10-09 | Source item links [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/); retain attribution, licence link and the notice of aggregation | Sum active records by country and published Engagement Progress category; show three largest group examples and link to profiles. All religions are included; no individual-level location records are published |
| [NASA Blue Marble Next Generation via GIBS](https://gibs.earthdata.nasa.gov/), global equirectangular request | Public-domain NASA Earth imagery; credit NASA | Textured orthographic sphere, tinted for the site's themes. [Exact request and asset provenance](public/assets/muslim-world/README.md) |
| Natural Earth country boundaries, `world-atlas@2.0.2`, 1:50m | [Public domain](https://www.naturalearthdata.com/about/terms-of-use/) | Country outlines, selection and geographic centres; Mayotte's island polygons extracted from France's multipart geometry |

The globe adapts the owner's `design/apostle-directions-2/js/globe.js` mock. The demographic year (2020) and IMB snapshot date are shown separately. "No longer unreached" is IMB's people-group category, not a judgement about every person or a country-wide completion status.

### Muslim-world globe display optimization — 2026-10-09

Natural Earth 1:110m (`world-atlas@2.0.2`, public domain) is archived alongside the original 1:50m input; worldwide land is merged, with country outlines retained only at >=20% Muslim identification in the archived Pew 2020 estimates. The NASA original remains unchanged; the display texture is resized to 2048×1024 WebP. Both derivatives retain the original source licensing and attribution. Build scripts and transformations: [globe provenance](public/assets/muslim-world/README.md). Updated input and derivative checksums: [source manifest](content/missions/source-manifest.json). Local measurements: [performance notes](content/missions/README.md#local-performance-measurement--2026-10-09).

## Muslim-world outline globe — 2026-10-09

The current Islam atlas uses one Canvas 2D surface with Natural Earth coastlines and country outlines; no new source data was acquired. Existing atlas.json SHA-256 `a758fa13594085a305df1faf99644b4c4613c8b4ee18b7e1e5bab6c44756d6e3` and public-domain attribution remain in the display README and missions manifest. NASA earth.webp is retired from served assets; its hash/transformation remain in retiredDisplayDerivatives, with the immutable NASA original retained unchanged. See content/missions/README.md for fixed-circle 1–8× zoom, mobile idle behavior and measured performance.

## Muslim-world flat SVG view — 2026-10-09

The optional flat map derives its SVG coastlines and country borders from the existing atlas.json (SHA-256 `a758fa13594085a305df1faf99644b4c4613c8b4ee18b7e1e5bab6c44756d6e3`, Natural Earth public domain). No new external input was acquired. Globe and flat views share the same country facts and cached geometry; a vertical pair of view icons changes renderers. See content/missions/README.md and public/assets/muslim-world/README.md for interaction and provenance.

## Muslim-world country flags and complete IMB tables — 2026-10-09

Country flags: [lipis/flag-icons](https://github.com/lipis/flag-icons), pinned revision `086f7e97d657358203916dbe84f61c2bccaa81eb`, [MIT license](https://github.com/lipis/flag-icons/blob/086f7e97d657358203916dbe84f61c2bccaa81eb/LICENSE). Immutable originals and license are archived under `sources/missions/muslim-world/flag-icons-086f7e97d657358203916dbe84f61c2bccaa81eb/`. The 53 unmodified 4:3 SVGs are renamed to atlas country codes in `public/assets/muslim-world/flags/`, with the license. `content/missions/flag-manifest.json` records every source URL, byte count and SHA-256, plus license hash `8f1195d55a2fd315a07d812328470ca9ba2abb78c8d317ff19619d5125e00cea`. Builder: `scripts/build-muslim-world-flags.py`. Mayotte uses France's tricolour; flags do not determine disputed territorial status.

Complete group tables: 53 lazy country JSON derivatives under `public/assets/muslim-world/people-groups/`, built from the previously archived IMB snapshot `sources/missions/muslim-world/2026-10-09/imb-country-input.json`, SHA-256 `90cc30b356e1515878bd8136eecb6bea87eea2b94ba477432490598388d1833f`, under CC BY-NC 4.0. Every active group in the selected countries is retained with unchanged name, language, religion, population and the published EngagementProgress category, ordered by population. This includes non-Muslim groups. `content/missions/people-group-manifest.json` records the original input hash and per-country derivative hashes, sizes and counts. Only the selected country table is requested when its tab opens; source attribution remains visible. Builder: `scripts/build-muslim-world.py`. No immutable originals were modified.


## Bible Project authored learning materials

Owner-provided PDF export, Moses: Three forties, an eight-session Bible Project site-authored workbook with KJV quotations. Original title, source statements and study questions are retained for private local indexing; counted as learning material, not an acquired book. No outside author or licence is invented. [Local-download manifest](content/library/reports/local-downloads-20261010/acquisition-manifest.json).

## Quran JSON by Risan: Pickthall comparison text

[Official dataset](https://quran-json.risanb.com/) and [held English edition channel](https://quran-json.risanb.com/translations/en-pickthall/quran.json). Marmaduke Pickthall, The Meaning of the Glorious Koran (1930); the held translation index identifies this translation as public domain. Dataset packaging is CC BY-SA 4.0; upstream licence is retained in public/basis/QURAN-DATA-LICENSE.txt. The website indexes the held text by chapter and verse without rewriting it, credits Risan, and labels it as a comparison source, not a Christian teaching authority. [Reading-asset manifest](content/teachers/reading-assets-manifest.json) records the derivative hash, format, language and attribution. No other translations are implied to have the same rights.

## Debate transcripts and YouTube recordings — 2026-10-11

Nine debate pages link to external transcripts and matching YouTube recordings. Six new source documents cover Lennox–Dawkins, Bahnsen–Stein, Craig–Ehrman, Craig–Krauss, Craig–Grayling and Lennox–Shermer. Transcript publishers: The Singju Post, Justin Holcomb's hosted PDF, Reasonable Faith and bethinking.org. Uploader names, runtimes, source URLs and coverage notes are in [the media manifest](docs/debate-media-2026-10-11.json).

Rights: no redistribution licence assumed; external linking and site-authored summaries only. No complete external transcript body, audio or video is copied into public assets. Checksum of the authored metadata manifest: SHA-256 `07b3a349d38bccd832a9ab9571ed6717a104e1b8e3213329e93d9cedc41b27e9`; no source-body checksum is claimed. A nine-minute Concept of God excerpt was rejected in favour of the 91-minute recording. Metadata verification does not certify recording completeness or transcript accuracy.

## Manuscripts mock-up: five more open sources — registered 18 October 2026 (local preview only; nothing published)

The Manuscripts mock-up ([design/manuscripts-directions/](design/manuscripts-directions/)) is built by
[build-data.py](design/manuscripts-directions/build-data.py) from the open catalogue corpus
[Research/Manuscripts/](../Research/Manuscripts/). On 18 October 2026 the owner approved five more open sources for that
corpus; they are listed here because the mock-up now reads them. **Nothing here has been deployed.** Every downloaded file
keeps its URL, size and SHA-256 in the corpus ([MANIFEST.md](../Research/Manuscripts/MANIFEST.md),
[manifest.json](../Research/Manuscripts/manifest.json), `checksums/<source>.sha256`). The "checksum" column is a SHA-256
over that source's sorted checksum lines, so a whole source can be re-verified in one value; the main file's own hash
follows it. The corpus's all-rights-reserved CSNTM file is never read by the mock-up.

| Source | What was taken | Licence and credit | Files / bytes | Checksum | Planned use |
|---|---|---|---|---|---|
| [English Wikipedia, "List of manuscripts from Qumran Cave 1" to "Cave 11"](https://en.wikipedia.org/wiki/List_of_manuscripts_from_Qumran_Cave_1), retrieved 2026-10-18 | The eleven pages' wikitext through the MediaWiki API with revision ids; the Date/script cell of 415 table rows, matched to the ETCBC scrolls by siglum (370 matched, 89%) | **CC BY-SA 4.0 — credit and share-alike.** Credit: *English Wikipedia contributors*; page title and revision id on every record | 13 / 426,928 | `a1475fb06ce30d1d` | A scroll's date where nothing better exists: the period of its script (Herodian, Hasmonean...) read as a span of years, the source's own words shown beside it |
| [English Wikipedia, "Carbon dating the Dead Sea Scrolls"](https://en.wikipedia.org/wiki/Carbon_dating_the_Dead_Sea_Scrolls), retrieved 2026-10-18 | The table of 24 radiocarbon samples (1991 Zurich and 1994–95 Tucson), 2-sigma calibrated ranges; 17 scrolls matched | **CC BY-SA 4.0 — credit and share-alike.** Credit: *English Wikipedia contributors*, revision id recorded | 3 / 22,185 | `3b8017501735a15b` · page `94a3e2804f783108` | Radiocarbon dates for the scrolls tested in the 1990s |
| [Popović et al. 2025, "Dating ancient manuscripts using radiocarbon and AI-based writing style analysis", PLOS ONE 20(6): e0323185](https://doi.org/10.1371/journal.pone.0323185), retrieved 2026-10-18 | The article XML (for its licence statement) and two appendices: S12 (26 radiocarbon samples with 2-sigma ranges and the published palaeographic estimates) and S7 Table S11 (the Enoch AI estimate and the palaeographers' range for 135 manuscripts); 149 of 156 sigla matched. The Zenodo data files were **not** taken: their in-file notice reserves all rights | **CC BY 4.0 — credit.** Credit: *Popović M., Dhali M.A., Schomaker L., van der Plicht J., Lund Rasmussen K., La Nasa J., Degano I., Colombini M.P., Tigchelaar E. (2025), PLOS ONE e0323185* | 5 / 5,053,250 | `c938b7a32c759eb6` · S7 `a4e49f7fb1c78915` · S12 `27d4cc5b6b2439b9` | Radiocarbon, palaeographic and AI dates for the scrolls, each kept as its own claim; the page shows one, chosen by a stated rule (radiocarbon, then palaeography, then AI, then Wikipedia's period), and says which and from how many |
| [Wikidata](https://query.wikidata.org/) (and English Wikipedia articles where a new item has one), retrieved 2026-10-18 | 721 more biblical manuscripts by language: Latin 354, Hebrew 228, Church Slavonic 69, Armenian 57, Arabic 19, Georgian 10, Samaritan 3, Gothic 1 (already held), found by language and a stated keep/exclude rule; commentaries, Mishneh Torah, liturgy, Qur'ans and other non-biblical works excluded, each exclusion recorded with its reason. 49 more Wikipedia articles read | Wikidata **CC0 1.0**; Wikipedia details **CC BY-SA 4.0**, credited per record | 224 / 19,706,032 (all Wikidata responses held, old and new) | `967ce428c66dad7b` | New lanes and kinds: Arabic, Church Slavonic, Samaritan; more Hebrew, Latin, Armenian and Georgian copies |
| [Syriaca.org manuscripts, github.com/srophe/manuscripts](https://github.com/srophe/manuscripts/tree/master-2016), branch master-2016 at commit `7d2c65bae449`, retrieved 2026-10-18 | One zip of the branch, read without unpacking; 438 distinct records after removing the repository's duplicate copies; 194 kept as biblical (Bible books, Gospels, Epistles, Psalms, lectionaries of Scripture; commentaries, homilies and liturgies excluded). Mostly the British Library's Syriac manuscripts after Wright's catalogue | **CC BY 3.0 — credit.** Credit: *Syriaca.org: The Syriac Reference Portal (ed. David A. Michelson et al.), after William Wright's Catalogue of the Syriac Manuscripts in the British Museum* | 3 / 5,637,478 | `b768ef08018b9d2b` · zip `95f540090edc5bc4` | The Syriac lane and catalogue: date, holder, shelfmark and books for each manuscript |

**The scrolls' dates are claims, not one value.** The corpus keeps every claim on the scroll with its source and method;
the mock-up shows the chosen one and credits its source in the record sheet. 439 of the 955 scroll manuscripts now have
a date; most are script-period spans rather than measurements, and the record says so.

## Manuscripts page — registered 18 October 2026 (local preview only; nothing published)

The page [/study/manuscripts](src/pages/study/manuscripts/) is built from the open catalogue corpus
[Research/Manuscripts/](../Research/Manuscripts/) by [scripts/build-manuscripts.py](scripts/build-manuscripts.py) (`bun run manuscripts`),
with the record rules of the owner-approved mock-up ([design/manuscripts-directions/](design/manuscripts-directions/)), into
`data/manuscripts/collection.json` (git-ignored) and the 29 pictures under
[public/images/manuscripts/](public/images/manuscripts/) (committed, with a per-picture
[manifest.json](public/images/manuscripts/manifest.json): licence, credit, Commons page and the SHA-256 of the original). The
corpus's all-rights-reserved CSNTM file is never read. The five sources registered in the block above (Wikipedia's Qumran
lists and radiocarbon table, Popović et al. 2025, the 2026-10-18 Wikidata additions and Syriaca.org) are read the same way.
Every downloaded file keeps its URL, size and SHA-256 in the corpus ([MANIFEST.md](../Research/Manuscripts/MANIFEST.md)).
**Nothing here has been deployed.**

| Source | What the page reads | Licence and credit | Bytes | SHA-256 (prefix) |
|---|---|---|---|---|
| [Wikidata](https://www.wikidata.org/), via the corpus's `normalized/manuscripts/wikidata.json` | Catalogue records: siglum, date, material, contents as the catalogue words them, holder and shelfmark | **CC0 1.0** | 12,107,557 | `7c4218edfbaa9a83` |
| [English Wikipedia](https://en.wikipedia.org/), carried in the same file | Dates, materials and contents for the records that have an article; each record links its article by revision | **CC BY-SA 4.0 — credit and share-alike.** Credit: *English Wikipedia contributors*, linked per record | (in the above) | — |
| [ETCBC Dead Sea Scrolls](https://github.com/ETCBC/dss), via `normalized/manuscripts/etcbc-dss.json` | 954 Judaean Desert manuscripts: siglum, find site, books, fragments and lines | **CC BY-NC 4.0 — non-commercial.** Credit: *transcriptions by Martin G. Abegg, Jr., James E. Bowley and Edward M. Cook; Text-Fabric conversion by Jarod Jacobs, Martijn Naaijer and Dirk Roorda* | 3,585,139 | `63888ac10178bc8e` |
| [Syriaca.org](https://syriaca.org/), via `normalized/manuscripts/syriaca.json` | 194 Syriac biblical manuscripts | **CC BY 3.0.** Credit as in the block above | 625,118 | `0627cf1c31bd1b46` |
| The corpus's pinned identities, `tools/wikidata-pinned.json` | The tradition and, for five witnesses, the date of named non-Greek witnesses whose records lack them; each such date is marked "from the note" | The corpus's own research, from Wikidata (CC0) | 20,371 | `4f02b305fa23c2cd` |
| [Wikimedia Commons](https://commons.wikimedia.org/), via `raw/commons/_harvest.json` and `images/` | 29 pictures, resized to 560 px; 28 public domain, 1 CC BY 4.0 (Codex Argenteus, Magnus Hjalmarsson) | **Per picture**, shown under each picture with its author and Commons page | 25,188 (index) | `c3440f929492e7a8` |
| [Natural Earth](https://www.naturalearthdata.com/) 1:50m land, via the `world-atlas` 2.0.2 package already in `node_modules` | The land outline of the "Where are they now?" map, cut to the American east coast, Europe and the Near East | **Public domain** ([terms](https://www.naturalearthdata.com/about/terms-of-use/)); credit Natural Earth | 545,534 | `619477ff690c0868` |

**Editorial, and labelled as such on the page:** when each New Testament book was written (wide approximate ranges) and
the city and coordinates of each holder, both in [scripts/manuscripts/ms_tables.py](scripts/manuscripts/ms_tables.py). The
coverage percentages compare against the approximate Kurzgefasste Liste totals given in the corpus MANIFEST.

## Faith in daily life mock-up (design/faith-in-daily-life-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible |
| John Calvin, *Commentary on Galatians and Ephesians*, trans. William Pringle | Short quotations on Ephesians 5:21-22 and 6:5. Read: comments on Ephesians 5:21-25 and 6:5 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-41/` | Public domain | https://ccel.org/ccel/calvin/calcom41.html |
| John Calvin, *Commentary on Romans*, trans. John Owen | One short quotation on Romans 13. Read: comments on Romans 13:1-7 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-38/` | Public domain | https://ccel.org/ccel/calvin/calcom38.html |
| John Gill, *A Body of Practical Divinity*, Book IV, chapters 1 and 4 | Short quotations on husband and wife and on magistrates. Read: those passages, not the whole book. Held at `sources/library/source-ccel/asset-l11-gill-practical-xml/` | Public domain | https://ccel.org/ccel/gill/practical.html |
| *The Baptist Faith and Message 2000*, Articles 13, 17, 18 | Four short phrases, with a link. Consulted 2026-10-30; not held | © Southern Baptist Convention; no permission to reproduce is stated, so short phrases only | https://bfm.sbc.net/bfm2000/ |
| Southern Baptist Convention, *Resolution on Racial Reconciliation*, Atlanta, 1995 | Two short phrases, with a link. Consulted 2026-10-30; not held | Short quotation with credit | https://www.sbc.net/resource-library/resolutions/resolution-on-racial-reconciliation-on-the-150th-anniversary-of-the-southern-baptist-convention/ |

## Faith under pressure mock-up (design/faith-under-pressure-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible |
| John Calvin, *Commentaries on the Catholic Epistles*, trans. John Owen | Short quotations. Read: parts of his comments on James 1:2, James 1:12-15 and 1 Peter 5:7 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-45/` | Public domain | https://ccel.org/ccel/calvin/calcom45.html |
| John Calvin, *Commentary on Corinthians*, vol. 1, trans. John Pringle | Short quotations. Read: parts of his comments on 1 Corinthians 10:8 and 10:13 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-39/` | Public domain | https://ccel.org/ccel/calvin/calcom39.html |
| John Calvin, *Commentary on Corinthians*, vol. 2, trans. John Pringle | One short quotation. Read: his comment on 2 Corinthians 1:8 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-40/` | Public domain | https://ccel.org/ccel/calvin/calcom40.html |
| John Calvin, *Commentaries on Philippians, Colossians and Thessalonians*, trans. John Pringle | Short quotations. Read: parts of his comments on Philippians 4:10-14 and 1 Thessalonians 4:13-17 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-42/` | Public domain | https://ccel.org/ccel/calvin/calcom42.html |
| Alexander Maclaren, *Expositions of Holy Scripture*, on Philippians 4:10-14 | One short quotation. Read: parts of this exposition only. Held at `sources/library/source-ccel/asset-sermons-maclaren-expositions-iicor-tim/` | Public domain | https://ccel.org/ccel/maclaren |
| *The Baptist Faith and Message 2000*, Articles 1, 5, 10, 13 | Three short phrases, with a link. Consulted 2026-10-30 through a tool that returned extracts, and in the site's doctrinal foundation file. One phrase, from Article 10, is not held | © Southern Baptist Convention; no permission to reproduce is stated, so short phrases only | https://bfm.sbc.net/bfm2000/ |
| W. A. Criswell, sermon "Am I Ready for the Rapture?", 1983 | Reported in this site's words, **not quoted**. Read: the opening and the start of his first two reasons, not the whole sermon | Rights restricted; no quotation | https://wacriswell.com/sermons/1983/am-i-ready-for-the-rapture/ |
| John Piper, "Definitions and Observations Concerning the Second Coming of Christ" | Reported in this site's words, **not quoted**. Read: the opening, the definitions and his first three arguments for this view, not the whole paper | Rights restricted; no quotation | https://www.desiringgod.org/articles/definitions-and-observations-concerning-the-second-coming-of-christ |

## Covenants and promises mock-up (design/covenants-and-promises-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible |
| John Calvin, *Commentaries on Genesis*, vol. 1, trans. John King | One short quotation. Read: his comment on Genesis 15:17 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-01/` | Public domain | https://ccel.org/ccel/calvin/calcom01.html |
| John Calvin, *Commentaries on Jeremiah*, trans. John Owen | One short quotation. Read: parts of his comments on Jeremiah 31:31-32 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-20/` | Public domain | https://ccel.org/ccel/calvin/calcom20.html |
| John Calvin, *Commentary on Romans*, trans. John Owen | One short quotation. Read: his comment on Romans 11:26 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-38/` | Public domain | https://ccel.org/ccel/calvin/calcom38.html |
| John Calvin, *Commentary on Galatians and Ephesians*, trans. William Pringle | Short quotations. Read: his comment on Galatians 3:16 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-41/` | Public domain | https://ccel.org/ccel/calvin/calcom41.html |
| John Calvin, *Commentary on Hebrews*, trans. John Owen | Short quotations. Read: part of his comment on Hebrews 1:5 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-44/` | Public domain | https://ccel.org/ccel/calvin/calcom44.html |
| Alexander Maclaren, *Expositions of Holy Scripture*, on Genesis 15 | One short quotation. Read: one paragraph on the smoking furnace only. Held at `sources/library/source-ccel/asset-sermons-maclaren-expositions-gen-num/` | Public domain | https://ccel.org/ccel/maclaren |
| Second London Baptist Confession (1677/1689), 7.3 | Two short quotations. Read: this paragraph, with chapter 29, from the site's creeds collection (`data/creeds/doc/`) | Public domain | /study/creeds/1689-london-baptist-confession-1677 |
| Westminster Confession of Faith (1647), 7.6 and 28.4 | Short quotations, labelled as another tradition. Read: 7.5, 7.6 and 28.4 with its proof-texts, from the site's creeds collection | Public domain | /study/creeds/westminster-confession-of-faith-1647 |
| *The Baptist Faith and Message 2000*, Articles 1, 4, 6, 7 | Five short phrases, with a link. Consulted 2026-10-30 through a tool that returned extracts, and in the site's doctrinal foundation file. Three phrases, from Articles 1, 6 and 7, are not held | © Southern Baptist Convention; no permission to reproduce is stated, so short phrases only | https://bfm.sbc.net/bfm2000/ |
| Daniel Scheiderer, "Progressive Covenantalism and the '1689'", Baptist Dogmatics, 2023 | Reported in this site's words, **not quoted**. Read: the whole article; a critic's account of progressive covenantalism | Copyright retained; no quotation | https://www.baptistdogmatics.com/articles/progressive-covenantalism-and-the-1689 |
| Rexford Semrad, "Covenant Theology, the 2LBC & CBTS", 2020 | Reported in this site's words, **not quoted**. Read: most of the article | Copyright retained; no quotation | https://content.cbtseminary.org/covenant-theology-the-2lbc-cbts/ |
| W. A. Criswell, sermons "The Shining Saints of God" (1972), "Paul to the Church at Rome" (1992), "The Final Day of Judgment" (1978) | Reported in this site's words, **not quoted**. Read: only the passages on Romans 11 and the dispensations, not the whole sermons | Rights restricted; no quotation | https://wacriswell.com/sermons/1972/the-shining-saints-of-god/ |
| Stephen Wellum, "What is Progressive Covenantalism? Part 1", Christ Over All, 2023 | Reported in this site's words, **not quoted**. Consulted through a tool that returned a summary, not read in full; check against the original | Copyright retained; no quotation | https://christoverall.com/article/longform/what-is-progressive-covenantalism-part-1/ |

## The hope to come mock-up (design/the-hope-to-come-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible |
| John Calvin, *Commentary on 2 Peter*, trans. John Owen | One short quotation. Read: part of his comment on 2 Peter 3:9 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-45/` | Public domain | https://ccel.org/ccel/calvin/calcom45.html |
| James P. Boyce, *Abstract of Systematic Theology* (1887), chapters 40 and 42 | Short quotations. Read: chapter 40 on Revelation 20 and part of chapter 42. Held at `sources/library/bulk/ccel/boyce_theology.xml` | Public domain | https://ccel.org/ccel/boyce/theology.html |
| The Abstract of Principles (1858), article 20 | One short quotation. Read: this article only, from the site's creeds collection (`data/creeds/doc/`) | Public domain | /study/creeds/abstract-of-principles-1858 |
| *The Baptist Faith and Message 2000*, Articles 4 and 10 | Six short phrases, with a link. Consulted 2026-10-30 through a tool that returned extracts, and in the site's doctrinal foundation file. Four are not checked by script | Copyright Southern Baptist Convention; short phrases only, with a link | https://bfm.sbc.net/bfm2000/ |
| W. A. Criswell, sermons "The Glory of the Premillennial Faith" (1987), "Understanding Prophecy", "Watchman, What of the Night?" | Reported in this site's words, **not quoted**. Read: the opening of the first, one passage each of the others | Rights restricted; no quotation | https://wacriswell.com/sermons/1987/the-glory-of-the-premillennial-faith/ |
| John Piper, "Definitions and Observations Concerning the Second Coming of Christ" (1987), "How to Live Wisely in the End Times", Desiring God | Reported in this site's words, **not quoted**. Read: the definitions and first two arguments of the first, one passage of the second | Rights kept by the publisher; no quotation | https://www.desiringgod.org/articles/definitions-and-observations-concerning-the-second-coming-of-christ |
| Daniel L. Akin, "The Millennial Kingdom of Jesus Christ", sermon manuscript on Revelation 20:1–10 | Reported in this site's words, **not quoted**. Read: the table of views and first section. He holds a return before the thousand years, so his account of the others is a critic's | Rights kept by the author; no quotation | https://www.danielakin.com/wp-content/uploads/2016/03/Revelation-20.1-10-The-Millennial-Kingdom-of-Jesus-Christ-manuscript-mjh.pdf |
| Sam Waldron, "Questions Asked at an Eschatology Conference: Part 3", 2026 | Reported in this site's words, **not quoted**. Consulted through a tool that returned a summary, one article of a series, not read in full; check against the original | Copyright retained; no quotation | https://content.cbtseminary.org/questions-asked-at-an-eschatology-conference-part-3-sam-waldron/ |
| Clark H. Pinnock, "The Destruction of the Finally Impenitent", *Criswell Theological Review* 4.2 (1990) | Reported in this site's words, **not quoted**, labelled as not this site's view. Read: two passages of a reprint, not the whole article | Rights kept; no quotation | https://www.onthewing.org/user/Esc_Annihilationism%20-%20Pinnock.pdf |

## The shape of Scripture mock-up (design/the-shape-of-scripture-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible |
| Alexander Maclaren, *Expositions of Holy Scripture*, on Exodus 20 | One short quotation. Read: the opening of his exposition of the commandments only. Held at `sources/library/source-ccel/asset-sermons-maclaren-expositions-gen-num/` | Public domain | https://ccel.org/ccel/maclaren |
| John Calvin, *Commentary on the Psalms*, vol. 1, trans. James Anderson | One short quotation. Read: his comment on Psalm 13:1 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-08/` | Public domain | https://ccel.org/ccel/calvin/calcom08.html |
| John Calvin, *Commentary on Isaiah*, vol. 1, trans. William Pringle | One short quotation. Read: his comments on Isaiah 1:16 and 1:18, in part. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-13/` | Public domain | https://ccel.org/ccel/calvin/calcom13.html |
| Matthew Henry, *Commentary on the Whole Bible*, on Revelation 22 | Two short quotations. Read: his comment on the tree of life only. Held at `sources/library/bulk/ccel/henry_mhc6.xml` | Public domain | https://ccel.org/ccel/henry/mhc6.html |
| Jamieson, Fausset and Brown, *Commentary Critical and Explanatory* | Short quotations and one summary. Read: the introduction to Job in part, and the notes on Job 42:7, Proverbs 26:4–5 and Luke 24:45 only. Held at `sources/library/bulk/ccel/jamieson_jfb.xml` | Public domain | https://ccel.org/ccel/jamieson/jfb.html |
| Second London Baptist Confession (1677/1689), 19.3–5 | Short quotations in its own spelling. Read: these three paragraphs, from the site's creeds collection (`data/creeds/doc/`) | Public domain | /study/creeds/1689-london-baptist-confession-1677 |
| *The Baptist Faith and Message 2000*, Articles 1 and 4 | Three short phrases, with a link. Consulted 2026-10-30 through a web tool that returns extracts, and in the site's doctrinal foundation file. One, from Article 1, is not checked by script | Copyright Southern Baptist Convention; short phrases only | https://bfm.sbc.net/bfm2000/ |
| This site's research record, How the canon took shape | The sentence on how the Hebrew Bible is arranged. That record gives its own sources | This site's own | /study/how-the-canon-took-shape |

## Humanity, sin and renewal mock-up (design/humanity-sin-and-renewal-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, Articles 3, 4 and 15 | Short phrases, with a link. Compared 2026-10-30 through a web tool that returns extracts, and in the site's doctrinal foundation file. The Article 3 phrases are not in that file, so they are not checked by script | Southern Baptist Convention. Short quotation with a link | https://bfm.sbc.net/bfm2000/ |
| James P. Boyce, *Abstract of Systematic Theology* | Short quotations. Read: his chapters on the image of God and on the imputation of Adam's sin, in part. Held at `sources/library/bulk/ccel/boyce_theology.xml` | Public domain | https://www.ccel.org/ccel/boyce/theology.html |
| Second London Baptist Confession (1677/1689), 6.3 | One short quotation in its own spelling. Read: that paragraph, from the site's creeds collection (`data/creeds/doc/`) | Public domain | /study/creeds/1689-london-baptist-confession-1677 |
| Abstract of Principles (1858) | Two short quotations. Read: the article on the fall of man, from the site's creeds collection | Public domain | /study/creeds/abstract-of-principles-1858 |
| A Statement of the Traditional Southern Baptist Understanding of God's Plan of Salvation (2012), Article 2 | Told in this site's words, not quoted. Seen only as an extract returned by a search tool, and the page says so | Rights held by its authors. **Not quoted** | No link used |
| John Calvin, *Commentary on Genesis*, vol. 1, trans. John King | Short quotations. Read: his comments on Genesis 1:26 and 9:6 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-01/` | Public domain | https://www.ccel.org/ccel/calvin/calcom01.html |
| Matthew Henry, *Commentary on the Whole Bible*, on Genesis 3 | One short quotation. Read: his comment on Genesis 3:15 only. Held at `sources/library/bulk/ccel/henry_mhc1.xml` | Public domain | https://www.ccel.org/ccel/henry/mhc1.html |
| Westminster Confession of Faith (1647), 6.3 | One short quotation, labelled as Presbyterian. Read: that paragraph, from the site's creeds collection | Public domain | /study/creeds/westminster-confession-of-faith-1647 |
| Council of Trent, Decree on Original Sin (1546) | One short quotation, labelled as Roman Catholic. Read: that decree, from the site's creeds collection | Public domain | /study/creeds/council-of-trent-canons-and-decrees-1563 |
| Longer Catechism of the Orthodox Church (1839), question 168 | Two short quotations, labelled as Orthodox. Read: that question, from the site's creeds collection | Public domain | /study/creeds/longer-catechism-of-the-orthodox-church-1839 |

## Prophets in their times mock-up (design/prophets-in-their-times-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, Articles 1 and 6 | Two short phrases, with a link. Compared 2026-10-30 through a web tool that returns extracts. Neither is in a file the build can read, so they are **not checked by script** and should be compared by eye before release | Short quotation with a link, as on the earlier mock-ups | https://bfm.sbc.net/bfm2000/ |
| John Calvin, *Commentary on Hosea*, trans. John Owen | Short quotations. Read: his comments on Hosea 1:2 and 1:3 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-26/` | Public domain | https://www.ccel.org/ccel/calvin/calcom26.html |
| John Calvin, *Commentary on Joel*, trans. John Owen | Short quotations. Read: his preface to Joel only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-27/` | Public domain | https://www.ccel.org/ccel/calvin/calcom27.html |
| John Calvin, *Commentary on Zechariah*, trans. John Owen | One short quotation. Read: his comment on Zechariah 6:12 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-30/` | Public domain | https://www.ccel.org/ccel/calvin/calcom30.html |
| A. R. Fausset, in Jamieson, Fausset and Brown, *Commentary Critical and Explanatory* | Short quotations. Read: his note on Hosea 1:2 and the opening of his introduction to Joel. His introduction to Malachi was read for one note in this site's words. Hengstenberg and Henderson appear only as he reports them, and the page says so. Held at `sources/library/bulk/ccel/jamieson_jfb.xml` | Public domain | https://www.ccel.org/ccel/jamieson/jfb.html |
| This site's prophets timeline | The count of 64 prophet records, and links to person pages. Its reigns were not used, and were not audited here | The site's own | /study/prophets |

## Bearing witness mock-up (design/bearing-witness-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, Articles 4, 5, 11 and 17 | Short phrases, with a link. Those from Articles 4 and 17 are in the site's doctrinal foundation file and checked by script. Three, from Articles 5 and 11, are in no file the build can read, so they are **not checked by script**; compared 2026-10-30 through a web tool that returns extracts, and should be compared by eye before release | Short quotation with a link, as on the earlier mock-ups | https://bfm.sbc.net/bfm2000/ |
| Abstract of Principles (1858), article 5 | One short quotation. Read: that article. From the site's creeds collection, `data/creeds/doc/abstract-of-principles-1858.b1.json` | Public domain by age | /study/creeds/abstract-of-principles-1858 |
| New Hampshire Baptist Confession (1833), on election | One short quotation. Read: that article. From the site's creeds collection, `data/creeds/doc/new-hampshire-baptist-confession-1833.b1.json` | Public domain by age | /study/creeds/new-hampshire-baptist-confession-1833 |
| *A Statement of the Traditional Southern Baptist Understanding of God's Plan of Salvation* (2012), Articles 5, 6 and 10 | Told in this site's words, not quoted. Seen only in a reprint through a web tool returning extracts. Its full text and its critics were not read. **Compare against the original before release** | Its authors hold the rights; nothing is reproduced | None on the page; no original confirmed |
| John Calvin, *Commentaries on the Catholic Epistles*, trans. John Owen | Short quotations. Read: his comments on 1 Peter 2:12 and 3:15–16 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-45/` | Public domain | https://www.ccel.org/ccel/calvin/calcom45.html |
| John Calvin, *Commentary on Philippians, Colossians and Thessalonians*, trans. John Pringle | Short quotations. Read: his comments on Philippians 1:15–18, Colossians 4:3 and 4:6 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-42/` | Public domain | https://www.ccel.org/ccel/calvin/calcom42.html |
| John Calvin, *Commentary on Timothy, Titus and Philemon*, trans. William Pringle | Short quotations. Read: his comment on 2 Timothy 2:25 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-43/` | Public domain | https://www.ccel.org/ccel/calvin/calcom43.html |
| Jamieson, Fausset and Brown, *Commentary Critical and Explanatory* | Short quotations. Read: the notes on Colossians 4:3 and 4:6, 1 Peter 2:12 and 3:15, and Revelation 3:8 only. Held at `sources/library/bulk/ccel/jamieson_jfb.xml` | Public domain | https://www.ccel.org/ccel/jamieson/jfb.html |

## A new creation mock-up (design/a-new-creation-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, Articles 4, 5 and 7 | Short phrases, with a link. Those in the site's doctrinal foundation file are checked by script. Eight, from Articles 4, 5 and 7, are in no file the build can read, so they are **not checked by script**; compared 2026-10-30 through a web tool that returns extracts, and should be compared by eye before release | Short quotation with a link, as on the earlier mock-ups | https://bfm.sbc.net/bfm2000/ |
| Second London Baptist Confession (1677), chapter 13 paragraph 2 and chapter 29 paragraph 1 | Short quotations. Read: those paragraphs. From the site's creeds collection, `data/creeds/doc/1689-london-baptist-confession-1677.b1.json` | Public domain by age | /study/creeds/1689-london-baptist-confession-1677 |
| Methodist Articles of Religion (1784), article 12 | One short quotation, shown as their teaching. Read: that article. From the site's creeds collection, `data/creeds/doc/methodist-articles-of-religion-1784.b1.json` | Public domain by age | /study/creeds/methodist-articles-of-religion-1784 |
| Luther's Small Catechism (1529), on baptism | One short quotation, shown as their teaching. Read: that part. From the site's creeds collection, `data/creeds/doc/luthers-small-catechism-1529.b1.json` | Public domain by age | /study/creeds/luthers-small-catechism-1529 |
| James P. Boyce, *Abstract of Systematic Theology* | Short quotations. Read: the passage on progressive sanctification only. Held at `sources/library/bulk/ccel/boyce_theology.xml` | Public domain | https://www.ccel.org/ccel/boyce/theology.html |
| John Calvin, *Commentary on Corinthians*, volume 2, trans. John Pringle | Short quotations. Read: his comment on 2 Corinthians 5:17 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-40/` | Public domain | https://www.ccel.org/ccel/calvin/calcom40.html |
| John Calvin, *Commentary on Romans*, trans. John Owen | Short quotations. Read: his comments on Romans 7:14–15 and 12:1 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-38/` | Public domain | https://www.ccel.org/ccel/calvin/calcom38.html |
| John Calvin, *Commentary on Galatians and Ephesians*, trans. William Pringle | Short quotations. Read: his comments on Galatians 5:21 and Ephesians 4:26 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-41/` | Public domain | https://www.ccel.org/ccel/calvin/calcom41.html |
| Jamieson, Fausset and Brown, *Commentary Critical and Explanatory* | Short quotations. Read: the notes on 2 Corinthians 5:17 and Ephesians 4:26 only. Held at `sources/library/bulk/ccel/jamieson_jfb.xml` | Public domain | https://www.ccel.org/ccel/jamieson/jfb.html |
| John Wesley, *Explanatory Notes upon the New Testament* | One short quotation. Read: his note on Romans 7:14 only. Held at `sources/library/bulk/ccel/wesley_notes.xml` | Public domain | https://www.ccel.org/ccel/wesley/notes.html |

## Prayer in the letters mock-up (design/prayer-in-the-letters-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, Articles 2, 4, 5 and 17 | Short phrases, with a link. Those in the site's doctrinal foundation file are checked by script. Five, from Articles 2, 4, 5 and 17, are in no file the build can read, so they are **not checked by script**: compared on 2026-10-30 through a web tool that returns extracts; compare by eye before release | Quoted briefly, with the link | https://bfm.sbc.net/bfm2000/ |
| Second London Baptist Confession (1677), chapter 22 paragraph 2 | One short quotation. Read: that paragraph. From the site's creeds collection, `data/creeds/doc/1689-london-baptist-confession-1677.b1.json` | Public domain by age | /study/creeds/1689-london-baptist-confession-1677 |
| Council of Trent, decree on the invocation, veneration and relics of saints | Short quotations, shown as Catholic teaching. Read: that decree's opening. From the site's creeds collection, `data/creeds/doc/council-of-trent-canons-and-decrees-1563.b2.json` | Public domain by age | /study/creeds/council-of-trent-canons-and-decrees-1563 |
| *A Statement of the Traditional Southern Baptist Understanding of God's Plan of Salvation* (2012) | Told in the site's words, **not quoted**. Not read for this page: the wording follows what the Bearing witness mock-up recorded from a reprint seen through a web tool. A further attempt to reach it on 2026-10-30 returned not found | Rights with its authors; no text reproduced | none |
| James P. Boyce, *Abstract of Systematic Theology* | One short quotation. Read: the passage on the sincerity of the outward call only. Held at `sources/library/bulk/ccel/boyce_theology.xml` | Public domain | https://www.ccel.org/ccel/boyce/theology.html |
| John Calvin, *Commentary on Galatians and Ephesians*, trans. William Pringle | Short quotations. Read: his comments on Ephesians 1:17 and 3:20 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-41/` | Public domain | https://www.ccel.org/ccel/calvin/calcom41.html |
| John Calvin, *Commentary on Timothy, Titus and Philemon*, trans. William Pringle | Short quotations. Read: his comments on 1 Timothy 2:2–5 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-43/` | Public domain | https://www.ccel.org/ccel/calvin/calcom43.html |
| John Calvin, *Commentary on Corinthians*, volume 2, trans. John Pringle | Short quotations. Read: his comment on 2 Corinthians 12:8 only. Held at `sources/library/source-ccel/asset-ready-text-edition-l06-calvin-40/` | Public domain | https://www.ccel.org/ccel/calvin/calcom40.html |
| Albert Barnes, *Notes on the New Testament* | One short quotation. Read: his note on Ephesians 1:17 only. Held at `sources/library/bulk/ccel/barnes_ntnotes.xml` | Public domain | held in the site's library |
| Jamieson, Fausset and Brown, *Commentary Critical and Explanatory* | One short quotation and one pairing. Read: the notes on Ephesians 1:17 and 1 Thessalonians 3:13 only. Held at `sources/library/bulk/ccel/jamieson_jfb.xml` | Public domain | https://www.ccel.org/ccel/jamieson/jfb.html |
| John Wesley, *Explanatory Notes upon the New Testament* | One short quotation. Read: his note on 1 Timothy 2:4 only. Held at `sources/library/bulk/ccel/wesley_notes.xml` | Public domain | https://www.ccel.org/ccel/wesley/notes.html |

## The church and its calling mock-up (design/the-church-and-its-calling-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, as amended 2023, Articles 4, 6, 7 and 11 | Ten short phrases, with a link. Compared by script on 2026-10-30 against the printable PDF linked from the confession's page (sha256 92eb2d8868db03271a40d1575eb50b0313c81d56c882daad5fbced5ba0cc3ab0): all ten match. The PDF was not kept or hosted, so the build does not repeat the compare | Rights with the Southern Baptist Convention. Quoted briefly, with the link; **no text hosted** | https://bfm.sbc.net/bfm2000/ |
| New Hampshire Baptist Confession (1833) | One short quotation, on baptism. Read: that article. From the site's creeds collection, `data/creeds/doc/new-hampshire-baptist-confession-1833.b1.json` | Public domain by age | /study/creeds/new-hampshire-baptist-confession-1833 |
| Second London Baptist Confession (1677), chapter 26 | Two short quotations. Read: those paragraphs. From the site's creeds collection, `data/creeds/doc/1689-london-baptist-confession-1677.b1.json` | Public domain by age | /study/creeds/1689-london-baptist-confession-1677 |
| Westminster Confession of Faith (1647), chapters 28, 29 and 31 | Short quotations, shown as Presbyterian and Reformed teaching. Read: those paragraphs. From the site's creeds collection, `data/creeds/doc/westminster-confession-of-faith-1647.b1.json` and `.b2.json` | Public domain by age | /study/creeds/westminster-confession-of-faith-1647 |
| Council of Trent, on the Eucharist | One short quotation, shown as Catholic teaching. Read: that paragraph. From the site's creeds collection, `data/creeds/doc/council-of-trent-canons-and-decrees-1563.b1.json` and `.b2.json` | Public domain by age | /study/creeds/council-of-trent-canons-and-decrees-1563 |
| Luther's Small Catechism (1529), on baptism and the Sacrament of the Altar | Two short quotations, shown as Lutheran teaching. Read: those answers. From the site's creeds collection, `data/creeds/doc/luthers-small-catechism-1529.b1.json` | Public domain by age | /study/creeds/luthers-small-catechism-1529 |
| Albert Barnes, *Notes on the New Testament* | Short quotations. Read: his notes on Acts 16:15, Acts 20:28, 1 Corinthians 11:5, 11:29 and 14:34 only. Held at `sources/library/bulk/ccel/barnes_ntnotes.xml` | Public domain | https://www.ccel.org/ccel/barnes/ntnotes.html |
| Jamieson, Fausset and Brown, *Commentary Critical and Explanatory* | Short quotations. Read: the note on Acts 16:15 only. Held at `sources/library/bulk/ccel/jamieson_jfb.xml` | Public domain | https://www.ccel.org/ccel/jamieson/jfb.html |

## Rulers and their choices mock-up (design/rulers-and-their-choices-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, as amended 2023, Articles 1, 2, 4, 15 and 17 | 6 short phrases, with a link. Compared by script on 2026-10-30 against the printable PDF linked from the confession's page (sha256 92eb2d8868db03271a40d1575eb50b0313c81d56c882daad5fbced5ba0cc3ab0): all 6 match. The PDF was not kept or hosted, so the build does not repeat the compare | Rights with the Southern Baptist Convention. Quoted briefly, with the link; **no text hosted** | https://bfm.sbc.net/bfm2000/ |
| Jamieson, Fausset and Brown, *Commentary Critical and Explanatory* | Short quotations. Read: the notes on 1 Kings 12:15, 1 Kings 21:27–29, 2 Samuel 24:1–4 and 2 Chronicles 33:12–13 only. Held at `sources/library/bulk/ccel/jamieson_jfb.xml` | Public domain | https://www.ccel.org/ccel/jamieson/jfb.html |
| Matthew Henry, *Concise Commentary* | Short quotations. Read: the notes on 1 Kings 12, 1 Kings 21 and 2 Samuel 24 only. Held at `sources/library/bulk/ccel/henry_mhcc.xml` | Public domain | https://www.ccel.org/ccel/henry/mhcc.html |

## Encounters with Jesus mock-up (design/encounters-with-jesus-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, as amended 2023, Articles 3, 4, 7 and 13 | 7 short phrases, with a link. Compared by script on 2026-10-30 against the text served at the confession's page (sha256 15b1496bf19cf64648d97added2bb82f8635f1f0c04cd4541810463a764d6647). Page not kept. Compare by eye before release | The Southern Baptist Convention's. Short quotation with a link, not hosted here | https://bfm.sbc.net/bfm2000/ |
| Alexander Maclaren, *Expositions of Holy Scripture* (Mark, Luke, John) | Short quotations. Read: his expositions of the bleeding woman in Mark 5, of Mark 10:17–27, of Luke 19 and of John 11:5–6 only. Held at `sources/library/bulk/ccel/maclaren_mark.xml`, `maclaren_luke.xml`, `maclaren_john1.xml` | Public domain | https://www.ccel.org/ccel/maclaren |
| Albert Barnes, *Notes on the New Testament* | Short quotations. Read: the notes on Matthew 19:21, Matthew 20:34, Luke 19:8, John 3:5 and John 11:6 only. Held at `sources/library/bulk/ccel/barnes_ntnotes.xml` | Public domain | https://www.ccel.org/ccel/barnes/ntnotes.html |
| Jamieson, Fausset and Brown, *Commentary Critical and Explanatory* | One short quotation. Read: the note on John 3:5 only. Held at `sources/library/bulk/ccel/jamieson_jfb.xml` | Public domain | https://www.ccel.org/ccel/jamieson/jfb.html |

## The signs and works of Jesus mock-up (design/the-signs-and-works-of-jesus-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, as amended 2023, Articles 1, 2, 3, 4 and 10 | 5 short phrases, with a link. Compared on 2026-10-30 against what a web tool returned from the confession's page, because the page refused a direct download. Page not kept. Compare by eye before release | The Southern Baptist Convention's. Short quotation with a link, not hosted here | https://bfm.sbc.net/bfm2000/ |
| Alexander Maclaren, *Expositions of Holy Scripture* (Mark) | Short quotations. Read: his expositions of Mark 5:1–20 and Mark 6:5–6 only. Held at `sources/library/bulk/ccel/maclaren_mark.xml` | Public domain | https://www.ccel.org/ccel/maclaren |
| Albert Barnes, *Notes on the New Testament* | Short quotations. Read: the notes on Matthew 8:28, Matthew 13:58, Mark 5:43 and Mark 6:52 only. Held at `sources/library/bulk/ccel/barnes_ntnotes.xml` | Public domain | https://www.ccel.org/ccel/barnes/ntnotes.html |
| Thomas Schreiner, *Why I Am a Cessationist* (The Gospel Coalition) | Told in the study's own words, with no words quoted. Read: this one article. That he is a Southern Baptist seminary professor was not taken from this page | Rights reserved by its publisher. Not hosted here | https://www.thegospelcoalition.org/article/cessationist/ |
| John Piper, *Are Signs and Wonders for Today?* (sermon, 1990) | Told in the study's own words, with no words quoted. Read: this one sermon, in a PDF copy on a third party's site, because the publisher's page refused the fetch. Compare against the publisher's page before release | Rights reserved by its publisher. Not hosted here | https://www.desiringgod.org/messages/are-signs-and-wonders-for-today |

## Who do you say I am? mock-up (design/who-do-you-say-that-i-am-directions, not released)

| Source | What is used | Licence | Link |
|---|---|---|---|
| Berean Standard Bible | Every verse quoted and opened, from the site's own copy (registered above) | **Public domain** (dedicated 2023). Courtesy credit: *Berean Standard Bible, berean.bible* | https://berean.bible/ |
| *The Baptist Faith and Message 2000*, as amended 2023, Articles 1, 2, 3, 4, 6 and 17 | 6 short phrases, with a link. Compared on 2026-10-30 against what a web tool returned from the confession's page, because the page refused a direct download. Page not kept. Compare by eye before release | The Southern Baptist Convention's. Quoted briefly, not hosted | https://bfm.sbc.net/bfm2000/ |
| Alexander Maclaren, *Expositions of Holy Scripture* (Matthew, John) | Short quotations. Read: his exposition of Matthew 16:13–28 and his sermon on Thomas in John 20 only. Held at `sources/library/bulk/ccel/maclaren_matt2.xml` and `maclaren_john2.xml` | Public domain | https://www.ccel.org/ccel/maclaren |
| James P. Boyce, *Abstract of Systematic Theology* (1887) | One short quotation. Read: the one passage on the person of Christ, not the whole book. Held at `sources/library/bulk/ccel/boyce_theology.xml` | Public domain | https://www.ccel.org/ccel/boyce/theology.html |
| Albert Barnes, *Notes on the New Testament* | Short quotations. Read: the notes on Matthew 16:18, Matthew 16:20 and John 20:28 only. Held at `sources/library/bulk/ccel/barnes_ntnotes.xml` | Public domain | https://www.ccel.org/ccel/barnes/ntnotes.html |
| Jamieson, Fausset and Brown, *Commentary Critical and Explanatory* | Short quotations. Read: the notes on Matthew 16:18 and John 8:58 only. Held at `sources/library/bulk/ccel/jamieson_jfb.xml` | Public domain | https://www.ccel.org/ccel/jamieson/jfb.html |
| The First Vatican Council, dogmatic decrees (1870) | One quotation, shown as Catholic teaching. Read: the chapters on the primacy of Peter only, from the site's creeds collection at `data/creeds/doc/vatican-council-dogmatic-decrees-1870.b1.json` | Public domain by age | /study/creeds/vatican-council-dogmatic-decrees-1870 |

## Strong's numbers page — registered 31 October 2026 (local preview only; nothing published)

Page: `/study/strongs-numbers`. STEP Bible's registered terms, listed above, apply: the page credits it with a link, and no raw file is republished.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| James Strong, *The Exhaustive Concordance of the Bible* (scan, Harold B. Lee Library, Brigham Young University; dated 1890 by the library record) | Two cropped images, greyscale, in `public/images/studies/strongs-numbers/`, and short quotations. Read: the Greek dictionary's title page, the opening of its Plan of the Book, and its first page only | Public domain | https://archive.org/details/exhaustiveconcor1890stro |
| STEP Bible brief lexicons, TBESH and TBESG (already held in `sources/stepbible/`) | Read by `scripts/build-strongs-study.py`: the first row of every number. Shipped: letter ranges, and word, transliteration and short gloss for the words the page features. The long Meaning column was not used | **CC BY 4.0**. Data created by www.STEPBible.org based on work at Tyndale House Cambridge. Reduced as described; not otherwise changed | https://www.STEPBible.org |
| King James Version with Strong's tags (the site's own copy, registered above) | Tags counted for the page's counts and bars | Public domain in the US | — |
| Berean Standard Bible (the site's own copy, registered above) | Every verse quoted and opened | **Public domain** (dedicated 2023) | https://berean.bible/ |
| Encyclopaedia Britannica, "Alfred Nobel" | Named as a source for the naming of dynamite. Read: a search summary only. No text copied | Reference; link only | https://www.britannica.com/biography/Alfred-Nobel |
| D. A. Carson, *Exegetical Fallacies*, 2nd ed. (1996) | Named in the reading trail as located, not read. No text copied | Link only, to a review | https://www.wls.edu/review-exegetical-fallacies/ |
| James Barr, *The Semantics of Biblical Language* (1961) | Named in the reading trail as located, not read. No text copied | Link only, to a page defining the term | https://www.ntgreekstudies.net/blog/common-exegetical-fallacies |
| Wikipedia, "Strong's Concordance" | Read for the unused Greek numbers, then confirmed against the STEP data. No text copied | Link only | https://en.wikipedia.org/wiki/Strong%27s_Concordance |

## Home and household page — registered 31 October 2026 (local preview only; nothing published)

Page: `/study/home-and-household`. No outside text is copied beyond short quotations with their source named.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| The Metropolitan Museum of Art, Open Access: cooking pot 34.126.43, lamp 34.126.61, oil jug 34.126.44, bowl 34.126.55 (Lachish), and terracotta group "making flour" 74.51.1643 (Cyprus) | Five resized images in `public/images/studies/home-and-household/`; the museum's date, site, culture and size quoted from its record | **CC0** | https://www.metmuseum.org/about-the-met/policies-and-documents/open-access |
| Photo by Daderot, needle, beaters and loom weights from Shechem and Dothan, Harvard Semitic Museum (Wikimedia Commons) | One resized image | **CC0** | https://commons.wikimedia.org/wiki/File:Needle,_sword_beater,_pin_beater,_and_loom_weights,_Shechem_and_Dothan,_Iron_Age_I_and_II,_bone_or_fired_clay_-_Harvard_Semitic_Museum_-_Cambridge,_MA_-_DSC06036.jpg |
| Photo by Talmoryair, reconstructed Israelite house, Eretz Israel Museum, Tel Aviv (Wikimedia Commons) | One resized image, labelled a reconstruction | **Public domain**, as the Commons file states | https://commons.wikimedia.org/wiki/File:Reconstructed_israelite_house,_Monarchy_period2.jpg |
| Tim Frank, "Bread in Ancient Israel", Bible Odyssey (2026) | Read in full. Word counts, and how grain became bread, restated. The site's web tool was refused, and a plain download with a browser's identification succeeded | Reference; link only | https://www.bibleodyssey.org/articles/bread-in-ancient-israel/ |
| Tim Frank, *Household Food Storage in Ancient Israel and Judah* (Archaeopress, 2019) | The publisher's sample only: the grain range, and the name of one table. Short quotations | Reference; link only | https://www.archaeopress.com/Archaeopress/DMS/AFDE45043456487CAD65AC3AC7605ABD/9781784919801-sample.pdf |
| Jennifer Drummond, "Israelite Pottery and Household Life", Biblical Archaeology Society (2022) | Read in full, as a report of Tim Frank's work at Tel Halif. Short quotation | Reference; link only | https://www.biblicalarchaeology.org/daily/ancient-cultures/daily-life-and-practice/israelite-pottery-and-household-life/ |
| Carol Meyers, "The Importance of Bread", The Biblical Mind | Read in full. Her estimates restated and credited; her conclusions reported as hers | Reference; link only | https://thebiblicalmind.org/article/were-ancient-israelite-women-subservient/ |
| Cynthia Shafer-Elliott, "Cooking in the Hebrew Bible", ASOR (2013) | Read in full. Restated and credited | Reference; link only | https://www.asorblog.org/2013/07/02/cooking-in-the-hebrew-bible.html |
| Gary Byers, "Home Cooking: Old Testament Israelite Style", Associates for Biblical Research (2013) | Read in full. Restated and credited | Reference; link only | https://biblearchaeology.org/research-articles/home-cooking-old-testament-israelite-style/ |
| "Iron Age Pillared House", Biblical Archaeology Society Library | Read in full. Used as the example of a popular reconstruction; its drawing is not reproduced | Reference; link only | https://library.biblicalarchaeology.org/sidebar/iron-age-pillared-house/ |
| Wikipedia, "Four-room house" | Read in full. Plan, size and dating restated; Ziony Zevit's list of sites reached this study through it. No text copied | Link only | https://en.wikipedia.org/wiki/Four-room_house |
| BiblePlaces, "Tirzah" | Read in full. Restated and credited | Reference; link only | https://www.bibleplaces.com/tirzah/ |
| Shlomo Bunimovitz and Avraham Faust, "Ideology in Stone", *Biblical Archaeology Review* (2002) | Opening paragraphs and endnotes only | Reference; link only | https://library.biblicalarchaeology.org/article/ideology-in-stone/ |
| Named as located, not read: Faust and Bunimovitz, *Near Eastern Archaeology* 66 (2003); Stager, *BASOR* 260 (1985); Wilson, Mississippi State University thesis (2016); Oksuz, Hardin and others (2019); Shamir, in *Excavations at Kadesh Barnea* (2007); Finkelstein, *Revue Biblique* (2012) | Each is listed in the page's reading trail with exactly what was seen of it: a search summary or an abstract. No text copied | Link only | See the page's reading trail |
| King James Version with Strong's tags (the site's own copy, registered above) | The tags for the Hebrew word for bread counted once, as a cross-check | Public domain in the US | — |
| Berean Standard Bible (the site's own copy, registered above) | Every verse quoted and opened | **Public domain** (dedicated 2023) | https://berean.bible/ |

## How Hebrew works page — registered 31 October 2026 (local preview only; nothing published)

Page: `/study/how-hebrew-works`. No outside text is copied beyond short quotations with their source named, and STEP Bible's own glosses and code notes for featured words only.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| STEP Bible, Translators Amalgamated Hebrew Old Testament (TAHOT, the four files registered above) | Read by script, checked against their registered checksums. Counts of letters, marks and verb forms; for featured words only, the form, STEP's sound, gloss and grammar code. Credit and licence are shown on the page, with a note of what the page did with the data. The raw files are not republished | **CC BY 4.0**, data created by STEP Bible, Tyndale House Cambridge | https://www.STEPBible.org |
| STEP Bible, Translators Expansion of Hebrew Morphology Codes (TEHMC, registered above) | Its plain-English note for each featured code, shown unchanged and named as STEP's | **CC BY 4.0** | https://www.STEPBible.org |
| Leningrad Codex text (the site's own copy, registered above) | Every line shown on the page, and the check that each featured word and each Psalm 119 stanza stands where the page says | As registered above | — |
| Berean Standard Bible (the site's own copy, registered above) | Every verse quoted and opened | **Public domain** (dedicated 2023) | https://berean.bible/ |
| Gesenius' Hebrew Grammar, ed. E. Kautzsch, trans. A. E. Cowley, 2nd English edition (1910), Wikisource transcription | Sections 5, 6, 7, 30, 39, 106 and 111 read through a tool that returned extracts. Grammar only is restated, with one short phrase quoted in substance | **Public domain** | https://en.wikisource.org/wiki/Gesenius%27_Hebrew_Grammar |
| Leningrad Codex, Firkovich B 19A, folio 1 verso (Wikimedia Commons) | One resized detail, in `public/images/studies/how-hebrew-works/`, to show letters, points and accents on a page | **Public domain**, as the Commons file states | https://commons.wikimedia.org/wiki/File:Leningrad_Codex_Folio_001b.jpg |
| Nash Papyrus, plate in S. A. Cook, "A Pre-Massoretic Biblical Papyrus", *Proceedings of the Society of Biblical Archæology* 25 (1903) (Wikimedia Commons) | One resized image, to show letters with no points. Captioned as a different text from Genesis | **Public domain**, as the Commons file states | https://commons.wikimedia.org/wiki/File:2nd_century_Hebrew_decalogue.jpg |
| Named as second-hand or located, not read: Waltke and O'Connor, *An Introduction to Biblical Hebrew Syntax* (1990); John A. Cook, *Time and the Biblical Hebrew Verb* (2012), publisher's description only; Jan Joosten, "Do the Finite Verbal Forms in Biblical Hebrew Express Aspect?", *JANES*, whose address returned "not found" | Each is listed in the page's reading trail with exactly what was seen of it. Their positions are reported, marked as such, and no text is copied | Link only | See the page's reading trail |

## The farming year page — registered 31 October 2026 (local preview only; nothing published)

Page: `/study/the-farming-year`. No outside text is copied beyond very short quotations with their source named. Most web sources reached this study through a tool that returned a report on the page, so the page restates them and does not quote them.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| Marek Dospěl, "The Gezer Calendar", Biblical Archaeology Society (2026) | Read through a tool. Translation, size and proposed purposes restated and credited | Reference; link only | https://www.biblicalarchaeology.org/daily/biblical-artifacts/inscriptions/the-gezer-calendar/ |
| Wikipedia, "Gezer calendar" | Read through a tool. Line division, size, museum number, who has argued what, restated | CC BY-SA; facts restated, no text copied | https://en.wikipedia.org/wiki/Gezer_calendar |
| Karel van der Toorn, "Rosh Hashanah with the Early Israelites", TheTorah.com (2020) | Read through a tool. His placing of ingathering and his reading of one word, restated and credited | Reference; link only | https://www.thetorah.com/article/rosh-hashanah-with-the-early-israelites |
| Zahi Shaked, "The Gezer Calendar", Interactive Archaeological Map | Read through a tool. One differing placing of the year, named as a guide's page | Reference; link only | https://biblical-archaeology.org/en/publications/the-gezer-calendar-one-of-the-earliest-surviving-examples-of-written-hebrew-lets-read-it-together/ |
| Jaime L. Waters, *Threshing Floors in Ancient Israel* (Fortress, 2015) | Publisher's sample, introduction pages 1 to 10, read directly. Restated and credited | Reference; link only | https://ms.augsburgfortress.org/downloads/9781451485233_Introduction.pdf |
| Ernest van Eck, "The harvest and the kingdom", *HTS Teologiese Studies* 70(1) (2014) | Read through a tool, for the debate on sowing and ploughing only. His reading of the parable is not adopted | CC BY; restated and credited | https://hts.org.za/index.php/hts/article/view/2715/5204 |
| Patrick Scott Smith, "Threshing Floors of the Bible", World History Encyclopedia (2022) | Read through a tool. Restated and credited | Reference; link only | https://www.worldhistory.org/article/2050/threshing-floors-of-the-bible/ |
| Yardenna Alexandre and Eric Gould, "Horbat Binit", *Hadashot Arkheologiyot* 123 (2011) | Read through a tool, for the press only. Restated and credited | Reference; link only | https://hadashot.iaa.org.il/report_detail_eng.aspx?id=1887 |
| David Eitam, "Olive Culture in Ancient Israel", Gems in Israel | Read through a tool. His figures named as his | Reference; link only | https://www.gemsinisrael.com/the-gems/the-olive-culture-of-the-holy-land/olive-culture-in-ancient-israel/ |
| Keil and Delitzsch on Amos 8:2, on Bible Hub | That comment only, read through a tool | Public domain text; restated | https://biblehub.com/commentaries/amos/8-2.htm |
| The Metropolitan Museum of Art, Open Access: iron sickle 1977.234.23 and flint blade 62.70.81 | Two resized images and their catalogue facts, in `public/images/studies/the-farming-year/` | **CC0** | https://www.metmuseum.org/art/collection/search/326254 · https://www.metmuseum.org/art/collection/search/325486 |
| Photograph of the Gezer calendar by Oncenawhile (Wikimedia Commons) | The whole photograph and a crop of the stone, resized. The label in the photograph is read as one more placing of the year | **CC0** | https://commons.wikimedia.org/wiki/File:Gezer_calendar_in_Istanbul.jpg |
| G. Eric and Edith Matson Photograph Collection, Library of Congress (Wikimedia Commons): matpc.22241, 20758, 04786, 15645, 22417 | Five resized photographs, with neutral captions, labelled as twentieth-century and not as evidence for the Iron Age | **Public domain**, as the Commons files state | https://www.loc.gov/collections/g-eric-and-edith-matson-photographs/ |
| Named as second-hand or located, not read: Borowski, *Agriculture in Iron Age Israel*; Shahack-Gross, Gafri and Finkelstein, *Journal of Field Archaeology* 34 (2009), abstract only; "Archaeobotanical Remains from Tel Gezer", *Environmental Archaeology* (2022); "Pressing the consensus", *Palestine Exploration Quarterly* 153(2) (2021); ʿ*Atiqot* 118 on Khirbat Khudash; Koller, *JNES* 72/2 (2013); Jeremias (1966, 1972); White (1964); Payne (1978–79); Frankel (1999) | Each named on the page with what was read. Three publishers' downloads were refused, and those refusals were not worked around | Reference only | Links in the page's reading trail |
| King James Version with Strong's tags (the site's own copy, registered above) | The tags beside the stone's words checked, and two Hebrew words counted as a cross-check | Public domain in the US | — |
| Berean Standard Bible (the site's own copy, registered above) | Every verse quoted and opened | **Public domain** (dedicated 2023) | https://berean.bible/ |

## How the church has read the Bible page — registered 31 October 2026 (local preview only; nothing published)

Page: `/study/how-the-church-has-read-the-bible`. Quotations are short, with the source and translator named. The notes around them are this site's own summaries. Each citation on the page says how much of the source was read.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| Tertullian, *Against Marcion* 5.4, tr. Peter Holmes, Ante-Nicene Fathers 3 | The passage on Galatians 4, short quotation, from the copy held on this PC | Public domain translation | https://www.ccel.org/ccel/schaff/anf03.html |
| Origen, *On First Principles* book 4 and *Against Celsus* 4.44, tr. Frederick Crombie, Ante-Nicene Fathers 4 | Those parts, short quotations, from the copy held on this PC | Public domain translation | https://www.ccel.org/ccel/schaff/anf04.html |
| John Chrysostom, *Commentary on Galatians* chapter 4, tr. Gross Alexander, Nicene and Post-Nicene Fathers 1.13, on New Advent | Chapter 4 on verses 21 to 31, short quotation | Public domain translation; link only for the site's edition | https://www.newadvent.org/fathers/23104.htm |
| Augustine, Letter 185, tr. J. R. King, Nicene and Post-Nicene Fathers 1.4, on New Advent | The sections naming Sarah and Hagar, short quotation | Public domain translation; link only for the site's edition | https://www.newadvent.org/fathers/1102185.htm |
| John Cassian, *Conferences* 14.8, tr. C. S. Gibson, Nicene and Post-Nicene Fathers 2.11, on New Advent | That chapter: the four senses of Jerusalem, shown as his own example | Public domain translation; link only for the site's edition | https://www.newadvent.org/fathers/350814.htm |
| Thomas Aquinas, *Commentary on Galatians* chapter 4, lectures 7 and 8, tr. F. R. Larcher, on the Isidore site | Lecture 7 and part of 8, very short quotation with the translator named | Reference; translation's status not established, so quoted very briefly and linked | https://isidore.co/aquinas/SSGalatians.htm |
| Thomas Aquinas, *Summa Theologiae* I, question 1, article 10, tr. Fathers of the English Dominican Province, on New Advent | That article, short quotation | Public domain translation; link only for the site's edition | https://www.newadvent.org/summa/1001.htm |
| William Tyndale, *The Obedience of a Christian Man* (1528), "The Four Senses of the Scripture", Parker Society edition, on the Internet Archive | That section, short quotation from the scan's text | Public domain | https://archive.org/details/doctrinaltreatis00tynduoft |
| Martin Luther, *Commentary on the Epistle to the Galatians*, abridged, tr. Theodore Graebner, Project Gutenberg | Chapter 4 of this abridgement only, named on the page as not the full Latin | Public domain in the US, per Project Gutenberg | https://www.gutenberg.org/ebooks/1549 |
| John Calvin, *Commentary on Galatians*, tr. William Pringle | On Galatians 4:21 to 31, short quotation, from the copy held on this PC | Public domain translation | https://ccel.org/ccel/calvin/calcom41.html |
| John Gill, *Exposition of the Entire Bible*, on Galatians 4, on Bible Hub | On verses 24 to 30, short quotation | Public domain text; link only | https://biblehub.com/commentaries/gill/galatians/4.htm |
| J. B. Lightfoot, *Saint Paul's Epistle to the Galatians* (1890 edition), on the Internet Archive | Notes on 4:24 and 4:25 and the note on Philo's allegory, short quotation | Public domain | https://archive.org/details/saintpaulsepist01lighgoog |
| A. B. Caneday, "Covenant Lineage Allegorically Prefigured", *Southern Baptist Journal of Theology* 14.3 (2010) | The argument and its notes on earlier readers, restated with a very short quotation | Reference; link only | https://cf.sbts.edu/equip/uploads/2014/06/SBJT-V14-N.3_Caneday.pdf |
| R. Dean Anderson, "Paul's Use of 'Allegory' in Galatians 4:21-5:1" | The sections on Calvin and on the dispute, restated | Reference; link only | https://www.christianstudylibrary.org/files/pub/articles/Dean%20Anderson_Paul%E2%80%99s%20Use%20of%20%E2%80%9CAllegory%E2%80%9D%20in%20Galatians%204.21%20to%20Galatians%205.1%20-%20A%20Method%20of%20Interpretation.pdf |
| Sid Sudiacal, "When Allegories Attack: Hagar and Sarah in Galatians 4:21-31", unpublished conference paper | Those sections; named on the page as unpublished, and the only route to Russell and Clark | Reference; link only | https://thefemalebiblescholar.wordpress.com/wp-content/uploads/2016/11/sid-sudiacal-when-allegories-attack-sbl-2016.pdf |
| Wikipedia, "Four senses of Scripture" | The passage with the medieval rhyme, which the page says came this way | CC BY-SA; the rhyme is medieval, and its English is restated, not copied | https://en.wikipedia.org/wiki/Four_senses_of_Scripture |
| *Epistolae Pauli cum glossa ordinaria*, Paris, Bibliothèque nationale de France, Latin 312, leaf 102, photograph via Wikimedia Commons (image 213 of 395) | The whole leaf and a detail, resized, in `public/images/studies/how-the-church-has-read-the-bible/`. The library's own site refused the download, so its record is linked and not opened, and the page says so | **Public domain**, as the Commons file states | https://commons.wikimedia.org/wiki/File:Epistolae_Pauli_cum_glossa_ordinaria._-_btv1b8426047w_(213_of_395).jpg · https://gallica.bnf.fr/ark:/12148/btv1b8426047w |
| Nicholas of Lyra, *Postilla Litteralis*, elevation of Solomon's Temple, The Metropolitan Museum of Art, The Cloisters Collection, accession 2011.20.4 | One resized image and its catalogue facts | **CC0** | https://www.metmuseum.org/art/collection/search/479574 |
| Named as second-hand or located, not read: Russell, "Twists and Turns in Paul's Allegory", and Clark, "Interpretive Fate Amid the Church Fathers", both in *Hagar, Sarah, and Their Children* (2006), reported through Sudiacal; Betz, *Galatians* (1979); Hays, *Echoes of Scripture in the Letters of Paul* (1989); de Lubac, *Medieval Exegesis* | Each named on the page with what was read | Reference only | Links in the page's reading trail |
| Baptist Faith and Message 2000, as quoted in the site's doctrinal foundation; Second London Baptist Confession, chapter 1, section 9 (the site's own text) | The site's stance on conscience and on reading Scripture by Scripture. The build checks the 1689 wording against the site's copy | Quoted with the source named; the 1689 text is public domain | https://bfm.sbc.net/bfm2000/ |
| King James Version with Strong's tags (the site's own copy, registered above) | The one Greek word behind verse 24 counted, as a build check | Public domain in the US | — |
| Berean Standard Bible (the site's own copy, registered above) | Every verse quoted and opened | **Public domain** (dedicated 2023) | https://berean.bible/ |

## How New Testament Greek works page — registered 31 October 2026 (local preview only; nothing published)

Page: `/study/how-new-testament-greek-works`. No outside text is copied beyond short quotations with their source named, and STEP Bible's own glosses, transliterations and code notes for featured words only. Each citation on the page says how much of the source was read.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| STEP Bible, Translators Amalgamated Greek New Testament (TAGNT Mat-Jhn `ab8eaaeb68e17a1d`, Act-Rev `524e32375361e6d3`) and Greek code notes (TEGMC `5f0416f7617019a6`), Tyndale House Cambridge | Counted by the study's script, already held under `BibleProject/sources/stepbible`; only featured words, their glosses and code notes are shown, with the words unchanged, and the page says so | **CC BY 4.0**; visible "STEP Bible" credit linking to www.STEPBible.org on the page | https://www.STEPBible.org |
| Frank Stagg, "The Abused Aorist", *Journal of Biblical Literature* 91 (1972), 222-231 | Read in full; short quotation with the page named | Reference; link only | https://biblicalstudies.org.uk/pdf/jbl/1972_stagg.pdf |
| Ernest De Witt Burton, *Syntax of the Moods and Tenses in New Testament Greek* (3rd edition, 1898), Internet Archive | Section 5 and its remark; short quotation | Public domain | https://archive.org/details/syntaxofmoodsten00burt |
| Michael Aubrey, "A brief guide to aspect in Greek: Part II, The debates" (2021) | Read; the positions of Porter, Decker and Campbell restated, with the page naming it as the route | Reference; link only | https://koine-greek.com/2021/12/24/a-brief-guide-to-aspect-in-greek-part-ii/ |
| Philip B. Harner, "Qualitative Anarthrous Predicate Nouns", *Journal of Biblical Literature* 92 (1973), 75-87, as reproduced on bible.ca | The passage on John 1:1 only; restated, with very short quotation; the page says it is a reproduction on a site with its own aim | Reference; link only | https://www.bible.ca/trinity/trinity-Harner.htm |
| Adolf Deissmann, *Light from the Ancient East* (English edition of 1922), Internet Archive | The chapter on the language of the New Testament; short quotation with the page named | Public domain in the US | https://archive.org/details/cu31924060305095 |
| A. T. Robertson, "The Language of the New Testament", *International Standard Bible Encyclopedia* (1915), as transcribed on Bible Researcher | Read; short quotations, including his report of Rothe and Cremer | Public domain | https://www.bible-researcher.com/language-nt.html |
| Bernard Grenfell and Arthur Hunt, *The Oxyrhynchus Papyri* II (1899), no. 246, Internet Archive | The entry: short quotation of their translation, and the Greek of two words and the signatures | Public domain | https://archive.org/details/oxyrhynchuspappt02grenuoft |
| P. Oxy. 246, plate VII of the same volume, via Wikimedia Commons | One resized image, `public/images/studies/how-new-testament-greek-works/oxy-246.jpg`; kept at Cambridge University Library, as the Commons record states | Public domain, as the Commons file states; retrieved 31 October 2026 | https://commons.wikimedia.org/wiki/File:P._Oxy._246.png |
| J. Gresham Machen, *New Testament Greek for Beginners* (1923), Internet Archive | Consulted on the augment of verbs beginning with a vowel | Public domain in the US | https://archive.org/details/newtestamentgree00mach |
| Named as second-hand or located, not read: Fanning (1990), Porter (1989), Decker (2001), Campbell (2007), reported through Aubrey; Wallace (1996), through a Denver Journal review; Colwell (1933), through writers on Harner; Levinsohn (2000) and Allen, *Vox Graeca* (1987), located only | Named on the page as that, with no findings taken from those read second-hand beyond what the route reports | Reference; link only | Linked on the page |
| Baptist Faith and Message 2000, as quoted in the site's doctrinal foundation | The site's stance on Scripture and on the Son, with two short quotations | Quoted with its name | — |
| Berean Standard Bible (the site's own copy, registered above) | Every verse quoted and opened; each phrase checked by the build | **Public domain** (dedicated 2023) | https://berean.bible/ |

## Egypt beside Israel page — registered 31 October 2026 (local preview only; nothing published)

Page: `/study/egypt-beside-israel`. The two old translations are public domain and quoted in short passages. The Amarna reader is shared under the edition's licence and says so. Modern works are restated with very short quotations, and each citation on the page says how much of the source was read.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| Oracc, Akkadian in the Eastern Mediterranean World: the Amarna letters, edition by Jacob Lauinger and Tyler Yoder (held at `Research/Artifacts/raw/oracc/aemw-amarna.zip`, sha256 `b02dcf0c…`) | Counted by the study's script; three short passages shown word by word with the edition's glosses, reformatted (damage marks replaced by a dotted line), with this study's own plain renderings built on them | **CC BY-SA 3.0** as the edition's text states, which this page follows over the zip's CC0 catalogue note. The reader and its renderings stay under that licence | https://oracc.museum.upenn.edu/aemw/amarna/ |
| F. Ll. Griffith, "The Teaching of Amenophis the Son of Kanakht", *Journal of Egyptian Archaeology* 12 (1926), Internet Archive | Short quotations of the translation; the chapter table. Scanning errors in the lines quoted were corrected by reading them, against the scan | Public domain | https://archive.org/details/in.ernet.dli.2015.70985 |
| James Henry Breasted, *Development of Religion and Thought in Ancient Egypt* (1912), Internet Archive | Short quotations of the hymn; his headings for its strophes | Public domain | https://archive.org/details/developmentofrel00breauoft |
| John Ruffle, "The Teaching of Amenemope and its Connection with the Book of Proverbs", *Tyndale Bulletin* 28 (1977) | Read in full; restated, with very short quotations. The route to Erman, Gressmann, Brunet, Oesterley, Kevin, Drioton and Grumach | Reference; link only | https://www.tyndalebulletin.org/article/30616-the-teaching-of-amenemope-and-its-connection-with-the-book-of-proverbs |
| K. A. Kitchen, "Proverbs and Wisdom Books of the Ancient Near East", *Tyndale Bulletin* 28 (1977) | Read in part; restated | Reference; link only | https://www.tyndalebulletin.org/article/30617-proverbs-and-wisdom-books-of-the-ancient-near-east-the-factual-history-of-a-literary-form |
| Daleen Buys, dissertation on Psalm 104 and the Great Hymn to the Aten, University of Pretoria (2019) | Read in part; restated. The route to Breasted (1934), Day, Craigie and Berlin | Reference; link only | https://repository.up.ac.za/bitstreams/6cd3d52a-832b-4f3a-827e-1278d460305a/download |
| Wikipedia: "Amarna letters", "Great Hymn to the Aten", "Akhenaten", "Habiru" | Read through a tool that returned a report on each page; restated, not quoted. The route to Freud, Redford, Rainey, Naʾaman and Greenberg | Reference; link only | https://en.wikipedia.org/wiki/Amarna_letters |
| Hieratic ostracon with the beginning of the Wisdom of Amenemope, The Metropolitan Museum of Art, 26.3.165, via its Wikimedia Commons donation | One resized image, `public/images/studies/egypt-beside-israel/amenemope-ostracon.jpg`, and its catalogue facts | **CC0** | https://www.metmuseum.org/art/collection/search/558553 |
| Letter from Abi-Milku of Tyre, EA 153, The Metropolitan Museum of Art, 24.2.12 | One image, `public/images/studies/egypt-beside-israel/ea-153-tyre.jpg`, and its catalogue facts | **CC0** | https://www.metmuseum.org/art/collection/search/544696 |
| N. de G. Davies, *The Rock Tombs of El Amarna* VI (1908), the hymn's plate, via Wikimedia Commons | One resized image, `public/images/studies/egypt-beside-israel/hymn-davies-plate.jpg` | Public domain, as the Commons file states | https://commons.wikimedia.org/wiki/File:Aten_worship_-_Great_Hymn_to_Aten.jpg |
| Named as located, not read: Moran, *The Amarna Letters* (1992); Lichtheim, *Ancient Egyptian Literature* (1973-80) | Named as the standard translations; nothing taken from them | Reference | — |
| Baptist Faith and Message 2000, as quoted in the site's doctrinal foundation | The site's stance on Scripture, one short quotation | Quoted with its name | — |
| King James Version with Strong's tags (the site's own copy, registered above) | Three Hebrew words and the wording of Proverbs 22:20, as build checks | Public domain in the US | — |
| Berean Standard Bible (the site's own copy, registered above) | Every verse quoted and opened; each phrase checked by the build | **Public domain** (dedicated 2023) | https://berean.bible/ |

## The medieval church page — registered 31 October 2026 (local preview only; nothing published)

Page: `/study/the-medieval-church`. Old translations are quoted in short passages, each named on the page. Modern works and translations whose status was not established are restated. Each citation on the page says what was read. The Internet Medieval Sourcebook grants its pages for personal and classroom use, not commercial use: recorded here so that any change to the site's terms reopens this.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| Fourth Lateran Council, 1215, tr. H. J. Schroeder (1937), Internet Medieval Sourcebook | Canons 1, 10, 11, 14, 20, 21, 27, 51 read; short quotations | US copyright not renewed, as the Sourcebook reports; Sourcebook terms as above | https://sourcebooks.fordham.edu/basis/lateran4.asp |
| Bede, *Ecclesiastical History*, books 1 and 2 (Everyman, 1910), Internet Medieval Sourcebook | Short quotations | Public domain; Sourcebook terms as above | https://sourcebooks.fordham.edu/basis/bede-book1.asp |
| Gregory I to Serenus, tr. Barmby (1895), New Advent | Read whole; one short quotation | Public domain | https://www.newadvent.org/fathers/360211013.htm |
| Gregory of Tours, tr. Brehaut (1916); Einhard, tr. Turner; Charlemagne's Capitulary for Saxony, tr. Munro (1900); Gelasius I, tr. Robinson; Dictates of the Pope, tr. Henderson (1910); Courçon's statutes, tr. Munro; all Internet Medieval Sourcebook | Short quotations | Public domain; Sourcebook terms as above | https://sourcebooks.fordham.edu/ |
| Boniface VIII, *Unam Sanctam*, 1927 English, Internet Medieval Sourcebook | Short quotations | As the Sourcebook reports; Sourcebook terms as above | https://sourcebooks.fordham.edu/source/b8-unam.asp |
| Abelard, prologue to *Sic et Non*, tr. W. J. Lewis, Internet Medieval Sourcebook | One short quotation, translator named | © the translator, as the Sourcebook notes | https://sourcebooks.fordham.edu/source/Abelard-SicetNon-Prologue.asp |
| Willibald, *Life of Boniface*, tr. C. H. Talbot, Internet Medieval Sourcebook | Restated, not quoted | Under copyright; reference | https://sourcebooks.fordham.edu/basis/willibald-boniface.asp |
| Gregory VII, Register 4.12, tr. Emerton (1932), through an extract | Restated, not quoted; second-hand | Status not established; link only | https://www.aureliushistory.com/history/what-happened-at-canossa/ |
| Courses in Arts, Paris, and *Parens scientiarum*, UC Davis medieval pages | Restated, not quoted | Status not established; link only | https://medieval.ucdavis.edu/120B/Paris.html |
| Alcuin, letter to Megenfrid, Latin on Wikisource | One sentence in Latin, the English this study's own | Public domain | https://la.wikisource.org/wiki/Epistolae_(Alcuinus) |
| Ari Thorgilsson, *Íslendingabók*, English translation on Wikisource | Short quotations | CC BY-SA, as Wikisource states | https://en.wikisource.org/wiki/Translation:%C3%8Dslendingab%C3%B3k |
| Aquinas, *Summa Theologica* I q. 1 a. 1, q. 2 a. 3, tr. English Dominican Fathers, New Advent | Short quotations | Public domain | https://www.newadvent.org/summa/1002.htm |
| G. G. Coulton, *A Medieval Garner* (1910), Internet Archive | Sonning 1222 and Rouen 1248 read; short quotations | Public domain | https://archive.org/details/medievalgarner00couluoft |
| "Pope St. Gregory VII", Catholic Encyclopedia (1909), New Advent | Events restated | Public domain | https://www.newadvent.org/cathen/06791c.htm |
| "Bible Reading by the Laity, Restrictions on", New Schaff-Herzog, CCEL | Restated | Public domain | https://www.ccel.org/s/schaff/encyc/encyc02/htm/iv.v.lxi.htm |
| Wikipedia: articles on the conversions, the quarrels of popes and kings, the universities, the flat-earth myth, Bible censorship and John Peckham, each named on the page | Read in part as a route to dates and to scholars; restated, with two short phrases of the Concordat of Worms and the English of the Toulouse canon and of Harald's stone | CC BY-SA; link only | https://en.wikipedia.org/wiki/Christianization_of_Scandinavia |
| Natural Earth, land at 1:50 million, through the world-atlas package | The map's coast, cut and simplified by the page's build | Public domain | https://www.naturalearthdata.com/ |
| Harald's stone at Jelling, photograph by Szilas, Wikimedia Commons | One resized image, `public/images/studies/the-medieval-church/jelling-stone.jpg` | **CC0** | https://commons.wikimedia.org/wiki/File:Jelling,_viking_stone,_July_2015.jpg |
| Henry IV, Hugh of Cluny and Matilda, Vatican, Cod. Vat. lat. 4922, leaf 49r, Wikimedia Commons | One resized image, `public/images/studies/the-medieval-church/canossa.jpg` | Public domain, as the Commons file states | https://commons.wikimedia.org/wiki/File:Hugo-v-cluny_heinrich-iv_mathilde-v-tuszien_cod-vat-lat-4922_1115ad.jpg |
| Laurentius de Voltolina, a lecture at Bologna, Kupferstichkabinett Berlin, Min 1233, Wikimedia Commons | One resized image, `public/images/studies/the-medieval-church/bologna-lecture.jpg` | Public Domain Mark, as the museum's file states | https://commons.wikimedia.org/wiki/File:Laurentius_de_Voltolina_Vorlesung_vor_Studenten_-_Min_1233_-_Kupferstichkabinett_Berlin.jpg |
| Pyx, Limoges, about 1250, The Cleveland Museum of Art, 1952.328 | One resized image, `public/images/studies/the-medieval-church/pyx.jpg` | **Public domain**, under the museum's Open Access policy | https://www.clevelandart.org/art/1952.328 |
| Named as located, not read: Southern (1970), Morris (1989), Fletcher (1997), Rashdall, *The Cambridge History of the Bible*, Grønlie's Íslendingabók; second-hand: Dessens, Russell, Adam of Bremen, Thietmar | Nothing taken from those located; second-hand routes marked on the page | Reference | — |
| Baptist Faith and Message 2000, as quoted in the site's doctrinal foundation | The site's stance, short quotations | Quoted with its name | — |
| Berean Standard Bible (the site's own copy, registered above) | Every verse quoted and opened; each phrase checked by the build | **Public domain** (dedicated 2023) | https://berean.bible/ |

## Prayers for Life's Occasions — registered 9 November 2026 (local preview only; nothing published)

Pages: `/prayers` and its 32 occasion pages. Design: [docs/features/occasion-prayers/design.md](docs/features/occasion-prayers/design.md). The written prayers, their notes and the hub's words are this project's own. Nine older prayers are quoted exactly as printed, stored in `src/data/occasion-prayers/historic.ts`; a test holds each to a sha256 checksum and a word count, and holds the 1662 total under 500 words.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| The Book of Common Prayer, 1662 (Church of England): the Third Collects of Morning and Evening Prayer (for Grace; for Aid against all Perils), the Second Collect of Evening Prayer (for Peace), the Collect for Purity, "Prevent us, O Lord", a prayer from the Visitation of the Sick, and the Collects for Advent 2 and Trinity 4 | Eight texts quoted whole, **449 words** in total (72 + 69 + 35 + 48 + 51 + 52 + 63 + 59), each checked word for word on 9 November 2026 against Lynda Howell's transcription | Public domain in the US. **In the UK the rights are vested in the Crown**, administered by Cambridge University Press as the Crown's patentee, which permits up to 500 words for liturgical and non-commercial educational use. Every page that shows a 1662 text prints Cambridge's acknowledgement in full; every copied or sent text ends "BCP 1662". Cambridge's page refuses automated fetches; its terms were confirmed through a search engine's copy on 9 November 2026 | https://www.cambridge.org/bibles/about/rights-and-permissions/rights-and-permissions-bcp ; transcription: https://www.eskimo.com/~lhowell/bcp1662/ |
| St Patrick's Breastplate, English verse by Cecil Frances Alexander (1889), in C. H. H. Wright, *The Writings of Saint Patrick*, Wikisource | One stanza quoted whole (53 words), credited to Alexander | Public domain | https://en.wikisource.org/wiki/The_Writings_of_Saint_Patrick,_the_Apostle_of_Ireland/Version_of_Mrs._Alexander |
| Berean Standard Bible (the site's own copy, registered above) | The verses under each prayer, loaded from the site's own files | **Public domain** (dedicated 2023) | https://berean.bible/ |

## Blessings for the Home — registered 10 November 2026 (local preview only; nothing published)

Pages: `/blessings` and its eight pages. Design: [docs/features/home-blessings/design.md](docs/features/home-blessings/design.md). The written blessings, graces, room-by-room prayers, notes and the hub's words are this project's own. Thirteen older graces and blessings are quoted exactly as printed (only the long s modernised), stored in `src/data/home-blessings/older.ts` with the printing each was checked against; a test holds each to a sha256 checksum. No text from the Book of Common Prayer is used, so the prayers feature's 500-word allowance is untouched.

| Source | How it was used | Licence / terms | Link |
|---|---|---|---|
| Arthur Guiterman, "House Blessing", *The Mirthful Lyre* (New York: Harper, 1918), page 189 | The poem whole (12 lines), credited to Guiterman, checked on the page image 10 November 2026 | **Public domain** (published 1918) | https://archive.org/details/mirthfullyre01guitgoog |
| "Come, Lord Jesus, be our Guest", *Little Children's Book: for Schools and Families* (Philadelphia, copyright 1885), "Grace at Meat" | Two lines, checked in the scan's text | **Public domain** (1885) | https://archive.org/details/littlechildb00unit |
| John Cennick, "Grace before Meat", *Sacred Hymns for the Children of God* (London, 1741), page 75 | Four lines, credited to Cennick, checked on the page image | **Public domain** (1741) | https://archive.org/details/bim_eighteenth-century_sacred-hymns-for-the-chi_cennick-john_1741 |
| "After Meat", after Cennick, in George Whitefield, *A Collection of Hymns for Social Worship*, 19th edition (London, 1774), page 170 | Four lines, checked on the page image | **Public domain** (1774) | https://archive.org/details/bim_eighteenth-century_a-collection-of-hymns-fo_whitefield-george_1774 |
| "God is great, and God is good", *Gospel Hymns No. 4* (Toronto, 1882), number 84 | Four lines, checked in the scan's text | **Public domain** (1882) | https://archive.org/details/cihm_46977 |
| Edith Rutter Leatham, "Thank you for the world so sweet", *Songs of Cheer for Children* (1929), number 13 | Four lines, credited to Leatham, checked in the scan's text; also in print by 1919 | **Public domain** (in print by 1919) | https://archive.org/details/songsofcheerforc00menn |
| The Selkirk Grace, in Robert Burns, *The Cotter's Saturday Night and Other Poems* (Boston, 1895) | Four lines, checked in the scan's text | **Public domain** (traditional; 1895 printing) | https://archive.org/details/cotterssaturdayn02burn |
| Thomas Ken, the Doxology, *A Manual of Prayers for the Use of the Scholars of Winchester College* (London, 1712), page 134 | Four lines, credited to Ken, checked on the page image | **Public domain** (1712) | https://archive.org/details/bim_eighteenth-century_a-manual-of-prayers-for-_ken-thomas_1712 |
| Thomas Ken, An Evening Hymn, first verse, *A Manual of Prayers* (London, 1697), page 145 | Four lines, credited to Ken, checked on the page image | **Public domain** (1697) | https://archive.org/details/manualofprayersf00kent_0 |
| Mary Lundie Duncan, "An Evening Prayer", *Memoir of Mrs. W. W. Duncan* (Edinburgh, 1841), page 274 | All three verses (the third shown on the page only), credited to Duncan, checked on the page image | **Public domain** (1841) | https://archive.org/details/memoirmrswwdunc00duncgoog |
| Charles Wesley, "Gentle Jesus, meek and mild", first verse, *Hymns and Sacred Poems* (London, 1742), page 194 | Four lines, credited to Wesley, checked on the page image | **Public domain** (1742) | https://archive.org/details/bim_eighteenth-century_hymns-and-sacred-poems-_wesley-john_1742 |
| Isaac Watts, "An Evening Song", verses 3 and 4, *Divine Songs*, second edition (London, 1716), page 36 | Eight lines, credited to Watts, checked on the page image | **Public domain** (1716) | https://archive.org/details/bim_eighteenth-century_divine-songs-attempted-i_watts-isaac-1674-1748_1716 |
| "Now I lay me down to sleep", *The New England Primer* (Worcester: S. A. Howland, 1830s or 1840s); the earlier wording from *The New-England Primer Improved* (1785), page 25 | Four lines in the familiar form, the 1785 wording named in the source line | **Public domain** (19th-century and 1785 printings) | https://archive.org/details/newenglandprimer00hump |
| Berean Standard Bible (the site's own copy, registered above) | Every verse shown, loaded from the site's own files | **Public domain** (dedicated 2023) | https://berean.bible/ |

## Apologetics fields: the Baptist footing — registered 27 November 2026 (source records only; nothing released)

Step 1 of [Plans/APOLOGETICS-FIELDS.md](../Plans/APOLOGETICS-FIELDS.md) (sequence 60). The apologetics study fields
were built almost wholly on Presbyterian sources, and the site's own standard, the Baptist Faith and Message 2000, had
no source record at all. These 58 records, in `content/apologetics/sources/`, give the coming articles Baptist and
public-domain witnesses to cite. **No article cites them yet; nothing has been released.** Each record now states, in
two fields kept out of the site data, what was actually read (`read`) and what text its citations are checked against
(`checked`: `corpus` a copy held here, `edition` a named edition read online, `none` cite and describe only).

**Rights.** The pre-1927 texts are public domain and may be quoted at any length with the translator or edition and an
exact locator (owner, 2026-11-27). Where the only held copy is CCEL's electronic text, the translation itself is public
domain (1885–1900) but CCEL's terms cover its electronic edition, so long extracts are checked against a scan of the
printed volume first. The Baptist Faith and Message is © Southern Baptist Convention: short phrases and a link only;
its live text was opened at bfm.sbc.net on 27 November 2026 (eighteen articles; article VI amended 14 June 2023). The
other four modern SBC documents are cited and summarised, never quoted at length. Leibniz's *Theodicy* is not
registered: its usual English translation (Huggard, 1951) is in copyright.

| Record | Work | Role | Rights | Held as | Checksum (SHA-256, first 16) |
|---|---|---|---|---|---|
| `abstract-of-principles` | Southern Baptist Theological Seminary, *Abstract of Principles (1858)* | Baptist confession | Public domain | Research/Creeds/raw/creeds-json/creeds/abstract_of_principles.json | 3fcb6447826ccbbf |
| `anselm-proslogium` | Anselm of Canterbury, *Proslogium; Monologium; In Behalf of the Fool by Gaunilo; Cur Deus Homo* | Catholic contribution · limited scope | Public domain | downloaded 2026-11-27, table below | below |
| `athanasius-incarnation` | Athanasius of Alexandria, *On the Incarnation of the Word* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-ccel/asset-lc01-d5e964c1e8ccf10c567e/original.txt (NPNF II 4) | patristic manifest |
| `augustine-city-of-god` | Augustine of Hippo, *The City of God* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-patristic-ccel/npnf102.txt | patristic manifest |
| `balfour-theism-humanism` | Arthur James Balfour, *Theism and Humanism (1915)* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |
| `bfm-2000` | Southern Baptist Convention, *The Baptist Faith and Message (2000)* | Baptist confession | © holder: cite and describe, short phrase at most | not held | not held |
| `boyce-abstract` | James P. Boyce, *Abstract of Systematic Theology (1887)* | Baptist exposition | Public domain | sources/library/bulk/ia/abstractofsystem00boyc.txt | 8c11c6181b68f8c9 |
| `butler-analogy` | Joseph Butler, *The Analogy of Religion (1736)* | Historic Christian witness | Public domain | sources/library/bulk/gutenberg/53346.txt | b30d36769dad87d7 |
| `campbell-miracles` | George Campbell, *A Dissertation on Miracles (1762)* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |
| `clarke-demonstration` | Samuel Clarke, *A Demonstration of the Being and Attributes of God (1705)* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |
| `coxe-covenants` | Nehemiah Coxe, *A Discourse of the Covenants that God Made with Men before the Law (1681)* | Baptist exposition | Public domain | sources/library/source-tcp-bulk/asset-bulk-tcp-a34849/original.xml | 12e2145f04243e4c |
| `dagg-church-order` | John L. Dagg, *A Treatise on Church Order (1858)* | Baptist exposition | Public domain | sources/library/bulk/ia/churchorderteati0000jlda.txt | 9573256b73e4caeb |
| `dagg-theology` | John L. Dagg, *Manual of Theology (1857)* | Baptist exposition | Public domain | downloaded 2026-11-27, table below | below |
| `doddridge-evidences` | Philip Doddridge, *Three Sermons on the Evidences of Christianity (1736)* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/bulk/ccel/doddridge_evidences.xml | 9300e56e48a00db2 |
| `dostoevsky-karamazov` | Fyodor Dostoevsky, *The Brothers Karamazov* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `eusebius-church-history` | Eusebius of Caesarea, *Church History* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-ccel/asset-lc01-578925ec9c59158f116f/original.txt (NPNF II 1) | patristic manifest |
| `first-london-1644` | Seven Particular Baptist churches in London, *First London Baptist Confession (1644; second edition 1646)* | Baptist confession | Public domain | sources/library/source-romans45/asset-rb01-73f2404c1011ff4e3d74/original.html (1644); …/asset-rb01-65ea07423bdf6b36e33f/original.html (1646) | 420127370235e868 / d307115ed0d7cbb4 |
| `fuller-gospel-worthy` | Andrew Fuller, *The Gospel Worthy of All Acceptation (1785)* | Baptist exposition | Public domain | sources/library/bulk/ia/bim_eighteenth-century_the-gospel-of-christ-wor_fuller-andrew_1785.txt | 9c51b0d10d09ac1e |
| `fuller-own-witness` | Andrew Fuller, *The Gospel Its Own Witness (1799)* | Baptist exposition | Public domain | sources/library/bulk/ia/gospelitsownwitn00full.txt | 634e941dffdbe754 |
| `gill-body-divinity` | John Gill, *A Body of Doctrinal Divinity (1769)* | Baptist exposition | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-ccel-expansion/asset-expanded-a619b7545669d032e969/original.xml | 3810922d7f30de10 |
| `greenleaf-testimony` | Simon Greenleaf, *An Examination of the Testimony of the Four Evangelists by the Rules of Evidence (1846)* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |
| `guidepost-report-2022` | Guidepost Solutions, for the SBC's Sexual Abuse Task Force, *Report of the Independent Investigation: The SBC Executive Committee's Response to Sexual Abuse Allegations (2022)* | Primary record · not a teaching authority | © holder: cite and describe, short phrase at most | not held | not held |
| `hume-dialogues` | David Hume, *Dialogues Concerning Natural Religion (1779)* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `hume-enquiry` | David Hume, *An Enquiry Concerning Human Understanding (1748)* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `irenaeus-against-heresies` | Irenaeus of Lyons, *Against Heresies* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-patristic-ccel/anf01.txt | ee9c7f0a (manifest) |
| `james-varieties` | William James, *The Varieties of Religious Experience (1902)* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `jerome-illustrious-men` | Jerome, *Lives of Illustrious Men* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-ccel/asset-lc01-594f63cae8240f1abef9/original.txt (NPNF II 3) | patristic manifest |
| `josephus-antiquities` | Flavius Josephus, *Antiquities of the Jews* | Primary record · not a teaching authority | Public domain | sources/gutenberg/josephus-antiquities-2848.txt | bb2e32da8ba3adc1 |
| `justin-first-apology` | Justin Martyr, *First Apology* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-patristic-ccel/anf01.txt | ee9c7f0a (manifest) |
| `leibniz-monadology` | G. W. Leibniz, *The Monadology and Other Philosophical Writings* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |
| `lucian-peregrinus` | Lucian of Samosata, *The Passing of Peregrinus* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `manly-inspiration` | Basil Manly Jr., *The Bible Doctrine of Inspiration Explained and Vindicated (1888)* | Baptist exposition | Public domain | downloaded 2026-11-27, table below | below |
| `mcglothlin-confessions` | W. J. McGlothlin, *Baptist Confessions of Faith (1911)* | Baptist exposition | Public domain | downloaded 2026-11-27, table below | below |
| `mullins-why-true` | E. Y. Mullins, *Why Is Christianity True? Christian Evidences (1905)* | Baptist exposition | Public domain | downloaded 2026-11-27, table below | below |
| `murray-school-of-prayer` | Andrew Murray, *With Christ in the School of Prayer (1885)* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/bulk/ccel/murray_prayer.xml | see its provenance record |
| `new-hampshire-1833` | New Hampshire Baptist State Convention, *New Hampshire Baptist Confession (1833)* | Baptist confession | Public domain | Research/Creeds/raw/ccel-schaff-creeds/creeds3.xml (normalized text 7f031ef1de8880a6) | registered with the creeds collection |
| `origen-contra-celsum` | Origen, *Against Celsus* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-ccel/asset-lc01-a17fdd5c055cff5651f0/original.txt (ANF 4) | patristic manifest |
| `orthodox-creed-1679` | General Baptists of Buckinghamshire and neighbouring counties, *An Orthodox Creed (1679)* | Baptist confession | Public domain | downloaded 2026-11-27, table below | below |
| `paley-evidences` | William Paley, *A View of the Evidences of Christianity (1794)* | Historic Christian witness | Public domain | sources/library/bulk/gutenberg/14780.txt | cd14e068f720a83d |
| `paley-natural-theology` | William Paley, *Natural Theology (1802)* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/bulk/ccel/paley_paleysnatural.xml | a1e0c5d24745abaa |
| `pascal-pensees` | Blaise Pascal, *Pensées* | Catholic contribution · limited scope | Public domain | downloaded 2026-11-27, table below | below |
| `pliny-letters` | Pliny the Younger, *Letters* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `pusey-daniel` | E. B. Pusey, *Daniel the Prophet (1864)* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |
| `ramsay-st-paul` | W. M. Ramsay, *St. Paul the Traveller and the Roman Citizen (1895)* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-ccel/asset-lc01-dfe8fc6d797fb7939419/original.txt | 4e9dd2db84f683e5 |
| `sbc-racial-reconciliation-1995` | Southern Baptist Convention, Atlanta, June 1995, *Resolution on Racial Reconciliation on the 150th Anniversary of the Southern Baptist Convention (1995)* | Primary record · not a teaching authority | © holder: cite and describe, short phrase at most | not held | not held |
| `schweitzer-quest` | Albert Schweitzer, *The Quest of the Historical Jesus (1910)* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `sherlock-tryal` | Thomas Sherlock, *The Tryal of the Witnesses of the Resurrection of Jesus (1729)* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |
| `sorley-moral-values` | W. R. Sorley, *Moral Values and the Idea of God (1918)* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |
| `spurgeon-sermons` | C. H. Spurgeon, *The New Park Street and Metropolitan Tabernacle Pulpit (1855–1917)* | Baptist exposition | Public domain | sources/library/source-spurgeon-gems/ (3,652 files) | per-file provenance records |
| `strauss-life-of-jesus` | David Friedrich Strauss, *The Life of Jesus, Critically Examined* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `suetonius-caesars` | Suetonius, *The Lives of the Twelve Caesars* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `tacitus-annals` | Tacitus, *The Annals* | Primary record · not a teaching authority | Public domain | downloaded 2026-11-27, table below | below |
| `tertullian-apology` | Tertullian, *Apology* | Historic Christian witness | Public domain; CCEL's electronic text, quote the printed translation | sources/library/source-ccel/asset-lc01-ef60b199c53d6146123c/original.txt (ANF 3) | patristic manifest |
| `traditional-statement-2012` | Eric Hankins and signatories, *A Statement of the Traditional Southern Baptist Understanding of God's Plan of Salvation (2012)* | Baptist exposition | © holder: cite and describe, short phrase at most | not held | not held |
| `truth-trust-testimony-2013` | Calvinism Advisory Committee, convened by Frank S. Page, president of the SBC Executive Committee, *Truth, Trust, and Testimony in a Time of Tension (2013)* | Primary record · not a teaching authority | © holder: cite and describe, short phrase at most | not held | not held |
| `warfield-inspiration` | B. B. Warfield, *Revelation and Inspiration (essays first printed 1888–1915)* | Reformed exposition | Public domain | sources/library/bulk/ia/revelationinspir00warf.txt | see its provenance record |
| `west-resurrection` | Gilbert West, *Observations on the History and Evidences of the Resurrection of Jesus Christ (1747)* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |
| `westcott-hort-introduction` | B. F. Westcott and F. J. A. Hort, *The New Testament in the Original Greek: Introduction and Appendix (1882)* | Historic Christian witness | Public domain | downloaded 2026-11-27, table below | below |

**Downloaded 27 November 2026** into `sources/` (the project's raw folder beside this repository) and re-fetched by
`scripts/fetch-sources.py`, which checks each against the checksum below. The Internet Archive files are its OCR text
of a scan of the printed book (`<item>_djvu.txt`); every title page, date and translator was checked in the text.
Project Gutenberg answered automated requests with 503, so its files came from its official mirror, byte for byte the
same.

| File | What | Licence | SHA-256 |
|---|---|---|---|
| [mcglothlin-confessions](sources/archive-org/mcglothlin-baptist-confessions-1911.txt) | W. J. McGlothlin, *Baptist Confessions of Faith* (Philadelphia, 1911), OCR text, Internet Archive item `baptistconfessio00mcgl` · prints the Orthodox Creed (1678/79), the First London Confession and the other older Baptist confessions | Public domain (US, 1911) | a7e4b53e376712db |
| [mullins-why-true](sources/archive-org/mullins-why-is-christianity-true-1905.txt) | E. Y. Mullins, *Why Is Christianity True?* (Chicago, 1905), OCR text, item `whyischristianit00mull` | Public domain (US, 1905) | a2aca1f1af88894e |
| [manly-inspiration](sources/archive-org/manly-bible-doctrine-of-inspiration-1888.txt) | Basil Manly Jr., *The Bible Doctrine of Inspiration* (New York, 1888), OCR text, item `bibledoctrineofi00manl` | Public domain (US, 1888) | 3a33842d4a96dda3 |
| [dagg-theology](sources/archive-org/dagg-manual-of-theology-1858.txt) | John L. Dagg, *Manual of Theology* (Charleston, 1858 printing), OCR text, item `manualoftheology02dagg` | Public domain (US, 1858) | a95b56f148bc2bac |
| [clarke-demonstration](sources/archive-org/clarke-demonstration-1706.txt) | Samuel Clarke, *A Demonstration of the Being and Attributes of God* (London, 1706), OCR text | Public domain (1706) | 8e80e93ebc707082 |
| [campbell-miracles](sources/archive-org/campbell-dissertation-on-miracles-1762.txt) | George Campbell, *A Dissertation on Miracles* (Edinburgh, 1762), OCR text, item `dissertationonmi00camp` | Public domain (1762) | 13b9385688c75e6c |
| [sherlock-tryal](sources/archive-org/sherlock-tryal-of-the-witnesses-1729.txt) | Thomas Sherlock, *The Tryal of the Witnesses of the Resurrection of Jesus* (London, 1729), OCR text | Public domain (1729) | 980d0864a9130616 |
| [west-resurrection](sources/archive-org/west-observations-resurrection-1747.txt) | Gilbert West, *Observations on the History and Evidences of the Resurrection* (London, 1747), OCR text, item `observationsonhi00west` | Public domain (1747) | 4aa3428d9b01be5a |
| [greenleaf-testimony](sources/archive-org/greenleaf-testimony-of-the-evangelists-1846.txt) | Simon Greenleaf, *An Examination of the Testimony of the Four Evangelists* (Boston, 1846), OCR text, item `examinationoftes00gree` | Public domain (US, 1846) | 4aed8c28df452e69 |
| [strauss-life-of-jesus](sources/archive-org/strauss-life-of-jesus-eliot-1860-v1.txt) | D. F. Strauss, *The Life of Jesus, Critically Examined*, tr. Marian Evans (George Eliot), vol. 1 (New York, 1860), OCR text, item `lifeofjesuscriti01stra` | Public domain (translation 1846; this printing 1860) | db765c37a772b25a |
| [schweitzer-quest](sources/archive-org/schweitzer-quest-1910.txt) | Albert Schweitzer, *The Quest of the Historical Jesus*, tr. W. Montgomery (London, 1910), OCR text, item `questofhistorica00schwrich` | Public domain (US, 1910) | 5291a9149a6ca494 |
| [westcott-hort-introduction](sources/archive-org/westcott-hort-introduction-1882.txt) | Westcott and Hort, *The New Testament in the Original Greek: Introduction and Appendix* (New York, 1882), OCR text, item `newtestamentinor82west` | Public domain (1882) | 287c4f7600d68e78 |
| [pusey-daniel](sources/archive-org/pusey-daniel-the-prophet-1868.txt) | E. B. Pusey, *Daniel the Prophet* (Oxford, 1868 printing), OCR text, item `a604991500puseuoft` | Public domain (1864; this printing 1868) | cc42d8a946093c0f |
| [sorley-moral-values](sources/archive-org/sorley-moral-values-1918.txt) | W. R. Sorley, *Moral Values and the Idea of God* (Aberdeen, 1918), OCR text, item `moralvaluesandth00sorluoft` | Public domain (US, 1918) | 8120346225af6242 |
| [balfour-theism-humanism](sources/archive-org/balfour-theism-and-humanism-1915.txt) | A. J. Balfour, *Theism and Humanism* (London, 1915), OCR text, item `theismandhumanis00balfuoft` | Public domain (US, 1915) | 1cfc673c8c5c8670 |
| [anselm-proslogium](sources/archive-org/anselm-deane-1903.txt) | Anselm, *Proslogium; Monologium; In Behalf of the Fool* (Gaunilo); *Cur Deus Homo*, tr. S. N. Deane (Chicago: Open Court, 1903), OCR text, item `stanselmeproslog00anseuoft` | Public domain (US, 1903) | 5a578093b4b8c6a8 |
| [leibniz-monadology](sources/archive-org/leibniz-monadology-latta-1898.txt) | G. W. Leibniz, *The Monadology and Other Philosophical Writings*, tr. Robert Latta (Oxford, 1898), OCR text, item `monadologyotherp00gott` | Public domain (1898) | 5b351722a99fbde4 |
| [tacitus-annals](sources/archive-org/tacitus-annals-church-brodribb-1884.txt) | Tacitus, *Annals*, tr. A. J. Church and W. J. Brodribb (London, 1884), OCR text, item `annalstranslated00taci` | Public domain (1884) | f90b0f68a784154b |
| [lucian-peregrinus](sources/archive-org/lucian-works-fowler-1905-v4.txt) | *The Works of Lucian of Samosata*, tr. H. W. and F. G. Fowler, vol. 4 (Oxford, 1905), with *The Passing of Peregrinus*, OCR text, item `worksoflucianofs04luci` | Public domain (1905) | b1cd55bffd038f4a |
| [hume-enquiry](sources/gutenberg/hume-enquiry-9662.txt) | David Hume, *An Enquiry Concerning Human Understanding*, Project Gutenberg #9662 | Public domain in the US (Project Gutenberg edition) | 647459bc720d0fe0 |
| [hume-dialogues](sources/gutenberg/hume-dialogues-4583.txt) | David Hume, *Dialogues Concerning Natural Religion*, Project Gutenberg #4583 | Public domain in the US (Project Gutenberg edition) | a6e4592ad61467f6 |
| [pascal-pensees](sources/gutenberg/pascal-pensees-trotter-18269.txt) | Blaise Pascal, *Pensées*, tr. W. F. Trotter, Project Gutenberg #18269 | Public domain in the US (Project Gutenberg edition) | be863330cafa658e |
| [pliny-letters](sources/gutenberg/pliny-letters-melmoth-2811.txt) | Pliny the Younger, *Letters*, tr. William Melmoth, Project Gutenberg #2811 | Public domain in the US (Project Gutenberg edition) | 38246747bde7ef4d |
| [suetonius-caesars](sources/gutenberg/suetonius-caesars-6400.txt) | Suetonius, *The Lives of the Twelve Caesars*, tr. Alexander Thomson rev. T. Forester, Project Gutenberg #6400 | Public domain in the US (Project Gutenberg edition) | ce62a16afa01bbf5 |
| [dostoevsky-karamazov](sources/gutenberg/dostoevsky-karamazov-garnett-28054.txt) | Fyodor Dostoevsky, *The Brothers Karamazov*, tr. Constance Garnett, Project Gutenberg #28054 | Public domain in the US (Project Gutenberg edition) | 2e75c187cb750df3 |
| [james-varieties](sources/gutenberg/james-varieties-621.txt) | William James, *The Varieties of Religious Experience*, Project Gutenberg #621 | Public domain in the US (Project Gutenberg edition) | bcfadbaeb796fdd8 |

## Apologetics fields: the 21 articles corrected — registered 27 November 2026 (nothing released)

Step 2 of [Plans/APOLOGETICS-FIELDS.md](../Plans/APOLOGETICS-FIELDS.md) (sequence 60). The 21 existing field articles
now cite the Baptist footing registered above: the Baptist Faith and Message 2000 by article in all 21 (short phrases
only, each checked at bfm.sbc.net on 27 November 2026), the Abstract of Principles (articles IV, V and VIII), the 2012
Traditional Statement and the 2013 Calvinism Advisory Committee report (described, short phrases at most), the 1995
resolution and the 2022 Guidepost report (summarised, naming no one the report does not name), Hume's *Enquiry* X and
Campbell's *Dissertation* (public domain, from the held copies above). One new source record:

| Record | Work | Role | Rights | Held as |
|---|---|---|---|---|
| `nicene-creed-381` | The Nicene Creed (381), traditional English text with the Western "and the Son" clause | Historic Christian witness | Public domain; the transcription is The Unlicense | This site's own creeds collection, `/study/creeds/nicene-creed-381`, from the Creeds.json transcription registered above (2026-10-17) |

It replaces the Church of England's copyrighted text (record `creed`) in the `god` and `jesus` articles. `creed` stays
for the one article that still cites it (`islam-trinity`). Each cited source's `read` field now says what was read for
these corrections; the Kruger blog post and the Codex Sinaiticus page refused automated access and are cited as whole
pages, unread.

## Apologetics fields: the step-6 samples — registered 27 November 2026 (nothing released)

Step 6 of [Plans/APOLOGETICS-FIELDS.md](../Plans/APOLOGETICS-FIELDS.md) (sequence 60) wrote the first real article of
seven formats, all in the Jesus & resurrection list: `resurrection-case` (essay), `penal-substitution-objections`
(objections and replies), `easter-alternatives` (views compared), `atonement-timeline` (timeline), `hume-miracles`
(key figure), `jesus-outside-nt` (reading) and `titles-of-jesus` (glossary). They cite 23 new source records, below.
Every existing source an article cites now says in its `read` field what was read for it.

**Extracts.** `jesus-outside-nt` is the only article that quotes historic texts at length (463 words in six extracts),
each from an edition now named in its source's `publicDomain` record: Tacitus, *Annals* 15.44 (Church and Brodribb,
1884); Josephus, *Antiquities* 18.63-64 and 20.200 (Whiston, 1737); Pliny, *Letters* 10.96-97 (Melmoth revised by
Bosanquet); Suetonius, *Claudius* 25 (Thomson revised by Forester); Lucian, *Peregrinus* 11 and 13 (H. W. and F. G.
Fowler, 1905). Pliny's and Suetonius's revisers' death years were not found, so those two are public domain in the US
(published before 1931), worldwide status unconfirmed; the site is published from the US.

**In copyright, cite only, not held** (role "Scholarship · described, not quoted", `checked: none`; described in our
own words, never quoted, no page numbers invented):

| Record | Work | Planned use |
|---|---|---|
| `van-voorst-outside-nt` | Robert E. Van Voorst, *Jesus Outside the New Testament* (Eerdmans, 2000) | the Roman and Jewish witnesses (`jesus-outside-nt`); later mythicism |
| `meier-marginal-jew` | John P. Meier, *A Marginal Jew*, vol. 1 (Doubleday, 1991) | Josephus and the other non-Christian writers (`jesus-outside-nt`) |
| `wright-resurrection-son-of-god` | N. T. Wright, *The Resurrection of the Son of God* (Fortress, 2003) | what resurrection meant to Jews (`resurrection-case`) |
| `habermas-licona-case` | Gary R. Habermas and Michael R. Licona, *The Case for the Resurrection of Jesus* (Kregel, 2004) | the minimal-facts method (`resurrection-case`) |
| `allison-resurrecting-jesus` | Dale C. Allison Jr., *Resurrecting Jesus* (T&T Clark, 2005) | a cautious weighing of the tomb and the visions (`resurrection-case`, `easter-alternatives`) |
| `ludemann-resurrection` | Gerd Lüdemann, *The Resurrection of Jesus* (SCM/Fortress, 1994) | the vision explanation (`easter-alternatives`) |
| `ehrman-how-jesus-became-god` | Bart D. Ehrman, *How Jesus Became God* (HarperOne, 2014) | burial doubted; historians and miracles (`easter-alternatives`) |
| `crossan-revolutionary-biography` | John Dominic Crossan, *Jesus: A Revolutionary Biography* (HarperSanFrancisco, 1994) | the no-tomb view (`easter-alternatives`) |
| `abelard-romans` | Peter Abelard, *Commentary on the Epistle to the Romans*, tr. Cartwright (CUA Press, 2011) | the moral-influence view (`atonement-timeline`) |
| `aulen-christus-victor` | Gustaf Aulén, *Christus Victor*, tr. Hebert (SPCK, 1931); public domain in the US from 1 January 2027 | the three types of atonement teaching (`atonement-timeline`) |
| `chalke-mann-lost-message` | Steve Chalke and Alan Mann, *The Lost Message of Jesus* (Zondervan, 2003) | the "cosmic child abuse" objection (`penal-substitution-objections`) |
| `earman-abject-failure` | John Earman, *Hume's Abject Failure* (OUP, 2000) | a sceptic's critique of Hume (`hume-miracles`) |
| `keener-miracles` | Craig S. Keener, *Miracles* (Baker Academic, 2011) | modern eyewitness claims and the reply to Hume (`hume-miracles`) |
| `sep-hume` | Hsueh Qu and Elizabeth S. Radcliffe, "David Hume", *Stanford Encyclopedia of Philosophy* (read online 27 November 2026) | Hume's life dates (`hume-miracles`) |

**Public domain, read online, not held** (`checked: edition`):

| Record | Work | Planned use |
|---|---|---|
| `aquinas-passion` | Thomas Aquinas, *Summa Theologiae* III q. 48, English Dominican translation (1920), New Advent edition | satisfaction (`atonement-timeline`) |
| `calvin-institutes-redeemer` | John Calvin, *Institutes* II.16, tr. Beveridge (1845), CCEL edition | the Redeemer's office; God's love before the reconciliation (`atonement-timeline`, `penal-substitution-objections`) |

**Held in the corpus, rights to check:** `luther-galatians`, Luther's *Galatians* in Theodore Graebner's abridged
translation (Zondervan, 1949), CCEL file `sources/library/bulk/ccel/luther_galatians.xml`. CCEL records that its
copyright was not renewed; until that is confirmed it is cited and described, never quoted (`atonement-timeline`,
Galatians 3:13).

**Downloaded 27 November 2026** into `sources/` and re-fetched by `scripts/fetch-sources.py`. Each was read online by
the article's writer first; the job then downloaded the same Internet Archive OCR text, byte for byte the file the
writer read, and its records now say `checked: corpus`.

| File | What | Licence | SHA-256 |
|---|---|---|---|
| [strauss-life-of-jesus-v2](sources/archive-org/strauss-life-of-jesus-eliot-1860-v2.txt) | D. F. Strauss, *The Life of Jesus, Critically Examined*, tr. Marian Evans (George Eliot), vol. 2 (New York, 1860), OCR text, item `lifeofjesuscriti02stra` · section 140, on the death and resurrection, read for `easter-alternatives` (record `strauss-life-of-jesus`) | Public domain (translation 1846; this printing 1860) | 3ee0e4e9c891a54c |
| [lake-historical-evidence](sources/archive-org/lake-historical-evidence-resurrection-1907.txt) | Kirsopp Lake, *The Historical Evidence for the Resurrection of Jesus Christ* (London and New York, 1907), OCR text, item `historicaleviden00lakeuoft` · the wrong-tomb view, chapter VII | Public domain (US, 1907; Lake d. 1946) | 63c8261326162ebd |
| [racovian-catechism](sources/archive-org/racovian-catechism-rees-1818.txt) | *The Racovian Catechism*, tr. Thomas Rees (London, 1818), OCR text, item `racoviancatechis00rees` · the Socinian case against satisfaction | Public domain (1818) | d0dc78cdd698e85a |
| [grotius-satisfaction](sources/archive-org/grotius-satisfaction-foster-1889.txt) | Hugo Grotius, *A Defence of the Catholic Faith concerning the Satisfaction of Christ*, tr. F. H. Foster (Andover, 1889), OCR text, item `defenceofcatholi00grot_0` · the governmental view | Public domain (US, 1889) | 9aca60f158a09d66 |
| [kant-religion](sources/archive-org/kant-religion-semple-1838.txt) | Immanuel Kant, *Religion within the Boundary of Pure Reason*, tr. J. W. Semple (Edinburgh, 1838), OCR text, item `religionwithin00kantuoft` · "guilt cannot be transferred" | Public domain (1838) | 1fecac27c327e9bf |
| [campbell-nature-atonement](sources/archive-org/campbell-nature-of-the-atonement-1867.txt) | John McLeod Campbell, *The Nature of the Atonement*, 2nd ed. (London, 1867), OCR text, item `natureatonement01campgoog` | Public domain (1867; Campbell d. 1872) | b052804a6248cba0 |
| [dale-atonement](sources/archive-org/dale-atonement-1875.txt) | R. W. Dale, *The Atonement* (London, 1875), OCR text, item `atonementcongre00dalegoog` | Public domain (1875; Dale d. 1895) | d93ec2be65eb34a3 |

**Corrections found on the way.** The `west-resurrection` note no longer says West "set out to disprove the
resurrection": his own Introduction (pp. v-ix) says he began by examining the charge that the evangelists contradict
one another. The held Boyce scan is the 1882 printing for his students, not the 1887 edition the record's title
names; the `read` field says so and the title waits for a job that re-reviews its citing studies. The held Dagg file
is volume 2, the *Treatise on Church Order*, not the theology volume; no step-6 article cites it.

## Apologetics fields: Jesus & resurrection — registered 27 November 2026 (nothing released)

Step 7 of [Plans/APOLOGETICS-FIELDS.md](../Plans/APOLOGETICS-FIELDS.md) (sequence 60) finished the Jesus & resurrection
list: four articles deepened (`cross`, `jesus`, `miracles`, `resurrection`) and eight written (`crucifixion-history`,
`virgin-birth`, `mythicism`, `messianic-prophecy`, `trilemma`, `quests-timeline`, `gospels-as-history`,
`jesus-claims`). They cite 27 new source records, below. Every existing source they quote now says in its `read` field
what was read for step 7.

**Quotations.** Short quotations only, each from a held public-domain text: Duncan's trilemma sentence (1871, p. 109,
quoted whole); Schweitzer (1910 translation, pp. 4, 78, 369, 401); Mullins (1905); Papias as Eusebius preserves him
(NPNF, 1890); Irenaeus, Justin and Ignatius (ANF vol. 1, 1885; `justin-dialogue-trypho` and `ignatius-letters` now
carry a `publicDomain` record); Manly (1888); Greenleaf (1846), quoting Paley; Ramsay (1895); Josephus (Whiston);
Pliny (Melmoth); the Nicene Creed and the Definition of Chalcedon from the site's creeds collection. C. S. Lewis is in
copyright in the US: `trilemma` and `jesus-claims` describe his argument and never quote it. The Jewish readings in
`messianic-prophecy` are stated from Troki and from the Driver and Neubauer translations, described in our own words.

**In copyright, cite only, not held** (role "Scholarship · described, not quoted", `checked: none`; described in our
own words, never quoted, no page numbers invented; each address is an Open Library search, not a copy):

| Record | Work | Planned use |
|---|---|---|
| `ehrman-did-jesus-exist` | Bart D. Ehrman, *Did Jesus Exist?* (HarperOne, 2012) | the reply to mythicism (`mythicism`, `crucifixion-history`, `quests-timeline`, `resurrection`) |
| `carrier-historicity` | Richard Carrier, *On the Historicity of Jesus* (Sheffield Phoenix, 2014) | the mythicist case in its own terms (same articles) |
| `casey-mythicist-myths` | Maurice Casey, *Jesus: Evidence and Argument or Mythicist Myths?* (Bloomsbury T&T Clark, 2014) | a non-Christian scholar's reply to mythicism (`mythicism`, `crucifixion-history`, `quests-timeline`) |
| `bauckham-eyewitnesses` | Richard Bauckham, *Jesus and the Eyewitnesses* (Eerdmans, 2006; 2nd edn 2017) | Papias, names and testimony (`gospels-as-history`, `quests-timeline`) |
| `burridge-what-are-gospels` | Richard A. Burridge, *What Are the Gospels?* (CUP, 1992; 2nd edn Eerdmans, 2004) | the Gospels as ancient lives (`gospels-as-history`) |
| `keith-le-donne-criteria` | Chris Keith and Anthony Le Donne, eds, *Jesus, Criteria, and the Demise of Authenticity* (T&T Clark, 2012) | the critique of the criteria (`gospels-as-history`, `quests-timeline`) |
| `allison-constructing-jesus` | Dale C. Allison Jr., *Constructing Jesus* (Baker Academic, 2010) | memory and the "gist" (`gospels-as-history`, `quests-timeline`) |
| `ehrman-jesus-before-gospels` | Bart D. Ehrman, *Jesus Before the Gospels* (HarperOne, 2016) | memory and distortion (`gospels-as-history`, `quests-timeline`) |
| `hurtado-lord-jesus-christ` | Larry W. Hurtado, *Lord Jesus Christ* (Eerdmans, 2003) | early devotion to Jesus (`jesus`, `jesus-claims`, `trilemma`) |
| `bauckham-god-of-israel` | Richard Bauckham, *Jesus and the God of Israel* (Eerdmans, 2008) | Jesus within the identity of Israel's God (`jesus`, `jesus-claims`, `trilemma`) |
| `lewis-mere-christianity` | C. S. Lewis, *Mere Christianity* (Geoffrey Bles, 1952), book 2, chapter 3 | the trilemma, described (`jesus`, `jesus-claims`, `trilemma`) |
| `machen-virgin-birth` | J. Gresham Machen, *The Virgin Birth of Christ* (Harper, 1930); US public domain from 1 January 2026, but no copy held | the classic defence (`virgin-birth`) |
| `brown-birth-messiah` | Raymond E. Brown, *The Birth of the Messiah* (Doubleday, 1977; updated 1993) | the infancy narratives (`virgin-birth`) |
| `brown-jewish-objections` | Michael L. Brown, *Answering Jewish Objections to Jesus*, vol. 3 (Baker, 2003) | replies on Isaiah 7 and 53, Psalm 22, Daniel 9, Micah 5 (`messianic-prophecy`, `virgin-birth`) |
| `hengel-crucifixion` | Martin Hengel, *Crucifixion in the Ancient World* (SCM/Fortress, 1977) | Roman crucifixion and its shame (`cross`, `crucifixion-history`) |
| `sanders-jesus-judaism` | E. P. Sanders, *Jesus and Judaism* (SCM/Fortress, 1985) | the secure facts; the third quest (`gospels-as-history`, `quests-timeline`, `trilemma`) |
| `bultmann-jesus-word` | Rudolf Bultmann, *Jesus and the Word* (1926; English 1934) | the "no quest" period (`quests-timeline`) |
| `robinson-new-quest` | James M. Robinson, *A New Quest of the Historical Jesus* (SCM, 1959) | the new quest (`quests-timeline`) |
| `neill-wright-interpretation` | Stephen Neill and N. T. Wright, *The Interpretation of the New Testament 1861–1986* (OUP, 1988) | the history of the quests; "third quest" (`quests-timeline`) |
| `funk-five-gospels` | Robert W. Funk, Roy W. Hoover and the Jesus Seminar, *The Five Gospels* (Macmillan, 1993) | the Jesus Seminar (`gospels-as-history`, `quests-timeline`) |
| `wright-jesus-victory` | N. T. Wright, *Jesus and the Victory of God* (SPCK/Fortress, 1996) | the third quest (`quests-timeline`) |

**Public domain, held in the corpus or on the site** (`checked: corpus`):

| Record | Work | Held as | Planned use |
|---|---|---|---|
| `ignatius-letters` | Ignatius of Antioch, *Letters*, ANF vol. 1 (1885), tr. Roberts and Donaldson | CCEL export `sources/library/source-patristic-ccel/anf01.txt` | the virgin birth; "our God, Jesus Christ" (`virgin-birth`, `jesus-claims`) |
| `justin-dialogue-trypho` | Justin Martyr, *Dialogue with Trypho*, ANF vol. 1 (1885), tr. Dods and Reith | the same file | Trypho's readings of Isaiah 7; "a magician, and a deceiver of the people" (`virgin-birth`, `messianic-prophecy`, `trilemma`) |
| `chalcedon-definition-451` | The Definition of Chalcedon (451), traditional English text | the site's creeds collection, `/study/creeds/chalcedonian-definition-451` | "truly God and truly man" (`jesus`, `jesus-claims`, `trilemma`) |

**Downloaded 27 November 2026** into `sources/` and re-fetched by `scripts/fetch-sources.py`:

| File | What | Licence | SHA-256 |
|---|---|---|---|
| [troki-faith-strengthened](sources/archive-org/troki-faith-strengthened-mocatta-1851.txt) | Isaac of Troki, *Faith Strengthened* (*Chizzuk Emunah*), tr. Moses Mocatta (London, 1851), OCR text, item `faithstrengthene00trok` · part 1, chapters 1, 21, 22, 33 and 42: the Jewish readings of Isaiah 7 and 53, Micah 5 and Daniel 9 (`messianic-prophecy`, `virgin-birth`, `jesus`) | Public domain (1851; Troki d. 1594, Mocatta d. 1857) | ea7bef4e2b4a1cf9 |
| [driver-neubauer-isaiah-53](sources/archive-org/driver-neubauer-isaiah-53-jewish-interpreters-v2-1877.txt) | S. R. Driver and A. Neubauer, trs, *The Fifty-Third Chapter of Isaiah according to the Jewish Interpreters*, vol. 2 (Oxford, 1877), OCR text, item `fiftythirdchapte02neub` · the Targum (pp. 5–6) and Rashi (pp. 37–40) (`messianic-prophecy`) | Public domain (1877; Driver d. 1914, Neubauer d. 1907) | bd28ea3d318e12ec |
| [duncan-colloquia](sources/archive-org/duncan-colloquia-peripatetica-knight-1871.txt) | John Duncan, *Colloquia Peripatetica*, notes by William Knight (Edinburgh, 1871), OCR text, item `colloquiaperipat00dunciala` · "Christ: the Trilemma", p. 109 (`trilemma`, `jesus`) | Public domain (1871; Duncan d. 1870, Knight d. 1916) | 4de5ee20f2f0cd87 |

## Apologetics fields: God & reality — registered 27 November 2026 (nothing released)

Step 8 of [Plans/APOLOGETICS-FIELDS.md](../Plans/APOLOGETICS-FIELDS.md) (sequence 60) finished the God & reality
list: three articles deepened (`morality`, `science`, `why-anything`) and sixteen written (`contingency-argument`,
`kalam-argument`, `five-ways`, `paley-hume`, `ontological-argument`, `euthyphro`, `consciousness`,
`argument-from-reason`, `religious-experience`, `fine-tuning`, `creation-views`, `apologetic-methods`,
`science-faith-history`, `god-reality-glossary`, `moral-argument`, `arguments-map`). They cite the 38 new source records
below. Every existing source they read now says in its `read` field what was read for step 8 (Mullins, Fuller, Sorley,
Clarke, Leibniz, Anselm, Hume's two works, James, Balfour, Paley and the Baptist Faith and Message).

**Quotations.** Short quotations only, each from a held public-domain text or an official text: Aquinas (Dominican
translation, 1911/1920), Paley (Ware's edition of 1879, Paley's own words), Hume's *Dialogues*, Anselm and Gaunilo
(Deane, 1903) in the three readings, whose extracts name the edition their source's `publicDomain` record gives;
Mullins (1905); Fuller (1799); Sorley (1918), quoting Rashdall (1907); Kant (Abbott, 1873); Clarke (1706); Leibniz
(Latta, 1898); James (1902); Balfour (1915); Draper (1874); White (1896); Hodge (1874); Darwin (1859, and his 1881
letter); Plato (Jowett); and the Baptist Faith and Message 2000 from bfm.sbc.net (articles I, II, III, IV and XII).
C. S. Lewis is in copyright in the US and is described, never quoted. `creation-views` states four views and does not
choose; the Answers in Genesis and Reasons to Believe statements were read online, and the BioLogos page refused
automated access (HTTP 429), so BioLogos is described from general knowledge and its record says so.

**In copyright or online statements, cite only, not held** (`checked: none`; described in our own words, never
quoted, no page numbers invented; book addresses are library catalogue searches, not copies):

| Record | Work | Role | Used by |
|---|---|---|---|
| `adams-finite-infinite` | Robert Merrihew Adams (Oxford University Press, 1999), *Finite and Infinite Goods: A Framework for Ethics* | described, not quoted | `euthyphro`, `moral-argument` |
| `aig-statement-of-faith` | Answers in Genesis, *Statement of Faith* | primary record, described | `creation-views` |
| `alston-perceiving-god` | William P. Alston (Ithaca: Cornell University Press, 1991), *Perceiving God: The Epistemology of Religious Experience* | described, not quoted | `arguments-map`, `god-reality-glossary`, `religious-experience` |
| `baggett-walls-good-god` | David Baggett and Jerry L. Walls (Oxford University Press, 2011), *Good God: The Theistic Foundations of Morality* | described, not quoted | `euthyphro`, `moral-argument` |
| `barnes-lewis-fortunate` | Geraint F. Lewis and Luke A. Barnes (Cambridge University Press, 2016), *A Fortunate Universe: Life in a Finely Tuned Cosmos* | described, not quoted | `arguments-map`, `fine-tuning`, `god-reality-glossary`, `kalam-argument` |
| `bgv-2003` | Arvind Borde, Alan H. Guth and Alexander Vilenkin (Physical Review Letters 90, 151301, 2003), *Inflationary spacetimes are not past-complete* | described, not quoted | `arguments-map`, `god-reality-glossary`, `kalam-argument`, `science-faith-history`, `why-anything` |
| `biologos-beliefs` | BioLogos, *Our Mission and Values* | primary record, described | `creation-views` |
| `blackwell-natural-theology` | William Lane Craig and J. P. Moreland, editors (Chichester: Wiley-Blackwell, 2009), *The Blackwell Companion to Natural Theology* | described, not quoted | `arguments-map`, `fine-tuning`, `god-reality-glossary` |
| `brooke-science-religion` | John Hedley Brooke (Cambridge University Press, 1991), *Science and Religion: Some Historical Perspectives* | described, not quoted | `argument-from-reason`, `god-reality-glossary`, `science`, `science-faith-history` |
| `chalmers-conscious-mind` | David J. Chalmers (Oxford University Press, 1996), *The Conscious Mind: In Search of a Fundamental Theory* | described, not quoted | `consciousness` |
| `cowan-five-views` | Steven B. Cowan, editor (Grand Rapids: Zondervan, 2000), *Five Views on Apologetics* | described, not quoted | `apologetic-methods`, `god-reality-glossary` |
| `craig-kalam` | William Lane Craig (London: Macmillan, 1979), *The Kalam Cosmological Argument* | described, not quoted | `arguments-map`, `kalam-argument`, `why-anything` |
| `feser-aquinas` | Edward Feser (Oxford: Oneworld, 2009), *Aquinas: A Beginner's Guide* | described, not quoted | `five-ways` |
| `hagopian-genesis-debate` | David G. Hagopian, editor (Mission Viejo: Crux Press, 2001), *The Genesis Debate: Three Views on the Days of Creation* | described, not quoted | `creation-views`, `science` |
| `lewis-miracles` | C. S. Lewis (London: Geoffrey Bles, 1947; chapter 3 revised 1960), *Miracles: A Preliminary Study* | described, not quoted | `argument-from-reason`, `arguments-map`, `god-reality-glossary` |
| `mackie-miracle-theism` | J. L. Mackie (Oxford: Clarendon Press, 1982), *The Miracle of Theism: Arguments for and against the Existence of God* | described, not quoted | `kalam-argument` |
| `moreland-consciousness` | J. P. Moreland (New York: Routledge, 2008), *Consciousness and the Existence of God: A Theistic Argument* | described, not quoted | `consciousness` |
| `nagel-mind-cosmos` | Thomas Nagel (Oxford University Press, 2012), *Mind and Cosmos: Why the Materialist Neo-Darwinian Conception of Nature Is Almost Certainly False* | described, not quoted | `argument-from-reason`, `arguments-map`, `consciousness`, `god-reality-glossary`, `religious-experience` |
| `numbers-galileo-jail` | Ronald L. Numbers, editor (Cambridge, MA: Harvard University Press, 2009), *Galileo Goes to Jail and Other Myths about Science and Religion* | described, not quoted | `science`, `science-faith-history` |
| `oppy-arguing-gods` | Graham Oppy (Cambridge University Press, 2006), *Arguing about Gods* | described, not quoted | `apologetic-methods`, `argument-from-reason`, `arguments-map`, `consciousness`, `contingency-argument`, `fine-tuning`, `five-ways`, `god-reality-glossary`, `kalam-argument`, `ontological-argument`, `why-anything` |
| `plantinga-nature-necessity` | Alvin Plantinga (Oxford: Clarendon Press, 1974), *The Nature of Necessity* | described, not quoted | `arguments-map`, `god-reality-glossary`, `ontological-argument` |
| `plantinga-warranted-belief` | Alvin Plantinga (Oxford University Press, 2000), *Warranted Christian Belief* | described, not quoted | `apologetic-methods`, `god-reality-glossary` |
| `plantinga-where-conflict` | Alvin Plantinga (Oxford University Press, 2011), *Where the Conflict Really Lies: Science, Religion, and Naturalism* | described, not quoted | `argument-from-reason`, `arguments-map`, `god-reality-glossary`, `science` |
| `pruss-psr` | Alexander R. Pruss (Cambridge University Press, 2006), *The Principle of Sufficient Reason: A Reassessment* | described, not quoted | `contingency-argument`, `five-ways`, `why-anything` |
| `rtb-statement-of-faith` | Reasons to Believe, *Statement of Faith* | primary record, described | `creation-views` |
| `sober-design` | Elliott Sober (Cambridge University Press, 2019), *The Design Argument* | described, not quoted | `arguments-map`, `fine-tuning`, `god-reality-glossary` |
| `street-darwinian-dilemma` | Sharon Street (Philosophical Studies 127, 2006, pp. 109–166), *A Darwinian Dilemma for Realist Theories of Value* | described, not quoted | `argument-from-reason`, `arguments-map`, `moral-argument`, `morality` |
| `swinburne-existence-god` | Richard Swinburne (Oxford: Clarendon Press, 2004), *The Existence of God (second edition)* | described, not quoted | `arguments-map`, `fine-tuning`, `god-reality-glossary`, `religious-experience` |
| `wielenberg-robust-ethics` | Erik J. Wielenberg (Oxford University Press, 2014), *Robust Ethics: The Metaphysics and Epistemology of Godless Normative Realism* | described, not quoted | `arguments-map`, `euthyphro`, `god-reality-glossary`, `moral-argument`, `morality` |

**Public domain, held** (`checked: corpus`; each downloaded file is in the table after this one):

| Record | Work | Checked | Used by |
|---|---|---|---|
| `aquinas-summa-part1` | Thomas Aquinas · translated by the Fathers of the English Dominican Province, *Summa Theologica, Part I (Prima Pars)* | corpus | `apologetic-methods`, `arguments-map`, `five-ways`, `god-reality-glossary`, `kalam-argument`, `why-anything` |
| `darwin-life-letters` | Charles Darwin · edited by Francis Darwin, *The Life and Letters of Charles Darwin, volume I (1887)* | corpus | `argument-from-reason` |
| `darwin-origin` | Charles Darwin, *On the Origin of Species (1859)* | corpus | `paley-hume`, `science-faith-history` |
| `draper-conflict` | John William Draper, *History of the Conflict between Religion and Science (1874)* | corpus | `science`, `science-faith-history` |
| `hodge-darwinism` | Charles Hodge, *What Is Darwinism? (1874)* | corpus | `creation-views`, `paley-hume`, `science`, `science-faith-history` |
| `kant-critique-pure-reason` | Immanuel Kant · translated by J. M. D. Meiklejohn, *Critique of Pure Reason (1781; English translation 1855)* | corpus | `ontological-argument` |
| `kant-practical-reason` | Immanuel Kant · translated by Thomas Kingsmill Abbott, *Critique of Practical Reason (1788; English translation 1873)* | corpus | `arguments-map`, `moral-argument` |
| `plato-euthyphro` | Plato · translated by Benjamin Jowett, *Euthyphro* | corpus | `euthyphro`, `god-reality-glossary` |
| `white-warfare` | Andrew Dickson White, *A History of the Warfare of Science with Theology in Christendom (1896)* | corpus | `science`, `science-faith-history` |

**Downloaded 27 November 2026** into `sources/` and re-fetched by `scripts/fetch-sources.py`. Project Gutenberg files
were fetched by number; the Paley file is the Internet Archive OCR of the 1879 Ware edition (its first name in this
job's notes, `paley-natural-theology-1802.txt`, was wrong about the edition and was corrected before registration):

| File | What | Licence | SHA-256 |
|---|---|---|---|
| [aquinas-summa-part1](sources/gutenberg/aquinas-summa-part1-dominican-17611.txt) | Thomas Aquinas, *Summa Theologica* Part I (QQ. 1–26), tr. Fathers of the English Dominican Province (1911; 2nd edn 1920), Project Gutenberg #17611 · I, q. 2, a. 3, the five ways (`five-ways`, `contingency-argument`, `why-anything`, the glossary) | Public domain (1911/1920 translation; US) | d99b7b5f9e470ee1 |
| [plato-euthyphro](sources/gutenberg/plato-euthyphro-jowett-1642.txt) | Plato, *Euthyphro*, tr. Benjamin Jowett, Project Gutenberg #1642 · 10a (`euthyphro`, the glossary) | Public domain (Jowett d. 1893) | cbe4b37c6e4a6536 |
| [kant-critique-pure-reason](sources/gutenberg/kant-critique-pure-reason-meiklejohn-4280.txt) | Immanuel Kant, *Critique of Pure Reason*, tr. J. M. D. Meiklejohn, Project Gutenberg #4280 · the critique of the ontological proof (`ontological-argument`) | Public domain (Meiklejohn d. 1902) | a90107de6d33c735 |
| [kant-practical-reason](sources/gutenberg/kant-critique-practical-reason-abbott-5683.txt) | Immanuel Kant, *Critique of Practical Reason*, tr. T. K. Abbott (1873), Project Gutenberg #5683 · Book II, ch. II, §V, God as a postulate (`moral-argument`, `arguments-map`) | Public domain (Abbott d. 1913) | 3ad485191a3ac391 |
| [draper-conflict](sources/gutenberg/draper-conflict-religion-science-1185.txt) | John William Draper, *History of the Conflict between Religion and Science* (1874), Project Gutenberg #1185 · the Preface (`science-faith-history`) | Public domain (1874; Draper d. 1882) | 1fb1055ad7a43f32 |
| [white-warfare](sources/gutenberg/white-warfare-science-theology-505.txt) | Andrew Dickson White, *A History of the Warfare of Science with Theology in Christendom* (1896), Project Gutenberg #505 · the Introduction (`science-faith-history`) | Public domain (1896; White d. 1918) | e2e5952d4281fe1b |
| [hodge-darwinism](sources/gutenberg/hodge-what-is-darwinism-19192.txt) | Charles Hodge, *What Is Darwinism?* (1874), Project Gutenberg #19192 · the conclusion (`science-faith-history`, `creation-views`) | Public domain (1874; Hodge d. 1878) | 35b1042523b307fd |
| [darwin-origin](sources/gutenberg/darwin-origin-1859-1228.txt) | Charles Darwin, *On the Origin of Species* (1st edn, 1859), Project Gutenberg #1228 · the closing paragraph (`science-faith-history`, `paley-hume`) | Public domain (1859; Darwin d. 1882) | ff6f6f4d08831ae2 |
| [darwin-life-letters](sources/gutenberg/darwin-life-letters-v1-2087.txt) | Francis Darwin, ed., *The Life and Letters of Charles Darwin*, vol. 1 (1887), Project Gutenberg #2087 · Darwin's letter to W. Graham, 3 July 1881, the "horrid doubt" (`argument-from-reason`) | Public domain (1887; F. Darwin d. 1925) | c795bf75dde25565 |
| [paley-natural-theology](sources/archive-org/paley-natural-theology-ware-1879.txt) | William Paley, *Natural Theology* (1802), John Ware's New York edition (Sheldon, 1879), OCR text, item `naturaltheologyo00pale` · chapter I, the watch (`paley-hume`, `arguments-map`) | Public domain (Paley d. 1805, Ware d. 1864) | 6727abf39271ad5d |

## Apologetics fields: Bible & reliability — registered 28 November 2026 (nothing released)

Step 9 of [Plans/APOLOGETICS-FIELDS.md](../Plans/APOLOGETICS-FIELDS.md) (sequence 60, Fortress job eee73d5e) finished the
Bible & reliability list: four articles deepened (`scripture`, `manuscripts`, `canon`, `contradictions`) and seventeen
written (`ot-transmission`, `archaeology-limits`, `inerrancy-defined`, `apocrypha`, `gospels-reliable`,
`manuscript-numbers`, `other-scriptures`, `lost-gospels`, `nt-canon-timeline`, `inerrancy-sbc-timeline`,
`jesus-view-of-scripture`, `three-variants`, `six-contradictions`, `translations`, `prophecy-fair`, `bible-and-science`,
`luke-acts-record`). They cite the 44 new source records below. Every existing source read for them now says in
its `read` field what was read for step 9 (Manly, Warfield, Westcott and Hort, Irenaeus, Justin, Eusebius, Josephus,
Suetonius, Ramsay, Pusey, the 1689 and Westminster confessions, the New Hampshire Confession, the Abstract of
Principles and the Baptist Faith and Message).

**Quotations.** Short quotations only, each from a held public-domain text or an official text: Manly (1888) and
Warfield (1927 collection) in `jesus-view-of-scripture`, whose extracts name the edition their source's `publicDomain`
record gives; the Translators to the Reader (1611); the Peace Committee report (1987, short phrases); and the Baptist
Faith and Message 2000 from bfm.sbc.net (Article I's "truth, without any mixture of error, for its matter", checked
in the comparison chart of the 1925, 1963 and 2000 texts). The Chicago Statement's licence is unclear, so it is
summarised and linked, never reproduced. Every verse was read in the Berean Standard Bible and no verse's wording is
stored whole; what the Berean's own footnotes say at a variant is told in our own words (`bsb-notes`). Josephus,
Ramsay, Irenaeus, Eusebius and the other held texts are described in our own words. The age of the earth is left open
in `bible-and-science`, and `translations` and `prophecy-fair` show the views without choosing.

**In copyright, cite only, not held** (`checked: none`; described in our own words, never quoted, no page numbers
invented; book addresses are library catalogue searches, not copies):

| Record | Work | Role | Used by |
|---|---|---|---|
| `archer-difficulties` | Gleason L. Archer (Zondervan, 1982), *Encyclopedia of Bible Difficulties* | described, not quoted | `six-contradictions` |
| `beckwith-ot-canon` | Roger T. Beckwith (SPCK / Eerdmans, 1985), *The Old Testament Canon of the New Testament Church* | described, not quoted | `apocrypha`, `ot-transmission` |
| `blomberg-historical-reliability` | Craig L. Blomberg (IVP, 1987; 2nd edn 2007), *The Historical Reliability of the Gospels* | described, not quoted | `archaeology-limits`, `gospels-reliable`, `nt-canon-timeline` |
| `carson-kjv-debate` | D. A. Carson (Grand Rapids: Baker, 1979), *The King James Version Debate: A Plea for Realism* | described, not quoted | `translations` |
| `collins-daniel` | John J. Collins (Minneapolis: Fortress, 1993), *Daniel: A Commentary on the Book of Daniel (Hermeneia)* | described, not quoted | `prophecy-fair` |
| `ehrman-misquoting` | Bart D. Ehrman (HarperSanFrancisco, 2005), *Misquoting Jesus: The Story Behind Who Changed the Bible and Why* | described, not quoted | `manuscript-numbers`, `manuscripts`, `three-variants` |
| `gallagher-meade-canon` | Edmon L. Gallagher and John D. Meade (Oxford University Press, 2017), *The Biblical Canon Lists from Early Christianity: Texts and Analysis* | described, not quoted | `nt-canon-timeline` |
| `gurry-hixson-myths` | Elijah Hixson and Peter J. Gurry, eds. (IVP Academic, 2019), *Myths and Mistakes in New Testament Textual Criticism* | described, not quoted | `manuscript-numbers`, `manuscripts`, `three-variants` |
| `hemer-acts` | Colin J. Hemer, ed. Conrad H. Gempf (Mohr Siebeck, 1989; Eisenbrauns, 1990), *The Book of Acts in the Setting of Hellenistic History* | described, not quoted | `archaeology-limits`, `luke-acts-record` |
| `hill-who-chose` | Charles E. Hill (Oxford University Press, 2010), *Who Chose the Gospels? Probing the Great Gospel Conspiracy* | described, not quoted | `canon`, `gospels-reliable`, `lost-gospels`, `nt-canon-timeline` |
| `hills-kjv-defended` | Edward F. Hills (Des Moines: Christian Research Press, 1956), *The King James Version Defended* | described, not quoted | `translations` |
| `kitchen-reliability-ot` | K. A. Kitchen (Eerdmans, 2003), *On the Reliability of the Old Testament* | described, not quoted | `archaeology-limits` |
| `metzger-textual-commentary` | Bruce M. Metzger (United Bible Societies, 1971; 2nd edn 1994), *A Textual Commentary on the Greek New Testament* | described, not quoted | `manuscripts`, `three-variants`, `translations` |
| `nida-taber-translation` | Eugene A. Nida and Charles R. Taber (Leiden: E. J. Brill for the United Bible Societies, 1969), *The Theory and Practice of Translation* | described, not quoted | `translations` |
| `rogers-mckim` | Jack B. Rogers and Donald K. McKim (Harper & Row, 1979), *The Authority and Interpretation of the Bible: An Historical Approach* | described, not quoted | `inerrancy-sbc-timeline`, `scripture` |
| `ryken-word-of-god-english` | Leland Ryken (Wheaton: Crossway, 2002), *The Word of God in English: Criteria for Excellence in Bible Translation* | described, not quoted | `translations` |
| `sandeen-roots` | Ernest R. Sandeen (University of Chicago Press, 1970), *The Roots of Fundamentalism: British and American Millenarianism, 1800–1930* | described, not quoted | `inerrancy-sbc-timeline`, `scripture` |
| `sbhla-elliott` | Southern Baptist Historical Library and Archives, Nashville, *Ralph Elliott Controversy Collection (AR 149)* | Primary record · not a teaching authority | `inerrancy-sbc-timeline` |
| `tov-textual-criticism` | Emanuel Tov (Fortress Press, 1992; 3rd edn 2012), *Textual Criticism of the Hebrew Bible* | described, not quoted | `ot-transmission`, `prophecy-fair`, `six-contradictions`, `three-variants` |
| `wenham-christ-bible` | John W. Wenham (Tyndale Press, 1972; 3rd edn 1994), *Christ and the Bible* | described, not quoted | `scripture` |

**Read: held texts, official pages and the site's own studies** (the six site records point at the site's Academic
studies so an article can send the reader to the fuller treatment; nothing in them is quoted as an outside authority):

| Record | Work | Checked | Used by |
|---|---|---|---|
| `augustine-harmony` | Augustine of Hippo · Nicene and Post-Nicene Fathers, first series vol. 6 (1888), tr. S. D. F. Salmond, *The Harmony of the Gospels* | corpus | `contradictions`, `gospels-reliable`, `six-contradictions` |
| `augustine-letters` | Augustine of Hippo · Nicene and Post-Nicene Fathers, first series vol. 1 (1886), tr. J. G. Cunningham, *Letters (Letter 82, to Jerome)* | corpus | `contradictions`, `inerrancy-defined`, `inerrancy-sbc-timeline`, `scripture`, `six-contradictions` |
| `bp-rogers-2005` | Michael Foust — Baptist Press, the news service of the Southern Baptist Convention, *Adrian Rogers, longtime Bellevue pastor and leader in Conservative Resurgence, dies (Baptist Press, 15 November 2005)* | edition | `inerrancy-sbc-timeline` |
| `bsb-about` | The Berean Bible Translation Committee — Bible Hub / Berean Bibles, *About the Berean Bible; Translation Process (bereanbibles.com)* | edition | `translations` |
| `bsb-notes` | Berean Standard Bible (public domain since 2023) · eBible.org USFM text with notes, *Berean Standard Bible: the translators' footnotes* | corpus | `contradictions`, `inerrancy-defined`, `jesus-view-of-scripture`, `luke-acts-record`, `manuscripts`, `ot-transmission`, `other-scriptures`, `six-contradictions`, `three-variants`, `translations` |
| `carthage-419` | African bishops · Nicene and Post-Nicene Fathers, second series vol. 14 (1900), New Advent edition, *Council of Carthage (419): the Code of Canons of the African Church* | edition | `apocrypha`, `canon`, `nt-canon-timeline` |
| `chicago-statement` | International Council on Biblical Inerrancy · text hosted by the Evangelical Theological Society, *The Chicago Statement on Biblical Inerrancy (1978)* | edition | `archaeology-limits`, `bible-and-science`, `contradictions`, `inerrancy-defined`, `inerrancy-sbc-timeline`, `manuscript-numbers`, `manuscripts`, `ot-transmission`, `scripture`, `six-contradictions`, `three-variants` |
| `jerome-prefaces` | Jerome · Nicene and Post-Nicene Fathers, second series vol. 6 (1892), tr. W. H. Fremantle, *Prefaces to the Vulgate: Samuel and Kings (the 'Helmeted Preface') and the Books of Solomon* | corpus | `apocrypha`, `canon`, `nt-canon-timeline`, `ot-transmission` |
| `josephus-apion` | Flavius Josephus · translated by William Whiston (1737), *Against Apion* | corpus | `apocrypha`, `canon`, `ot-transmission` |
| `kjv-translators-1611` | Miles Smith for the translators · Bible Researcher transcription of the Oxford 1833 exact reprint, *The Translators to the Reader (preface to the King James Version, 1611)* | edition | `three-variants`, `translations` |
| `q54647` | Qur'an · Mustafa Khattab, The Clear Quran, *Qur'an 5:46–47* | edition | `other-scriptures` |
| `sbc-peace-committee-1987` | SBC Peace Committee · PDF hosted by the Baptist Center for Theology and Ministry, New Orleans Baptist Theological Seminary, *Report of the Southern Baptist Convention Peace Committee (adopted St. Louis, 16 June 1987)* | edition | `bible-and-science`, `inerrancy-defined`, `inerrancy-sbc-timeline`, `scripture` |
| `site-canon-took-shape` | Bible Guide · the site's own Academic studies, *How the canon took shape (Bible Guide Academic study)* | edition | `apocrypha`, `canon`, `nt-canon-timeline` |
| `site-cities-layers` | Bible Guide · the site's own Academic studies, *Cities through their layers (Bible Guide Academic study)* | edition | `archaeology-limits` |
| `site-dead-sea-scrolls` | Bible Guide · the site's own Academic studies, *The Dead Sea Scrolls (Bible Guide Academic study)* | edition | `manuscripts`, `ot-transmission`, `prophecy-fair` |
| `site-discovery-to-history` | Bible Guide · the site's own Academic studies, *From discovery to history (Bible Guide Academic study)* | edition | `archaeology-limits`, `luke-acts-record` |
| `site-exodus-to-solomon` | Bible Guide · the site's own Academic studies, *Israel from the exodus to Solomon (Bible Guide Academic study)* | edition | `archaeology-limits` |
| `site-manuscript-to-print` | Bible Guide · the site's own Academic studies, *From manuscript to printed Bible (Bible Guide Academic study)* | edition | `manuscripts`, `ot-transmission`, `three-variants`, `translations` |
| `site-museum-archaeology` | Bible Guide · the site's own Academic studies, *Museum-Grade Archaeology (Bible Guide Academic study)* | edition | `archaeology-limits`, `luke-acts-record` |
| `site-passage-manuscripts` | Bible Guide · the site's own Academic studies, *A passage through the manuscripts (Bible Guide Academic study)* | edition | `manuscripts`, `ot-transmission`, `three-variants`, `translations` |
| `site-surviving-witnesses` | Bible Guide · the site's own Academic studies, *The surviving witnesses (Bible Guide Academic study)* | edition | `manuscript-numbers`, `manuscripts`, `nt-canon-timeline`, `ot-transmission`, `other-scriptures`, `three-variants`, `translations` |
| `site-versions` | Bible Guide · the site's own Academic studies, *Compare editions & choose a reading text (Bible Guide Academic study)* | edition | `translations` |
| `thirty-nine-articles` | Church of England · English text of 1571 on the site's creeds page, *The Thirty-Nine Articles (1571)* | corpus | `apocrypha`, `canon`, `nt-canon-timeline`, `scripture` |
| `trent-session-4` | Council of Trent · Schaff's translation on the site's creeds page, *Council of Trent, Fourth Session: Decree concerning the Canonical Scriptures (8 April 1546)* | corpus | `apocrypha`, `canon`, `nt-canon-timeline` |

**No file was downloaded into `sources/` for step 9**, so [fetch-sources.py](scripts/fetch-sources.py) has nothing new
to re-fetch: the held texts were already in the corpus (Nicene and Post-Nicene Fathers volumes, Whiston's Josephus,
Ramsay, Westcott and Hort, Pusey, Manly, Warfield, the pinned 1689 text, the Berean's USFM with notes). The pages read
online were saved only in the job's own workspace, as reading copies, with these checksums:

| Page | Address | SHA-256 |
|---|---|---|
| Baptist Press obituary of Adrian Rogers, 15 November 2005 (`bp-rogers-2005`) | baptistpress.com | 7b2ae2252fc50317b0f84099ee2de19785a33d0a3cab1c51419cc626fd6f7eb3 |
| About the Berean Bible (`bsb-about`) | bereanbibles.com/about-berean-study-bible/ | bc5cca14c31bc2b9984a2e1e40c98f24f0052d0bfbf1766dc84cc1bab8dc5f02 |
| Berean Translation Process (`bsb-about`) | bereanbibles.com | 9723ae4427675ea4451fcc253a43c55f34bdb493536451980f000ffd60f3f919 |
| The Chicago Statement on Biblical Inerrancy, ETS PDF (`chicago-statement`) | etsjets.org | 32cbc376cd769a26d108ae31678f975b863b7066e110c59d9a212c7281bd8c81 |
| Report of the SBC Peace Committee, 1987, NOBTS PDF (`sbc-peace-committee-1987`) | nobts.edu | 34870d17a717fc26dc5e9dc573eade53c3a18777017ebab2d90ec3696569a76d |

## Apologetics fields: Suffering & doubt — registered 1 December 2026 (nothing released)

Step 10 of [Plans/APOLOGETICS-FIELDS.md](../Plans/APOLOGETICS-FIELDS.md) (sequence 60, Fortress job 39b461e0) finished the
Suffering & doubt list: three articles deepened (`church-harm`, `hiddenness`, `suffering`) and sixteen written
(`problem-of-evil`, `providence-views`, `natural-evil`, `sbc-slavery-abuse`, `church-history-charges`,
`faith-and-depression`, `hiddenness-argument`, `is-hell-just`, `animal-suffering`, `doubt-not-unbelief`, `reading-job`,
`ivan-karamazov`, `augustine-on-evil`, `unanswered-prayer`, `deconstruction`, `doubt-glossary`). They cite the
40 new source records below. 16 existing records now say in their `read` field what step 10 read or cited
(`abstract-of-principles`, `augustine-city-of-god`, `baggett-walls-good-god`, `boyce-abstract`, `butler-analogy`, `craig-grayling`, `dostoevsky-karamazov`, `guidepost-report-2022`, `hume-dialogues`, `mackie-miracle-theism`, `manly-inspiration`, `murray-school-of-prayer`, `pascal-pensees`, `sbc-racial-reconciliation-1995`, `traditional-statement-2012`, `wielenberg-robust-ethics`);
`dostoevsky-karamazov`, `butler-analogy` and `augustine-city-of-god` gained a `publicDomain` edition. `pascal-pensees` did
not: the held text is the 1958 Dutton printing with T. S. Eliot's introduction, and the articles only paraphrase Pascal.

**Quotations.** Only from held public-domain texts, each compared with the held file: Gregory the Great's *Morals on
Job* (Oxford, 1844) in `reading-job` and Garnett's Dostoevsky in `ivan-karamazov`, as extracts naming the edition
their source's `publicDomain` record gives; Augustine (Pilkington's *Confessions*, Shaw's *Enchiridion*) in
`augustine-on-evil`. Public Southern Baptist documents (the 1995 resolution, the 2018 seminary report, the 2019 and
2022 Convention actions, the Guidepost report) are summarised and linked, never quoted at length; the timeline names
no accused person and no survivor. `faith-and-depression` says plainly when to seek medical help (988 in the United
States). Every verse was read in the Berean Standard Bible and no verse's wording is stored whole (checked by script).
`is-hell-just` states Article X of the Baptist Faith and Message and shows annihilationism and universalism as their
holders' views; `providence-views` and `animal-suffering` show where Baptists differ without choosing.

**In copyright, cite only, not held** (`checked: none`; described in our own words, never quoted, no page numbers
invented; book addresses are library catalogue searches, not copies):

| Record | Work | Role | Used by |
|---|---|---|---|
| `aritf-report-2024` | SBC Abuse Reform Implementation Task Force, *The Future of Abuse Reform in the SBC: the Abuse Reform Implementation Task Force's 2024 report* | Primary record · not a teaching authority | `church-harm`, `sbc-slavery-abuse` |
| `childers-another-gospel` | Alisa Childers (Carol Stream: Tyndale, 2020), *Another Gospel? A Lifelong Christian Seeks Truth in Response to Progressive Christianity (2020)* | Scholarship · described, not quoted | `deconstruction` |
| `davis-graham-dechurching` | Jim Davis and Michael Graham, with Ryan P. Burge (Grand Rapids: Zondervan, 2023), *The Great Dechurching (2023)* | Scholarship · described, not quoted | `deconstruction`, `doubt-glossary` |
| `eswine-spurgeons-sorrows` | Zack Eswine (Fearn: Christian Focus, 2014), *Spurgeon's Sorrows: Realistic Hope for Those Who Suffer from Depression (2014)* | Scholarship · described, not quoted | `faith-and-depression` |
| `guinness-god-in-dark` | Os Guinness (Wheaton: Crossway, 1996), *God in the Dark: The Assurance of Faith Beyond a Shadow of Doubt (1996; first published as In Two Minds, 1976)* | Scholarship · described, not quoted | `doubt-glossary`, `doubt-not-unbelief` |
| `habermas-dealing-doubt` | Gary R. Habermas (Chicago: Moody Press, 1990), *Dealing with Doubt (1990)* | Scholarship · described, not quoted | `deconstruction`, `doubt-not-unbelief` |
| `hart-atheist-delusions` | David Bentley Hart (New Haven: Yale University Press, 2009), *Atheist Delusions: The Christian Revolution and Its Fashionable Enemies (2009)* | Scholarship · described, not quoted | `church-history-charges` |
| `hick-evil-love` | John Hick, *Evil and the God of Love (1966)* | Scholarship · described, not quoted | `doubt-glossary`, `problem-of-evil` |
| `hitchens-god-not-great` | Christopher Hitchens (New York: Twelve, 2007), *God Is Not Great: How Religion Poisons Everything (2007)* | Scholarship · described, not quoted | `church-harm`, `church-history-charges` |
| `holland-dominion` | Tom Holland (London: Little, Brown, 2019), *Dominion: How the Christian Revolution Remade the World (2019)* | Scholarship · described, not quoted | `church-harm`, `church-history-charges` |
| `houston-chronicle-2019` | Houston Chronicle and San Antonio Express-News, *Abuse of Faith (2019)* | Primary record · not a teaching authority | `sbc-slavery-abuse` |
| `kamen-spanish-inquisition` | Henry Kamen (New Haven: Yale University Press, 2014), *The Spanish Inquisition: A Historical Revision (4th ed., 2014)* | Scholarship · described, not quoted | `church-harm`, `church-history-charges` |
| `keathley-salvation-sovereignty` | Kenneth Keathley (Nashville: B&H Academic, 2010), *Salvation and Sovereignty: A Molinist Approach (2010)* | Scholarship · described, not quoted | `doubt-glossary`, `providence-views` |
| `levack-witch-hunt` | Brian P. Levack (London: Routledge, 2016), *The Witch-Hunt in Early Modern Europe (4th ed., 2016)* | Scholarship · described, not quoted | `church-harm`, `church-history-charges` |
| `lewis-problem-of-pain` | C. S. Lewis, *The Problem of Pain (1940)* | Scholarship · described, not quoted | `animal-suffering`, `is-hell-just`, `natural-evil`, `problem-of-evil` |
| `luter-election-2012` | Baptist Press, *Historic: Fred Luter elected SBC president (19 June 2012)* | Primary record · not a teaching authority | `sbc-slavery-abuse` |
| `mackie-evil-omnipotence` | J. L. Mackie, *Evil and Omnipotence (Mind 64, 1955)* | Scholarship · described, not quoted | `doubt-glossary`, `problem-of-evil`, `suffering` |
| `moser-elusive-god` | Paul K. Moser (Cambridge: Cambridge University Press, 2008), *The Elusive God: Reorienting Religious Epistemology (2008)* | Scholarship · described, not quoted | `hiddenness`, `hiddenness-argument` |
| `murray-nature-red` | Michael J. Murray (Oxford: Oxford University Press, 2008), *Nature Red in Tooth and Claw: Theism and the Problem of Animal Suffering (2008)* | Scholarship · described, not quoted | `animal-suffering`, `doubt-glossary` |
| `plantinga-god-freedom-evil` | Alvin Plantinga (New York: Harper & Row, 1974; Grand Rapids: Eerdmans, 1977), *God, Freedom, and Evil (1974)* | Scholarship · described, not quoted | `doubt-glossary`, `problem-of-evil`, `providence-views`, `suffering` |
| `rea-hiddenness` | Michael C. Rea (Oxford: Oxford University Press, 2018), *The Hiddenness of God (2018)* | Scholarship · described, not quoted | `hiddenness`, `hiddenness-argument` |
| `rowe-problem-of-evil` | William L. Rowe, *The Problem of Evil and Some Varieties of Atheism (American Philosophical Quarterly 16, 1979)* | Scholarship · described, not quoted | `doubt-glossary`, `natural-evil`, `problem-of-evil`, `suffering` |
| `satf-report-2022` | SBC Sexual Abuse Task Force, *Report of the Sexual Abuse Task Force to the Southern Baptist Convention (2022)* | Primary record · not a teaching authority | `church-harm`, `sbc-slavery-abuse` |
| `sbc-annual-2019` | Southern Baptist Convention, *Annual of the Southern Baptist Convention 2019* | Primary record · not a teaching authority | `church-harm`, `sbc-slavery-abuse` |
| `schellenberg-hiddenness` | J. L. Schellenberg (Ithaca: Cornell University Press, 1993), *Divine Hiddenness and Human Reason (1993)* | Scholarship · described, not quoted | `doubt-glossary`, `hiddenness`, `hiddenness-argument` |
| `sprinkle-four-views-hell` | Preston Sprinkle, ed.; Denny Burk, John G. Stackhouse Jr., Robin A. Parry, Jerry L. Walls (Grand Rapids: Zondervan, 2016), *Four Views on Hell, 2nd ed. (2016)* | Scholarship · described, not quoted | `doubt-glossary`, `is-hell-just` |
| `stark-gods-battalions` | Rodney Stark (New York: HarperOne, 2009), *God's Battalions: The Case for the Crusades (2009)* | Scholarship · described, not quoted | `church-history-charges` |
| `stott-edwards-essentials` | David L. Edwards with John Stott (London: Hodder & Stoughton, 1988), *Essentials: A Liberal-Evangelical Dialogue (1988)* | Scholarship · described, not quoted | `is-hell-just` |
| `ware-greater-glory` | Bruce A. Ware (Wheaton: Crossway, 2004), *God's Greater Glory: The Exalted God of Scripture and the Christian Faith (2004)* | Scholarship · described, not quoted | `doubt-glossary`, `providence-views` |
| `wykstra-humean-obstacle` | Stephen J. Wykstra, *The Humean Obstacle to Evidential Arguments from Suffering (International Journal for Philosophy of Religion 16, 1984)* | Scholarship · described, not quoted | `doubt-glossary`, `natural-evil`, `problem-of-evil` |

**Read: held texts, official pages and reports:**

| Record | Work | Checked | Used by |
|---|---|---|---|
| `augustine-confessions` | Augustine of Hippo · Nicene and Post-Nicene Fathers, first series vol. 1 (1886), tr. J. G. Pilkington, *The Confessions* | corpus | `augustine-on-evil`, `doubt-glossary` |
| `augustine-enchiridion` | Augustine of Hippo · Nicene and Post-Nicene Fathers, first series vol. 3 (1887), tr. J. F. Shaw, *The Enchiridion (Handbook on Faith, Hope and Love)* | corpus | `augustine-on-evil`, `doubt-glossary`, `problem-of-evil` |
| `douglass-narrative` | Frederick Douglass, *Narrative of the Life of Frederick Douglass, an American Slave (1845)* | corpus | `church-harm`, `church-history-charges`, `sbc-slavery-abuse` |
| `edwards-justice-of-god` | Jonathan Edwards, *The Justice of God in the Damnation of Sinners (sermon on Romans 3:19, first published 1738)* | corpus | `is-hell-just` |
| `gregory-moralia` | Gregory the Great · translated in the Library of the Fathers (Oxford: Parker, 1844), *Morals on the Book of Job, vol. I (Library of the Fathers 18, 1844)* | corpus | `reading-job`, `suffering` |
| `las-casas-destruction` | Bartolomé de las Casas · anonymous English translation (London, 1689), *A Brief Account of the Destruction of the Indies (1552; English translation of 1689)* | corpus | `church-history-charges` |
| `nimh-depression` | National Institute of Mental Health (US), *Depression (health topic page)* | edition | `doubt-glossary`, `faith-and-depression`, `hiddenness` |
| `sbts-slavery-report-2018` | The Southern Baptist Theological Seminary (committee chaired by Gregory A. Wills; commissioned by R. Albert Mohler Jr.), *Report on Slavery and Racism in the History of the Southern Baptist Theological Seminary (2018)* | edition | `church-harm`, `church-history-charges`, `sbc-slavery-abuse` |
| `spurgeon-autobiography` | C. H. Spurgeon, compiled by his wife and his private secretary, *C. H. Spurgeon's Autobiography, vol. II: 1854-1860 (1899)* | corpus | `faith-and-depression` |
| `spurgeon-lectures` | C. H. Spurgeon, *Lectures to My Students, first series (1875)* | corpus | `doubt-glossary`, `faith-and-depression`, `hiddenness` |

**Downloaded 1 December 2026** into `sources/` and re-fetched by `scripts/fetch-sources.py`. gutenberg.org was down
for maintenance (its pages came back as maintenance notices, which were deleted), so all three came from the Internet
Archive; each address was re-checked to reproduce the held file byte for byte:

| File | What | Licence | SHA-256 |
|---|---|---|---|
| [gregory-moralia](sources/archive-org/gregory-moralia-v1-1844.txt) | Gregory the Great, *Morals on the Book of Job*, vol. I (Library of the Fathers 18, Oxford: Parker, 1844), Internet Archive OCR, item `moralsonbookofjo01greguoft` · Preface §6, II §31, III §41, IV §1 (`reading-job`) | Public domain (1844) | 6953e0b1ab6da7eb |
| [douglass-narrative](sources/archive-org/douglass-narrative-1845.txt) | Frederick Douglass, *Narrative of the Life of Frederick Douglass* (Boston, 1845), Internet Archive OCR, item `narrativeoflife1845doug` · the Appendix (`church-harm`, `sbc-slavery-abuse`) | Public domain (1845; Douglass d. 1895) | 44e335a738cf8847 |
| [las-casas-destruction](sources/gutenberg/las-casas-destruction-20321.txt) | Bartolomé de las Casas, *A Brief Account of the Destruction of the Indies*, the London translation of 1689 ('Popery Truly Display'd'), Project Gutenberg #20321 as mirrored on the Internet Archive (`abriefaccountoft20321gut/20321.txt`) · Preface and Hispaniola (`church-history-charges`) | Public domain (1689) | 989da65583e4c9f6 |

Held already and read for step 10 (no new download): Spurgeon's *Lectures to My Students* and *Autobiography* vol. II,
Edwards's *Justice of God* (1773 Boston reprint), Butler's *Analogy* (Malcom's 1873 edition), Pascal (Trotter), Hume's
*Dialogues*, Dostoevsky (Garnett), Murray's *With Christ in the School of Prayer* and the Nicene and Post-Nicene Fathers
volumes for Augustine.

## Apologetics fields: Faith & witness — registered 1 December 2026 (nothing released)

Step 11 of [Plans/APOLOGETICS-FIELDS.md](../Plans/APOLOGETICS-FIELDS.md) (sequence 60, Fortress job 6376544c) finished the
Faith & witness list: three articles deepened (`conversation`, `god`, `grace`) and fifteen written (`faith-and-reason`,
`growing-holy`, `paul-at-athens`, `trinity-errors`, `hard-sayings-son`, `nicaea-chalcedon`, `why-god-became-man`,
`faith-alone-james`, `justification-views`, `new-perspective`, `ordinances`, `do-baptists-have-creeds`,
`why-church-matters`, `sharing-the-gospel`, `learning-to-pray`); `apologetic-methods` (primary field God & reality)
was already listed in this field too. They cite the 26 new source records below. 15 existing records now say
in their `read` field what step 11 read or cited (`anselm-proslogium`, `aquinas-summa-part1`, `athanasius-incarnation`,
`augustine-confessions`, `bfm-2000`, `dagg-church-order`, `first-london-1644`, `lbcf`, `luther-galatians`,
`mcglothlin-confessions`, `new-hampshire-1833`, `orthodox-creed-1679`, `pascal-pensees`, `ramsay-st-paul`, `wcf`);
`athanasius-incarnation` and `dagg-church-order` gained a `publicDomain` edition. The held Dagg is the
Philadelphia printing of 1871, so it is quoted as that printing.

**Quotations.** Only from held public-domain texts, each compared with the held file by script: Athanasius (NPNF, 1892),
Anselm (Deane, 1903), Augustine's *Tractates on John*, Jerome, Ryle (1887), Wesley's *Plain Account*, Spurgeon's
*Soul-Winner* (1895), Dagg (1871 printing), Bunyan (Offor's edition) and Watson (1692) in `learning-to-pray`, the last
two as extracts naming the edition their source's `publicDomain` record gives; and councils and confessions from the
site's creeds collection (Schaff's translations of Trent and Augsburg, Westminster, the 1644 and 1689 Baptist
confessions, the Orthodox Creed in McGlothlin). Pascal is paraphrased, not quoted (the held printing is Dutton's 1958
one); Calvin's *Institutes* III.17 is quoted in one phrase from Beveridge's translation as read on CCEL. The Baptist
Faith and Message and the 1999 Joint Declaration are quoted only in short phrases. Other traditions' teaching on
justification and the sacraments is given in their own confessions' words and labelled as theirs (doctrinal foundation,
article 7). Every verse was read in the Berean Standard Bible and no verse's wording is stored whole (checked by script).

**In copyright, cite only, not held** (`checked: none`; described in our own words, never quoted, no page numbers invented):

| Record | Work | Role | Used by |
|---|---|---|---|
| `bird-harrower-trinity` | Michael F. Bird and Scott Harrower, eds. (Grand Rapids: Kregel Academic, 2019), *Trinity without Hierarchy: Reclaiming Nicene Orthodoxy in Evangelical Theology (2019)* | Scholarship · described, not quoted | `god`, `hard-sayings-son` |
| `bruce-acts` | F. F. Bruce (Grand Rapids: Eerdmans, 1954; revised 1988), *Commentary on the Book of the Acts (New International Commentary on the New Testament)* | Scholarship · described, not quoted | `paul-at-athens` |
| `dunn-new-perspective` | James D. G. Dunn, *The New Perspective on Paul (Manson Memorial Lecture, 1982), Bulletin of the John Rylands Library 65 (1983)* | Scholarship · described, not quoted | `new-perspective` |
| `five-views-sanctification` | Melvin E. Dieter, Anthony A. Hoekema, Stanley M. Horton, J. Robertson McQuilkin and John F. Walvoord (Grand Rapids: Zondervan, 1987), *Five Views on Sanctification (1987)* | Scholarship · described, not quoted | `growing-holy` |
| `piper-future-justification` | John Piper (Wheaton: Crossway, 2007), *The Future of Justification: A Response to N. T. Wright (2007)* | Scholarship · described, not quoted | `new-perspective` |
| `sanders-paul-palestinian-judaism` | E. P. Sanders (London: SCM; Philadelphia: Fortress, 1977), *Paul and Palestinian Judaism: A Comparison of Patterns of Religion (1977)* | Scholarship · described, not quoted | `new-perspective` |
| `schreiner-faith-alone` | Thomas R. Schreiner (Grand Rapids: Zondervan, 2015), *Faith Alone: The Doctrine of Justification (2015)* | Scholarship · described, not quoted | `faith-alone-james`, `new-perspective` |
| `ware-starke-one-god` | Bruce A. Ware and John Starke, eds. (Wheaton: Crossway, 2015), *One God in Three Persons: Unity of Essence, Distinction of Persons, Implications for Life (2015)* | Scholarship · described, not quoted | `god`, `hard-sayings-son` |
| `wright-what-saint-paul` | N. T. Wright (Oxford: Lion; Grand Rapids: Eerdmans, 1997), *What Saint Paul Really Said (1997)* | Scholarship · described, not quoted | `justification-views`, `new-perspective` |

**Read: held texts, the creeds collection and official pages:**

| Record | Work | Checked | Public-domain edition | Used by |
|---|---|---|---|---|
| `athanasius-against-arians` | Athanasius of Alexandria · Nicene and Post-Nicene Fathers, second series vol. 4 (1892), tr. J. H. Newman, revised by Archibald Robertson, *Four Discourses Against the Arians (c. 339-345)* | corpus | — | `god`, `hard-sayings-son`, `nicaea-chalcedon`, `trinity-errors` |
| `augsburg-confession` | Philip Melanchthon for the Lutheran princes · Schaff's translation on the site's creeds page, *The Augsburg Confession (1530)* | corpus | — | `justification-views`, `ordinances` |
| `augustine-tractates-john` | Augustine of Hippo · Nicene and Post-Nicene Fathers, first series vol. 7 (1888), tr. John Gibb and James Innes, *Tractates on the Gospel of John* | corpus | yes | `faith-and-reason` |
| `basil-holy-spirit` | Basil of Caesarea · Nicene and Post-Nicene Fathers, second series vol. 8 (1895), tr. Blomfield Jackson, *On the Holy Spirit (c. 375)* | corpus | — | `god`, `nicaea-chalcedon` |
| `bunyan-works-offor` | John Bunyan · ed. George Offor (Glasgow: Blackie and Son, 1850s), Project Gutenberg #6046, *The Works of John Bunyan, vol. 1, ed. George Offor (including I Will Pray with the Spirit, 1663)* | corpus | yes | `learning-to-pray` |
| `calvin-institutes-james` | John Calvin · Henry Beveridge translation (1845), CCEL text, *Institutes III.17: the promises of the law and the gospel reconciled* | edition | — | `faith-alone-james`, `grace` |
| `jerome-luciferians` | Jerome · Nicene and Post-Nicene Fathers, second series vol. 6 (1893), tr. W. H. Fremantle, *Dialogue against the Luciferians (c. 379)* | corpus | yes | `nicaea-chalcedon` |
| `joint-declaration-1999` | Lutheran World Federation and the Roman Catholic Church · Lutheran World Federation resource page, *Joint Declaration on the Doctrine of Justification (31 October 1999)* | edition | — | `grace`, `justification-views` |
| `leo-tome` | Leo the Great · Nicene and Post-Nicene Fathers, second series vol. 12 (1895), tr. C. L. Feltoe, *Letter XXVIII, to Flavian (the Tome, 449)* | corpus | — | `nicaea-chalcedon` |
| `owen-mortification` | John Owen · Text Creation Partnership transcription (EEBO-TCP A53715, CC0), as held in the site's teacher library, *Of the Mortification of Sin in Believers (1656)* | corpus | — | `growing-holy` |
| `ryle-holiness` | J. C. Ryle (London: William Hunt, 1887), *Holiness: Its Nature, Hindrances, Difficulties, and Roots (enlarged edition, 1887)* | corpus | yes | `growing-holy` |
| `socrates-church-history` | Socrates Scholasticus · Nicene and Post-Nicene Fathers, second series vol. 2 (1890), tr. A. C. Zenos, *Ecclesiastical History (c. 439)* | corpus | — | `god`, `nicaea-chalcedon` |
| `spurgeon-soul-winner` | C. H. Spurgeon (New York: Fleming H. Revell, 1895), *The Soul-Winner; or, How to Lead Sinners to the Saviour (1895)* | corpus | yes | `faith-and-reason`, `sharing-the-gospel` |
| `trent-sacraments` | Council of Trent · Schaff's translation on the site's creeds page, *Council of Trent, Seventh and Thirteenth Sessions: the sacraments, baptism and the Eucharist (1547, 1551)* | corpus | — | `ordinances` |
| `trent-session-6` | Council of Trent · Schaff's translation on the site's creeds page, *Council of Trent, Sixth Session: Decree on Justification (13 January 1547)* | corpus | — | `faith-alone-james`, `grace`, `justification-views` |
| `watson-body-divinity` | Thomas Watson (London, 1692; published after his death), *A Body of Practical Divinity (1692), with its exposition of the Lord's Prayer* | corpus | yes | `learning-to-pray` |
| `wesley-plain-account` | John Wesley · The Works of John Wesley, ed. Thomas Jackson (1872), vol. 11, CCEL text, *A Plain Account of Christian Perfection (1766; as revised 1777)* | corpus | yes | `growing-holy` |

**Downloaded 1 December 2026** into `sources/` and re-fetched by `scripts/fetch-sources.py`; each address was re-checked
to reproduce the held file byte for byte:

| File | What | Licence | SHA-256 |
|---|---|---|---|
| [spurgeon-soul-winner](sources/archive-org/spurgeon-soul-winner-1895.txt) | C. H. Spurgeon, *The Soul-Winner; or, How to Lead Sinners to the Saviour* (New York: Revell, 1895), Internet Archive OCR, item `soulwinnerorhowt00spur` · pp. 9-10, 33, 119, 148, 229 (`sharing-the-gospel`, `faith-and-reason`) | Public domain (1895; Spurgeon d. 1892) | 0161f4e46389337d |
| [ryle-holiness](sources/archive-org/ryle-holiness-1887.txt) | J. C. Ryle, *Holiness*, enlarged edition (London: William Hunt, 1887), Internet Archive OCR, item `HolinessJ.C.Ryle1887` · preface, introduction, 'Sanctification' (`growing-holy`) | Public domain (1887; Ryle d. 1900) | 51a89f250a587bde |

Held already and read for step 11 (no new download): the Nicene and Post-Nicene Fathers volumes for Athanasius,
Augustine, Basil, Jerome, Leo and Socrates; Deane's Anselm; Owen's *Mortification*; Wesley's *Plain Account* (CCEL);
Bunyan's works (Offor, Gutenberg #6046); Watson's *Body of Practical Divinity* (1692); Dagg's *Church Order*;
McGlothlin's *Baptist Confessions*; and the creeds collection.

## Apologetics fields: Reformed theology — registered 1 December 2026 (nothing released)

Step 12 of [Plans/APOLOGETICS-FIELDS.md](../Plans/APOLOGETICS-FIELDS.md) (sequence 60, Fortress job f5acb06d) finished the
Reformed theology list: four articles deepened (`reformed`, retitled "What is Reformed theology, and where do Baptists
stand?", `election`, `covenant`, `assurance`) and fifteen written (`general-particular-baptists`, `fuller-carey`,
`spurgeon-calvinist-evangelist`, `sbc-calvinism-debate`, `atonement-extent`, `new-birth-and-faith`, `providence`,
`covenant-frameworks`, `warning-passages`, `reformed-apologetics`, `reformed-baptist-glossary`, `dort-remonstrance`,
`1689-and-westminster`, `baptist-confessions-timeline`, `reformation-ten-documents`). They cite the 23 new
source records below. 27 existing records now say in their `read` field what step 12 read or cited (among them
`bfm-2000`, `lbcf`, `wcf`, `mcglothlin-confessions`, `abstract-of-principles`, `traditional-statement-2012`,
`truth-trust-testimony-2013`, `fuller-gospel-worthy`, `boyce-abstract`, `coxe-covenants`, `spurgeon-sermons`,
`orthodox-creed-1679`, `first-london-1644`, `new-hampshire-1833`); `mcglothlin-confessions` gained a `publicDomain`
record (the 1911 edition).

**Quotations.** Only from held public-domain texts, compared with the held file by script: Schaff's *Creeds* III (1877)
for the Remonstrance (an English translation Schaff says was made for that edition), the Canons of Dort (the Reformed
Dutch Church's English abridgment Schaff prints), Heidelberg and Westminster; McGlothlin (1911) for the Baptist
confessions; Fuller (1785), Carey (1792), Owen, Flavel, Coxe (1681), Boyce (the 1882 printing), Spurgeon's
autobiography and sermons, and Warfield (1903). The site's creeds collection gives embedded Scripture in the Berean,
so extracts from it elide the Scripture texts. The Baptist Faith and Message 2000, the 2012 Traditional Statement and the
2013 report "Truth, Trust, and Testimony in a Time of Tension" are quoted only in short phrases. Where Southern Baptists
differ (election, the extent of the atonement, the order of new birth and faith, covenant frameworks, the warning
passages, apologetic method, models of providence) each view is given from its own holders and the site does not
choose. Every verse was read in the Berean Standard Bible and no verse's wording is stored whole (checked by script).

**In copyright, cite only, not held** (`checked: none`; described in our own words, never quoted, no page numbers invented):

| Record | Work | Role | Used by |
|---|---|---|---|
| `allen-extent-atonement` | David L. Allen (Nashville: B&H Academic, 2016), *The Extent of the Atonement: A Historical and Critical Review (2016)* | Scholarship · described, not quoted | `atonement-extent`, `reformed-baptist-glossary` |
| `allen-lemke-whosoever-will` | David L. Allen and Steve W. Lemke, eds. (Nashville: B&H Academic, 2010), *Whosoever Will: A Biblical-Theological Critique of Five-Point Calvinism (2010)* | Scholarship · described, not quoted | `election`, `new-birth-and-faith`, `sbc-calvinism-debate` |
| `blaising-bock-progressive` | Craig A. Blaising and Darrell L. Bock (Wheaton: BridgePoint, 1993), *Progressive Dispensationalism (1993)* | Scholarship · described, not quoted | `covenant`, `covenant-frameworks`, `reformed-baptist-glossary` |
| `gentry-wellum-kingdom` | Peter J. Gentry and Stephen J. Wellum (Wheaton: Crossway, 2012), *Kingdom through Covenant: A Biblical-Theological Understanding of the Covenants (2012)* | Scholarship · described, not quoted | `covenant`, `covenant-frameworks`, `reformed-baptist-glossary` |
| `haykin-kiffin-knollys-keach` | Michael A. G. Haykin (Leeds: Reformation Today Trust, 1996), *Kiffin, Knollys and Keach: Rediscovering Our English Baptist Heritage (1996)* | Scholarship · described, not quoted | `general-particular-baptists` |
| `ryrie-dispensationalism` | Charles C. Ryrie (Chicago: Moody, 1965), *Dispensationalism Today (1965; revised as Dispensationalism, 1995)* | Scholarship · described, not quoted | `covenant`, `covenant-frameworks`, `reformed-baptist-glossary` |
| `schreiner-caneday-race` | Thomas R. Schreiner and Ardel B. Caneday (Downers Grove: InterVarsity, 2001), *The Race Set Before Us: A Biblical Theology of Perseverance and Assurance (2001)* | Scholarship · described, not quoted | `assurance`, `warning-passages` |
| `schreiner-ware-still-sovereign` | Thomas R. Schreiner and Bruce A. Ware, eds. (Grand Rapids: Baker, 2000), *Still Sovereign: Contemporary Perspectives on Election, Foreknowledge, and Grace (2000)* | Scholarship · described, not quoted | `election`, `new-birth-and-faith`, `sbc-calvinism-debate` |
| `scofield-reference-bible` | C. I. Scofield, ed. (New York: Oxford University Press, 1909), *The Scofield Reference Bible (1909)* | Scholarship · described, not quoted | `covenant`, `covenant-frameworks` |
| `stanley-eternal-security` | Charles Stanley (Nashville: Oliver Nelson, 1990), *Eternal Security: Can You Be Sure? (1990)* | Scholarship · described, not quoted | `assurance`, `reformed-baptist-glossary`, `warning-passages` |
| `stewart-ten-myths` | Kenneth J. Stewart (Downers Grove: IVP Academic, 2011), *Ten Myths About Calvinism: Recovering the Breadth of the Reformed Tradition (2011)* | Scholarship · described, not quoted | `dort-remonstrance`, `reformed` |
| `van-til-defense` | Cornelius Van Til (Philadelphia: Presbyterian and Reformed, 1955), *The Defense of the Faith (1955)* | Scholarship · described, not quoted | `reformed`, `reformed-apologetics`, `reformed-baptist-glossary` |
| `wells-zaspel-nct` | Tom Wells and Fred Zaspel (Frederick, MD: New Covenant Media, 2002), *New Covenant Theology: Description, Definition, Defense (2002)* | Scholarship · described, not quoted | `covenant`, `covenant-frameworks`, `reformed-baptist-glossary` |

**Read: held texts and the creeds collection:**

| Record | Work | Checked | Public-domain edition | Used by |
|---|---|---|---|---|
| `carey-enquiry` | William Carey · Leicester: Ann Ireland, 1792, *An Enquiry into the Obligations of Christians, to Use Means for the Conversion of the Heathens (1792)* | corpus | yes | `fuller-carey`, `general-particular-baptists`, `reformed` |
| `flavel-providence` | John Flavel · Philadelphia: Presbyterian Board of Publication, 1840, *Divine Conduct, or The Mystery of Providence (1678; 1840 printing)* | corpus | yes | `providence` |
| `luther-95-theses` | Martin Luther · English translation in Project Gutenberg ebook 274, *Disputation on the Power and Efficacy of Indulgences (the 95 Theses, 1517)* | corpus | — | `reformation-ten-documents`, `reformed` |
| `owen-death-of-death` | John Owen · Edinburgh: Robert Ogle and Oliver & Boyd, 1845, *The Death of Death in the Death of Christ (1647; Edinburgh reprint, 1845)* | corpus | yes | `atonement-extent`, `general-particular-baptists`, `reformed-baptist-glossary` |
| `owen-hebrews` | John Owen · London: Thomas Tegg, 1840, *An Exposition of the Epistle to the Hebrews, vol. III (1840 edition)* | corpus | yes | `assurance`, `warning-passages` |
| `schaff-creeds-3` | Philip Schaff, ed. · New York: Harper & Brothers, 1877, *The Creeds of Christendom, vol. III: The Evangelical Protestant Creeds (1877)* | corpus | yes | `1689-and-westminster`, `atonement-extent`, `covenant-frameworks`, `dort-remonstrance`, `fuller-carey`, `new-birth-and-faith`, `providence`, `reformation-ten-documents`, `reformed`, `reformed-baptist-glossary` |
| `spurgeon-autobiography-v1` | C. H. Spurgeon, compiled by his wife and his private secretary · London: Passmore & Alabaster, 1897, *C. H. Spurgeon's Autobiography, vol. I: 1834-1854 (1897)* | corpus | yes | `reformed-baptist-glossary`, `spurgeon-calvinist-evangelist` |
| `spurgeon-autobiography-v4` | C. H. Spurgeon, compiled by his wife and his private secretary · London: Passmore & Alabaster, 1900, *C. H. Spurgeon's Autobiography, vol. IV: 1878-1892 (1900)* | corpus | yes | `spurgeon-calvinist-evangelist` |
| `vedder-short-history` | Henry C. Vedder · Philadelphia: American Baptist Publication Society, 1907, *A Short History of the Baptists, new and illustrated edition (1907)* | corpus | yes | `baptist-confessions-timeline`, `fuller-carey`, `general-particular-baptists`, `reformed-baptist-glossary`, `sbc-calvinism-debate`, `spurgeon-calvinist-evangelist` |
| `warfield-beattie-introduction` | Benjamin B. Warfield · in Francis R. Beattie, Apologetics, vol. I (Richmond: Presbyterian Committee of Publication, 1903), *Introductory Note to F. R. Beattie, Apologetics (1903)* | corpus | yes | `reformed`, `reformed-apologetics`, `reformed-baptist-glossary` |

**Downloaded 1 December 2026** into `sources/` and re-fetched by `scripts/fetch-sources.py`; each address was re-checked
to reproduce the held file byte for byte:

| File | What | Licence | SHA-256 |
|---|---|---|---|
| [schaff-creeds-3](sources/archive-org/schaff-creeds-v3-1877.txt) | Philip Schaff, ed., *The Creeds of Christendom*, vol. III (New York: Harper, 1877), Internet Archive OCR, item `creedsofchriste03scha` · the Remonstrance pp. 545-549, the Canons of Dort (English, pp. 581-597), the Heidelberg Catechism, the Westminster Confession | Public domain (1877; Schaff d. 1893) | 24e5f7cc9ac84691 |
| [vedder-short-history](sources/archive-org/vedder-short-history-baptists-1907.txt) | Henry C. Vedder, *A Short History of the Baptists* (Philadelphia: American Baptist Publication Society, 1907), item `shorthistoryofba00vedd` | Public domain (1907) | e4a3b83f9c4059d1 |
| [spurgeon-autobiography-v1](sources/archive-org/spurgeon-autobiography-v1-1897.txt) | *C. H. Spurgeon's Autobiography*, vol. I (London: Passmore & Alabaster, 1897), item `spurgeonsautobio01spuruoft` | Public domain (1897) | 529e66da826b749d |
| [spurgeon-autobiography-v4](sources/archive-org/spurgeon-autobiography-v4-1900.txt) | *C. H. Spurgeon's Autobiography*, vol. IV (London: Passmore & Alabaster, 1900), item `spurgeonsautobio04spuruoft` | Public domain (1900) | 3e30932e35bfefc7 |
| [carey-enquiry](sources/archive-org/carey-enquiry-1792.txt) | William Carey, *An Enquiry into the Obligations of Christians* (Leicester: Ann Ireland, 1792), item `bim_eighteenth-century_an-enquiry-into-the-obli_carey-william_1792` | Public domain (1792) | bf55a50803cfcb52 |
| [owen-hebrews](sources/archive-org/owen-hebrews-tegg-1840-v3.txt) | John Owen, *An Exposition of the Epistle to the Hebrews*, vol. III (London: Tegg, 1840), item `expositionofepis184003owen` | Public domain (1840; Owen d. 1683) | 357de2793956aee1 |
| [warfield-beattie-introduction](sources/archive-org/beattie-apologetics-warfield-1903.txt) | F. R. Beattie, *Apologetics*, vol. I (Richmond, 1903), with B. B. Warfield's Introductory Note, item `apologeticsorrat01beat` | Public domain (1903; Warfield d. 1921) | 4bb16c3027c27a78 |
| [flavel-providence](sources/archive-org/flavel-mystery-providence-1840.txt) | John Flavel, *Divine Conduct, or The Mystery of Providence* (Philadelphia: Presbyterian Board of Publication, 1840), item `divineconductorm00flav` | Public domain (1840; Flavel d. 1691) | 60993659142aeb16 |
| [owen-death-of-death](sources/archive-org/owen-death-of-death-1845.txt) | John Owen, *The Death of Death in the Death of Christ* (Edinburgh, 1845 reprint of 1648), item `saluselectorumsa00owen` | Public domain (1845) | 89c1e57691c18b6f |

Checked but not filed in `sources/`: the 2012 Traditional Statement as printed in the *Journal for Baptist Theology and
Ministry* 9:2 (Fall 2012, New Orleans Baptist Theological Seminary), used for its page locators; the 2013 report as
printed by The Alabama Baptist; and the Baptist Faith and Message 2000 at bfm.sbc.net.
