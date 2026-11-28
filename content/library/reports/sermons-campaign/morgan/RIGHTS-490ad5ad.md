# Rights of two G. Campbell Morgan files held as "unknown" (2026-11-26, orchestrator job 490ad5ad)

The catalogue run of 2026-11-26 left two held archive.org files at "rights unknown", so they had no asset
record (see `rightsUnknown` in the earlier [catalogue-run.json](catalogue-run.json)). This note identifies each
printing and records the evidence on which both are now public domain. The bar set by the owner's brief: public
domain confirmed by at least two sources, otherwise leave unknown. Both cleared it; the result is in
[acquisition-manifest.json](acquisition-manifest.json) (`rightsCategory`, `rightsNote` of the two held entries),
from which `scripts/catalog-campaign-sermons.py morgan` writes the records.

Method: archive.org metadata API (`/metadata/<id>`), the HathiTrust Bib API (`/api/volumes/brief/oclc/<n>.json`),
Open Library search API, the Library of Congress JSON search, three web searches, the gcampbellmorganbooks.com
sermon list and the CTS library Campbell Morgan collection page. WorldCat (403), Jisc Library Hub Discover (403) and the HathiTrust catalogue search
(Cloudflare challenge) refused automated access and were not pursued. archive.org requests were spaced ≥10.5 s
as in [TERMS.md](TERMS.md). No new files were acquired into the library; the held bytes are unchanged.

## The Life of the Christian — archive.org `lifeofchristian00morguoft`

Held file: `library/source-internet-archive/asset-sermons-morgan-life-of-the-christian/original.txt`
(sha256 `9a6fc897…7a3ea83`). Six chapters: Its Nature, Sustenance, Expression, Consciousness, Testing, Value.

**Which printing.** Title page: "G. Campbell Morgan, D.D. · London · Pickering & Inglis Ltd. · 29 Ludgate Hill,
London, E.C.4" with branches in Glasgow, Manchester, Liverpool, Cardiff, Newcastle upon Tyne and Edinburgh;
"Produced in conformity with the authorised economy standards"; "Made and Printed in Great Britain". No date and
no copyright notice. The numbered postal district (London districts were numbered in 1917) and the economy mark
(the British wartime book-production economy agreement, 1942 into the post-war paper control) place the
printing about 1942–1950. The copy is from Toronto (Knox College Caven Library; stamp of Rev. J. M. Drennan,
Norwood, Ont.), scanned for the University of Toronto in 2006. archive.org dates it "[1904?]"; Open Library lists
a Pickering & Inglis edition dated "19nn".

**Same text as 1904.** The first edition is Fleming H. Revell, Chicago · New York · Toronto, London and
Edinburgh, 1904, "Copyright 1904 by Rev. G. Campbell Morgan, D.D." (archive.org `lifeofchristian00morg`, NYPL
copy; `lifeofchristianmo00morg`, Princeton copy, LCCN 04018908, OCLC 4305227). The held London text was collated
word by word against the NYPL copy's OCR text: 26,625 of its 28,098 words (94.8%) match in order. Every unmatched
run of six or more words in the London text is the imprint, the economy mark, the ownership stamp, running heads
or Scripture-reference abbreviations. The 1904 printing has, in addition, a verse or hymn at the head of each
chapter and Revell's advertisements, which the London reprint drops. The reprint adds no new text.

**Public domain.**
1. HathiTrust record [100435693](https://catalog.hathitrust.org/Record/100435693) (OCLC 4305227, 1904): both
   copies (Harvard `hvd.ah4kvn`, Princeton) carry rights code `pdus`, full view.
2. archive.org: this scan `possible-copyright-status: NOT_IN_COPYRIGHT` ("no visible notice of copyright; exact
   publication date unknown", 2006-09-20); the 1904 copy the same ("visible notice of copyright; stated date is
   1904", 2008-09-04).
3. US law: the text was published in 1904; every work published before 1931 is in the US public domain.
   Morgan died on 16 May 1945, so the UK term (life + 70) ended on 1 January 2016; the publisher's 25-year
   right in the reprint's typesetting has also run out.

## Foundations — archive.org `foundations00morg`

Held file: `library/source-internet-archive/asset-sermons-morgan-foundations/original.txt`
(sha256 `0438ef7b…25ee0`). One sermon on Psalm 11:3, 31 printed pages.

**Which printing.** Title page: "Foundations · By G. Campbell Morgan, D.D. · Hodder and Stoughton · London : New
York : Toronto". No date and no copyright notice. archive.org records the series as "Westminster booklets"
(spelled "Westminister"), OCLC 24853925; the copy is Grace College & Seminary's, scanned in 2021 for the PALNI
rare-scholarship preservation project. The back page, "Works by the same author … Hodder and Stoughton, London,
E.C.", dates it:
- it lists The Analysed Bible up to The Prophecy of Isaiah vol. II and The Study and Teaching of the English
  Bible (both 1910), The Missionary Manifesto and The Bible and the Cross (1909), and nothing later;
- "London, E.C." carries no district number, so it was printed before 1917;
- it lists the series' other booklets: The Fulfilment of Life, To Die is Gain, But One Thing, The Purposes of
  the Incarnation. The CTS library's Campbell Morgan collection catalogues "'But one thing'. Westminster
  booklets. 1903, London: Hodder and Stoughton. 33 p.";
- the sermon itself speaks of striving "for the coming of the Kingdom of God in London" (Morgan's Westminster
  Chapel years, 1904–1917) and of "immanence" and "transcendence" as words "much used in present day
  discussions" (the New Theology controversy of 1907).

So the booklet was published about 1910, and certainly before 1917.

**Public domain.**
1. archive.org's record, supplied by the contributing library: "This item is in the public domain."; scan notes
   "No Copyright".
2. The printing's own evidence above: published before 1917, hence before 1931, hence public domain in the US.
   UK term ended 1 January 2016, as above.

**What is still missing (does not affect the decision):** no library catalogue record giving this booklet's own
date was reachable. The WorldCat record for OCLC 24853925 refused automated access, and the sermon is not in the
gcampbellmorganbooks.com list of the ten-volume Westminster Pulpit set, so where else it may first have appeared
is not known. If the owner wants a third, catalogue-dated source, it is that WorldCat record, opened by hand.

## Records changed

- `acquisition-manifest.json`: the two held entries' `rightsCategory` "unknown" → "public-domain" and their
  `rightsNote` rewritten with the evidence above (`year` left null: neither printing is dated).
- From that manifest, `catalog-campaign-sermons.py morgan` writes two new asset records
  (`asset-sermons-morgan-life-of-the-christian`, `asset-sermons-morgan-foundations`), drops the "rights unknown"
  note from the eight works they hold (sermons 071–076, 093 and the Life of the Christian volume) and removes
  `rightsUnknown` from `catalogue-run.json`. All other Morgan records come out byte-identical.
- Use stays as for the other Morgan files: private noncommercial reading under archive.org's terms; no public
  hosting and no public full-text index (asset `actions` unchanged).
