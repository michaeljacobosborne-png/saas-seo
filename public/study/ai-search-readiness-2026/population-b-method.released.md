# Population B (B2B SaaS) — sampling method (released copy)

> **This is the released copy, with company names removed.** The original record, prepared on 2026-11-09, names every company it discusses. Nothing in this study names a site, so every company name, host name and company-specific detail has been taken out and replaced with a plain description in square brackets, and the four excluded companies and the eight flagged rows are described, not named or ranked. No number, rule, date, source or reason has been changed. The only additions are marked **[Release note: …]**. The SHA-256 of the unredacted original is `4993de32db6b59238f20515e578c7e15ba5861649bda9acf2e7931227ea19401`; the SHA-256 of this released copy is shown on the data page.

Companion file: `byline-study-population-b-saas.csv` (names every company; not released)
Prepared: 2026-11-09

## 1. The source list

**Name:** G2's 2026 Best Software Awards — *Best Global Software Companies* (Top 100 companies)
**URL:** https://www.g2.com/best-software-companies/top-companies
(canonical URL G2 serves for https://www.g2.com/best-software-companies)
**Publisher's announcement of the same list:** https://company.g2.com/news/g2s-2026-best-software-awards (published 18 February 2026)
**Capture date:** 2026-11-09
**Order used:** strictly the published rank order, ranks 1 → 50.

### Reproduction rule (this is the whole method)

1. Open https://www.g2.com/best-software-companies/top-companies .
2. Take the companies in the order G2 prints them, starting at rank 1.
3. Walk down to rank 50. Do not skip, reorder, or substitute.
4. Drop a company only for one of the four logged reasons in §5, and log it.
5. For each retained company, record the marketing homepage a visitor lands on.

Anyone with a browser can redo steps 1–5 and get the same 46 rows. **[Release note: four companies were dropped under reason 4. In this released copy they are described, not named or ranked; the original record names them and their ranks.]**

## 2. Why this list

- **Public, no login.** The ranked list and every rank number render for anyone; no account, paywall or trial.
- **Ranked, with a fixed order.** It is a numbered 1–100 leaderboard, not an unordered directory and not a search result set. The rank is a published datum we can carry into the CSV (`source_list_rank`), which is what makes the population auditable rather than curated.
- **Annual snapshot, citable with a capture date.** It is an award edition dated 18 February 2026, and G2 keeps prior editions at stable archive URLs (`/best-software-companies/2024/top-companies`, `/2023/…`, back to 2019). So the 2026 edition is a frozen, citable artefact rather than a live feed that reshuffles under the citation.
- **B2B software, not mixed consumer.** The universe is G2's vendor directory, which is a B2B software review marketplace. Eligibility is explicitly review-based: a company needs at least 10 verified reviews in the prior calendar year. Consumer apps are largely absent by construction — the handful of mixed-audience names that do appear are flagged row by row in the CSV.
- **Mechanically extractable in list order**, which matters for a study that has to be re-run: the rank number, company name and G2 category all sit in the page in document order.

### Alternatives considered

**Forbes Cloud 100 (2025 edition) — https://www.forbes.com/lists/cloud100/**
Checked 2026-11-09; the page loads publicly and is ranked 1–100, so it passes the access and order tests. Rejected because:
- Its universe is *private, venture-backed* cloud companies only. Every public B2B SaaS company is structurally excluded, which makes it a sample of late-stage VC portfolios rather than of B2B SaaS.
- The 2025 edition is topped by AI model labs and includes AI infrastructure companies, so "cloud" is doing a lot of work that "B2B SaaS" would not.
- Its rank table is rendered client-side, so transcription is browser-only and harder to re-verify than G2's.
- Weighting is partly judgement-based (market leadership 35%, estimated valuation 30%, operating metrics 20%, people and culture 15%), compiled with a venture firm whose portfolio overlaps the list.

**G2's 2026 Best Software *Products* Top 100 — same awards programme**
Rejected because it ranks products, not companies: one vendor appears several times (a few very large vendors take dozens of placements across G2's 46 lists), so taking it in order would force heavy de-duplication and would mean the population was shaped by our de-dup choices rather than by the publisher's order.

**G2's regional and segment variants (`/emea`, `/india`, `/enterprise`, `/fastest-growing`, `/highest-satisfaction`)**
Rejected: they fragment the same universe into sub-populations, and picking one would import a geography or momentum bias on top of the ranking bias.

Revenue-ranked SaaS databases of the Latka / SaaS-1000 type were set aside without hands-on evaluation. They would have given a smaller-company population (better size-comparability with agencies), but they are continuously-updated databases rather than dated annual editions, so a stranger reading the published study later could not reconstruct the same snapshot. This is a real road not taken and is noted as such rather than as a tested rejection.

## 3. Known biases of this list — read before comparing

1. **Large-company skew, severe.** These are the most-reviewed software vendors on the largest B2B review marketplace. The population contains multiple multi-billion-dollar public companies. The smallest names here are still well-funded scale-ups. **There is no small company in Population B.** If Population A is marketing agencies of 5–50 people, the two populations are not matched on size, budget, or in-house engineering capacity, and any difference in GEO/AEO readiness is confounded by that.
2. **Review-marketing bias.** Placement requires ≥10 verified reviews in the prior year and is scored on satisfaction plus market presence. That rewards companies that run funded review-generation programmes — i.e. companies with mature marketing operations. A population selected on "has a serious marketing team" is precisely the population most likely to have already done SEO/AEO work. This biases *against* finding that SaaS companies are unprepared.
3. **Churn, so the snapshot is load-bearing.** G2 reports 34 of the 2026 top 100 companies are newcomers (34% year-over-year turnover), with individual moves of +50 to +71 places. The capture date is not a formality: the 2027 edition will be a materially different population.
4. **Category skew.** HR/payroll/workforce companies and work-management companies dominate. Developer tools, data infrastructure and vertical SaaS are thin. G2's category label is also the label of one *product*, not of the company (a company that sells much more can carry a narrow label), so `category` should be treated as a coarse tag, not a taxonomy.
5. **Anglophone and US-centric**, with the usual G2 tilt toward companies that market to US buyers.
6. **One self-confounding row.** One retained company sells SEO and AI-visibility tooling. Its own homepage's SEO/AEO readiness is not independent of the thing being measured.
7. **Our vantage point is not a US visitor's.** The verification browser geolocated to Israel, so several homepages geo-redirected to regional paths. The CSV records the **global root URL** as `homepage_url` and logs the observed redirect in `notes`. Whoever runs the audit must fix a single geography, or these rows will be audited on localised pages that differ from one another in markup and content.

## 4. Counts

| | |
|---|---|
| Source-list ranks examined | 50 (ranks 1–50) |
| Qualified and verified | **46** |
| Excluded, with reason logged | 4 |
| Padded / unverified rows | 0 |

**Why the population stops at rank 50 and not 100.** G2 serves the full 100-company list as a single page, but it is behind bot protection for automated clients: the list page returns HTTP 403 to the browser pane, and the server-rendered text available to a fetching client is cut off part-way down the page (ranks 1–54 were readable; ranks 55–100 were not retrievable from the primary source in this environment). Rather than transcribe ranks 55–100 from a second-hand reprint of the list — which would weaken provenance and risk transcription errors — the population was cut at a clean **rank 50**, taken wholly from the primary source. Ranks 51–100 were therefore **not examined**; this is a scope limit, not an exclusion. Anyone extending the population should continue from rank 51 in the same order.

Every one of the 46 retained homepages was loaded in a real browser on 2026-11-09 and its landing URL and page title recorded. No row is in the CSV on the strength of a guessed URL.

## 5. Exclusions — every one, with its reason

Permitted exclusion criteria: (1) domain does not resolve; (2) marketing homepage returns 404 or 5xx; (3) duplicate of a company already listed; (4) not actually B2B SaaS on inspection.

| G2 rank | Company | Criterion | Reason |
|---|---|---|---|
| [removed] | [excluded company 1] | 4 | Diversified consumer internet conglomerate, not a B2B SaaS company. A visitor to its main domain lands on a consumer search page, not a B2B SaaS marketing homepage; its B2B SaaS product is on a different host. Not audit-comparable as "a SaaS company's marketing homepage". |
| [removed] | [excluded company 2] | 4 | Diversified technology conglomerate; its main domain is a mixed consumer-and-business storefront, and the majority of the company is not subscription business software. |
| [removed] | [excluded company 3] | 4 | Payments network / financial services, not business software sold by subscription. |
| [removed] | [excluded company 4] | 4 | Freelance labour marketplace. It sells access to a two-sided market, not software. |

No company was excluded under criteria 1, 2 or 3: every domain resolved, no homepage returned 404 or 5xx, and there were no duplicates in ranks 1–50.

**Two judgement calls a replicator should know about.**
- The four exclusions above are all criterion-4 calls, and criterion 4 is the only one that is not purely mechanical. The operational test applied was: *is the company's primary business selling subscription software to businesses?* Conglomerates, payment networks and marketplaces fail it. If you prefer a stricter "take G2 at its word" variant, re-including all four gives a 50-row population; nothing else in the method changes.
- Four retained rows are borderline in the other direction and are flagged in the CSV rather than dropped: two mixed consumer/business companies, one prosumer-to-enterprise company and one with a consumer product alongside API/enterprise. Four more are flagged as not-pure-SaaS: software plus outsourcing services, SaaS plus IoT hardware, substantial installed software, and software alongside databases and hardware. Dropping all eight flagged rows gives a 38-row conservative core; the `notes` column makes that filter a one-liner.

**One non-exclusion worth recording.** One retained company returned **HTTP 403 with a "technical difficulties" title** to our automated browser on 2026-11-09. This is bot protection, not a broken site: it is neither a 404 nor a 5xx, so criterion 2 does not apply and the row is retained. The same protection blocks G2's own list page. Any automated audit of Population B will hit this on that company and probably on others, and the study should say how blocked fetches are handled before it reports a score for them.

## 6. Field definitions

- `rank` — position in Population B, 1–46, preserving source-list order.
- `company_name` — G2's name for the company, normalised where G2 appends a legal suffix (noted in `notes`).
- `homepage_url` — the marketing homepage to be audited: the global root a visitor lands on. Where our vantage point was geo-redirected, the global root is recorded here and the redirect is recorded in `notes`.
- `category` — G2's category label for the entry, verbatim, except one row where G2's card rendered no label and the value is our description.
- `source_list_rank` — rank in the G2 2026 Best Global Software Companies list.
- `verified_date` — date the homepage was loaded and its landing URL and title recorded (all rows: 2026-11-09).
- `notes` — load result, redirect behaviour, host quirks, and B2B-SaaS-purity flags.

## 7. Verification procedure actually used

Each homepage was opened in a real browser (Chromium browser pane) on 2026-11-09, and the resulting landing URL, page title and any non-200 status were recorded. Where an HTTP fetch of the same URL was also made, it agreed with the browser result. Two environment facts are worth recording for anyone re-running this:
- Automated HTTP fetches of these domains were rate-limited and de-duplicated (one fetch per URL per hour, and concurrent fetches timed out), which is why browser navigation, not a fetch loop, is the system of record here.
- G2's list page itself returns 403 to an automated browser, so the list was transcribed from the server-rendered text of a fetched copy of the page and cross-checked against G2's own announcement (which independently confirms the top five ranks and several of the largest rank moves).
