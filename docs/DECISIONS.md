# Stockora Academy: Decisions Log

Full requirements: [PROJECT_BRIEF.md](PROJECT_BRIEF.md).

## Phase 1 (2026-10-11)

| Topic | Decision |
|---|---|
| Stack | Astro + React islands + TypeScript + Tailwind CSS |
| Charts | TradingView Lightweight Charts (Apache-2.0, attribution required); D3 for diagrams |
| Time zones | luxon, default zone Europe/Vienna |
| Search | Pagefind (full-text), Fuse.js (glossary / instant filters) |
| Tests | Vitest (logic), Playwright + axe (smoke / accessibility) |
| Colours | Deep navy + teal: primary `#0F2A44`, accent `#0E9F9A`, bg `#F7FAFC`, text `#1A2433`, dark bg `#0B1622` |
| Hosting | GitHub Pages via GitHub Actions |
| Logo | **B · Path** (chosen 2026-10-11): geometric "S" as one road ending in a teal dot. Files: `public/brand/`, `public/favicon.svg`; component `src/components/LogoMark.astro` |
| Extra step | Phase 3b: Category A built end-to-end as a vertical slice before writing B–W at scale |

## Phase 2 (2026-10-11)

| Topic | Decision |
|---|---|
| Versions | Astro 7.3, React 19.3, Tailwind 4.3, TypeScript 6 (TS 7 not yet supported by `@astrojs/check`), Node 24 LTS |
| Accessible teal | Brand teal `#0E9F9A` is only 3.1:1 on the light background, so it is used for decoration only. Links/buttons use `#0A7672` (5.5:1). Dark mode uses `#2CC4BE` |
| Fonts | Inter, self-hosted via `@fontsource-variable/inter` (no Google Fonts requests) |
| Whitespace | `compressHTML: true` (Astro 7 default `'jsx'` drops spaces between inline elements) |
| Topic URLs | `/learn/<slug>/` (e.g. `/learn/market-structure/`) rather than `/learn/D/`; quiz `lessonLink`s will use slugs |
| Category count | The brief says "22 categories" but lists A–W = 23. All 23 are included |

## Phase 3 (2026-10-11)

| Topic | Decision |
|---|---|
| Markdown processor | `unified` (remark/rehype) instead of Astro 7's new default Sätteri: its plugin API is very new; unified is officially supported and well understood |
| Callouts | GitHub-style alerts (`> [!EXAMPLE]`): plain Markdown, readable on GitHub too, no MDX needed |
| Glossary links | Build-time rehype plugin, first mention per page, definition stored on the link for the tooltip (no extra request) |
| Progress & bookmarks | `localStorage` keys `stockora-progress` (versioned) and `stockora-bookmarks`; pure functions in `src/lib/progress.ts` are unit-tested |
| "My learning" page | `/me/`: overall progress, bookmarks, progress by topic, reset button |
| Report a mistake | Prefilled GitHub issue once `reportConfig.githubRepo` is set (src/config/site.ts); until then links to Corrections |

## Phase 3b (2026-10-11): Category A vertical slice

