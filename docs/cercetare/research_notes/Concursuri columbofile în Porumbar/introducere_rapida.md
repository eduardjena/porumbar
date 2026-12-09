# Fast result entry for elderly users on a phone (Porumbar)

Scope: how a Romanian/Hungarian pigeon fancier (often 65+) on a phone can get race results into Porumbar quickly: paste, link, share-to-app, PDF/photo reading with Claude, ring-number matching, minimal manual entry, voice. Research date: 2026-11-19. Local context read first: `src/results.js` (manual entry, race separate from result), `src/rings.js` (parseRing: keeps `raw`, normalizes country/year/number/club/sex; accepts `RO-26-800546 L`, `412084/15 RO`, `RO 25 1326835`, `MATRICOL 0276971 + AN 2025`), `src/pedigree-reader.js` (Sonnet 5.5, $2 / $10 per million input/output tokens hard-coded from Anthropic docs, `max_tokens` 16000, per-day limit, cost recorded per read), design `docs/superpowers/specs/2026-11-16-rezultate-manual-design.md`, and the pasted columba.ro example `docs/exemple/clasament-columba-lipit.txt`.

## 1. Paste import: robustness, copying on a phone, share-to-app

### Takeaway
The columba.ro ranking, when copied, arrives as clean **tab-separated** text with a fixed 19-column header (`NR.CRT. NUME PRENUME COD CDC LOCALITATE DISTANTA MATRICOL AN E X ZI H M S T.REAL VIT.MED. PENALIZ. FCI CLS.`) plus a header block with race data (date, release place, entered birds, release time) — so a deterministic parser is very feasible and free. The weak point is not parsing but **copying on a phone** (selecting thousands of rows); "Share to Porumbar" only works on Android for an installed PWA, not on iOS.

