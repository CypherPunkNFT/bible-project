# Approved Circles of study

The owner approved `design/scholars-built-directions/rings.html` on 13 October 2026. The production experience lives here, with independent source files. React owns routing and lifecycle; a shadow boundary isolates the approved DOM/SVG design from existing teacher and study CSS. The explorer opens native dialogs in the top layer and loads the selected work inside its expanded right panel. All listeners, observers and document loads are disposed on navigation.

Routes: `/study/circles?study=letters` and `/teachers/collections/author-charles-spurgeon`. Entry links are in the Study hub, Scholars 02, and teacher/scholar profiles. Existing teacher landing dimensions are preserved.

The preparation script `.local/port-approved-circles.mjs` ports the approved snapshot and prepares `/public/circles/` assets. Reading copies preserve original bytes and credits; bounded binary packs and HTTP byte-range requests avoid base64 overhead and thousands of extra deployment assets. Never publish the base64 mockup reader files or unrelated private source directories.

The page retains its 48-work prominent preview. Only the expanded map shows every matching work, including undated records, with no count controls. Expansion keeps the SVG anchored as the interface opens, then uses a 3.6-second centered zoom. Ring lines draw first; stationary dots reveal clockwise afterward through one clip mask per ring. Dots never scale out from the center. Phase labels appear only in the header legend, not inside the graph. Collapse first returns to the centered 48-work preview over 1.5 seconds while the expanded header and sidebar stay in place; only afterward does the 620ms page reconstruction begin. The same SVG survives both stages. Work selection has no rectangular focus outline; keyboard focus is indicated by the circle's stroke. The expanded map uses batched dots and a spatial index; at most 320 nearby year badges and 96 titles are materialized as zoom increases. Legacy `count` query parameters are ignored and removed. Search, work selection, dragging, the expanded inline reader and the full scrolling shelf remain available.

Browser verification covers the 48-work previews, expansion to all 3,562 Spurgeon records and all 117 Letters records, completed ring lines before dot reveals, absence of radial dot transforms and graph phase text, progressive years/titles, bounded detail, pan, reader selection, shared-SVG expansion/collapse, shelf scrolling and mobile overflow. Production releases use an isolated source and preserve the published worker and database binding while excluding unrelated unpublished work.

The close handoff initializes the page-return shell's opaque surface and viewport geometry before making the dialog transparent. The expanded reading copy's actual bounds are held as it leaves flex flow and fades out, preventing reflow at that boundary. `.local/reproduce-circles-study-close.cjs` checks the Prophets/Deuteronomy reading path at 2442×1002 after scrolling the explorer to the viewport top, samples both return stages frame by frame, and asserts an opaque starting shell, unchanged reader dimensions, and a restored page without residual dialogs or readers.

The opaque handoff correction was published on 13 October 2026 as deployment `ae08387b-1274-4900-8d26-80747c1c70d2` and verified at `https://bibleguide.io` and the original localhost preview. The Prophets/Deuteronomy check sampled 92 recenter frames and 37 handoff frames on production; the starting shell stayed opaque, the reader kept its dimensions, and the page restored without residual expanded UI. Checks also confirm no rectangular work-focus outline, fixed sidebar bounds during recentering (including an open reading copy), a centered prominent-work scene before interface collapse, and restored page geometry afterward. Search remains respected during return. Existing full-collection expansion, bounded zoom details, HTTP 206 reader loading, shelf scrolling and mobile layout pass locally and in the release package. The transition contains 538 SVG elements for 3,562 works; the settled view uses four dot paths. Reduced-motion expansion and return also pass locally. Obsolete generated frontend chunks were removed from the release package only after checking static HTML, worker and transitive imports; published archives and the production worker remain intact.

Data (2026-11-19): the explorer reads the split of `public/circles/catalogue.json` and `readers.json`
(`npm run split-data`, data set `circles` in `scripts/split-data/study-datasets.ts`) through `circles-data.ts`: the
categories, studies, leaders and the catalogue's works at once (about 115 KB compressed instead of 310 KB), a leader's own
works when that leader's page opens, and a work's records and reading copy when the work is opened. Where the split is
missing it reads the two files whole, as before. Keep editing the two public files; the split is rebuilt from them.

Rebuilding the catalogue (2026-12-03, job 67dcb150): a teacher reaches their own page here only if they are among its
leaders, so a new teacher needs a rebuild. Run `node design/scholars-built-directions/build-rings-data.mjs`, copy its
`rings-data.json` over `public/circles/catalogue.json` (never rerun `.local/port-approved-circles.mjs`, which also
rewrites this folder's code and repacks the documents), then `node --experimental-strip-types scripts/split-data.ts circles`.
The catalogue numbers its works by position (`work-<n>`), and `readers.json` names six Spurgeon books (All of Grace,
Morning and Evening, the Pulpit, Lectures to My Students, Commenting and Commentaries, the Treasury of David) by those
numbers: after a rebuild, move each of those six keys to the new number of the work with the same leader and title, in
both `public/circles/readers.json` and `design/scholars-built-directions/readers.json`, or the books open the wrong
reading copy. Rebuilt on 2026-12-03: 1,384 works, 907 leaders, every Teachers profile a leader; the six books are now
`work-1352` to `work-1357`.