| Topic | Decision |
|---|---|
| Category A scope | 10 lessons covering every Foundations topic in the brief; all facts checked against official sources (SEC/Investor.gov, FINRA, ESMA, OeKB, Austrian USP and RIS, FMA, Wiener Börse, Deutsche Börse, Banca d'Italia) |
| Diagrams | Original SVGs stored next to the lesson and referenced with relative Markdown image paths; own white background so they work in dark mode |
| Video embeds | No YouTube thumbnail before the click (a thumbnail would already contact Google); styled placeholder with title, then `youtube-nocookie.com` |
| Video choice | Only uploads from the original channel (Khan Academy, TED-Ed), never re-uploads; `whyGood` texts only claim what title and channel show |
| `check-videos.js` | Runs in CI before the build (oEmbed: exists, title ≥60% word match, same channel) |
| Practice quiz | React island, `client:only`; practice mode with instant feedback, results, retry wrong answers. Supports multiple choice, multiple select, true/false and number (accepts "2.5" and "2,5"). Match/order types and exam/weak-spot modes come in Phase 9 |
| Quiz placement | Full topic quiz on each topic page (`#quiz`); up to 5 "Check yourself" questions per lesson (question `topic` = lesson file name) |
| Quiz scores | `localStorage` key `stockora-quiz-scores` (best and last per quiz) |
| Validator | Now also checks that every quiz `lessonLink` and video `lessons` key points to a real page |

## Phase 4 (2026-10-11): Categories B–H

| Topic | Decision |
|---|---|
| Scope | Categories B–H written at Category A depth, one commit per category: 62 more lessons (72 in total), quiz questions for every category (366 in total, 39/41/20 difficulty mix), 238 glossary terms, 25 videos |
| Source rule | A claim stays only if an opened official page or legal text supports it; search-engine summaries are never used as sources. Claims that could not be confirmed were softened or removed |
| PDFs | Official PDFs are downloaded with curl into the scratchpad and read as text, never opened in the browser pane. Scanned (image-only) PDFs are not cited |
| Austrian tax content | Category H explains fund taxation (§ 186 InvFG, § 27a and § 95 EStG) with a VERIFY banner and pointers to Category Q; no tax advice |
| No product picks | ETF lessons compare criteria only (index, costs, tracking difference, structure, domicile, tax reporting, trading). Indexes are named as examples; funds, providers and brokers never are |
| Video vetting | Descriptions are checked for broker referrals, courses or signals. Non-financial sponsors are acceptable. A news segment featuring an issuer's CEO was rejected as promotional |
| Glossary aliases | Everyday words are left out as aliases, and so are words that collide with other terms ("acquisition cost" got its own entry so it does not link to Takeover) |

## Phase 5 (2026-10-11): "How Stocks Are Made"

| Topic | Decision |
|---|---|
| Page structure | One scroll-through page (`/how-stocks-are-made`) that acts as a hub. It holds 9 short steps (what happens, who is involved, an example with numbers, Austria/US notes), each linking to the full lessons in the Learn section rather than repeating them |
| Content location | Steps in `content/how-stocks-are-made/steps/*.md` and case studies in `.../cases/*.md`, as content collections (`journeySteps`, `caseStudies`) with sources and `lastReviewed` |
| Case studies | VOC 1602 (Euronext), Facebook/Nasdaq 2012 (SEC release 2013-95), Saudi Aramco 2019 (Aramco's pricing announcement), BAWAG 2017 as the Austrian IPO (Wiener Börse + BAWAG ad-hoc release), Stable Road/Momentus as the SPAC example (SEC release 2021-124). Only facts stated in those documents are used; e.g. no "largest IPO ever" claim for Aramco and no claim that its greenshoe was exercised |
| Simulators | Cap table/dilution, IPO bookbuilding and "Build your own company" are React islands built on pure, unit-tested libraries (`captable.ts`, `bookbuilding.ts`, `founder-game.ts`). The order book and all game numbers are invented and labelled as such |
| Charts | Hand-built HTML/SVG (no chart library). The categorical palette is validated for light (#ffffff) and dark (#13233a) surfaces. Every chart has a table or list view, a legend and direct labels; colours follow the holder, not its rank |
| Mini-quizzes | Each step shows up to 3 questions drawn in turn from its linked lessons' quizzes (`QuizSection lessonLinks`) |
| Special quiz | `content/quizzes/HSM-how-stocks-are-made.json` (25 questions, category "HSM"), including the new **order-the-steps** question type |
| Order questions | Reordered with up/down buttons (keyboard and screen-reader friendly, no drag and drop); they never start in the solved order |
| Founder badge | Finishing the game stores `stockora-founder-game` in localStorage for the "Founder" badge (Phase 9) |
| Glossary | Each Markdown entry links the first mention of a term, so a small script on the journey page keeps only the first link per term on the whole page. "Offer price" got its own entry; it had been linked to Ask price |

## Phase 6 (2026-10-11): Trading Times tool

| Topic | Decision |
|---|---|
| Time zones | Browser `Intl` time-zone database only (no Luxon): `src/lib/market-hours.ts` converts local exchange times with computed offsets, so DST switch dates are never hard-coded. Skipped wall-clock times resolve to the moment after the jump, repeated ones to the first occurrence |
| Coverage | 16 exchanges: Vienna, Xetra, SIX, LSE, Euronext Paris, NYSE, TSX, B3, Tokyo, Shanghai/Shenzhen, Hong Kong, Korea, Singapore, NSE India, ASX, TASE. JSE, Saudi Exchange and Borsa Istanbul are listed as "coming later" because their official hours pages could not be read reliably |
| Data | `content/exchanges.json`: local sessions (with auctions, lunch breaks, pre/after-hours), optional per-weekday sessions (TASE Fridays), trading days, holidays with early closes / late opens / half days, the years covered, sources and an "as of" date. Validated by the schema and by `validate-content.js` (order of sessions, holidays on trading days, stale-data warning) |
| Holidays | Only years with an official list are included (2026 and, where published, 2027). Where a year is missing (e.g. Euronext 2027) or no official list could be retrieved (KRX, SGX), the tool shows a visible warning instead of guessing |
| Source choices | Hong Kong holidays from GovHK (HKEX trades on weekdays except public holidays); LSE holidays before September 2026 from GOV.UK; China from the Shenzhen exchange's 2026 schedule; US extended hours shown as NYSE Arca's sessions, labelled as venue-specific |
| Time-limited hours | B3 publishes hours tied to US daylight saving time, so its sessions carry `sessionsValidUntil` (31 Oct 2026); after that date the tool says "hours not confirmed" |
| Half days without times | Euronext and TASE half days whose exact hours are not published here are flagged as such; the normal day is shown with a warning |
| UI | One React island with live status (15 s refresh), 24-hour timeline in the viewer's zone (Europe–US overlap band, now line, table view), "When can I trade?", converters, holiday lists and a computed DST explainer. Viewer zone defaults to Europe/Vienna and is remembered in `stockora-times-zone`. The home page widget now shows live status for five exchanges |
| Tests | 28 tests for DST transitions (Europe, US, Australia, zones without DST), the Vienna–New York gap, weekends, holidays, lunch breaks, early closes, late opens, per-weekday sessions, missing holiday data and the timeline |
| Category E correction check | The HKEX "Extended Morning Session" (12:00–13:00) applies only to special securities per HKEX's 2011 notice; for shares it remains a lunch break, so the Category E lesson stays correct |

## Phase 7a/7b (2026-10-11): Chart School and Chart Lab

| Topic | Decision |
|---|---|
| Order | Category J (Chart School) first, because the brief asks to show the Chart Lab before continuing; categories I and K–W follow after review |
| Lessons | 10 lessons under /learn/technical-analysis; /charts is the hub, /charts/candles the encyclopedia, /charts/lab the lab, /charts/quiz the chart reading quiz |
| Sources | Indicator definitions from CME Group's education course (an exchange) and John Bollinger's own site; evidence from Park & Irwin (2007), Lo, Mamaysky & Wang (2000), Marshall (2005) and the Nobel committee's 2013 summary; pattern rules and test statistics from Thomas Bulkowski (shown as "direction only, not profit"); TradingView facts only from its own help pages |
| Homma | Presented as commonly linked to candlesticks with uncertain history; only the Dojima Rice Exchange (JPX) and Nison's 1991 book are stated as facts |
| Single source of drawings | content/candles.json holds OHLC data for 24 patterns; the encyclopedia, the lessons (via scripts/build-chart-images.mjs) and the lab all draw from it |
| Simulated data only | No real price data anywhere. src/lib/chart/core.ts simulates 1-minute data for 7 scenarios (seeded, deterministic) and aggregates to 5m–1W without crossing sessions |
| Chart Lab | Hand-built SVG (no chart library, no third-party scripts, no TradingView widgets): candles/bars/line/Heikin Ashi, log scale, volume, SMA/EMA/Bollinger/VWAP, RSI and MACD panes, trendline/horizontal line/zone/Fibonacci/measure tools, crosshair with OHLC readout, replay, "next candle" game, click-to-explain, interface tour and a "read this chart" walkthrough following the lesson 9 checklist |
| Chart quiz | Generated per round from a seed: candle names, trend, RSI, timeframe and two click-on-the-chart questions (support zone, highest close); scores in stockora-quiz-scores ("chart-quiz") |
| Base path | New rehype plugin prefixes internal Markdown links (e.g. /charts/lab) with the deploy base path |

## Phase 7c (2026-10-11 to 2026-10-14): Categories I and K–W

| Topic | Decision |
|---|---|
| Scope | 14 categories, one commit each (I, K, L, M, N, O, P, Q, R, S, T, U, V, W); 114 new lessons |
| Totals after Phase 7 | 196 lessons; glossary 551 terms; quiz 1,060 questions (every category ≥ 25; beginner 40%, intermediate 44%, advanced 15%); 89 videos |
| Running example | Fictional "Alpenrad AG" for company figures (I, V, W); no real company is used as a worked example |
| Long-run data | Damodaran's 1928–2025 US returns (NYU Stern, updated January 2026), own calculations; always labelled as US dollar data, before costs and taxes |
| Austrian law | Read from RIS or JUSLINE in the current version (AktG, ÜbG, ImmoInvFG, BörseG 2018, WAG 2018, MedienG); RIS document numbers cited where JUSLINE lacks a law |
| Taxes (Q) | Every lesson carries a VERIFY banner; BMF pages are the primary source; no rate is stated without a BMF or law citation |
| Scams (T) | FMA warning pages and Investor.gov only; specific warned firms are never named in lessons |
| Category S | Overview only; country detail is deferred to the Phase 8 country pages; exchanges limited to the 16 in content/exchanges.json |
| Site tool links | Lessons link only to live pages (/glossary, /times, /charts, /search, /sources, /corrections); /scams, /world, /quizzes, /videos and /tools are still "coming soon" (one existing link to /scams in Category J will work once Scam Shield ships) |
| Videos | Official or educational channels (Khan Academy, regulators, central banks, universities, major newsrooms); every ID checked with YouTube oEmbed; channels selling courses, signals or broker referrals excluded |
| Validator | scripts/validate-content.js now parses front matter with the `yaml` package (new devDependency) and rejects invalid YAML and non-string tags |
| Glossary linking | Generic words avoided as aliases (e.g. "own shares" renamed to "Treasury shares", "ETC" and "BIS" not used as aliases because they match ordinary text); each category checked for false links after build |
| Blocked sources | FRED blocked (NY Fed, Cleveland Fed used instead); some sec.gov PDFs read via web.archive.org copies; EUR-Lex unreachable at times (Austrian implementing law cited instead, e.g. § 49 WAG 2018 for MiFID II marketing rules) |

## Phase 8 (2026-10-16): World Markets

| Topic | Decision |
|---|---|
| Scope | The brief's first 20 countries (owner's choice): AT, DE, CH, GB, US, FR, NL, IT, ES, SE, PL, JP, CN, HK, IN, KR, TW, SG, AU, CA. One JSON file per country in content/countries, validated by a strict Zod schema; each page has a quiz of 10–14 questions (category = country code, lessonLink /world/<code>) |
| Pages | /world (hub with map and country cards by region), /world/<code> (country template following brief §6.1), /world/compare (compare-two picker plus sortable, region-filterable tables: overview, trading hours, taxes, market rules) |
| Map | Natural Earth 110m boundaries from world-atlas (ISC licence) projected at build time with d3-geo into a static SVG; no map library ships to the browser. Hong Kong and Singapore are missing from the 110m file and are drawn as markers |
| Market size | World Bank WDI (data from the World Federation of Exchanges) in content/world/market-size.json, as of 2026-10-08. Values older than 2022 are hidden ("No comparable recent figure"), which affects FR, NL, IT and SE (Euronext/Nasdaq group exchanges) and TW (not in WDI) |
| Classification | FTSE Russell only (country classification paper v3.5, October 2026, Appendix 3). MSCI's classification table could not be read as text, so the compare page links to MSCI instead of quoting it |
| Hours | Taken from content/exchanges.json where the exchange exists there; Amsterdam (Euronext) and Warsaw (GPW) session times are not stated because the official documents could not be opened; the pages link to the exchanges instead |
| Taxes | Every country has a VERIFY banner, an as-of date and official sources (tax authority, ministry or exchange guide). Withholding rates are stated only where an official page gives them (e.g. Korea: procedure only, no rate). The "For an Austrian investor" note always refers back to Category Q's 15% credit rule |
| Recent changes captured | Korea: transaction tax restored to the 2023 level from January 2026 (KOSPI 0.05% + 0.15% rural tax), deposit cover KRW 100m since 1 Sep 2025, short selling resumed 31 Mar 2025. Singapore: board lots of 10 or 1 share for stocks above S$10/S$100 from 5 Oct 2026. India: Income-tax Act 2025 in force from 1 Apr 2026. Canada and US on T+1 since May 2024; EU, UK and Switzerland move to T+1 on 11 Oct 2027 |
| Not stated | Japan deposit protection (no official English page found); Taiwan deposit insurance (CDIC site unreachable); Hong Kong board lot sizes per stock |
| Companies | "Famous companies" lists are neutral name lists of large listed firms, never recommendations, and show no figures |
| Preview | `astro preview` in Astro 7 daemonises itself, so the preview_start launcher hangs; run it via Bash in the background and open http://localhost:4321 instead |

## Phase 9 (2026-10-16): Quiz hub

| Topic | Decision |
|---|---|
| One player | src/components/quiz/QuizRunner.tsx runs every quiz on the site (lesson, topic, country, journey and hub quizzes). Practice mode: check, explanation, hint (removes one wrong option, gives the answer count, or links to the lesson). Exam mode: no feedback until the end, free navigation, question palette, optional timer, auto-finish when time runs out, leave-page warning |
| New question type | "Match the pairs" (select per row; right-hand list shuffled and never pre-solved). The two existing match questions now show; the validator checks pairs |
| Pages | /quizzes (hub), /quizzes/play?kind=… (category, country, special, mega, exam, daily, weak, review, custom), /quizzes/certificate (printable, print CSS hides site chrome), /quizzes/flashcards (glossary and key facts, "Again" cards return three cards later), /quizzes/world-game (matching plus map clicks) |
| Question bank delivery | /quizzes/questions.json built at build time (about 1.1 MB, about 240 KB gzipped) and fetched only by the player and flashcards; sources stay in the content files, only the first source travels for the "Source" link |
| Spreading | Mega Quiz, daily quiz and Final Exam draw round-robin across groups; all country quizzes count as one group so 20 countries do not crowd out topics |
| Final Exam | 100 questions (88 spread evenly over the 22 topics, the rest from everything), 100 minutes, pass mark 80%. Certificate shows best score and first pass date, clearly "for fun and self-assessment, not an official qualification"; the name is stored only locally |
| Daily quiz | Same five questions for everyone on a calendar day (seeded by the date), beginner and intermediate only, five different groups; streak breaks after a missed day |
| Spaced repetition | Leitner boxes 1–5 per question (intervals 0, 1, 3, 7, 14, 30 days); wrong answers return to box 1, due the same day. Weak-spot mode uses categories with at least 3 answers, weakest three first. Category is read from the question id prefix, which the validator now enforces |
| Special quizzes | Built from existing verified content: glossary quiz generated from definitions (terms whose definition contains the term are skipped), Trading Times = E, How Stocks Are Made = B + journey, Scam Spotter = T, Taxes = Q, Calculation = all number questions, True or Myth = all true/false, Timeline = ordering questions + K; Chart Reading links to /charts/quiz; World Markets game uses the country files (indexes, and currencies used by only one country) |
| Badges | First Quiz, Perfect Score (100% with at least 5 questions), Category Master (80%+ in a topic quiz), World Traveler (all 20 country quizzes), Scam Spotter (80%+ in the Scam Spotter quiz or topic T), Founder (finish the How Stocks Are Made quiz), Streak 7, Exam Passed. Computed from stored scores, never from events, so they survive reloads |
| Storage | New localStorage keys quiz-stats, quiz-daily, quiz-exam, quiz-name (all "stockora-" prefixed); listed on the privacy page together with the older founder-game and times-zone keys; "Reset" on My Progress clears them |
| Content | 68 new advanced questions so every one of the 196 lessons has a 5-question mini-quiz; each is built from its lesson and cites that lesson's official source. Totals: 1,368 questions (plus 431 generated glossary questions), beginner 38%, intermediate 44%, advanced 18% |
| Correction | S/major-exchanges said Tel Aviv trades on a different weekly schedule; TASE has traded Monday to Friday since January 2026 (TASE trading schedule page), fixed |

## Phase 10 (2026-10-16 to 2026-10-18): Video library

| Topic | Decision |
|---|---|
| Page | /videos lists every video (110) with filters for topic or country, level, language, length (≤5, 5–15, 15–30, >30 minutes) and a text search over titles and channels. Filters are plain HTML plus a small script and are mirrored in the URL (e.g. /videos?topic=J). Each card links to the topic and country pages it appears on |
| Privacy | Unchanged click-to-load embed: nothing is requested from YouTube before a click (checked in the browser), then the player loads from youtube-nocookie.com; every card also has a plain "Watch on YouTube" link |
| Selection rules | Exchanges, regulators, central banks, public broadcasters and established newsrooms first. Broker channels (e.g. TD Direct Investing, Zerodha, Directa, Killik) were skipped even when educational, because the brief excludes broker promotion; anonymous explainer channels were skipped too. Marketing claims in descriptions ("most efficient exchange") ruled a video out |
| New videos | 21 added after checking channel, title, length and description: 3 for Trading Times (Nasdaq on 23/5 trading, Bloomberg report, Börse Stuttgart on auctions) and country videos from Wiener Börse, Deutsche Börse, SIX, LSEG, Clearstream (T+1), Euronext Paris CEO, AMF, CONSOB, GPW, Nasdaq Stockholm, Telemadrid, NTV, moneycontrol (NSE), Reuters, TaiwanPlus, Bloomberg (SGX) and ASX. Five existing videos were tagged to countries (HKEX Stock Connect to CN and HK, DTCC to US, Deutsche Börse to DE, FMA and BMF to AT) |
| Languages | English first; German, French, Spanish and Italian videos are labelled and filterable, used where an official local source is better than an English third-party one |
| Gaps | The Netherlands has no video yet (no suitable AFM or Euronext Amsterdam explainer found); its page shows the brief's "Search YouTube" button. Several countries have one video only. 80 of 196 lessons have a lesson-specific video; every topic page shows 2–9 |
| Checker | scripts/check-videos.js checks all IDs via oEmbed (existence, title similarity, channel). `npm run check:videos:write` also sets lastChecked to today for passing videos; `npm run verify:full` runs the normal verify plus the video check. It is not part of the plain build, because a build should not fail when YouTube is unreachable; a scheduled CI run is planned for Phase 12 |

## Phase 11 (2026-10-19): Tools, history timeline and Scam Shield

| Topic | Decision |
|---|---|
| Calculator maths | All formulas live in src/lib/calc.ts as pure functions, separate from the UI, with 23 tests in tests/calc.test.ts. The tests include the worked examples from the lessons (break-even €50.15, Alpenrad rights issue: TERP €19.20, right €0.80), so a calculator and its lesson cannot drift apart |
| KESt estimate | The profit/loss calculator applies 27.5% (§ 27a EStG) to the gain before fees, because fees are not deductible for private investors (BMF). A loss produces no tax; loss offsetting across positions, foreign withholding tax and the option to use the normal income tax rate are not modelled. The result is labelled as an estimate, with a note to check with the BMF or a tax adviser and the official sources listed |
| Tool registry | src/config/tools.ts lists every tool once (group, icon, lessons, sources). /tools is the hub; /tools/<slug> pages are generated for the 13 calculators. Tools that already had a page (Trading Times, country comparison, founder game, Chart Lab, candlestick encyclopedia, chart quiz) are linked to, not duplicated. Cap table and bookbuilding reuse the Phase 6 simulators. Every tool page shows "Learn more" lesson links, resolved and checked at build time |
| Charts | The compound growth and savings plan charts have a legend, a hover readout and a table view; the compound chart can add a crash year and an inflation-adjusted line |
| Brief items covered elsewhere | The indicator playground is Chart Lab, and the support/resistance trainer is part of the chart quiz. The paper-trading game was added on 2026-11-11 (see "Paper-trading game" below) |
| History timeline | /history has 28 events from 1285 (Bruges) to 2024 (T+1 in North America), plus two dated planned events (Nasdaq 23/5 trading, EU T+1 in 2027) shown under "Coming up". Each event has what happened, why it mattered, a lesson, links to lessons, and at least one source. The validator checks ids, internal links and sources. The tulip mania entry separates myth from fact (UChicago Press) |
| Sources skipped | The UK National Archives blog asked for human verification and was not used (Royal Museums Greenwich instead). History Today and Smithsonian returned 403 (UChicago Press instead). invent.org dates the stock ticker to 1863; the timeline keeps 1867 (first use on Wall Street) with NPR as an extra source. Claims no source supported were removed (e.g. on the flash crash and the dot-com bust) |
| Scam Shield | /scams replaces the placeholder: a 14-item red-flag checklist (nothing is stored), five checks before investing (FMA company database, FMA warnings, IOSCO I-SCAN, contact details, ask the regulator), six fictional cases to sort into scam or legitimate (two are legitimate, so the answer is not always "scam"), what to do after fraud, and Austrian help links (FMA, Bundeskriminalamt, Watchlist Internet, AK, VKI). Sources: FMA warnings from 2018, 2022 and 2026, Investor.gov. No real firms are named. A claim about small first withdrawals was left out because no official source was found |
| Placeholders | Every section is now live, so the ComingSoon component, plannedSections config and soon.* strings were removed |

## Phase 12 (2026-10-19): Polish, SEO and deployment

| Topic | Decision |
|---|---|
| Audit method | Lighthouse 12 (mobile, headless Brave, since Chrome is not installed) on 25 representative pages: every page type, every interactive tool. Before: performance 78–100, accessibility 92–100. After: performance 90–100 (all but the quiz player 96+), accessibility 100, best practices 100, SEO 100 on every indexable page (the quiz player and /me score 66 on SEO only because they are deliberately noindex). Eight pages were re-run in light mode: all 100 for accessibility |
| Dark-mode bug | Lesson and page prose was dark grey on the dark background in dark mode (contrast 1.0–1.8). The typography plugin's `.prose` lives in Tailwind's utilities layer, which beat our colour variables in `@layer components`. The variables are now unlayered. Found only through the audit, which ran in dark mode |
| Accessibility | Links in running text are underlined (WCAG 1.4.1: not colour alone); tap targets of at least 24 px on the glossary letter bar, topic chips and Trading Times lists; distinct button labels on the quiz hub; heading levels follow the page outline (components take a `headingLevel` where they appear at different depths); the country comparison uses toggle buttons (`aria-pressed`) instead of an incomplete ARIA tablist |
| Layout shift | All 11 client-only islands render a fallback box of about their final height (measured at 412 px and 1280 px), and the quiz player and flashcards keep that size while questions load. CLS dropped from up to 0.78 to near 0. The box is hidden when scripting is off, so the existing "needs JavaScript" notes still show |
| Structured data | WebSite with site search (home), Article + LearningResource with `dateModified` = lastReviewed (lessons), BreadcrumbList (lessons, topics, countries, tools). Only facts shown on the page; no ratings, no FAQ or course markup. Builders in src/lib/seo.ts with tests; `<` is escaped in the JSON |
| Social image | One site-wide 1200×630 PNG (logo, tagline, decorative candles, "education only"). Rendered by scripts/build-og-image.mjs through the DevTools protocol (Brave's `--screenshot` flag hangs on this Mac); no new dependency |
| robots and sitemap | robots.txt is generated so its Sitemap line has the real URL and base path. Pages marked noindex (/me, /quizzes/play, /quizzes/certificate, /impressum, /brand) are filtered out of the sitemap; scripts/check-dist.js fails the build if the two disagree |
| Built-site check | scripts/check-dist.js runs after every build (in `verify`, CI and deploy): meta tags, one h1, JSON-LD, sitemap, and all ~24,500 internal links and anchors. A build with `BASE_PATH=/stockora-academy` found one real bug: the home page's "continue" link had the base path twice, so it would have been broken on GitHub Pages. Runtime links (search, quiz feedback, islands) were checked in the browser under the base path too |
| Source links | scripts/check-sources.js checks all 662 external links in content/ and src/. First run: 0 broken (one false alarm from URLs containing brackets, fixed), 18 redirected. 13 were updated to their new address after checking that each new page still supports what we cite (FINRA source title changed to "Build an Emergency Fund"; the DTCC page now lists DTC among its subsidiaries with its role). Home-page redirects (e.g. nyse.com → /index) are accepted. About 135 links cannot be checked by script (investor.gov, sec.gov, FMA and others return 403 or time out); they are listed as "unchecked", not as failures |
| CI | Deploy: verify (with the built-site check) then publish; the YouTube check no longer runs on deploy, so a YouTube outage cannot block publishing. New weekly workflow (Mondays 06:00 UTC, also manual) runs check:videos and check:sources and opens one GitHub issue if anything breaks. New pull-request workflow runs verify |
| README | Rewritten: what is on the site, all checks and when they run, how to edit every content file, deployment on GitHub Pages and other static hosts, the pre-launch list, credits |
| Not changed | The /brand page (Phase 1 logo options) stays online but is noindex; it can be deleted once nobody needs the comparison. The site is English only; the i18n dictionary is ready for German |

## Maintenance (2026-10-20)

| Topic | Decision |
|---|---|
| Amsterdam hours | From Euronext's appendix to trading manuals 4-01/4-03 (Excel, effective 19 October 2026), trading group J0 (AEX shares): opening auction 09:00, continuous 09:00–17:30, closing auction 17:35, trading at last until 17:40; double fixing at 11:30 and 16:30 for less liquid groups. Same as Paris |
| Warsaw hours | GPW's session page loads its timetable from a service that returned no data, and gpw.pl refuses curl. The English Detailed Exchange Trading Rules were read in the browser (PDF text extracted in the page, not opened as a document): both the UTP version (February 2026) and the WATS version give 08:30–09:00 opening auction, 09:00–16:50 continuous, 16:50–17:00 closing auction, 17:00–17:05 trading at last, so the times hold whichever system is live. Only the Polish text is binding; the source title says so |
| Japan protection | DICJ (Japanese page, current): ¥10 million principal per depositor and bank plus interest; non-interest settlement deposits in full; foreign-currency deposits not covered. JIPF (English): up to ¥10 million per customer if a failed securities firm cannot return segregated assets; no cover for price falls. DICJ's English guide (FY2005) was not used because of its age |
| Taiwan protection | CDIC: NT$3 million per depositor and insured institution, principal and interest, NTD or foreign currency; securities firms are not covered. No official source was found for a securities investor compensation scheme, so none is stated |

## Deployment and legal pages (2026-10-20 to 2026-10-21)

| Topic | Decision |
|---|---|
| Deployment | 2026-10-20: public repository github.com/ManOfSarbloh/stockora-academy, GitHub Pages (Source: GitHub Actions), live at https://manofsarbloh.github.io/stockora-academy/. The first run failed at configure-pages until Pages was enabled; the re-run passed build (verify incl. built-site check) and deploy |
| Legal pages | 2026-10-21: Impressum filled in with the owner's name, town (Vienna, no street address, at the owner's request) and email. Privacy Policy hosting section completed from GitHub's own docs (Pages IP logging; General Privacy Statement: DPF certification, standard contractual clauses, GitHub, Inc. address), plus controller and GDPR rights; legal basis Art. 6(1)(f). Not legal advice: the owner may want a lawyer to confirm a town-only Offenlegung is enough |


## Languages (2026-10-20 to 2026-10-21)

| Topic | Decision |
|---|---|
| Languages | German, Spanish, French and Italian are live. The owner chose "interface + key pages": UI strings, home page, tools, glossary, Scam Shield, topic titles and the information pages are translated; the 196 lessons, 1,368 quiz questions, country pages, history and videos stay English. Russian was requested too, then dropped by the owner to save time: its UI dictionary, topic texts, Scam Shield texts and pages are in the repo but not registered; the 551-term glossary is missing |
| URLs | English stays at the root (no redirects, no broken links); other languages under /de/, /es/, /fr/, /it/. One `[...locale]` page tree generates every language; a middleware rewrites internal links in the HTML so visitors stay in their language |
| English-only pages | Translated URLs exist for every page so navigation never drops a visitor back into English, but English-only pages show a notice, set their canonical to the English page, carry no hreflang and are not in the sitemap (no duplicate content). Translated pages carry hreflang alternates and are in the sitemap |
| Translation | Written with AI help, with a footer note on every translated page and "English prevails" on the legal pages. Style: German "du" with Austrian conventions (de-AT number format), Spanish "tú", French "vous" with French spacing, Italian "tu". Official names (KESt, FMA, BMF, Firmenbuch, AG, GmbH) are kept; the glossary shows the English term under each translated one because the lessons are English. Counts use "Label: {n}" to avoid plural rules |
| Checks | Tests fail on missing keys or placeholders; validate checks translation files against the English ids; the built-site check verifies canonicals, hreflang, sitemap and that links on translated pages stay in that language |
| Header | With longer labels the full nav no longer fit at 1024 px (the right-hand buttons were pushed off-screen in English, Spanish and French). Between 1024 and 1279 px the last two primary items now move into "More"; Spanish and French nav labels were shortened ("Gráficos", "Tests", "Graphiques") so all six fit at 1280 px |

## Search (2026-10-21)

| Topic | Decision |
|---|---|
| No AI | The owner asked about an AI assistant and chose "not now" (it needs a server for the API key, costs per question and changes the privacy promise); search was improved instead, with no data leaving the browser |
| Custom UI | Pagefind's JS API with our own interface instead of the stock Pagefind UI: localized, matches the site design, and can show instant answers above the results |
| Instant answers | `src/lib/search.ts` (tested) strips question words and articles in all six languages ("Qu'est-ce qu'une action ?" → "action") and matches a small index built into the search page: 551 glossary terms (translated term, English term, aliases, German name), tools, countries (localized names via Intl.DisplayNames, plus exchange names), topics and sections. A strong glossary match shows its definition; other matches become quick links |
| English lessons | On translated sites a matched glossary term is also searched under its English name and the results are merged, because lesson text is English ("Dividende" finds the English dividend lessons) |
| Filters | Every indexed page gets a Pagefind filter `type` (lesson, topic, glossary, country, tool, quiz, chart, page) from its route; Pagefind returns counts only after `filters()` has loaded the filter index |
| Bug fixed | Translated search pages loaded Pagefind from /<locale>/pagefind/ (404), so search never worked on /de/, /es/, /fr/ and /it/. The bundle URL is now always the root one |
| Shortcut | "/" on any page opens the search (or focuses the box on the search page), unless the visitor is typing in a field |

## Illustrations and motion (2026-10-21)

| Topic | Decision |
|---|---|
| Original SVG only | No stock photos, no AI-generated images and no GIF/video files: no licence questions, sharp at any size, small (the 17 lesson diagrams total about 120 KB), readable text for screen readers, and colours that follow dark mode for inline art |
| Icon set | 36 line icons (23 topics, 13 sections) in `src/components/art/icons.ts`, used in topic cards (inside the progress ring), quiz cards and a decorative header banner on 22 section pages (hidden on phones) |
| Lesson diagrams | One concept diagram for each topic that had none (C, E, H, I, K–W), drawn by `scripts/build-lesson-images.mjs` from the numbers in that lesson's worked example; the S diagram reads the FTSE classification from the country data. Checked visually for overlapping text |
| Animations | Pilot of three animated SVGs (a candle forming, a market order filling, compound growth), replacing the still F and G diagrams. All animation rules sit behind `.anim-armed`, so without JavaScript, with reduced motion or in print the final frame shows. They scrub with the scroll (finished when the figure is centred) and have a play/pause button (WCAG 2.2.2). The candle's intraday path is labelled as an example; open, high, low and close are the lesson's |
| Journey scene | Apple-style pinned scene on How Stocks Are Made: nine schematic stages (no numbers) switched by the step card nearest the middle of the screen; reversible; cards link to the full steps; hidden without JavaScript |
| Second batch | Opening auction (D, the lesson's four price levels: €20.00 lets 800 shares trade), ETF arbitrage (H, €49.80 against €50.00) and a 2-for-1 split (V, replacing the still diagram). Six animations in total |
| Third batch | Limit order (F: buy limit €50 at €52, filled or never reached while the price rises to €60), cost-average effect (M: €100 at €50/40/25/50, average cost €38.10 vs average price €41.25, €525), rebalancing (M: 60/40 drifts to 65% after shares +25%, €6,000 moved back), short sale (N: sold at €50, bought back at €40/€80/€200) and margin call (N: €10,000 with €5,000 own, −30% leaves €2,000 = 29% < 30% minimum). Eleven animations in total; the price paths in the limit-order panels are examples, the prices named are the lesson's |
| Build cache | Astro caches rendered Markdown by its text, so an SVG inlined by the Markdown plugin went stale after the SVG changed. The plugin now leaves a placeholder and the middleware inlines `src/animations/*.svg` (imported with ?raw) on every page build |

## New colour scheme (2026-10-23)

| Topic | Decision |
|---|---|
| Palette | November 2026: the owner chose Sky Blue #0099FF, Cloudy White #FDFDFE and Amber Red #FA2406 (the red was labelled #E0F354 in the owner's reference, which is a lime green; the swatch itself is red, so the colour was taken from the swatch). Two quiet colours carry the page and the loud red is kept for calls to action and the logo dot. Light: Cloudy White background, white cards, deep blue text #0A1F33, Sky Blue accent, darker blue #0070C0 for link text, red buttons #E0230A. Dark (updated 2026-11-07, see below): near-black page #070B11, cards #0D141D, deep blue sections #0A3560, Cloudy White text, links #4DB8FF, burgundy buttons #8C1C2E. Earlier palette (October 2026): Thistle, Prussian Blue and Snow |
| Contrast | All text pairs pass WCAG AA (text 16.4 / 18.6:1, muted at least 6.2:1, links at least 4.7:1, white on the red buttons 4.8 / 5.8:1). Sky Blue itself is only 2.95:1 on white, so in light mode it is used for fills and shapes, never for small text; the diagram generators use a darker Sky Blue (#0077CC) for labels |
| Where | Tokens in src/styles/global.css (the old names --navy and --teal now mean the deep blue and Sky Blue; new --red and --cta), logo mark, favicon, brand SVGs, theme-color (switches with the theme), social preview image (regenerated), Chart Lab drawing colours, the diagram and animation generators (regenerated) and the three older hand-made lesson SVGs. Green, red, amber and the validated chart series colours inside charts are unchanged because they carry meaning |
| Theme switch | Switching to light: a sun pops out of the toggle button and warm light spreads from it over the page; to dark: a crescent moon appears and a shadow spreads (with a few twinkling stars). The theme changes while the page is covered, then the light or shadow fades (about 1.5 s, a click-through overlay drawn by Header.astro; works without the View Transitions API, which the first version used). Nothing animates when the visitor prefers reduced motion. Chosen by the owner on 2026-11-07 ("a sun popping up and lighting everything up, or a moon darkening everything", starting from the toggle) |
| Blue and white sections | 2026-11-07, following the owner's reference image: full Sky Blue sections alternate with Cloudy White ones and blend into each other with gradients. The header, the top of every page (page header, lesson, country, home hero) and the footer are blue; on the home page the dashboard is a blue band between white sections. Dark mode (owner's choice): near-black page #070B11 with a hint of blue, deep blue sections #0A3560, burgundy buttons #8C1C2E with a faint rose outline so they stand out on the deep blue. Implemented as .band-hero / .band-blend / .band-foot / .band-sky classes that swap a few tokens (muted, link, border, tint, focus, accent); cards, callouts and form fields inside keep the page tokens (.on-surface for other light boxes) |
| Readability on blue | White on Sky Blue #0099FF is exactly 3.0:1, the minimum for large text, so the blue sections use #0096FA (visually the same, white 3.1:1) and only h1/h2 turn white on blue; body text stays deep blue (5.4:1), muted #06243F (5.1:1), links #00233F underlined (5.1:1). Sky Blue #0099FF itself stays for accents (chart lines, progress rings). Decorative Sky Blue shapes turn white on blue (--band-accent). Checked with a script over 12 pages: the only white small text on a band is inside the red buttons (4.8:1). Dark: white text 12.2:1 on the deep blue, muted 8.2:1, links 8.5:1, white on burgundy 9.1:1 |
| More red (owner, 2026-11-13) | The loud colour is used more, for emphasis only: red eyebrow pills in page headers, red "Step N" labels and numbered circles on the learning path and in How Stocks Are Made, a short red bar under section and lesson headings, red card hover borders, the "Key takeaways" box, the "your share" slice of the home pie chart and selected text. Red text uses #D01F08 (5.4:1 on white) in light mode and rose #FF7A7A (7.3:1) in dark mode; red fills keep white text (4.8:1 / burgundy 9.1:1). Links stay blue, and red is not used for numbers that could read as losses |

## Progress backup (2026-10-23)

| Topic | Decision |
|---|---|
| Why | Progress lives only in the visitor's browser (localStorage, no accounts), so it does not follow them to another device and can be lost when site data is cleared |
| What | My learning has "Download backup" (a JSON file with every `stockora-` key, as stored) and "Restore from file" (checked by src/lib/backup.ts, tested: right format and version, only `stockora-` keys with string values, at most 2 MB; asks before replacing). The file is made on the device and never uploaded, so the no-tracking promise holds; the Privacy Policy says so in every language |
| Not done | Accounts with automatic sync would need a server, a database and a new privacy policy |

## Translated figures (2026-10-23)

| Topic | Decision |
|---|---|
| Approach | Instead of rewriting the generators, a post-processor translates the finished SVGs: every <text>, <title> and aria-label is looked up in content/i18n/<locale>/figures.json, with numbers lifted out as {0}, {1} … and re-formatted with Intl for the language (de-AT, es-ES, fr-FR, it-IT). Years, times and ratios stay as they are. 415 strings per language, 62 figures (51 lesson and Chart School images, 11 animations) |
| On the page | The middleware swaps each lesson <img> (Astro's hashed /_astro/<name>.<hash>.svg) for /figures/<locale>/<name>.svg and uses the translated SVG title as alt text; animations are inlined from src/animations/<locale>/ |
| Layout | Longer translations overflowed in places. A browser check measured every text box against the canvas, the box it sits in and the other labels, compared with English; all overflows were fixed by shorter wording (for example "Verbindl. 300", "Ø-Kosten je Anteil"). The check is not part of CI; re-run it after big wording changes |
| Language of the page | Figures follow the page language even where the lesson text is still English (Spanish, French, Italian), so the visual summary is readable. German lessons are next |

## German lessons and quizzes (2026-10-23 to 2026-10-24)

| Topic | Decision |
|---|---|
| Scope | The owner chose "labels + German first": all 196 lessons and the 1,102 topic quiz questions (topics A to W) are in German. Country pages, the 241 country quiz questions and How Stocks Are Made (25 questions) stay English for now; Spanish, French and Italian lessons come later |
| Files | One Markdown file per lesson in content/i18n/de/lessons/<topic>/ with title, summary and translatedFrom (the English lastReviewed); one overlay per quiz file in content/i18n/de/quizzes/ keyed by question id. The validator checks that each translation has the same ## headings and figures as the English lesson and that quiz arrays keep their length |
| Pages | A translated lesson has its own canonical URL, hreflang and sitemap entry; untranslated ones keep the English-only note. When the English lesson gets a newer lastReviewed, the German page says the original has changed |
| Style | du-form with Austrian usage (Jänner, de-AT numbers such as 1.000 € and 27,5 %); Austrian legal terms as the BMF, FMA and the laws use them (KESt, Endbesteuerung, Regelbesteuerungsoption, Bezugsrecht, Nachweisstichtag, Übernahmekommission); callout kinds stay English in the source, their titles are German |
| Publishing | Each topic was pushed on its own after npm run verify passed, as the owner asked |
| Countries and How Stocks Are Made (2026-10-24) | Then the owner asked for the remaining German pages. Country texts are overlays in the English shape (content/i18n/<locale>/countries/<code>.json): only text fields, so codes, dates, links and sources cannot drift; the validator rejects any other field and checks array lengths. Steps and case studies are one Markdown file each, checked for the same headings and callouts. The country, comparison and How Stocks Are Made pages lost their last hard-coded English (FTSE groups, table labels, scene labels), now in all dictionaries. German is complete: 196 lessons, 1,368 quiz questions, 20 countries, 14 journey sections |

## Spanish lessons and quizzes (2026-10-24)

| Topic | Decision |
|---|---|
| Scope | After German, the owner asked to start the Spanish lessons. All 196 lessons and the 1,102 topic quiz questions (topics A to W) are in Spanish, in the same files and with the same checks as German (content/i18n/es/lessons, content/i18n/es/quizzes). The same day the 20 country pages (with the World Markets overview and comparison), their 241 quiz questions and How Stocks Are Made (9 steps, 5 case studies, 25 questions) followed, so Spanish is complete like German |
| Style | tú-form; es-ES numbers (1.000 €, 2,5 %, 2.000 millones de euros, M€); takeaways heading "Ideas clave"; Spanish market terms (OPV, SMN, orden limitada, cuenta de valores, diferencial) and Austrian legal names kept as the BMF, FMA and the laws use them (KESt, Endbesteuerung, Bezugsrecht, Übernahmekommission), with a Spanish explanation the first time |
| Glossary links | After each topic, the glossary links in the built Spanish pages were listed and every everyday-word match removed, either by rewording the lesson or by making the Spanish glossary term more specific (for example "Bono (obligación)", "Vencimiento de un bono", "Opción financiera (derivado)", "Toma de control (adquisición)"). A bracketed abbreviation such as "P/VC" or "P/E" now stays one alias instead of being split at the slash (astro.config.mjs) |
| Publishing | Each topic was pushed on its own after npm run verify passed, as the owner asked |

## French lessons and quizzes (2026-10-25)

| Topic | Decision |
|---|---|
| Scope | After Spanish, the owner asked to continue with French. All 196 lessons and the 1,102 topic quiz questions (topics A to W) are in French, in the same files and with the same checks as German and Spanish (content/i18n/fr/lessons, content/i18n/fr/quizzes). On 2026-10-29 the 20 country pages (with the World Markets overview and comparison), their 241 quiz questions and How Stocks Are Made (9 steps, 5 case studies, 25 questions) followed, so French is complete like German and Spanish |
| Style | vous-form; fr numbers with spaces (1 000 €, 2,5 %, 9 600 milliards de dollars); « » quotes with a space before : ; ? !; takeaways heading "À retenir"; French market terms (courtier, compte-titres, ordre à cours limité, fourchette acheteur-vendeur, frais courants, OPCVM, DIC, BPA, PER) and Austrian legal names kept as the BMF, FMA and the laws use them, with a French explanation the first time |
| Glossary links | After each topic, the glossary links in the built French pages were listed and every everyday-word match removed by rewording or by renaming the French glossary term (for example "Liquidité de marché", "Fourchette acheteur-vendeur (spread)", "Glissement de prix (slippage)"). English terms also match on French pages, so words such as "option" (choice), "obligation" (duty), "compensation" or "résultat net" are avoided outside their glossary sense. Two matcher fixes apply to every language: an all-capital abbreviation only matches in capitals ("MAR", not "mars"), and a straight apostrophe in a term also matches the typographic one (src/lib/markdown/glossary-links.ts, with tests) |
| Publishing | Each topic was pushed on its own after npm run verify passed, as the owner asked |

## Italian lessons and quizzes (2026-10-30 to 2026-11-07)

| Topic | Decision |
|---|---|
| Scope | After French, the owner asked to continue with Italian. All 196 lessons and the 1,102 topic quiz questions (topics A to W) are in Italian, in the same files and with the same checks as the other languages (content/i18n/it/lessons, content/i18n/it/quizzes). On 2026-11-07 the 20 country pages, their 241 quiz questions and How Stocks Are Made (9 steps, 5 case studies, 25 questions) followed, so Italian is complete like German, Spanish and French |
| Style | tu-form; it-IT numbers (1.000 €, 27,5%, 2,5 milioni di euro, M€); « » quotes; takeaways heading "Punti chiave"; Italian market terms (conto titoli, ordine con limite di prezzo, prezzo denaro/lettera, OICVM, KID, utile per azione) and Austrian legal names kept as the BMF, FMA and the laws use them, with an Italian explanation the first time |
| Glossary links | After each topic, the glossary links in the built Italian pages were listed and every everyday-word match removed by rewording or by renaming the Italian glossary term (for example "Liquidità di mercato", "Compensazione e garanzia (clearing)", "Opzione finanziaria (derivato)"). Words kept out of their everyday sense: "titolo" (only a security, never a headline or a title), "opzione" (not a choice), "obbligazione" (not a duty), "prospetto" (not a table), "asta" (not a flagpole), "certificato" (only the structured product; a global note is a "titolo globale") |
| Publishing | Each topic was pushed on its own after npm run verify passed, as the owner asked |

## Paper-trading game (2026-11-11)

| Topic | Decision |
|---|---|
| Scope | Brief item 15, chosen by the owner after the translations were done. Page /tools/paper-trading (all five languages), registered in src/config/tools.ts under "Markets and games" |
| Data | Simulated only (brief: "historical or simulated"); real historical prices would need a licence. Four invented instruments: a world index fund (ETF) and three Austrian-sounding companies (Alpenbyte, Donaustrom, Tirolbank) with different beta and volatility. A seeded market factor with a slump in most games, company news that gaps the price at the open, and one dividend (Donaustrom, day 45). Same market number = same market, so games can be replayed and compared |
| Rules | €10,000 play money, whole shares, no short selling or leverage (covered in topic N). Orders placed after the close execute the next day: market orders at the open plus half the spread, limit orders at the limit or better, stop-loss orders at the stop or the lower opening price after a gap. Flat €5 fee per executed order. Dividends pay out with 27.5% KESt withheld; the result shows a simplified KESt estimate on net realised gains |
| Teaching points | The result compares the player with "buy the index fund on day 1 and hold", and shows fees, the largest drawdown and taxes; lessons on orders, costs, active vs passive, day-trading evidence, overconfidence, drawdowns and KESt are linked |
| Code | Pure engine in src/lib/paper-game.ts (15 unit tests), interface in src/components/tools/PaperTradingGame.tsx; saved in localStorage as stockora-paper-game (listed on the privacy page) |
| Badge | "Paper Trader" for finishing a game, counted in stockora-paper-game-stats (not as a quiz score, so it cannot affect quiz statistics or the "Perfect Score" badge); shown with the other badges on the quiz hub and cleared by the quiz reset |
| Version 2 (owner's pick, 2026-11-11) | Four market types: mixed (unchanged, so old market numbers replay the same), calm year, crash year (a 25–40% fall early on, then a slow recovery) and sideways (pulled back towards the start). Optional monthly savings plan of €250/€500/€1,000 that buys the index fund on day 1 and every 21 trading days from the player's cash (€1.50 fee); the day-1 comparison then shows lump sum vs spreading out, worded like the lesson on savings plans and lump sums. A results table keeps the best result per market (number, length, type, plan) in stockora-paper-game-stats, with "Play again" |

## Investment plan builder (2026-11-11)

| Topic | Decision |
|---|---|
| Scope | Chosen by the owner after paper-trading v2. /tools/investment-plan (all languages) walks through the eight-part template of the lesson "Writing your own investment plan" (goals, safety first, risk tolerance, target mix, how I invest, rebalancing rule, crash rule, review) plus the SEC's five questions, and prints a one-page summary |
| No advice | The learner enters every choice; the tool suggests no product, mix or amount. Defaults (6 months, 30%, 60/30/10, every 12 months, 5 points) are only starting values to overwrite, and the crash rule starts as the lesson's example sentence. Helper text quotes only what the lessons say (e.g. "planners often suggest three to six months", from the lesson "Before you invest") |
| Checks | Emergency fund target, the acceptable fall in euros, the mix adding up to 100%, and the lesson's crash example with the learner's own mix (shares −30%: drift vs the rebalancing limit). Pure functions in src/lib/investment-plan.ts with 6 tests |
| Storage and print | Saved as stockora-investment-plan (privacy page). "Print or save as PDF" sets html.print-plan, and print CSS hides everything except the summary. "Start over" asks for confirmation in the page (no browser dialog) |
| Lesson link | The lesson got a short TIP pointing to the tool in all five languages; its lastReviewed and translatedFrom dates were left unchanged because the content did not change |

## Fund cost comparison (2026-11-11)

| Topic | Decision |
|---|---|
| Scope | Owner's pick after the plan builder. /tools/fund-costs compares two funds with the same money and the same return before costs, differing only in yearly costs (TER) and entry fee; a one-off amount and/or a monthly amount |
| Model | The costs lesson's model: monthly compounding of (return − TER), entry fee taken from every purchase. With a one-off amount it equals amount × (1 + return − TER)^years, so the defaults (the lesson's example) reproduce its figures exactly (€54,271 / €37,453, "about €54,300 / €37,500"); unit-tested in tests/calc.test.ts |
| Honesty | Shows "what the costs take" against a no-cost version, notes that the TER excludes trading costs inside the fund and the broker's fees, and repeats that returns are not guaranteed. The lesson got a "try it with your own numbers" TIP in all five languages (dates unchanged) |

## Offline reading and installable app (2026-11-11)

| Topic | Decision |
|---|---|
| Scope | The recommendation left after the fund cost comparison. Web app manifest (name, icons, colours, standalone) and a service worker, both generated by endpoints so GitHub Pages' base path is right |
| Caching | Pages: network first (updates always show), last copy kept, at most 150. Hashed /_astro/ files: cache first. Other files (dictionaries, figures, icons, fonts): served from the cache and refreshed in the background, at most 400. Pagefind search is never cached. No version in the cache names: hashed files never change, and pages always come from the network when online |
| Offline page | /offline/ in every language (noindex, not in the sitemap). The service worker picks the language from the path; the page lists saved pages with their titles, read from the cache |
| Tested | Headless Brave against a temporary local server that was stopped mid-test (Chrome's offline emulation does not reach the service worker): a visited lesson opened fully styled, unvisited pages showed the offline page in English and German with the saved pages listed |
| Privacy | The privacy page (all languages) explains the cached copies: on the device only, refreshed when online, removed with the site data |

## Study planner (2026-11-12)

| Topic | Decision |
|---|---|
| Scope | Owner's pick. On "My learning", next to the progress card: a weekly goal (1, 2, 3, 5 or 7 lessons), this week's count with a progress bar, what is still to go and the days left, a streak of weeks with the goal reached, the last 8 weeks as a bar chart with the goal line (plus a screen-reader list), and the next lesson on the learning path |
| Data | Built only from the dates already stored when a lesson is marked done (stockora-progress); the goal is stockora-study-goal (privacy page, cleared by Reset). Weeks run Monday to Sunday in local time; an unfinished current week does not break the streak yet |
| Code | src/lib/study-plan.ts (5 tests), src/components/StudyPlanner.tsx; counts use "Label: {n}" wording to avoid plural rules |

## Printable lessons (2026-11-13)

| Topic | Decision |
|---|---|
| Scope | Lessons print cleanly or save as PDF, with a "Print or save as PDF" button in the lesson header (all languages). Site-wide print rules in global.css: black on white even from dark mode (tokens overridden for print), no header, footer, blue bands, hero art or glossary pop-ups; elements marked .print-hide (lesson buttons, videos, quiz, previous/next, table of contents, "report a mistake") are left out |
| Content | A print-only line with the lesson's address (not indexed by search), link addresses printed after outside links (so the sources list prints with its URLs), and figures, tables, callouts and cards kept on one page where possible; @page margins 16 × 15 mm |

## Reading settings (2026-11-13)

| Topic | Decision |
|---|---|
| Scope | Owner's pick. An "Aa" menu in the header (all languages): text size (normal, large 112.5%, larger 125%, scaling the root font size so the whole site follows), line spacing, letter and word spacing (often easier with dyslexia) and a shorter line length for lessons. Saved as stockora-reading (only changed values; privacy page) and applied before paint in BaseLayout, like the theme |
| Layout | On phones (under 480 px) the My learning icon moves to the menu, where it is already listed, and with larger text the wordmark is hidden (the logo stays), so the header never overflows; measured at 390 px for all three sizes. The panel spans the screen width under the header on phones |
| Accessibility | Options are radio buttons inside labels, with a visible focus ring for keyboard use; "Reset to default" removes the saved settings |

## More red accents (2026-11-15)

| Decision | Detail |
|---|---|
| Scope | Owner's pick, after "more red please". Decorative red only, so text keeps its tested colours: a 3 px red line under the header, a thick red underline under the current page in the main menu, a red bar on the left of the current item in the More, language and phone menus, red progress bars (lesson progress, study goal, quiz and founder-game steps), tool icons on a soft red tile, and red hover borders on all cards and ghost buttons. The chosen reading-setting option is filled with the call-to-action red |
| Not red | Quiz scores and per-topic score bars stay blue, because red reads as "wrong" there. Error and warning colours are unchanged |
| Contrast | Bars and lines are decoration next to a readable label, so they need no contrast ratio; white text on the filled option uses the button red (light #e0230a, dark burgundy #8c1c2e) |

## Home on phones and reading progress (2026-11-15)

| Decision | Detail |
|---|---|
| Audit | Lighthouse (mobile, live site): home, a lesson, tools, quizzes and world score 100 in performance, accessibility, best practices and SEO; /me is noindex on purpose. No console errors on the interactive pages. The 30-minute build on 2026-11-15 was the Mac sleeping on battery (two 903 s stalls), not the code |
| Home on phones | The learning path was 5,225 px tall at 375 px wide, with the dashboard below it. Topic cards on the home page now hide the summary and level chips on phones (title, step and lesson count stay; the Learn page keeps full cards): 3,444 px. Returning learners (at least one lesson in stockora-progress, read before paint in BaseLayout) get the dashboard right after the hero; the section is moved in the document by an inline script as it is parsed, so reading and keyboard order match what is shown and nothing jumps |
| Reading progress | On lesson pages the red line under the header becomes a progress bar: faint red track, full red fill as the lesson text is read. Decorative (aria-hidden), updated once per animation frame on scroll, hidden in print with the header. The table of contents marks the current section with a red bar; topic progress rings are red |

## Lesson notes (2026-11-17)

| Decision | Detail |
|---|---|
| Scope | Owner's pick. A "Your notes" box under the text of every lesson (all languages), saved as you type (half a second after the last key, on leaving the box and when the page closes) in stockora-notes (privacy page, all six languages). Up to 5,000 characters per lesson. A "Delete note" button asks first |
| Keys | Notes are stored by lesson key, so the same note shows in every language version of a lesson; My learning shows the title and link in the page's language (from the lesson list), falling back to the title saved with the note |
| My learning | "Your notes" lists all notes, newest first, with date and time, the full text and an "Edit note" link to the lesson's notes box (#notes). "Print notes" prints only that list (html.print-notes, like the investment plan) |
| Print | A lesson printout includes the note text under the lesson when there is one; empty note boxes are left out |
| Privacy and reset | Notes never leave the browser. They are part of the progress backup (all stockora- keys), and "Reset" now also deletes notes; its label and warning say so |
| Accessibility | Labelled text box ("Your notes on …"); the "Saved" message is a status message whose text stays the same, so screen readers announce it once instead of after every pause; delete returns focus to the box. Notes changed in another tab update the box unless you are typing in it |

## Audit round 2 (2026-11-18)

| Decision | Detail |
|---|---|
| "English only" note | The list of English-only routes (src/i18n/routes.ts) still held the Chart School hub, the chart quiz and the quiz player, flashcards, world game and certificate from before the translations. These are translated (the quiz pages load the question bank in the page's language), so the note and the English canonical link were wrong there. Now listed: Candlestick Encyclopedia (pattern texts in English), history timeline and videos (English sources); lessons, How Stocks Are Made and World Markets use availableIn per page. The Chart School hub also showed English lesson summaries; getLessonSequence now returns translated summaries. Tests cover the list |
| Layout | Sweep of 30 page types in five languages at 375 px (light and dark), using a scratch script: Trading Times status cards could be pushed 3 px wider than the screen by a long badge such as "Early trading (NYSE Arca)"; the badge now moves under the market name when it does not fit. German quiz hub: "Noch nicht gemacht" pushed topic cards 33 px wider; titles may now hyphenate and the status wraps. No other overflow; video titles cut at two lines are intended |
| Contrast | No text below WCAG AA found in light or dark mode (white headings on blue bands were flagged only against the white end of their fade, which they do not sit on) |
| External links | 780 unique links checked: 691 answered; 72 sites refuse automated requests (403, e.g. SEC, FMA, S&P) and 15 timed out or did not resolve from here (Canada Revenue Agency, Aramco, CSRC, two Taiwanese sites), which is not a sign they are dead. One was dead: the HKEX Stock Connect FAQ moved to FAQ_E.pdf (version of 31 October 2026). Every fact citing it was checked in the new version (Investor Compensation Fund now question 1.4.4; 10% dividend tax; capital gains and business tax exemption; 10%/30% foreign ownership limits; 0.05% stamp duty) and the links and titles updated |

## Site check (2026-11-20)

| Decision | Detail |
|---|---|
| Method | Scan of every built page in de/es/fr/it for English sentences; 200 live page loads (40 pages × 5 languages, phone size) recording uncaught errors, console errors, failed requests, visible notices, stuck island placeholders and visible "needs JavaScript" text; scripted runs of paper trading, quizzes, lesson buttons, theme switch, search and a calculator on the live site |
| Video descriptions | Our own one-line video descriptions (whyGood) were English on every translated topic, lesson and video page. Translated into de/es/fr/it in content/i18n/<lang>/videos.json (VideoCard falls back to English); video titles stay as the channels wrote them. /videos/ is no longer listed as English-only. A test checks every video has a description in every language |
| Paper trading | "Order placed" stayed visible for the rest of the game; it now clears on the next day |
| Search | The result line repeated the query in lower case („dividende“); it now shows the words as typed |
| No issues | No uncaught errors, console errors or failed requests (apart from the deliberate 404 test). Remaining English in translated pages: titles of official documents and studies in source lists, original video titles, company names. Still English-only: Candlestick Encyclopedia and history timeline |

## Candlestick Encyclopedia and history timeline translated (2026-11-21)

| Decision | Detail |
|---|---|
| Patterns | The 24 pattern texts are in content/i18n/<lang>/candles.json for de/es/fr/it. Names follow the figure translations the lessons already use; where the local name differs, the English name is shown as "also known as". The tested results keep Bulkowski's percentages. localizedPatterns() in src/lib/translations.ts feeds the encyclopedia, the Chart Lab and the chart quiz, which had shown English pattern names and descriptions on translated pages |
| Chart Lab reasons | The "why this pattern" reasons in src/lib/chart/patterns.ts were English sentences; they are now dictionary keys (cp.*) with numbers formatted for the page's language |
| History | The 30 events (28 past, 2 planned) are in content/i18n/<lang>/history.json; link titles are taken from the translated lesson titles, category titles and country names so they match the rest of the site. Source titles stay as published. The validator checks that every date keeps its years and every event keeps its myth and link count |
| English-only list | /charts/candles/ and /history/ are no longer English-only: they get their own canonical URL, hreflang and sitemap entry |

## Speed and accessibility check (2026-11-21)

| Decision | Detail |
|---|---|
| Method | 15 live pages (English and German: home, lesson, glossary, Trading Times, Chart Lab, calculator, quizzes, history, candlesticks, search, country page, My learning) in a fresh browser per page, phone screen, slow 4G (150 ms, 1.6 Mbit/s) and 4x CPU slowdown; plus checks for images without alt text, buttons and links without names, unlabelled fields, duplicate ids, heading jumps, one h1, page language and tap targets under 24 px |
| Speed | First and largest paint 0.6–1.0 s on every page, no long main-thread blocking (under 55 ms in total), layout shift at most 0.022; 76–250 KB transferred. Translated pages are about 0.15–0.25 s slower because the page's UI dictionary (/i18n/<lang>.js, about 34 KB compressed) loads before the page is shown. Kept as is: deferring it could let a React tool render its first frame in English, and the file is cached after the first page |
| Tap targets | Text-style buttons (Select all, Clear, Reset, Undo) and checkbox rows were 20 px tall. A base CSS rule gives them at least 24 px (WCAG 2.2 target size); checked on the quiz page, Chart Lab and a lesson at 375 px |
| No other issues | No missing alt text, names or labels, no duplicate ids or heading jumps; skip link, focus outline and reduced-motion styles were already in place |

## Review reminder on the dashboard (2026-11-21)

| Decision | Detail |
|---|---|
| Finding | Spaced repetition already existed (quiz-stats, boxes 1–5, intervals 1/3/7/14/30 days, fed by every quiz including the lesson and topic quizzes), but the number of questions due was only shown on the quiz page, so returning learners did not see it |
| Change | The progress card (home page and My learning) shows "🔁 N questions due for review →" when at least one question is due, linking to a review run of up to 20 questions. Hidden when nothing is due. Same rule as the quiz page; singular wording added ("1 question due for review") and used on the quiz page too |

## Legal review fixes (2026-11-21)

A review of the site against Austrian and EU law found no clear violations; these seven small gaps were fixed in all languages (de, es, fr, it, ru texts included).

| Decision | Detail |
|---|---|
| AI transparency (EU AI Act, Art. 50(4), applies since 2 August 2026) | Sources has a new section "How AI is used": texts and translations are written with the help of AI, based on the official sources on each page, links checked weekly, the publisher named in the Impressum is responsible. About links to it |
| Cookies and YouTube (GDPR Art. 13, TKG 2021 §165) | "No cookies" now reads "no cookies set by this website"; the privacy page and the click-to-load note say that YouTube (Google) may store cookies on the device once a video is loaded. About: "no cookies of our own" |
| Outdated self-description | About and Sources no longer say that lessons, quizzes and country pages are English only |
| Licence notices (MIT, ISC, SIL OFL, CC BY 4.0) | scripts/build-licenses.mjs writes public/third-party-licenses.txt before every build (React, React DOM, scheduler, Astro, Tailwind CSS, Pagefind, Inter, world-atlas; plus the World Bank CC BY 4.0 note). Sources has a "Third-party licences" section linking to it. The file is generated, so it is git-ignored |
| Investment plan builder (WAG 2018 / MiFID II) | Every decision now starts empty: no preset 60/30/10 mix, emergency-fund months, acceptable fall, rebalancing rule or crash rule. The crash rule example is a placeholder ("e.g. …"). Saved plans keep their values. Tests check the empty start |
| Made-up company | The Scam Shield scenario now says "Alpenrad AG (a made-up company)", as the lessons already did |
| GitHub logs (GDPR Art. 13(2)(a)) | The privacy page says GitHub decides how long it keeps its logs and points to its privacy statement |
| Still for the owner | Check the name "Stockora" in the trademark registers (Austrian Patent Office see.ip, EUIPO TMview) and the Firmenbuch |

## New-year fact check (2026-11-22)

| Decision | Detail |
|---|---|
| Updated | US: the IRS raised the 401(k) limit to $25,500 for 2027; the IRA limit stays at $7,500 (IRS news release, 12 November 2026). Glossary, the account-types lesson and quiz F-017 now give 2026 and 2027, so they are right before and after 1 January. Holidays lesson and quizzes E-016/017/018/020/023 now use 2027 examples (Wiener Börse 2027 holiday PDF, NYSE 2027 list, US DST 14 March / EU 28 March 2027). India: the 2026 Muhurat session is now in the past tense. Amsterdam: trades on Ascension Day and Whit Monday in 2026 and 2027 (Euronext 2027 list). All in de/es/fr/it too; translatedFrom updated with lastReviewed |
| Checked, no change | UK: the planned £12,000 cash ISA limit from April 2027 was withdrawn (GOV.UK tax-free savings newsletter, October 2026), so the £20,000 ISA allowance stays. Austria: no change to KESt for 2027 (the holding-period exemption was not passed); the Gewinnfreibetrag change for 2027 is not covered on the site. Japan: a NISA for under-18s from 2027 is planned but depends on a law change; no final official source yet |

## Lesson quality review (2026-11-23)

| Decision | Detail |
|---|---|
| Measured | All 196 lessons: average sentence 17 words; every lesson has key takeaways; 123 have a "common mistake" box. Every calculation of the form "a × b = c" or "(a − b) ÷ c ≈ d%" in lessons, quizzes and the glossary was recomputed: no wrong results. All translations (lessons, countries, How Stocks Are Made) were in sync with the English versions |
| Added | Worked examples (made-up numbers, checked by hand) in four beginner lessons that had none, in all five languages: choosing a broker (two price lists for the same €3,000 trade: €16 vs €12), risk checklist (the twelve questions applied to a "guaranteed 8% a month" offer), crypto-assets (a 60% fall needs +150% to recover), asset classes compared ($10,000 in each class's worst year from the lesson's own table) |
| Added later (2026-11-23) | Three more examples: gold and commodities (2008: $10,000 all in the S&P 500 → $6,340; 80/20 with gold → $7,158, from the lesson's own figures), behavioural finance basics (Barber and Odean's 11.4% vs 17.9% carried forward five years on €10,000: about €17,160 vs €22,780, mainly the costs of frequent trading), research routine (one decision-diary entry). The research routine lesson no longer says that world market pages and the Scam Shield checker are "being added"; it links to them and to the tools |
| Left as is | History and overview lessons without an example (COVID crash, who regulates, major exchanges and similar), where an example would not add much |

## Weekly link check false alarms (2026-11-23)

| Decision | Detail |
|---|---|
| Finding | The weekly link check failed on 2, 9 and 16 November (issue #1). Run locally, one pass reported 59 "broken" links, all ENOTFOUND for hosts such as wienerborse.at and xetra.com that resolved and answered 200 a moment later; the next pass reported 0 broken. Name lookups fail briefly when many requests run at once |
| Change | scripts/check-sources.js retries ENOTFOUND, ECONNREFUSED, EAI_AGAIN and ECONNRESET twice (after 2 and 4 seconds) before calling a link broken |
| Moved links updated | 7 links that now redirect: CFTC flash-crash report, GitHub Pages documentation ("What is GitHub Pages?", which still states that visitor IP addresses are logged), STOXX DAX factsheet, EDPB members list, LSE business days, LSE BP quote page, SIX SMI article |
| For the owner | Close issue #1 on GitHub once the next weekly run passes (the workflow opens issues but does not close them; changing the workflow needs a token with "workflow" scope) |

## Security updates (2026-11-23)

| Decision | Detail |
|---|---|
| Fixed | npm audit found 2 high and 3 moderate advisories, all in build tools (nothing runs on the static site for visitors). undici 8.13.1, zod 4.6.7 and fast-uri 3.1.9 via npm audit fix; astro 7.3.8 → 7.4.13 with @astrojs/react 7.1.9, @astrojs/sitemap 3.7.6, @astrojs/markdown-remark 7.3.10 and @astrojs/check 0.9.12 (exact versions, as before) |
| Left | postcss-selector-parser (moderate, CPU use while parsing CSS at build time) inside @tailwindcss/typography; the only offered fix is a breaking downgrade of the plugin. Re-check when a new typography release is out |
| Checked | Full verify passed (274 tests, 1,422 pages); the visible text of five sample pages was identical to the live site before the update. The newer astro check flagged 7 unused variables, now removed |

## Search result titles and descriptions (2026-11-23)

| Decision | Detail |
|---|---|
| Finding | All 1,395 indexable pages had a title, description, one h1, a canonical link and hreflang. But 421 titles were over 70 characters, 912 descriptions over 170, and some pages in the same language shared a title (topic page and feature page "How Stocks Are Made", lesson and calculator "Dividend yield and payout ratio", in Spanish the World Markets topic and the world map) |
| Change | BaseLayout leaves out " | Stockora Academy" when the full title would exceed 65 characters, and cuts descriptions over 160 characters at a word boundary with "…" (meta and Open Graph). Calculator pages are titled "{name}: calculator" and topic pages "{name}: lessons" in the browser title only (keys seo.toolTitle and seo.topicTitle in all languages); the visible headings are unchanged |
| Result | 0 descriptions over 160 characters, no same-language duplicate titles; 73 titles are still over 70 characters because the lesson title itself is that long |

## Broker cost comparison tool (2026-11-23)

| Decision | Detail |
|---|---|
| What | /tools/broker-costs: the learner enters how they invest (amount per purchase, purchases per year, share in a foreign currency, portfolio value) and two price lists copied from brokers' own fee schedules (fixed and percentage fee per order, minimum fee, currency fee, custody fee, yearly account fee). It shows order, currency and custody fees per year for each list, the total and the share of the amount invested |
| Rules | No broker names, no defaults taken from real brokers, no recommendation: the defaults are the made-up example from the lesson "Choosing a broker" (€3,000 of a US share: €16 vs €12), which now links to the tool. The tool says that only buying is counted (selling costs again), that spreads, exchange fees and taxes are not included, and that the figures must come from the official price list of an authorised firm |
| Code | brokerCost() in src/lib/calc.ts with tests (lesson example, minimum fee, custody fee, foreign share); BrokerCostCalculator in Calculators.tsx; keys calc.bc.* and calc.f.bc1–3 in all languages |

## New home page and one colour system for light and dark (2026-11-29)

| Decision | Detail |
|---|---|
| Why | The owner wanted a welcoming, exciting front page instead of sending visitors straight into the topic cards. A first, text-heavy welcome version (2026-11-28) was replaced before publishing by this livelier one, chosen from mockups |
| Colour rule (owner) | Blue and snow white are the primary colours (black instead of snow white in dark mode). Red is "the breakthrough" that makes the site come alive: it is kept for the moments that matter (main buttons, the header line, progress, the learning-journey timeline, your slice of the company) and never means "wrong" or "loss". The soft blends where the blue bands melt into the page stay in both modes |
| Dark mode | Same website with the lights off: the red is now the same red as in light mode (was wine #8c1c2e and pink #ff7a7a); small red text is a touch brighter (#ff4a33, 5.8:1 on the dark background). Blue bands, black background and surfaces are unchanged |
| Sections | Hero (badge, title, two buttons, animated candle chart with floating counts) with a live "Markets right now" strip (MarketStrip island, same statusAt() logic as Trading Times) → Try it in 10 seconds (one quiz question with instant feedback, and the share slider: your slice of 1,000 shares) → Your journey (the four learning-path stages on a red timeline, vertical on phones) → Play, practise, explore (paper trading, Chart School, Scam Shield, Trading Times) → dashboard (moves up for returning learners) → trust line → first lesson. The full learning path is on /learn |
| Facts | All counts are taken from the content at build time; percentages and numbers are formatted in the page's language |
| Texts | Keys home.* (badge, title, lead, start, tryIt, chip.*, strip.title, try.*, q.*, slice.*, journey.*, play.*, more, trust.*, end.*) in all languages including ru.ts; the first version's home.w.* keys were removed |

## More worked examples and videos (2026-12-01)

| Decision | Detail |
|---|---|
| Examples | Ten more lessons got a worked example, in all five languages: rebalancing a 60/40 mix after 2008 (asset allocation, figures from the lesson's own table), the CFD close-out rule at 5:1 leverage (CFDs, limits from the lesson), a knock-out certificate (warrants and leverage certificates), €130,000 at one bank and the €100,000 deposit guarantee (bank failures and bail-in), setting the IPO price from the order book (IPO process), currency versus share gains (emerging-market risks), what "10% a month" compounds to (why fraud works), the cost of trading every week (overconfidence), a liquidation waterfall (delisting and insolvency) and cap weighting (global indexes). Made-up figures are labelled as such; 158 → 168 lessons now have one |
| Videos | 25 links from 20 already-vetted library videos to 21 beginner lessons that had none (e.g. Khan Academy on risk and return, the regulators' own videos on who regulates, FINRA on social-media fraud); 83 → 104 of 196 lessons now suggest a video. No new videos were added: new ones need checking first |

## "Where do I start?" check (2026-12-01)

| Decision | Detail |
|---|---|
| What | A collapsed box at the top of the Learn page (StartCheck.astro, #start-check; the home page journey links there and the box opens itself): three questions (bought a share or fund before? know what an ETF is? what do you want most?) suggest one starting topic, shown with its illustration and a link |
| Rule | Experience = Q1 + Q2 (0–4). Little experience (0–1) or "understand the basics" → Foundations of Stocks; "start investing carefully" → Indexes, ETFs & Funds, or Investing Strategies & Portfolios if they can explain an ETF; "go deeper" → the first topic of stage 2 (Understanding markets) |
| Rules kept | Nothing is stored; the box says the suggestion is for learning only, not investment advice, and that any topic can be opened at any time. All texts in every language |

## Site review fixes (2026-11-30)

| Decision | Detail |
|---|---|
| Review | Owner asked to "check the website for room for improvements": 30 pages in light and dark mode (phone and desktop), content statistics, search-engine basics. Speed, contrast, labels, titles/descriptions/hreflang, review dates (all within 50 days) and lesson quizzes (5+ per lesson) were fine |
| Anchors | How Stocks Are Made: the nine step files share their subheadings, which gave nine identical ids each. rehypeStepHeadingIds (src/lib/markdown/step-heading-ids.ts) prefixes them with the step ("step-02-what-happens"), in every language |
| Compare countries | On phones the two-country comparison is a list (each fact with both countries under it) instead of a three-column table that had to be scrolled sideways without a hint; the big comparison tables keep scrolling and get a "swipe sideways" hint |
| Tap targets | Topic chips on Videos and the Glossary, the History period, link and source rows, Scam Shield links and the How Stocks Are Made step links use the 24 px .tap area |
| 404 | The not-found page lists six places to go (Learn, Quizzes, Trading Times, Tools, Glossary, Scam Shield) |
| Market strip | Shows when continuous trading next starts for closed markets ("opens in 11 h 58 min", "opens Mon 09:00", in the viewer's time zone) and "closes in …" for open ones; nextRegularOpen() in market-hours.ts skips auctions and pre-market (tests: Vienna, New York, Tokyo lunch) |

## First-visit walkthrough (2026-11-30)

| Decision | Detail |
|---|---|
| Method | Live site, fresh browser profile, phone screen, English (dark mode) and German (light mode): front page → quick question and slider → Start learning → Mark as done → lesson quiz → Next lesson → Learn page → topic page → front page again as a returning learner. No JavaScript errors; progress, "You are here", Continue buttons and the dashboard all worked |
| Fixed | Wrong answers were shown in a burnt orange that reads as red (lesson and topic quizzes, Final Exam, Scam Shield, World Markets game). They are now neutral grey with ✗ and a label, and the feedback box is the neutral callout; correct answers stay blue with ✓. Orange stays for real warnings (the timer under 5 minutes, warning callouts in lessons, the Scam Shield warning signs, total loss in the leverage calculator) |
| Fixed | Returning learners: the dashboard moved under the hero had lost its top padding, so the white heading sat on the pale start of the blue band (hard to read in light mode). The padding stays now |
| German numbers (owner, 2026-11-30) | Plain numbers are written with a dot for thousands, 1.000, like the hand-written texts: numberLocale (de-DE) in src/i18n/locales.ts is used for counts, decimals and percentages (home, Learn and topic pages, format.ts, chart patterns, the dashboard's percentage, which was a hard-coded "(1%)"). Money and dates keep the Austrian format (€ 1.250, 5. Jän.) via intlLocale. The quiz now shows the correct answer of number questions in the page's format too (it was always English, so 30,000 could read as thirty on a German page); test added |

## Topic illustrations (2026-11-29)

| Decision | Detail |
|---|---|
| What | Each of the 23 learning-path topics has its own original illustration (src/components/art/topic-art.ts, 120×120 SVG, TopicArt.astro): a light blue round background, blue, snow white and dark blue, and exactly one red detail (the owner's "breakthrough" colour). Style approved by the owner from a four-picture sample |
| Where | Large next to the title on the topic pages (from 768 px; replaces the generic icon art), and on the right of the topic cards when a card is at least 32rem wide (container query), e.g. on the Learn page; narrow cards (phones, My learning grid) keep their compact layout |
| Colours | --ill-blob, --ill-sky, --ill-ink, --ill-paper, --ill-soft, --ill-red in global.css, with dark-mode values, so every picture has a light and a dark version. Decorative only (aria-hidden) |

## Share picture in the new look (2026-11-29)

| Decision | Detail |
|---|---|
| What | The preview picture shown when a page is shared (1200×630) now matches the site: sky blue melting into snow white, the red header line, the logo, the home badge and title in Bricolage Grotesque, and the white chart card with blue candles (filled when the price rose, hollow when it fell; decorative, not market data) |
| Per language | scripts/build-og-image.mjs reads each language's home.title, home.badge and home.trust.education from the UI dictionaries and writes public/og-default.png (English) and public/og-<lang>.png; pages use the picture of their interface language (ogImagePath() in src/lib/seo.ts), lessons' structured data too. The image description (og:image:alt) quotes the same title |
| Rebuild | Run the script again after changing those texts, the logo or the brand colours (CHROME_PATH must point to a Chromium-based browser), and commit the PNGs |

## Other pages in the new style (2026-11-29)

| Decision | Detail |
|---|---|
| Reviewed | Quizzes, Tools, World Markets, Chart School and Glossary in light and dark mode against the colour rule |
| Changed | Page-header labels ("Country explorer", "Learn · A", "Trading Times") are white pills like the home badge instead of red; tool icons sit on soft blue tiles instead of red; the world map uses shades of the brand blue (--map-1…4, lighter shades in dark mode) instead of the general chart palette (green/orange) |
| Kept | The --series-* chart palette stays varied, because data charts need clearly different colours. Red stays for the main buttons (one per card on the quiz page), the selected reading setting in the header and the numbered steps of How Stocks Are Made (a journey like the Learn page). Chart School and the Glossary already fitted |

## Heading font (2026-11-29)

| Decision | Detail |
|---|---|
| Font | Headings (h1–h3) use Bricolage Grotesque, chosen by the owner from three options (Bricolage Grotesque, Plus Jakarta Sans, Fraunces); body text stays Inter. Self-hosted from the @fontsource-variable/bricolage-grotesque package (5.3.0, SIL Open Font License 1.1), like Inter; no Google request |
| Variant | The optical-size variable font (opsz.css), so large headings get the font's display shapes; about 77 KB (Latin) and 31 KB (Latin Extended), loaded only when needed, with font-display: swap so text shows at once |
| Spacing | Tailwind's tracking-tight is dropped on headings (the font is already tight at large sizes) |
| Wording | French: the four big stops are "Escale 1 sur 4", so they no longer clash with "Étape" on topic cards |
| Licence | Added to scripts/build-licenses.mjs (third-party-licenses.txt) and named on the Sources pages in every language |

## Check of the new design (2026-11-29)

| Decision | Detail |
|---|---|
| Method | Live site, fresh browser per page, phone screen (375 px). Speed with slow 4G (150 ms, 1.6 Mbit/s) and 4x CPU slowdown; in light and dark mode: contrast of every visible text against its real background (gradient bands included), images without alt text, buttons/links without names, unlabelled fields, duplicate ids, heading order, one h1, page language, tap targets under 24 px. Pages: home, Learn, a topic, a lesson, Trading Times (English and German) |
| Speed | First and largest paint 0.25–0.54 s, no long main-thread blocking, layout shift at most 0.036, 66–218 KB transferred |
| Contrast | No failures in either mode (130–375 texts checked per page). Weakest: the large white headings on sky blue at 3.11:1 (large text needs 3:1); in dark mode 4.76:1 |
| Fixed | Stand-alone text links that were 16–20 px tall now have a 24 px tap area (.tap: market strip link, Trading Times section links and status-card source links, dashboard continue/review links, topic back and next/previous links); the share slider and "Show as a table" are 24 px. They already passed WCAG 2.5.8 through its spacing exception, but are easier to hit on phones now |
| Not an issue | Quiz radio buttons (13 px) sit inside the answer box, which is the tap target |

## Learn page as a journey (2026-11-29)

| Decision | Detail |
|---|---|
| What | /learn shows the learning path as one red line: the four stages are big stops ("Stop 1 of 4", icon, lead, "x of y lessons done") and each of the 23 topics is a small stop with its card. One column on every screen size, so every topic has its own stop; on wide screens a sticky side panel shows overall progress with a continue link and jumps to the four stops |
| Progress | Read from the browser only (stockora-progress). A finished topic gets a filled dot; the first unfinished topic in path order is "You are here" (or "You start here" before any lesson is done), and its stage gets a filled stage dot. Updates live when progress changes in another tab |
| Colours | Red for the line, stops and "You are here"; the small labels ("Stop 1 of 4", "Step 3" on topic cards) are blue. Stage icons (STAGE_ICONS in src/lib/categories.ts) are shared with the home page |
| Topic pages (2026-11-29) | Each topic page shows its lessons the same way: every lesson is a numbered stop on the red line (✓ when done, "You are here" at the first unfinished one) and the path ends at the topic quiz. The header shows "x of y lessons done", and "Start this topic" becomes "Continue learning" (to the next unfinished lesson) once a lesson is done. The line is drawn in segments from stop to stop, so it fits cards of any height. Screen readers hear the lesson number and "(Done)" in the page's language (it was a hard-coded English "(done)") |
| Code | Journey styles live in global.css (.learn-journey, .lesson-path); JourneyScript.astro marks the stops on both pages and updates when progress changes |

## Lessons in the new style (2026-11-29)

| Decision | Detail |
|---|---|
| In 30 seconds | Every lesson starts with an "In 30 seconds" box: the bullets of its own [!TAKEAWAYS] callout, read from the lesson file (or its translation) at build time, so there are no new texts to keep in sync. Hidden in print (the takeaways are printed at the end) and ignored by search, so search results are not duplicated |
| Colours | Section headings in lessons (and the Tools page) have a blue bar instead of red; the "On this page" marker is blue. Red stays for the big moments: the reading-progress line, the "Next lesson" button and "Done" once a lesson is marked as finished (the button turns red) |

## Exchange names in every language (2026-11-28)

| Decision | Detail |
|---|---|
| What | content/i18n/<lang>/exchanges.json gives each exchange's name, shortName and city in de, es, fr and it; localizedExchanges() applies them on Trading Times and the home market box. Before, "Vienna" and "Tokyo" showed on every language version |
| Names | Official exchange names stay as the exchanges write them (London Stock Exchange, Euronext Paris, SIX Swiss Exchange); a description in the page's language is added in brackets where helpful ("Bourse de Vienne"). Cities follow the spellings already used on the site: de Wien/Tokio/Hongkong/Mumbai, es Viena/Bombay/Sídney/Shanghái, fr Vienne/Bombay/Tel-Aviv, it Vienna/San Paolo/Mumbai |
| Time zone label | "Now in Vienna" and the helper's "From (Vienna)" use the translated city when the time zone is named after an exchange's own city (exchangeZoneNames(); Europe/Berlin stays Berlin, Asia/Kolkata stays Kolkata). The zone picker keeps the technical IANA names |
| Check | The validator requires all three names and keeps abbreviations in brackets, e.g. "(LSE)" |
| Notes, holidays, labels (2026-11-29) | Also translated: the note under each exchange (in content/i18n/<lang>/exchanges.json; the validator checks that a note keeps the English note's years) and, in content/i18n/<lang>/exchange-terms.json, all 130 holiday names and 13 session labels, keyed by the English text. German follows the site's Austrian conventions (Christtag, Stefanitag); proper names stay (Tiradentes, Juneteenth, Diwali Balipratipada). A holiday added later to content/exchanges.json shows in English until it is translated; the validator counts it ("holiday names 130/130") instead of failing. Source titles stay as the sources wrote them. The English NSE note now says the 2026 Muhurat session was held (past) |

## Pictures for 12 beginner lessons (2026-12-01)

| Topic | Decision |
|---|---|
| Lessons | New diagrams in why-prices-move, who-takes-part, equity-vs-debt, share-capital-and-first-shares, what-a-broker-does, total-return, dividend-yield-and-payout-ratio, capital-gains-and-losses, what-is-an-index, diversification, before-you-invest and cash-and-deposits, each placed after the worked example it draws, in all five languages |
| Numbers | Every number comes from that lesson's own worked example (scripts/build-lesson-images.mjs; change the lesson and the drawing together) |
| Colours | Same card style as the earlier diagrams, following the owner's rule: blue and white carry the picture, brand red (#e0230a, text #d01f08) marks only the one moment it clicks (the trade at €41, "a loss 100 times smaller", the €2 dividend, "paid before Max"). Losses are not red: a failed company is a dashed empty box |
| Translations | 167 new strings in content/i18n/<lang>/figures.json; French uses a narrow no-break space before : ; ? and the ’ apostrophe, like the other French figures. Spanish names follow the lesson (Grande AG, Pequeña AG), German too (Groß AG, Klein AG) |
| German numbers | Plain numbers in German figures now use a dot for thousands (1.000, 182.000), like the lesson texts; money keeps the Austrian format (€ 1.250). This also updated four older German figures |

## Pictures for 12 more beginner lessons (2026-12-02)

| Topic | Decision |
|---|---|
| Lessons | New diagrams in ticker-isin-wkn, risk-and-return, common-vs-preferred, fractional-shares, company-size-penny-meme, dividends-and-key-dates, funds-basics, risk-tolerance, tax-concepts, bonds, general-meeting-and-voting and covid-crash-2020, each placed after the section it draws, in all five languages |
| Numbers | Every number comes from the lesson itself or is simple arithmetic on it (for example €100 growing at the lesson's yearly returns, €0.10 × 2,000,000,000 shares, 27 March as 28 days before 24 April). The ISIN picture shows the structure only, not a real ISIN. The 2020 picture shows the two figures the lesson gives (−34% from the February high, +18.0% for the year) as separate bars, not an invented price path |
| Colours | Same rule as before: blue and white carry the picture, brand red marks only the one moment it clicks (ISIN unique worldwide, B ends lower, preferred paid first, your slice also +5%, market value, the dividend to come, NAV per unit, the stress-test question, the realised €100, your €1,000 back, the meeting day, +18.0% for 2020). Losses stay slate or dashed, never red |
| Translations | 169 new strings in content/i18n/<lang>/figures.json, using the terms of the translated lessons (Cum-Tag/Ex-Tag/Record Date/Zahltag, Nachweisstichtag, valeur liquidative, record date in Italian). Checked in all four languages for text that does not fit; French shortened where needed ("Comme en 2008") |

## Pictures for a third set of 12 beginner lessons (2026-12-02)

| Topic | Decision |
|---|---|
| Lessons | New diagrams in why-companies-need-money, lunch-breaks-asia, choosing-a-broker, vienna-1873-and-japan-1989, behavioural-finance-basics, types-of-risk, chat-groups-and-pump-and-dump, relationship-and-crypto-scams, why-fraud-works, forex, gold-and-commodities and reading-market-news, each after the section it draws, in all five languages |
| Numbers | From the lesson or simple arithmetic on it (yearly steps of €10,000 at 11.4% and 17.9%, $1,000 ÷ 1.10 and ÷ 1.12, 1.10 to the power of 12 × years, about 0.1% for one of 500 equal holdings). The Nikkei picture shows only the dates and levels the lesson gives, as separate bars marked "not a time scale", not an invented price path; the pump-and-dump curve is labelled as an illustration |
| Colours | Same rule: red only for the moment it clicks (the answer depends on the shops, Vienna opens 09:00, cheaper commission is dearer, back above the 1989 high, the €5,600 gap, the diversification rule, the promoter's €300,000, the "tax" trap, year 5 of "10% a month", fewer euros, gold softened the fall, convert to percent). Losses stay slate or dashed |
| Translations | 134 new strings in content/i18n/<lang>/figures.json, using the translated lessons' words (Promoter, panificio, estafa sentimental). Spoken lines in the scam timeline are italic instead of quoted, so no language ends up with mismatched quotation marks. Checked in all four languages for text that does not fit |

## Worked examples for 10 more lessons (2026-12-04)

| Topic | Decision |
|---|---|
| Lessons | covid-crash-2020, vienna-1873-and-japan-1989, black-monday-1987, dot-com-bubble, financial-crisis-2008, protecting-yourself, scam-shield-check-a-firm, filing-and-records, day-trading-evidence and finfluencers-and-social-media, in all five languages |
| Numbers | Only figures already in the lesson (with their sources) and arithmetic on them, such as €10,000 followed through the published percentages, or the AMF's median and average loss. Made-up cases are labelled "made-up" and use no real firm names |
| Purpose | The crash examples show the asymmetry of losses and how long recovery took; the others turn a rule or check into concrete steps. 18 lessons, mostly Chart School and governance, still have no worked example |

## More lesson videos (2026-12-07)

| Topic | Decision |
|---|---|
| Library links | 13 lessons that had no video now link an already-vetted library video whose description fits the lesson (e.g. the SEC on margin accounts for account types, ESMA on costs for investment costs, the EDGAR walkthrough for annual reports, the ECB for inflation and stocks). Weaker matches were left out (the Wiener Börse documentary covers its founding, not the 1873 crash) |
| New videos | 4 added after checking channel (oEmbed), length and description: OeKB on the ISIN (the Austrian ISIN agency itself, German), ABC7 on bull and bear markets, Duke University's Fuqua School on the Fed and the COVID crisis, FTSE Russell (LSEG) on how it builds global benchmarks from country selection |
| Rejected | The SEC's 16-second diversification spot (no explanation), a German banking association's deposit-insurance video (German, not Austrian law), US BrokerCheck videos (the lesson teaches the FMA check), Capital Group (fund seller), and two GICS videos that are private or unavailable |
| Total | 114 videos; 121 of 196 lessons suggest one |

## Pictures for 12 intermediate lessons (2026-12-07)

| Topic | Decision |
|---|---|
| Lessons | cap-table-and-dilution, clearing-and-settlement, stop-orders, investment-costs, income-statement, currencies-and-your-investments, lifecycle-investing, dividends-and-withholding-tax, time-zones-and-dst, capital-increases-and-rights-issues, share-buybacks and etf-structures, each after the section it draws, in all five languages |
| Numbers | From each lesson's own example or table (Alpenrad AG figures, the €10,000 TER example, the 2026 clock-change dates, the €100 dividend), or arithmetic on them (4 × €20 + €16 = €96 for 5 shares). The €200 ETF dividend is drawn to scale as a thin sliver rather than enlarged |
| Money in words | Amounts written as words in a picture ("€4m") are plain text, so each translation writes them the local way: € 4 Mio. (German, Austrian money style as elsewhere in the pictures), 4 M€ (Spanish, French), 4 mln € (Italian) |
| Translations | 135 new strings, using the lessons' own terms (Settlement and Bezugsrecht in German, de capitalisation in French, diritto di opzione in Italian, the income-statement lines of each lesson's table). Checked in all four languages for text that does not fit |

## Worked examples for 7 more lessons (2026-12-07)

| Topic | Decision |
|---|---|
| Lessons | gamestop-2021 ($1,000 at the 27 January close, about $117 at the 19 February low), indicators (SMA and EMA after a new close, from the lesson's own SMA example), single-candle-patterns (measuring a hammer), multi-candle-patterns (a bullish engulfing in numbers), annual-reports (an Austrian issuer's reporting calendar under §§ 124–125 BörseG), official-sources (checking a dividend headline: IR page, the OeKB's OAM, the AGM notice) and complaints-and-redress (one complaint through bank, Bankenschlichtung, FMA and courts), in all five languages |
| Rules | Figures come from the lesson or arithmetic on it; made-up prices and cases are labelled. The translations use each lesson's own terms (MMS/MME in French, Bullish Engulfing in German, the OAM's name as each lesson gives it) |
| Remaining | 11 lessons have no worked example, mostly ones where an invented case would add little (who regulates, major exchanges, charting platforms, chart patterns, reading routine, euro crisis, corporate governance, sustainable finance, why go public, high-frequency trading, who takes part) |

## Pictures for 12 more intermediate lessons (2026-12-07)

| Topic | Decision |
|---|---|
| Lessons | funding-rounds (a round and a 1x liquidation preference), listing-day (free float against the prime market's 25%), adrs-and-gdrs (1 ADR = 10 shares), break-even-and-small-trades, inflation-and-real-returns (€10,000 in cash over 20 years), cash-flow-statement, valuation-ratios, debt-and-financial-health (Alpenrad AG's own figures), position-sizing-and-exits (risking 1%), spin-offs (value split, not created), takeovers (the 30% and 90% thresholds) and tracking-and-costs, each after the section it draws, in all five languages |
| Numbers | From each lesson's own example or table, or arithmetic on it (€1m ÷ €5m = 20%, €120m ÷ €80m = 1.5, €200 ÷ €5 = 40 shares). The thresholds and deadlines (30%, 20 trading days, 90%, 25% and €20m free float) are the ones the lessons cite from the ÜbG, the Gesellschafter-Ausschlussgesetz and the Wiener Börse's prime market rules |
| Local abbreviations | A dictionary entry may now also translate a string without words, so "P/E = 24 ÷ 1.50 = 16" becomes KGV in German, PER in Spanish and French, P/E in Italian (P/B: KBV, P/VC, P/B, P/BV), matching each lesson. Strings with words must still be translated, as before |
| Translations | About 125 new strings, using the lessons' terms (Streubesitz, Depotbank, Übernahmekommission and Tracking Difference in German; capital flotante and Comisión de Adquisiciones in Spanish; flottant and the German Übernahmekommission in French, as that lesson keeps it; flottante and Commissione per le acquisizioni in Italian). Checked in all four languages; one note was split over two lines and two labels shortened so nothing touches a card's edge |

## Pictures for a third set of 12 intermediate lessons (2026-12-08)

| Topic | Decision |
|---|---|
| Lessons | circuit-breakers-and-halts (Vienna's volatility interruption: €28.90 outside a ±2% corridor around €30.00), market-makers-and-liquidity (selling 2,000 shares into a thin book), pre-market-and-after-hours ($50, $56 after hours, $53 at the open), order-validity (fill-or-kill against immediate-or-cancel), crash-of-1929 (the Dow's key closes, 1921 to 1954), business-cycle-and-markets (2007 to 2009), active-vs-passive (ESMA's 2023 cost figures), cfds (the 50% close-out), volatility (one and two standard deviations of the S&P 500), gains-and-cost-basis (the moving average price), losses-and-loss-offsetting (one bank or two) and delisting-and-insolvency (who is paid in a liquidation), in all five languages |
| Numbers | From each lesson's own example or table, or arithmetic on it (the €7.69 average sale price, about €130 against €22 a year on €10,000, the two-standard-deviation range −26.9% to +50.7%). The Dow picture shows only the four closes the lesson names, as bars rather than a joined-up line, so it does not invent a path between them |
| Not repeated | The volatility lesson was first given a "same average, two paths" drawing, but the beginner lesson on risk and return already has one; it shows the spread of the S&P 500's yearly returns instead |
| Times | US clock times are written the 24-hour way in the translations (16:00, 9:30), as in the other pictures; "4:00 p.m." has no letters the translation step counts as a word, so it is listed in the dictionary like "P/E" |
| Translations | About 125 new strings in the lessons' terms (Volatilitätsunterbrechung, Fill-or-Kill, gleitender Durchschnittspreis, Verlustausgleichsoption in German; todo o nada and precio medio móvil in Spanish; tout ou rien, prix moyen pondéré and après-Bourse in French; prezzo medio ponderato di carico in Italian). Checked in all four languages; five strings were shortened so nothing runs past a box |

## Pictures for a fourth set of 12 intermediate lessons (2026-12-09)

| Topic | Decision |
|---|---|
| Lessons | black-monday-1987 (€10,000 to €7,740 and back to €9,030; +29% needed), dot-com-bubble (Nasdaq against S&P 500 in 2000), financial-crisis-2008 (shares −36.6%, Treasuries +20.1%, half and half), disclosure-duties (the 13 voting-rights thresholds and directors' dealings), takeover-offers-and-mergers (exchange ratio and the gap below a cash offer), pfof-and-investor-protection (cash and shares when a bank fails), inflation-and-stocks (pricing power), overconfidence (what trading cost men and women, Barber and Odean 2001; their 17.9% against 11.4% is already drawn in behavioural-finance-basics, so it is not repeated), foreign-brokers (working out the tax), day-trading-evidence (median and average loss), euro-crisis (2010 to 2014) and account-types (margin both ways), in all five languages |
| Numbers | From each lesson's own example or sources, or arithmetic on them. The 2008 half-and-half mix (€9,175) is labelled as arithmetic only, and the euro crisis timeline shows only the dates the lesson names |
| Red | Red marks the moment that clicks (the rise needed to recover, the half-and-half mix, "they belong to you", Draghi's words), never a loss. Three pictures from the previous set were corrected: the after-hours card no longer shows −5% in red (the open is red instead), the CFD line now reads as a statement about leverage, and the 2007–2009 label no longer puts −57% in red |
| Translations | About 125 new strings in the lessons' terms (Einlagensicherung, Anlegerentschädigung, Preissetzungsmacht, Directors' Dealings in German; garantía de depósitos, poder de fijación de precios in Spanish; garantie des dépôts, pouvoir de fixation des prix, FESF and MES in French; indennizzo degli investitori, potere di prezzo in Italian). Checked in all four languages; labels that ran past a box were shortened, and two bar charts were rescaled |

## Pictures for a fifth set of 12 intermediate lessons (2026-12-09)

| Topic | Decision |
|---|---|
| Lessons | lessons-from-history (how often 1-, 5-, 10- and 20-year periods gained), economic-data-and-news (expected 2.5%, actual 2.9%), corporate-governance-boards (general meeting, supervisory board, management board), sustainable-finance (the SFDR's two directions), factor-sector-thematic-etfs (a world ETF and a technology ETF overlap), trading-styles (€5 a round trip becomes €11,000 a year), annual-reports (30 April and 30 September deadlines), where-shares-trade (2 million shares against 500,000 a day), reits (how a listed REIT works), bubbles-and-manias (five ingredients), filing-and-records (do you need to file?) and life-after-ipo (five ways a share stops trading), in all five languages |
| Numbers | From each lesson's own tables and examples. Diagrams without numbers (the boards, the SFDR, the ETF overlap, the REIT, the bubble ingredients) only restate what the lesson says; the ETF overlap is drawn as a schematic, not to scale |
| German board names | In German the boxes already carry the German names (Hauptversammlung, Aufsichtsrat, Vorstand), so the bracketed German terms used in the other languages are left out there |
| Translations | About 150 new strings in the lessons' terms (Junta general and Consejo de supervisión, Directoire and Conseil de surveillance, Consiglio di gestione; exclusión forzosa, retrait obligatoire; the SFDR directions as each lesson words them, shortened to arrows where they did not fit). Checked in all four languages |

## Pictures for 12 advanced lessons (2026-12-09)

| Topic | Decision |
|---|---|
| Lessons | leveraged-inverse-etfs (two days, three results), intrinsic-value-and-dcf (73% of €18.93 from the terminal value), bond-yields-and-the-yield-curve (€103 at 3% and 5%, normal and inverted curves), options (a call's payoff), futures (the margin account day by day), sequence-risk (two retirees), correlation-and-portfolio-risk (60/40 volatility 12.1% against a 14.8% weighted average), risk-adjusted-returns (Sharpe 0.45 and 0.60), bank-failures-and-bail-in (€130,000 at one bank or two), red-flags-and-adjusted-figures ("adjusted" EBIT), profitability-and-returns (DuPont and ROIC) and etf-taxes-austria (deemed income raises the tax cost), in all five languages |
| Numbers | From each lesson's own examples and Damodaran-based tables, or arithmetic on them. The yield-curve shapes are marked as an illustration, not actual yields; the "4 of 5 years" of restructuring costs is labelled as the lesson's example |
| Word-less amounts | Strings with no word in them ("€50m", "€30m ÷ €200m") get dictionary entries so each language writes them its own way (€ 50 Mio., 50 M€, 50 mln €) |
| Translations | About 115 new strings in the lessons' terms (Endwert, Zinskurve, ausschüttungsgleiche Erträge, Initial Margin; valor terminal, curva de tipos, ingresos asimilados a distribuidos; valeur terminale, courbe des taux, revenus réputés distribués; valore terminale, curva dei rendimenti, redditi considerati distribuiti). Checked in all four languages |

## Pictures for a fourth set of 12 beginner lessons (2026-12-09)

| Topic | Decision |
|---|---|
| Lessons | stocks-bonds-cash-property (four kinds of investment), shareholder-rights (five rights), from-idea-to-company (GmbH €10,000, AG €70,000), sectors-and-gics (four levels, 11 sectors), holidays-and-half-days (Easter 2027 in Vienna and New York), major-indexes (from about 20 to about 4,200 companies), central-banks (the ECB deposit rate since 2014), investment-plan (eight parts on one page), risk-checklist (twelve questions against a scam offer), crypto-assets (−60% needs +150%), property (three routes and how to get out) and what-are-corporate-actions (three kinds), in all five languages |
| Numbers | From each lesson's tables and examples. The ECB rate chart joins only the key dates the lesson names and says so; the index chart is to scale, so the ATX's 20 companies are a sliver next to the FTSE All-World |
| Sector names | The GICS sectors use each translated lesson's own names (Roh-, Hilfs- und Betriebsstoffe, Consumo discrecional, Biens de consommation de base, Beni di prima necessità) |
| Translations | About 190 new strings. "Cash" was already used in the balance-sheet picture (Kassa in German), so the four-assets card uses "Cash and deposits". Checked in all four languages; long labels were shortened |

## Pictures for 8 more advanced and 4 more beginner lessons (2026-12-09)

| Topic | Decision |
|---|---|
| Lessons | how-a-share-exists (the chain of accounts), overnight-trading (Nasdaq's 23/5 day in New York and Vienna time), warrants-and-leverage-certificates (a knock-out certificate), tick-sizes-lots-and-fees (€0.01 and €0.05 steps), triple-witching-and-rebalancing (third Fridays and ATX reviews), monetary-policy-transmission (six steps), funds-etfs-and-crypto (crypto tax dates), convertibles-warrants-rights-certificates (a warrant at €45, €60 and below €50), red-flags (the FMA's five warning signs), complaints-and-redress (four steps), research-routine (six steps before acting) and savings-plans-and-lending (a €1.50 fee on €25 to €500), in all five languages |
| Numbers | From each lesson. The Nasdaq picture uses 24-hour times and says that Vienna is usually six hours ahead (a few weeks a year the gap is five hours); the savings-plan fee bars beyond €25 are arithmetic on the lesson's €1.50 |
| Translations | About 150 new strings in the lessons' terms (Depotbank and Zentralverwahrer, Optionsschein, Altvermögen and Neuvermögen, Bankenschlichtung kept as the name in every language). Checked in all four languages; long labels were shortened |
| Still without pictures | 14 intermediate lessons (mostly behaviour and Chart School routines), 1 advanced (high-frequency trading) and 15 beginner lessons, where a drawing would add little to the text |

## Thousands in Spanish and Italian figures (2026-12-13)

| Topic | Decision |
|---|---|
| Problem | Intl (es-ES, it-IT) leaves 4-digit numbers ungrouped, so Spanish and Italian pictures said "2500 €" and Spanish ones "1500 acciones", while the hand-written Spanish and Italian lessons write "2.500 €" and "1.500" everywhere, as their style rules say (1.000 €). The only ungrouped amounts in the lessons were alt texts copied from the pictures |
| Decision | Numbers in translated figures always group thousands (scripts/lib/figure-text.mjs). 93 Spanish and Italian figures and animations were rebuilt; the only change in them is the thousands dot. German and French were already grouped and did not change. 70 lesson alt texts that differed from their picture only by that dot were updated; a test covers the rule |
| Not changed | The calculators and other tools still format with Intl, so a 4-digit amount there reads "2500 €" in Spanish and Italian. That is a separate choice for the site's number formatting (src/lib/format.ts) |

## Pictures for the last 6 lessons (2026-12-14)

| Topic | Decision |
|---|---|
| Lessons | gamestop-2021 (only the prices named in the SEC staff report, as points joined by a dashed line that is marked as not the real path), screeners-and-data-quality (from thousands of shares to a short list, then five checks before relying on a number), high-frequency-trading (the three parts of the MiFID II definition), qualitative-analysis (five forces for the made-up Alpenrad AG, with the lesson's ratings), limits-of-patterns (Park and Irwin's 95 studies: 56 positive, 20 negative, 19 mixed, and their testing problems), reading-routine (weekly, daily and hourly charts as an illustration of reading top-down) |
| Content | Only what each lesson says. The screener shows the lesson's P/E, dividend, Europe and sector filters; the €1 billion filter is left out because its number cannot be written naturally in every language from one template. Red marks the click: nothing in GameStop's business changed by 1,600%, passing a filter is a start, not a conclusion, not competing on speed, tough industries, no proof that patterns predict prices, starting with the longest timeframe |
| German percentages | Figure percentages of 1,000 or more now use a dot in German (1.600 %), like the lessons; before, the Austrian locale gave "1 600 %". No existing figure had such a percentage, so only the new GameStop picture is affected. A test covers it |
| Translations | 86 new strings. Terms follow the lessons (Zeiteinheit, marco temporal, unité de temps, timeframe; Muster, patrones, figures, figure; KGV, PER; filtre d'actions in French, screener elsewhere; "Jänner" in German dates). Every text was checked against its card edges in all five languages |
| Coverage | Every lesson now has a picture, an animation or a tool |

## Pictures for 6 more intermediate lessons (2026-12-14)

| Topic | Decision |
|---|---|
| Lessons | insider-dealing (the lesson's chain from a board member through the partner to a friend who buys, with primary and secondary insiders), market-manipulation (the five forms MAR lists), protecting-yourself (the lesson's made-up €2,000 budget: 1% risk per trade, 5% exit, at most €400 per trade, stop at €1,000), emerging-market-risks (why a fast-growing economy does not guarantee shareholder returns), attention-and-recency (advantages at the beginning and end of a sales talk, risks in the middle), mental-accounting-home-bias-halo (four mental accounts versus the whole portfolio) |
| Not drawn | A pump and dump (T already has one) and the lesson's currency example (L already shows the same effect); these lessons got other pictures from their own text |
| Content | Only what each lesson says; the prison range is the lessons' 6 months to 5 years for criminal cases, and no fine amounts are drawn. Red marks the click: you as the friend who buys, profiting from your own media opinion, the largest trade, growth not guaranteeing returns, asking about risks and costs, the whole picture |
| Translations | 94 new strings. Terms follow the lessons (Primär- und Sekundärinsider, iniciados, initiés, insider; Referenzwert, índice de referencia, indice de référence, indice di riferimento; BIB, KID, DIC; Gesamtbild, imagen completa, ensemble, quadro d'insieme). Every text was checked against its card edges in all five languages |
| Still without pictures | 6 lessons: 5 intermediate (qualitative analysis, limits of patterns, reading routine, GameStop 2021, screeners and data quality) and 1 advanced (high-frequency trading) |

## Pictures for the last 3 beginner lessons and 3 intermediate lessons (2026-12-14)

| Topic | Decision |
|---|---|
| Lessons | global-indexes (which index covers developed, emerging and frontier markets), major-exchanges (the lesson's exchanges by region, Vienna highlighted as home), good-habits (the rulebook's rule: a trade outside the written plan waits 48 hours and the reason goes into the decision diary), open-close-and-overlaps (why the open and the close are busy, with Vienna's auction times from the trading-hours lesson), why-go-public (in an IPO, money for new shares goes to the company, money for existing shares to the sellers), comparing-etfs (the four official fund documents; marketing pages and social media are not a substitute) |
| Content | Only what each lesson says; the Europe–US overlap already has its timeline in regular-trading-hours, so the open-and-close picture does not repeat it. Red marks the click: emerging markets not in the MSCI World, the different opening times, waiting 48 hours, prices swinging most after the open, the sellers in an IPO, two "World" funds covering different markets |
| Translations | 110 new strings. Terms follow the lessons (Konsortialbanken, entidades colocadoras, banche collocatrici; BIB, KID, DIC; the Trading Times tool as Handelszeiten, Horarios, Horaires, Orari); the existing Italian "L'impresa" for the company is kept and the IPO picture uses "impresa" throughout. Every text was checked against its card edges in all five languages |
| Still without pictures | 12 lessons: 11 intermediate (qualitative analysis, Chart School routines, behaviour, insider dealing, market manipulation, protecting yourself, GameStop 2021, emerging-market risks, screeners) and 1 advanced (high-frequency trading). Every beginner lesson now has a picture, animation or tool |

## Pictures for 6 more beginner lessons (2026-12-13)

| Topic | Decision |
|---|---|
| Lessons | what-is-the-stock-market (one order, four kinds of venue, the same share in your account), how-exchanges-work (an order's path from the app through the broker and order book to the matching engine, and who sets the price), growth-value-dividend (the lesson's car maker and toothpaste maker in good times and a recession), clone-firms-and-fake-regulators (contact details from the caller lead to the fraudster; contact details you look up yourself lead to the real firm), recovery-scams-and-what-to-do (the FMA's three first steps, then the lesson's made-up "recovery" offer), herding-and-fomo (an information cascade in which nobody has new information) |
| Content | Only what each lesson says. The cyclical and defensive bars are marked as an illustration with no real figures. Red marks the click: the same share, buyers and sellers setting the price, the fake contact details, never paying to get money back, "everyone is buying" is not a reason. A falling profit bar is light blue, not red |
| Translations | 91 new strings. Terms follow the lessons (Orderbuch, Matching Engine, libro de órdenes, carnet d'ordres, book di negoziazione; empresa / société de négociation and impresa di trading for the trading firm), and the German recovery steps use the lesson's infinitives. Every text was checked against its card edges in all five languages |
| Still without pictures | 18 lessons: 14 intermediate (behaviour, Chart School routines, insider dealing, market manipulation), 1 advanced (high-frequency trading) and 3 beginner (global indexes, major exchanges, good habits) |

## Pictures for 6 more beginner lessons (2026-12-12)

| Topic | Decision |
|---|---|
| Lessons | scam-shield-check-a-firm (the FMA's two lists: a provider in neither list is not authorised either, just not warned about yet), opening-an-account (KYC, suitability or appropriateness questions, agreements), news-opinion-advertising (the lesson's three fictional Alpenrad texts, with the "Werbung" label), official-sources (checking the "raises" headline against "proposes" in the company's announcement, and where the originals live), accessing-foreign-markets (four routes), finfluencers-and-social-media (the FMA's three questions on the lesson's made-up post) |
| Content | Only what each lesson says; no warned firm is named. Red marks the click: the provider in neither list, honest answers, the paid label, "proposes", you as the investor, the affiliate link |
| Translations | 110 new strings. Terms follow the lessons: Italian uses "fornitore" for provider as its lessons do; the label "Werbung" stays German in every language because it is the Austrian legal label. Every text was checked against its card edges in all five languages |
| Still without pictures | 24 lessons: 14 intermediate (behaviour, Chart School routines, insider dealing, market manipulation), 1 advanced (high-frequency trading) and 9 beginner |

## Fifteen more lessons suggest a video (2026-12-09)

| Topic | Decision |
|---|---|
| Links | Already-vetted library videos now also appear in lessons they fit: the FTSE Russell clip on its Quality of Markets matrix in emerging-market-risks (which opens with that matrix), The Plain Bagel on leveraged ETFs in drawdowns-and-volatility-drag (which says leveraged ETFs suffer from volatility drag daily), the BMF's FinanzOnline video in foreign-brokers (declared via FinanzOnline), the ECB's three-minute explainer in inflation-and-real-returns, and ESMA on the costs of retail products in tracking-and-costs |
| Not linked | Looser matches were left out: a news clip on the 23-hour plan for the pre-market lesson, general fraud talks for market manipulation, order-type and chart-type clips for lessons on other questions |
| New video | The FMA's own "Smart & Simple" explainer on sustainable finance and greenwashing (4:48, in German, from its consumer series Reden wir über Geld) in the sustainable-finance lesson, which has sections on the SFDR and greenwashing |
| New video | The FMA's one-minute "Mittelherkunft" clip on why banks ask where your money comes from (in German) in opening-an-account, which explains the anti-money-laundering checks and the question about the source of your money |
| New video | The FMA's 90-second Short on EU passporting (in German) in choosing-a-broker, which says a broker must be authorised by the FMA or, with a passport, by another EU regulator. Its "Sparen ist riskant" Short would have suited the cash lesson but cannot be embedded, so it was left out |
| Wiener Börse | Its English explainer on the ATX and the ATX TR (3 minutes) in reading-market-news, which quotes the Wiener Börse on comparing a price index only with a price index, and in total-return. Three 25–37-second clips from its BETEILIG DICH! campaign, in German: spreading risk (diversification), fees (break-even-and-small-trades) and a long horizon (trading-styles). Its seminar trailers, company interviews and "best trading venue" videos were left out as advertising |
| OeKB | Its English "OeKB CSD in brief" (2:38) in how-a-share-exists, which names OeKB CSD as Austria's central securities depository, next to the DTCC video already there |
| Regulators | ESMA's 2018 video on its CFD and binary-option measures in cfds, which explains those measures; the AMF's 85-second "Trading : quels sont les risques ?" (in French) in protecting-yourself. Search results from brokers and "scam recovery" channels were ignored |
| Psychology | The AMF's 77-second clip on investing without letting emotions decide (in French) in loss-aversion; the AMF article it links lists loss aversion first among the common biases. Videos from banks, fund houses and trading channels were not used |
| Total | 125 videos; 136 of 196 lessons suggest one |

## AMF clips for three more lessons (2026-12-10)

| Topic | Decision |
|---|---|
| Source | The AMF's "Info Placements" series with the French consumer institute INC: official, about 80 seconds each, in French and embeddable |
| Links | "Publicités financières : attention aux fausses promesses" in news-opinion-advertising; "Êtes-vous plutôt investisseur ou spéculateur ?" in trading-styles; "Zéro frais pour mes placements : le bon plan ?" in pfof-and-investor-protection, which discusses zero commissions paid for by order flow |
| Not linked | The clip on the tax side of investing is about French rules, so it stays out of the Austrian tax lessons |
| Total | 128 videos; 138 of 196 lessons suggest one |

## AMF videos for five more lessons (2026-12-10)

| Topic | Decision |
|---|---|
| Links | "OPA : bien s'informer pour comprendre les enjeux" (3:18), on a takeover bid from the target's shareholders' side, in takeover-offers-and-mergers and takeovers; "Comment m'informer sur une société cotée en bourse ?" (1:26) on the documents listed companies publish, in disclosure-duties; the AMF's director of market surveillance on how it detects market abuse (2:11), in market-manipulation. All in French |
| Capital increases | "Comprendre les augmentations de capital" (1:45), from the AMF and the consumer institute INC, in capital-increases-and-rights-issues |
| Not linked | The AMF's series on general-meeting resolutions: part 1 is about the AMF in general and the later parts are 15–20-minute talks |
| Total | 132 videos; 143 of 196 lessons suggest one |

## Fourteen more lessons suggest a video (2026-12-17)

| Topic | Decision |
|---|---|
| Regulator | Three short "Office Hours" episodes from the US SEC: market plumbing and meme stocks (3:53) in gamestop-2021, dark pools and payment for order flow (2:53) in where-shares-trade, and Investor.gov's 21-second definition of fractional shares in fractional-shares |
| Education | Khan Academy on the business cycle (business-cycle-and-markets), TED-Ed on what causes bubbles (bubbles-and-manias), Harvard Business Review's two-minute explainer of Porter's five forces (qualitative-analysis), Daniel Kahneman on confidence (Big Think, overconfidence), Investopedia on designated market makers (market-makers-and-liquidity) |
| Independent educator | The Plain Bagel on the dot-com bubble, growth versus value, and REITs; the REIT video's tax details are Canadian, which its description says |
| News | Fortune on dual-class shares (share-classes-and-voting); Bloomberg on triple witching in June 2024 (triple-witching-and-rebalancing) and on 22 February 2024, when the Nikkei 225 passed its 1989 record (vienna-1873-and-japan-1989) |
| Not linked | Nareit's REIT basics, because its description promotes REITs as an "excellent portfolio diversifier"; the SEC's videos on tick sizes and proxy voting, which explain US rule proposals while the lessons cover EU and Austrian rules; a Nobel interview with Richard Thaler, which is about nudges rather than mental accounting. No official video on Austrian taxes on shares and funds was found, so the six tax lessons stay without one |
| Total | 146 videos; 157 of 196 lessons suggest one. All passed scripts/check-videos.js (exists, embeddable, title and channel match) |

## Seven more lessons suggest a video (2026-12-17)

| Topic | Decision |
|---|---|
| Links | The St. Louis Fed's "GDP Explained" (2:40) in economic-data-and-news; Morningstar's Christine Benz on rebalancing (10:44, November 2026; its examples refer to US accounts, which the description says) in rebalancing; Yale psychologist Laurie Santos on mental accounting (Wireless Philosophy, 3:36) in mental-accounting-home-bias-halo; the Financial Times reporter Dan McCrum on the Wirecard case (8:20) in red-flags-and-adjusted-figures |
| News | CNBC on US trading halts, circuit breakers and limit-down rules in March 2020 (circuit-breakers-and-halts); CNBC on the January 2021 meme-stock frenzy (company-size-penny-meme); the Wall Street Journal on WeWork's road to a Chapter 11 filing (delisting-and-insolvency) |
| Not linked | The securities lending association's explainer, which presents lending from the industry's side while the lesson is about the risks to you; Morningstar's video on sequence risk, which cannot be embedded; a spin-off explainer that promises "massive new shareholder wealth", while the lesson explains that your total value does not change on the day; TradingView's multi-timeframe tutorial, which is about a platform feature; news clips on IPO lock-ups, a topic the life-after-ipo lesson does not cover; an EU video on a European deposit insurance scheme that was proposed but never adopted |
| Total | 153 videos; 164 of 196 lessons suggest one |

## Pictures readable on phones (2026-12-01)

| Topic | Decision |
|---|---|
| Problem | Lesson pictures are drawn 760 px wide; on a phone they shrink to about 45%, so their text is 5–6 px |
| Solution | src/components/FigureZoom.astro (lesson pages and How Stocks Are Made): when a picture inside .prose is shown below 85% of its drawn width, an "Enlarge picture" button appears under it. The button, or a tap on the picture, opens a full-screen dialog with the picture at least at its drawn width, scrollable sideways and pinch-zoomable; Escape, the close button or a tap beside the picture closes it and focus returns to the button. On desktop the button stays hidden. Nothing is stored |
| Text | Keys fig.enlarge, fig.close, fig.hint, fig.dialog in all languages |
| Animations (2026-12-06) | The 11 lesson animations get the same button, placed in their caption. The dialog shows a copy of the inline SVG at its drawn width (viewBox) and plays it once from the start by adding .anim-armed; a play button (anim.play) runs it again. With "reduce motion" the copy shows the final frame and the play button is hidden. The copy is removed when the dialog closes. On a phone the hint takes its own row so play and close fit side by side |

## Nasdaq 23/5 trading started (2026-12-06)

| Topic | Decision |
|---|---|
| Source | Nasdaq Trader Equity Trader Alert #2026-77 (4 December 2026): the Nasdaq Stock Market moves to 23/5 trading on Sunday 6 December 2026, trading from 9 p.m. Sunday to 8 p.m. Friday with a one-hour pause from 8 to 9 p.m. daily |
| Updated | overnight-trading lesson (summary, intro, section "What changed in the US", note, takeaway, source, lastReviewed), history event nasdaq-23-5 (no longer planned, now in the timeline), glossary entry overnight-trading and quiz questions E-036, E-037 and E-042, all in five languages. Trading Times models only NYSE sessions, so nothing changed there |
| Not claimed | Which shares trade overnight and which order types brokers offer at night: the lesson tells readers to check the exchange and their broker |
| Confirmed | On 7 December 2026, Nasdaq's 23/5 hub (nasdaq.com/23-5-trading, now the source link instead of the old hub address) states that the transition "occurred on Sunday, December 6, 2026" and calls the 8–9 p.m. pause industry-wide. A paid third-party "news commentary" release hosted on nasdaq.com was not used as a source |


## Singapore's 2027 trading holidays (2026-12-10)

| Topic | Decision |
|---|---|
| Sources | SGX's trading page (now at sgx.com/stock-exchange/trading) says SGX follows the Ministry of Manpower's holiday calendar and lists the 2027 half days: 5 February (eve of Chinese New Year), 24 and 31 December. The MOM public-holidays page lists 2027, and is added as a source link |
| Added | Ten 2027 entries: New Year's Day, Hari Raya Puasa (10 March), Good Friday, Hari Raya Haji (17 May), Vesak Day (20 May), National Day (9 August), Deepavali (28 October) and the three half days (trading to 12:00, trade at close to 12:16) |
| Not added | Holidays on a weekend (Chinese New Year 6–7 February, Labour Day 1 May, Christmas 25 December). Monday 8 February, which MOM lists for people whose rest day is Sunday, is not marked closed, the same rule as for 2026; the note tells readers to check SGX |
| Translations | The SGX note in all four languages; new holiday names Hari Raya Puasa, Vesak Day and Deepavali |
| Still missing | China (the exchanges' 2027 notice came on 22 December last year) and NSE (only 2026 offered on 10 December) |

## "Stone and sign" palette (2026-12-27)

| Topic | Decision |
|---|---|
| Why | The owner wanted a new palette. Rejected first: two refined blues ("nah") and three themed palettes ("looks too much like AI"). The owner then sent three photos of the New York Stock Exchange and Wall Street, and named Oatly and Apple as reference sites |
| Colours | Sampled from the photos: page white, stone panels #EDEBE8 and borders #D9D6D1 (the limestone), sign black #181A1B for text, header, footer and page heads (the street signs), muted #5E5E5B, the flag's deep red #AC070A, sky #63AEF6 for decorative accents and a deeper sky #1F5C9E for links. Dark mode: page #0E0F18, panels and bands #181A1B, text #F2F1EE, red #C4161C, links #8FB4DB |
| Rule | As on the reference sites, the page is mostly white and black and colour is used sparingly. Red still marks only the one "click" moment (main button, the line under the header, progress); never losses. Sky is 2.4:1 on white, so never text on white |
| Bands | The blue bands are now black with white text. Their edges were hard at first; since 2026-12-29 they are soft again, at the owner's request ("do a soft smooth change"): an eased fade of 20rem (11rem on phones and for stone sections; first 12rem, then "even softer"). Content reaches only into its ends, where the colour has hardly changed, so the sections stay close together and text stays readable |
| Pictures | All lesson pictures, animations and chart images rebuilt in the same colours, in all five languages (C in build-lesson-images.mjs and build-animations.mjs; COLORS in lib/chart/svg.ts). Mapping, chosen to keep the old contrast: dark blue → sign black, blue → #1F6AB8, slate → dark bronze #64544A, light blue → light limestone #D6CEC7, pale blue → stone, grey text → #575754 (4.7:1 on light limestone), red → #AC070A. Colours that carry meaning stay: up/down candles, the balance-sheet categories, the order book's buyers and sellers, trading-time states, the --series-* chart palette |
| Also | Logo (sign black or white, red dot), favicon, app icons, social images, browser theme colour, world map regions (sky, deep sky, limestone, bronze), Chart Lab neutrals, print styles |
| Contrast | Light / dark: text on page 17.5 / 16.9, muted on page 6.5 / 7.9, muted on stone 5.5 / 6.4, links 6.8 / 8.8, white on the main button 7.5 / 6.0, red text 7.5 / 5.6; on a black band: white 17.5, muted 8.5 / 7.3, links 13.3 / 8.1 |

## Interactive home page (2026-12-29)

| Topic | Decision |
|---|---|
| Why | The owner asked for a more interactive design with Apple as inspiration, and after seeing the prototype asked for its two main parts on the real home page |
| Price ladder (hero) | Replaces the decorative candle chart. The visitor raises a buy offer from €38; at €41 it meets the cheapest seller and the trade becomes the last price. Same made-up numbers as the lesson picture price-is-an-agreement. Offering €42 still trades at €41, because a seller was already asking that. After the trade it links to "Why share prices exist and move" |
| Ways to use it | Drag the "You" handle, arrow keys (role="slider") or two buttons; every change is announced. Only the handle blocks scrolling, so phones can scroll past. Buyers and sellers are icons, because the words did not fit in every language |
| Red | Only at the trade: white on red for the price, the matched seller and the ring around "You" (red text on black would be 2.3:1) |
| Scroll story | "From an idea to a line in your account": a fixed picture and steps 1, 5, 6 and 7 of How Stocks Are Made, whose titles and summaries it reuses, so texts, sources and translations live in one place. It comes after "Try it", so returning learners still get their dashboard right under the hero |
| Kept | The title, the buttons and the counts (now a plain line instead of floating chips) |
| Removed (2026-12-29) | The "Markets right now" strip under the hero, at the owner's request. The dashboard further down still shows which markets are open |

## China's and India's 2027 trading holidays (2026-12-29)

| Topic | Decision |
|---|---|
| China | 18 closed weekdays from the Shanghai exchange's 2027 notice (published 23 December 2026), checked day by day against the Shenzhen exchange's trading calendar: identical |
| India | Ten weekday holidays from NSE circular 173/2026 (NSE/CMTR/78111, 22 December 2026). NSE's holiday page still showed 2026 only, so the circular is linked as an extra source |
| Diwali | 29 October 2027 is a holiday with a special Muhurat session whose times follow by circular; the note says so, and no session is shown until the times are known |
| NSE's address | NSE moved from nseindia.com to nseindia.in (the old address redirects there); all links updated |
| Complete | Every exchange on Trading Times now has its 2027 holidays |

## New-year tax check (2026-12-31)

| Topic | Decision |
|---|---|
| Italy | The transaction tax doubles again from 1 January 2027: 0.8%, or 0.4% on regulated markets (Article 1(68) of the 2027 budget law, passed by the Senate on 29 December 2026). Read in the parliament's dossier of 23 December on the text that was passed unchanged, which also confirms that the rate is still halved on exchanges. Country page, quizzes IT-005/006 and all translations |
| Japan | Correction to the check of 22 November, which called the NISA for under-18s only planned: the law was already passed (fiscal 2026 tax reform). The National Tax Agency confirms that the minimum age is gone from January 2027; the limits (¥600,000 a year, ¥6 million in total, tsumitate part only) are from the JSDA guideline of 17 June 2026. Country page, quiz JP-008, account-types lesson |
| Spain | No change: the savings scale of 9.5%–15% (state and regional) is in the law without an end date (Ley 35/2006, Articles 66 and 76, consolidated text); "2025" became "since 2025" |
| Korea | No change found to the transaction tax: the National Assembly Budget Office's summary of the laws passed on 2 December 2026 does not mention it |
| France | Text left as is. The 2027 budget and social security laws were passed on 18 December and the Constitutional Council ruled on both on 30 December (2026-919 DC, 2026-918 DC); neither decision mentions the flat tax on investment income or the share tax. The final text could not be read on an official site yet |

## Interactive lesson page (2027-01-01)

| Topic | Decision |
|---|---|
| Why | The second half of the design prototype the owner approved, for all 196 lessons in every language |
| Chapter bar | Replaces the "On this page" list beside the text (desktop) and above it (phones). One segment per chapter under the header: it fills while the chapter is read, the current one opens to show its full name, a click jumps there. It stays in view, so the lesson no longer needs a second column |
| Text | One centred column of 48rem, larger title, pictures up to 8rem wider than the text on large screens |
| Next lesson | One large black panel with the title and summary; the red circle is the page's one red call to action. The previous lesson is a plain link below it |
| Kept | "In 30 seconds", "Check yourself" (already five questions per lesson), notes, videos, sources, print view, the red reading line |

## Own icons instead of emojis (2027-01-01)

| Topic | Decision |
|---|---|
| Why | Emojis look different on every device and generic next to the site's own line icons |
| Changed | Every emoji in the interface (23 tools, 9 quiz badges, headings, hints, streaks) is now an icon from our own set; 14 new ones were drawn for it. Icon.tsx renders the set in React islands. Tool icons sit on limestone tiles |
| Also | Page titles match the larger lesson titles; the glossary's filter bar starts below the page head's fade; "(earned)" on badges is now translated for screen readers; the IFRS 18 note no longer says "coming in 2027" |

## Open items

- January 2027: confirm in the published French budget and social security laws that the 31.4% levy and the 0.4% share tax are unchanged (see "New-year tax check").
- October 2027: times of NSE's Muhurat session on 29 October (by circular).
- Owner to check domains, handles and trademarks (brief §0.1).
- Russian: translate the glossary (551 terms) to content/i18n/ru/glossary.json, review the existing Russian files, then register `ru` in src/i18n/dictionaries.ts.
- When English text changes, update the four translations (README, "UI text and translations").
- Trading Times: from November 2027, add the 2028 holidays (in 2026, NSE's circular and the SSE/SZSE notice came on 22 and 23 December).
- World Markets: refresh content/world/market-size.json when the World Bank publishes 2026 figures; re-check country tax pages yearly (lastReviewed 2026-10-16); consider MSCI classification if a readable official source is found.
