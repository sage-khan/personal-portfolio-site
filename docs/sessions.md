# Sessions

Standing rules (Dan, 2026-12-04): keep sessions, memory and TODO up to date; write Dan's words shortened and without swearing; edit logs before anything goes public; save every source in this repo's `references/` before reading it.

## 2026-12-29 Third-Party Risk Assessment with AI is published

- Asked (Dan): show the book as published on the site.
- Done: moved to Published on the Books page (three published, two on the way), and the training note no longer says forthcoming. Lint and build clean.
- Live: uploaded to Cloudflare Pages (production) on 2026-12-29 after Dan's ok; all 43 live pages match the build.
- Open: nothing for this item.

## 2026-12-27 (site rework after Dan's review)

- Asked (shortened): no recent photos; a serious suit photo on home, a writing or laptop photo on Writing, a better photoshoot photo on Research; About rewritten in his own framing with achievement cards instead of a timeline and no languages; a catchier role line; short punchy headings everywhere; part of the CDF DataOps Initiative and AI SIG, not leading it; plain link names (IntelliWind EU, UGR, ORCID); platform icons instead of wordy buttons; SageQuest on home and about; podcast tagline "Exploring and understanding the digital and physical world"; a guest application page modelled on what the TBT podcast pages do; contact to the SageQuest inbox; a DESIGN.md.
- Done: new photos from the 2021 studio shoot and older pictures; About, Research, Writing, Podcast, Contact rewritten; new `/podcast/apply/`; headings and buttons shortened on every page, Spanish pages included; SVG platform icons (Simple Icons, CC0) in headers, closing band and footer; contact email and every mailto now go to the SageQuest inbox; feed summaries decode numeric entities; Open Graph cards redone; `DESIGN.md` added.
- Open: guest terms page, photo review by Dan, header photos on phones (see TODO).

## 2026-12-04 (file started)

- State on 2026-12-04: branch `main`, 2 uncommitted or untracked paths, 2 behind and 0 ahead of the remote (last fetched state).
- Earlier sessions were not logged here. Latest commits:

- 2026-08-04 Reposition Symphysis project entry around trust-first/local-first philosophy
- 2026-08-04 Refresh Symphysis and Text2OfficeProcessor project entries
- 2026-08-03 Add Symphysis project entry
- 2026-07-31 Fix Quantia secondment title: Researcher, not System Architect
- 2026-07-31 Add Quantia MSCA industry secondment (Jun-Dec 2026) to experience
- 2026-07-21 Update Third-Party Risk Assessment book details and Marketing e IA podcast entry

## 2026-12-27

- Asked (Dan, shortened): rebuild the personal site so it sells his services (consulting, training, content, speaking) and shows all his work; host it for free; visuals ready; he will review later.
- Done: rank, service country, year count and the old CV PDF removed from the site; static export; the old Docker gateway and contact service moved to `legacy/`. New site with 23 pages (English, four Spanish pages, privacy, legal notice template), service packages with prices hidden behind `showPrices`, essays read from the Substack and Medium feeds at build time, Dan's own photos resized to WebP, Open Graph cards, icon and favicon, Cloudflare `_redirects` and `_headers`, `DEPLOY.md`.
- Checked: build and lint clean; every page screenshotted at desktop and mobile width.
- Open for Dan: domain, prices switch, Patreon URL, legal notice fields, TBT episode link, Calendly or Google calendar, the old wording still in the public git history.