### Cited Findings
- Local evidence: the anonymized pasted example contains, in this order, the header block (`LANSARE: 04.05.2026 8:1`, `PORUMBEI ANGAJATI: 10023`, `PORUMBEI CLASATI: 2005`, `NR. COLUMBOFILI: 207`, `04.05.2026 - Yablanita`, `CATEGORIA - VITEZA`, `CLASAMENTUL CONCURSULUI NR. 1 / Organizator: Valcea`), then a tab-separated table where each row has place, fancier name, fancier code (`VL9001`), club, locality, distance in metres (`196608`), ring number as **MATRICOL with leading zero and a separate AN column** (`0276971` + `2025`), a sex column (`F`/`M`), a `*` column (E), day/h/m/s of arrival, flight time, speed, penalty coefficient, FCI coefficient, class — `C:\dev\porumbar\docs\exemple\clasament-columba-lipit.txt`. Note the ring has **no country code** in the table (implicitly RO) and the release time is truncated (`8:1`), so parsing must tolerate both.
- The same fancier appears on several rows (e.g. rows 5–7, `Vali Exemplu`, three different rings) — one paste can contain many of the user's birds — same file.
- Page footer noise is pasted too (`CACHED / Now: … / Next update …`, `Online: OK`), so the parser must ignore non-table lines — same file.
- Web Share Target (receiving shared text/files into a web app) is registered via a `share_target` entry in the web app manifest and works only after the user has **installed** the PWA; it is available on Android (WebAPK) and ChromeOS — [Chrome Developers: Web Share Target](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target); [web.dev: OS integration](https://web.dev/learn/pwa/os-integration).
- On Android the `url` field of a share is typically empty; shared URLs arrive in the `text` (or sometimes `title`) field — [Chrome Developers: Web Share Target](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target).
- iOS Safari/WebKit does not implement Web Share Target; the WebKit bug has been open since February 2019, and all iOS browsers use WebKit — [WebKit Bugzilla #194593](https://bugs.webkit.org/show_bug.cgi?id=194593); summarized in [plyr.fm research note (2025-12)](https://tangled.org/zzstoatzz.io/plyr.fm/blob/main/docs/research/2025-12-19-web-share-target-ios-pwa.md). (Native wrappers such as Capacitor offer a share-target plugin for iOS/Android — [Capawesome share-target](https://capawesome.io/plugins/share-target/).)
- Sending out via Web Share API (the opposite direction) works on both Android Chrome and iOS Safari — [Progressier: Web Share in a PWA](https://progressier.com/pwa-capabilities/web-share).
- NN/g: older users are penalized when a form accepts only one input format (hyphens, parentheses), and simple typos derail them — so the importer should accept whatever the user pastes — [NN/g: Usability for Senior Citizens](http://www.nngroup.com/articles/usability-for-senior-citizens/).

### Inferences
- Parse strategy (no AI): find the header line containing `MATRICOL` and `AN` (or `NR.CRT.`) and map columns by header name, not position; split on `\t`; if no tabs (some browsers/keyboards turn tabs into spaces), fall back to splitting by 2+ spaces and, failing that, to a row regex anchored on known shapes (`^\d+ … \d{5,6} \d{7} \d{4} …`). Rows broken across lines can be rejoined when a line does not start with a place number. Feed `MATRICOL + AN` to the existing `parseRing('MATRICOL 0276971 + AN 2025')` path (already supported in `rings.js`), defaulting country to RO.
- Race data comes free from the header block (date, release place, entered birds, category, organizer, release time) — this fills the race record of approach A in the manual-entry design without retyping, and lets a second import of the same ranking find the existing race instead of duplicating it.
- Copying a whole ranking on a phone is the hard part: for an elderly user, "long-press → drag handles over 2,000 rows" is unrealistic. Better UX: the user copies **only the rows they care about**, or the whole page via the browser's select-all if available, and the app tolerates partial pastes (rows without header → ask for the race once, or match to a race already in the list). Explicit instruction screens with 2–3 annotated screenshots per platform (Android Chrome / iOS Safari) would be needed.
- Share-to-app is a strong Android-only shortcut (most Romanian/Hungarian older users are likely on Android, but that is an assumption — see Gaps): user taps Share on the columba page → Porumbar → the link (in `text`) is processed server-side (see section 2). Requires the PWA to be installed; iOS users need the paste/link path.

### Gaps
- No authoritative source found for whether mobile Chrome / iOS Safari offer "Select all" on non-editable web page text, nor how they serialize copied HTML tables (tabs vs spaces) on mobile; the local example (tabs preserved) suggests it works at least where that copy was made, but it should be tested on real Android and iPhone devices.
- No data found on Android vs iOS share among Romanian/Hungarian pigeon fanciers.

## 2. Link import: fetch a ranking by URL and keep only the user's rows

### Takeaway
Technically simple (server fetch + same parser as paste + filter by the user's ring numbers or fancier code/name), and the cheapest path for the user (paste one link or share it). The open questions are the exact columba ranking URL pattern and the site's terms on automated access; the page itself says it is a cached page refreshed every minute, so one fetch per user import is light load.

### Cited Findings
- The columba.ro homepage (Uniunea Columba / UNCR) has a "Competiții" section under `/competitie/…html` and a terms page `/termeni-si-conditii/`; the homepage does not reveal the ranking URL pattern or a statement on automated access — [columba.ro](https://www.columba.ro/) (fetched 2026-11-19).
- The pasted example ends with `CACHED / Now: 16.11 12:01:35 / Last update: 16.11 12:01:05 / Next update: 16.11 12:02:05` — i.e. the ranking page is served from a cache regenerated about once a minute — `C:\dev\porumbar\docs\exemple\clasament-columba-lipit.txt`.
- The ranking has a "CLASAMENT FINALIZAT" and "CLASAMENT OMOLOGAT" timestamp (finalized 10.05, homologated 12.05) — results can change before homologation — same file.
- Established pigeon software imports club result files into a **temporary table**, runs checks (warnings vs errors), and only then moves data into the main database in one "Data Import" action — [Benzing MyPigeons: Manual for Data Import](https://mypigeons.benzing.live/en/guide/data-import/). Hawkeye (Comproware) similarly imports the WinSpeed "merge file" produced by the club race secretary so fanciers don't re-key clocking data — [Comproware Hawkeye features](https://comproware.com/features-mainmenu-27).

### Inferences
- Pattern: `POST /api/results/import-link {url}` → allowlist hosts (columba.ro and known regional result sites) to avoid SSRF → fetch with timeout and size cap, identifiable User-Agent without user data → convert HTML table to rows (or reuse the paste parser on the page text) → filter rows by (a) the account's ring numbers (normalized), and (b) optionally the fancier code (`VL9001`) or name the user saved once in their profile → show the confirmation screen; nothing saved until confirmed.
- Cache the parsed ranking per URL in Postgres (e.g. a table keyed by URL with `fetched_at`, `homologated` flag, parsed JSON) for minutes-to-hours before homologation and indefinitely after; many members of the same club will import the same race on the same evening, so one fetch serves all. Per-account and global rate limits (e.g. a few imports per minute per account, one fetch per URL per minute globally, matching the page's own 1-minute refresh).
- Storing the user's fancier code (e.g. `VL9001`) once makes matching robust even for birds not yet in the loft (offer to create them); rings alone can't catch new birds.
- Before building, check the columba terms page and, ideally, ask the federation/organizer for permission or an export; a link-based import is lower risk than crawling because it is user-initiated, one page per action.

### Gaps
- The exact ranking URL format (and whether it is HTML table, iframe, or JS-rendered) could not be confirmed from the homepage; needs one real ranking link from the user.
- Terms of use on automated access were not read (page not fetched).
- No information found on Hungarian result sites (e.g. MPSZ) formats; out of scope for this pass.

## 3. Photo/PDF reading with Claude: accuracy, tokens, cost, strategies

### Takeaway
A vision LLM is the right tool for **one screenshot or photo of a few rows** (≈1–1.5 US cents each with Sonnet 5.5), not for a whole ranking: a 2,000-row ranking is ~40 PDF pages and ~0.2–0.4 USD per read, and still risks misread digits in dense tables. For PDFs, extract the text layer server-side first (free) and only fall back to Claude when the PDF is a scan.

### Cited Findings
- Image cost on current models: an image costs `ceil(width/28) × ceil(height/28)` visual tokens; Claude 4.7-and-later models use the high-resolution tier, long edge up to 2,576 px and at most 4,784 visual tokens per image; larger images are downscaled — [Claude docs: Vision](https://platform.claude.com/docs/en/build-with-claude/vision). (Older docs gave `width × height / 750` — [docs.anthropic.com vision](https://docs.anthropic.com/en/docs/vision); the newer 28×28 patch rule supersedes it.)
- Vision docs recommend downsampling when the extra fidelity isn't needed, but note high resolution helps "dense documents"; Claude "might hallucinate or make mistakes when interpreting low-quality, rotated, or very small images", and counts of many small objects may be imprecise — [Claude docs: Vision, Limitations](https://platform.claude.com/docs/en/build-with-claude/vision).
- PDFs: each page is converted to an image **and** its text is extracted and given alongside; text costs typically 1,500–3,000 tokens per page, plus at most 1,568 image tokens per page; no extra PDF fee; max 600 pages per request (100 when context < 1M); dense PDFs with small-font tables "can fill the context window before reaching the page limit", split them — [Claude docs: PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support).
- Porumbar's configured prices: Sonnet 5.5 $2 input / $10 output per million tokens; Haiku 5.5 $0.10 / $0.50; Opus 5.5 $4 / $20 — `C:\dev\porumbar\src\pedigree-reader.js` (taken from Anthropic docs 2026-11). The Porumbar spec chose Sonnet because Haiku misread about 1 in 6 test pedigrees, sometimes silently — same file comment / `docs/superpowers/specs/2026-11-18-citire-ieftina-design.md`.

### Cost estimates (computed from the cited formulas; assumptions stated)
- **Phone screenshot of a ranking** (1080×2400 px): 39 × 86 = 3,354 visual tokens (under the 4,784 cap). Prompt + list of the user's rings (say 100 rings ≈ 1,000 tokens) ≈ 4,500 input tokens → $0.009. Output: only matching rows as JSON, ~7 rows ≈ 400–600 tokens → ≈ $0.005. **≈ $0.014 per screenshot** (≈ half the 2.5–3 cents of a pedigree read). A screenshot holds roughly 15–30 ranking rows, so it only works if the user has scrolled to their own rows.
- **Camera photo of a printed A4 ranking page** (12 MP, downscaled to ≤2,576 long edge / 4,784 tokens) → ~6,000 input tokens incl. prompt → $0.012 + output ≈ $0.005 → **≈ 1.5–2 cents per page**.
- **Whole PDF ranking** (2,005 classed birds; at ~50 rows/page ≈ 40 pages): 40 × (≈3,000 text + 1,568 image) ≈ 183,000 input tokens → **≈ $0.37 per PDF** with Sonnet 5.5 (≈ $0.02 with Haiku but with the accuracy caveat above). A national ranking with 10,000+ rows would be ~200 pages → beyond the 100-page limit for <1M-context requests, so it must be split.
- **Text path** (paste, link, or PDF text layer + local parser + filter by ring): **$0** marginal cost and deterministic.

### Inferences
- Strategy for the AI path: send the user's normalized ring list (and fancier name/code) in the prompt and ask Claude to return **only matching rows** in a fixed JSON schema (place, ring as printed, distance, arrival time, speed, coefficient) plus the race header if visible. This keeps output tokens small and reduces hallucinated rows; then re-verify every returned ring with `parseRing` and against the loft server-side, and show the confirmation screen.
- For PDFs: first try text extraction server-side (e.g. pdf.js / pdftotext); if it yields the `MATRICOL`/`AN` header, parse locally and skip Claude entirely; if there is no text layer (scanned), send only the pages that contain the user's rows if they can be identified, otherwise warn about cost/limit. Count these reads against the same 100 reads/year credit.
- Accuracy risk: dense tables with 7-digit rings are exactly the case where one wrong digit maps to a *different real bird*; the confirmation screen must show the ring as read next to the matched pigeon's name, and unmatched/uncertain rows must default to unchecked.

### Gaps
- No published accuracy figure found for Claude (or any vision LLM) on dense numeric ranking tables; Porumbar should run its own test (e.g. 10 screenshots of real rankings, count wrong digits).
- No source for exact rows-per-page of columba PDF rankings (the 50 rows/page figure is an assumption).
- Whether columba publishes rankings as PDF at all is unconfirmed.

## 4. Matching rows to pigeons by ring number

### Takeaway
Match on a normalized key (country + year + number without leading zeros, club for DV/HU), never on the raw string; the existing `parseRing` already produces this. The confirmation screen should be a single list "We found N of your pigeons in this race" with all exact matches pre-checked, near-matches and new birds clearly separated and unchecked by default.

### Cited Findings
- Ring formats in Porumbar's parser: `RO-26-800546 L · 412084/15 RO · 159989 019-ESP · 738256/09F · RO 25 1326835 · 6008107/08 BELG M · DV-08778-24-271 · MATRICOL 0276971 + AN 2025`; the raw text is kept, the normalized form is used for comparison; leading zeros are stripped (`stripZeros`); a missing country defaults to RO; 2-digit years are expanded relative to the current year — `C:\dev\porumbar\src\rings.js`.
- columba rows give the ring as a 7-digit `MATRICOL` with leading zero (`0276971`) and a separate 4-digit `AN` (`2025`) — `C:\dev\porumbar\docs\exemple\clasament-columba-lipit.txt`.
- Benzing normalizes ring input (uppercase, country default per organisation, automatic leading zero for some organisation codes), allows shortcuts like `14.12345678` for `NL-2014-12345678`, checks that the same pigeon is not entered twice in a race, and flags plausible read errors as **warnings** (e.g. year `2000` probably means a missing year) versus blocking **errors** — [Benzing MyPigeons: Data Import](https://mypigeons.benzing.live/en/guide/data-import/).
- Hawkeye stores bands as separate fields (union, letters, number, year, optional second band) — [Comproware Hawkeye](https://comproware.com/features-mainmenu-27).
- NN/g recommends accepting multiple input formats and making errors simple to understand and fix for older users — [NN/g: Usability for Senior Citizens](http://www.nngroup.com/articles/usability-for-senior-citizens/).

### Inferences
- Pitfalls to handle: `RO-26-800546` vs `800546/26` vs `RO 26 800546` vs `0800546 + 2026` all normalize to RO/2026/800546; a ranking without country code must default to RO (but Hungarian rankings would default to HU — make the default depend on the source site); same number different year = different bird (never match on number alone); Hungarian rings carry a regional club code (`HU-2023-29-14530`) that rankings may omit; sex letters in the ring cell must be stripped (the parser does this).
- Match levels: (1) exact normalized match → pre-checked; (2) number matches but year differs by one, or one digit differs from a loft bird → shown as "Is this X?" unchecked (likely typo/OCR error, like Benzing's warnings); (3) row of the user's fancier code/name but ring not in the loft → "New pigeon in your loft? Add it" (create with ring, year, sex from the row), unchecked by default; (4) already has a result in this race → "already added", not re-added (the existing rule "same pigeon once per race").
- Confirmation screen for seniors: one header card with the race (date, release place, km, entered birds) from the ranking; then one large row per bird (name + ring + "loc 12 din 10.023") with a big checkbox; one primary button "Adaugă toate (7)" and a secondary "Renunță"; undo available after saving. This replaces N separate forms with one confirmation, consistent with "confirmation on every change".

### Gaps
- No published UX study found specifically on bulk-import confirmation screens for older adults; recommendation relies on general NN/g guidance and the Benzing temporary-table pattern.

## 5. Minimal manual entry, numeric keypad, voice

### Takeaway
When importing isn't possible, the minimum per bird is **one number (place)** once the race is picked from a list or created once; distance can default per race (the loft's distance is constant per release point), entered birds is per race. Use `inputmode="numeric"`/`"decimal"` for every number. Voice dictation is possible but unreliable on iOS and not documented for Romanian; treat it as optional, not a primary path.

### Cited Findings
- Porumbar's current fields: race = number (opt.), organizer, category, date, release place, release time (opt.), entered birds (opt. but needed for the coefficient); result = place (required), distance (km), arrival day/time (opt.), speed (opt., computed), FCI coefficient (opt.), "show on pedigree" (default yes); computed: penalty = place × 1000 / entered, short line `1e-197KM-10023P-'26` — `C:\dev\porumbar\docs\superpowers\specs\2026-11-16-rezultate-manual-design.md`.
- Benzing's manual arrival entry uses only four fields (ring, day+time, nomination, clock deviation), with ring shortcuts — [Benzing MyPigeons: Data Import](https://mypigeons.benzing.live/en/guide/data-import/).
- `inputmode="numeric"` shows a digits-only keypad; `decimal` adds the locale decimal separator; `tel` shows a phone keypad with `*`/`#`; `inputmode` does not validate — [MDN: inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode).
- Older adults (67–89) typed only ~4.7 words per minute on a smartphone QWERTY keyboard (5.1 on a tablet), with fewer errors on the tablet (Nicolau & Jorge, 2012) — as summarized in search results; primary paper not fetched ([search summary list incl. informahealthcare 10.1080/10447318.2014.924348](https://informahealthcare.com/doi/full/10.1080/10447318.2014.924348) is the related Zhou, Rau & Salvendy 2014 study on older adults' touchscreen text entry, which found 13 error types).
- Speech recognition: Chrome supports the (prefixed) SpeechRecognition API, including on Android; Safari exposes `webkitSpeechRecognition` from iOS 14.5 with "partial support"; recognition is server-based (needs a connection) and Safari has stricter user-gesture requirements — [caniuse: Speech Recognition API](https://caniuse.com/speech-recognition); [MDN: Using the Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API); [AssemblyAI: Web Speech API guide](https://assemblyai.com/blog/speech-recognition-javascript-web-speech-api). Developers report `onresult` not firing on some Android Chrome / iOS Safari setups — [Laracasts thread](https://laracasts.com/discuss/channels/vue/web-speech-api-not-working-on-android-chrome-and-some-safari-version). The web-features explorer marks it "limited availability" — [web-features: speech recognition](https://web-platform-dx.github.io/web-features-explorer/features/speech-recognition).
- Romanian ASR quality: a competitor-run benchmark lists Google's Romanian WER at 2.84% (others 1.4–3.2%) — vendor claim, test set unspecified — [Soniox Romanian pages](https://soniox.com/soniox-app/for/mental-health-counselors-dictate-treatment-plans-in-romanian); a 2021 Romanian Academy study reached 9.91% WER with its own models — [arXiv 2111.12028](https://arxiv.org/abs/2111.12028v1).
- NN/g: one older participant, frustrated with an iPad date/time picker, wanted to type or **speak** the time — [NN/g: Usability for Senior Citizens](http://www.nngroup.com/articles/usability-for-senior-citizens/).

### Inferences
- Minimal flow: (1) "Concurs nou" or pick from "Concursurile tale / ale clubului" (races already created by import or by another bird); (2) for each bird of the loft a row with a single large numeric field "Locul" (`inputmode="numeric"`, `enterkeyhint="next"`), distance pre-filled from the last result from the same release place, entered birds from the race; everything else optional and collapsed under "Mai multe".
- Steppers (+/−) are fine for small numbers but useless for places like 1,284; a numeric keypad is better. Remember last organizer/category/release place.
- The phone keyboard's own microphone (Gboard / iOS dictation) works in any text field without code; a custom Web Speech button adds little and is fragile on iOS. Numbers dictated as words ("o mie două sute") would need normalization; WER figures do not isolate digits. If voice is added, use it for a single field at a time, show the recognized number big, and require confirmation.

### Gaps
- No measurement found of Romanian dictation accuracy specifically for numbers, nor of Chrome's on-device vs server recognition for `ro-RO`.
- Primary text of the Nicolau & Jorge 2012 study not fetched; figures come from a search summary.

## 6. Evidence on older adults, mobile data entry and AI/photo features

### Takeaway
Older adults make many more touch errors on small targets (≈32% vs 9% for younger adults in one smartphone study, improving at ≥9–10 mm targets), type very slowly on phones, are hurt by strict input formats and unclear errors, but are more capable and confident than stereotypes suggest. That strongly favors "import + one confirmation" over per-bird typing.

### Cited Findings
- NN/g ran three rounds (2001, 2013, 2018–19) with 123 participants 65+ (most recent mainly 70+, oldest 89, incl. phones and 6 apps); readability was an issue in every study; mobile text often too small and too light; buttons/dropdowns/links often too small; older users make more mistakes; accept multiple input formats; error messages simple and easy to fix; smartphone ownership 65+ quadrupled 2011–2016; today's older users are more confident and adapt their behavior — [NN/g: Usability for Senior Citizens](http://www.nngroup.com/articles/usability-for-senior-citizens/).
- Android smartphone target-selection study: older adults slower (947 ms vs 713 ms) and far more errors (32.17% vs 9.17%), errors rising disproportionately as targets shrink, dropping significantly at ≥9.22 mm; authors suggest ≥9–10 mm; "miss" errors dominate for older adults — summary of "Effects of Aging on Small Target Selection with Touch Input" via [a11y-paradise review](https://a11y-paradise.onrender.com/reviews/69cd49cca2b3ddc6f03b373e) (secondary source). Older adults (60+) were better than younger adults at choosing their own optimal target sizes — [NSF PAR 10134432](https://par.nsf.gov/biblio/10134432).
- Older adults' touchscreen text entry: 13 error types, many from mismatched mental models (Zhou, Rau, Salvendy 2014) — [Int. J. Human–Computer Interaction](https://informahealthcare.com/doi/full/10.1080/10447318.2014.924348).
- Design-for-older-people mobile app guidelines (OzCHI 2024) — [UQ OzCHI 2024 paper](https://outbox.eait.uq.edu.au/uqsville/OzCHI2024/Long%20Papers/Design%20for%20Older%20People%20-%20Improving%20the%20Usability%20of%20Mobile%20Apps%20through%20Targeted%20Design%20Recommendations.pdf) (not read in full).

### Inferences
- Porumbar's 48 px buttons (≈ 7.6–10 mm depending on device density) sit at the lower edge of the 9–10 mm recommendation; checkboxes on the confirmation list should be whole-row tap targets, not small boxes.
- Each typed number is an error opportunity at ~5 WPM; importing 7 birds from one link with one tap of "Adaugă toate" removes ~7×N keystroke sequences.
- Photo/AI features: no direct evidence found on older adults' tolerance; the existing pedigree-photo feature in Porumbar (in use since 2026-11) is the best local signal — measure usage.

### Gaps
- No primary source found on older adults' acceptance of camera/AI data capture (receipt scanning etc.) or on their copy-paste proficiency on phones.
- The 32%/9% figures are from a secondary review page; primary paper not fetched.

## 7. Overall comparison (cost and effort)

### Takeaway
Recommended order: (1) link import (paste or Android "share" a columba link) → server parse → match by ring/fancier code → one confirmation; (2) paste import with the same parser; (3) PDF text-layer parse; (4) Claude screenshot/photo reading of the user's own rows (~1.5 cents, counted against the 100 reads/year); (5) fast manual entry (race from list + place only). Voice: rely on the keyboard's built-in microphone, no custom feature.

### Cited Findings
- Costs/limits as cited in sections 3 ([Claude Vision](https://platform.claude.com/docs/en/build-with-claude/vision), [Claude PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support)) and Porumbar prices in `C:\dev\porumbar\src\pedigree-reader.js`.
- Industry precedent: club-result-file imports with a staging/review step (Benzing, Hawkeye) rather than per-bird re-keying — [Benzing](https://mypigeons.benzing.live/en/guide/data-import/); [Comproware Hawkeye](https://comproware.com/features-mainmenu-27).

### Inferences
| Method | User steps (phone) | Marginal cost | Main risk |
|---|---|---|---|
| Link / share link | 2–3 (share or paste link, confirm) | $0 (cached per URL) | URL format/terms of columba; site changes |
| Paste text | 4–6 (select, copy, open app, paste, confirm) | $0 | selecting long pages on phone; iOS select-all |
| PDF text layer | 3–4 (share/upload PDF, confirm) | $0 | scanned PDFs have no text |
| Screenshot/photo + Sonnet | 3–4 (scroll to own rows, screenshot, upload, confirm) | ≈ $0.014–0.02 per image; ≈ $0.37 per 40-page PDF | misread digits on dense tables |
| Manual (race from list + place) | 1 number per bird + race once | $0 | typing errors, slow |
| Voice (keyboard mic) | same as manual | $0 | numbers in Romanian, iOS quirks |

### Gaps
- All costs are estimates from documented formulas; real token counts should be checked with the API `usage` field (Porumbar already records cost per read).
