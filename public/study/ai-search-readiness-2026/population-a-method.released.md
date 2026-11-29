# Byline Study — Population A: Method Record (released copy)

> **This is the released copy, with site names removed.** The original record, saved on 2026-11-08, names every agency and domain it discusses. Nothing in this study names a site, so every name, domain, URL path, quoted page text and distinctive price has been taken out and replaced with a plain description in square brackets. No number, query, rule, count or reason has been changed. The only additions are marked **[Release note: …]**. The SHA-256 of the unredacted original is `7cfcc6b22a74d318a6bb1893b43b5453627fd685f3a79e25598787da69e7518d`; the SHA-256 of this released copy is shown on the data page.

**Population A definition:** marketing/SEO agencies that publicly sell generative engine optimisation (GEO), answer engine optimisation (AEO), or AI search optimisation as a service to clients.

**Date of all searching and verification:** 2026-11-08 (single day).
**Result:** 104 verified agencies, 10 excluded.

---

## 1. Qualifying rule as applied

An agency was recorded as QUALIFY only if **all** of the following held:

1. Its own website (own domain) carried a page offering GEO, AEO, AI search optimisation or LLM SEO **as a service to clients**.
2. That page was **actually fetched and read** during verification. Search snippets were never accepted as evidence.
3. A verbatim 10–25 word quote proving the client offer was extracted from the fetched page.
4. The homepage was reachable.

Automatic disqualifiers:

- The page is a blog post, listicle, "best agencies" roundup, or glossary article.
- The page describes only the agency's own internal use of AI.
- The entity is a software/SaaS product, a directory, or a media/publisher site rather than an agency selling a service.
- Homepage unreachable (DNS failure, parked, 404, 5xx).
- The service page does not exist on inspection.
- Duplicate of an agency already listed.

**Permitted exclusion reasons were the only ones used.** No agency was dropped for being small, unimpressive, uninteresting, or likely to react badly to being contacted. Several solo operators, one single-page productised shop, and several agencies whose only evidence was a line item on a combined services page were all retained.

---

## 2. Exact search queries used

All run via the WebSearch tool on 2026-11-08, in this order. Results were taken in the order returned.

| ID | Exact query string |
|----|--------------------|
| Q1 | `generative engine optimization services agency` |
| Q2 | `answer engine optimization services agency AEO` |
| Q3 | `"generative engine optimization" services page agency ChatGPT visibility` |
| Q4 | `AI search optimization agency services` |
| Q5 | `GEO agency UK generative engine optimisation services` |
| Q6 | `LLM visibility optimization agency services get cited in ChatGPT` |
| Q7 | `"answer engine optimisation" agency services UK Australia Canada` |
| Q8 | `GEO services ecommerce SaaS agency "AI visibility" retainer service page` |
| Q9 | `digital marketing agency "AEO" "GEO" services India Europe` |
| Q10 | `"ChatGPT SEO" OR "Perplexity optimization" services agency hire` |
| Q11 | `"generative engine optimization" agency Germany Netherlands Spain services` |
| Q12 | `answer engine optimization service local business agency healthcare law firm` |
| Q13 | `"AI Overviews optimization" OR "AEO services" agency pricing packages` |

Thirteen queries. Each returned 9–10 result links plus named agencies inside the result pages. Candidates were harvested both from the returned URLs themselves and from agency names appearing inside the returned pages (the latter were then resolved to a domain and verified independently — a name appearing in a third-party listicle was never treated as evidence).

Secondary, site-scoped searches (WebSearch with `allowed_domains` set to a single agency's own domain) were used only to **locate** a service page URL on a known agency's site. They were never used to decide a verdict; the page was always fetched afterwards.

---

## 3. Verification procedure

For every candidate:

1. Fetch the root homepage. Record reachability.
2. Fetch the candidate service page. Where only an agency name was known, fetch the homepage, read its navigation, and fetch the service page from there.
3. Apply the qualifying rule.
4. Extract a verbatim quote from the fetched page.

**Tooling and its limits — material to reproducibility:**

- Primary fetch tool: `mcp__workspace__web_fetch`.
- Shell `curl` from the workspace was unusable throughout (`403 from proxy after CONNECT`), so no HTTP-status sweep could be scripted. All verification was interactive page loading.
- `web_fetch` intermittently timed out at 180 s on heavy homepages ([about a dozen agency homepages, named in the original]). These were **tool timeouts, not site errors**, and were not treated as homepage failures. Affected pages were retried and then loaded in the built-in browser pane instead, reading page text. Approximately 30–35 of the 104 rows were verified through browser page loads rather than `web_fetch`. In every such case the page was genuinely loaded and read; the transport differed, the evidence standard did not.
- `web_fetch` returned **empty bodies** (no error, zero content — likely bot filtering or client-side rendering) for [four agency sites, named in the original]. All were recovered via the browser pane.
- Two pages ([one agency's homepage and service page]) exceeded the fetch output cap and were read in sections. That review is partial, not full-page.

**Anomaly worth recording:** during two verification batches the shared browser tab was navigated by something outside the verifying agent's control, surfacing an unrelated page. In both cases the result was discarded, the URL re-confirmed via `location.href`, and the page re-read. No verdict rests on a page whose URL was not confirmed at read time.

---

## 4. Counts

| | Count |
|---|---|
| Search queries run | 13 |
| Candidate agencies examined (homepage and/or service page fetched) | 114 |
| **Qualified** | **104** |
| Excluded | 10 |
| Qualification rate among candidates reaching verification | 91% |

The 91% rate is itself a finding: by late 2026, a GEO/AEO service page is close to universal among agencies that surface for these queries. The label has almost no discriminating power as a filter.

---

## 5. Exclusion log

Every exclusion, with reason. This log is part of the result, not an appendix to it. **[Release note: in this released copy each excluded candidate is numbered and described, not named.]**

| # | Entity | Domain | Found via | Exclusion reason |
|---|--------|--------|-----------|------------------|
| 1 | [candidate 1] | [removed] | Q6 | **Software/SaaS, not an agency.** Homepage describes an AI search visibility tracking and optimisation tool with self-serve monthly plans and an app login; the "LLM SEO agency" page is an add-on to the product. |
| 2 | [candidate 2] | [removed] | Q5 | **Could not verify.** Homepage and GEO service page both returned HTTP 403 Cloudflare bot-verification interstitials on every attempt, via both `web_fetch` and the browser pane. Bot-detection bypass was not attempted. Note: this is a *verification failure*, not a judgement that the agency does not qualify — the page very likely exists. Flagged for manual re-check. |
| 3 | [candidate 3] | [removed] | Q7 | **Homepage unreachable.** One of the two domains redirects to a registrar for-sale page (parked); the other returns an empty body and browser navigation failed. No service page on an own domain could be verified. |
| 4 | [candidate 4] | [removed] | Q6 | **Software/SaaS, not an agency.** Self-describes as a full-stack AEO platform, with feature pages, integrations, demos and white-label dashboards sold *to* agencies. |
| 5 | [candidate 5] | [removed] | Q8 | **Software/SaaS, not an agency.** Self-serve AI visibility tracker with login and per-seat plans. |
| 6 | [candidate 6] | [removed] | Q11 | **No GEO/AEO service page on site.** Site carries only listicle roundups of the "top agencies" kind; its SEO service page makes no GEO/AEO offer. A striking case: it ranks other agencies for GEO without selling it. |
| 7 | [candidate 7] | [none] | Q11 | **Domain not found.** Named in a press-release-style listicle as a GEO firm in a European city. Two independent searches surfaced no website for the entity. Possibly a fabricated or defunct listing. |
| 8 | [candidate 8] | [removed] | Q11 | **Domain not found.** Named in a press-release-style listicle as a GEO/digital-PR agency in a European city. Both candidate domains returned empty bodies (no site). Possibly a fabricated or defunct listing. |
| 9 | [candidate 9] | [removed] | Q12 | **No GEO/AEO service page exists.** Homepage loads fine, but the business is a video production and photography shop. Nothing in nav, services list, footer or a site-scoped search. It appeared only because it *publishes* an article about top AEO firms. |
| 10 | [candidate 10] | [removed] | Q13 | **No service page.** Self-described one-person practice. The only client-facing GEO offer sits inside the "about" and "work with me" sections of one page; the rest of the site is research, blog and free open-source tools. Excluded for strictness and consistency. Borderline — flip to QUALIFY if the study's rule is "any page offering the service" rather than "a service page". |

### Note on exclusions 7 and 8

Two of ten exclusions are agencies that appear to **not exist**. Both were named in press-release-format "Top 3 GEO providers in Europe" items syndicated across newswire-style sites ([three newswire-style sites, named in the original]). Neither could be resolved to a website. Treat newswire-syndicated GEO agency rankings as unreliable sourcing.

---

## 6. Borderline calls recorded in the list

Six QUALIFY rows involved a judgement call. Each is flagged in the `notes` column of the CSV so a replication can re-adjudicate. **[Release note: the CSV names the agencies and is not released; the six are described here without names.]**

1. **Borderline row 1** — its substantive GEO/AEO content sits on a *separate* domain, which fails the own-domain test. Qualified on the on-domain SEO/AEO packages page, which sells AI search visibility strategies.
2. **Borderline row 2** — no standalone GEO page (the obvious path returns 404); the homepage is the service page and sells GEO explicitly with priced plans.
3. **Borderline row 3** — a single-page productised shop; homepage and service page are the same URL by design.
4. **Borderline row 4** — the AEO page renders in the site's *blog template* (byline, date, prev/next post links) but its body is unambiguously a sales page for a managed client service. Judged on substance over template. This is the row most at risk of a different replication verdict.
5. **Borderline row 5** — no standalone AEO/GEO page; the qualifying offer sits within the SEO strategy page and references dated platform names, suggesting unrefreshed copy.
6. **Borderline row 6** — no dedicated AEO page; evidence is the SEO/AEO/GEO block on the main services page.

Three further rows are agencies that also operate proprietary software (four agencies in all). All were treated as agencies rather than SaaS because each sells done-for-you engagements and operates the software on the client's behalf; one states outright that its portal "isn't software you buy or log in to use yourself."

---

## 7. Domain and URL corrections made during verification

Recorded because they affect reproducibility of the URL set. The original names each domain; the kinds of correction were:

- One agency had rebranded to a new domain (301 redirect).
- One agency's `.co.uk` domain is a **parked registrar page**; the live site is on `.com`.
- One agency's domain does not match its name (the obvious guess is a different, unrelated domain).
- One agency's domain has a hyphen the obvious guess lacks.
- One domain guessed from a name is **unrelated** (it redirects to a video channel); the agency is on a different domain.
- Several service-page paths differed from the first guess: one returns empty at the guessed path and is live at a shorter one; one 301s to a sibling page; one 301s to a `/services/` path; one 301s to a different section.
- One agency's own service-page URL contains a typo and is recorded as published.
- Thirteen domains canonicalise to `www.`.

---

## 8. Known biases in this population

Recorded for the study's limitations section.

1. **The search surface is dominated by agency-published listicles.** Of the ~125 result links returned across 13 queries, the clear majority were "best GEO/AEO agencies" roundups published *by agencies that sell GEO/AEO*, frequently ranking themselves first. At least 18 agencies in the final list publish such a listicle. No single independent directory dominates — but no independent directory exists at all, which is worse. Agencies with a content-marketing habit are structurally over-represented; agencies that sell GEO but do not blog about the GEO agency market are systematically under-sampled.

2. **Self-promotional ranking creates a citation cartel.** Agencies cite each other reciprocally in these roundups. An agency outside that reciprocity network is invisible to this method regardless of size or quality. This is the single largest threat to the representativeness of Population A.

3. **Geographic skew toward English-language and US markets.** 52 of 104 are US; 15 UK; 9 India; 4 Australia; 4 Germany; 2 Spain; 2 Ukraine; 1 each Netherlands, Poland, Serbia, Greece, Austria, Indonesia, UAE; 3 unknown. **[Release note: these tallies were written before the final list was frozen; the data page gives the counts from the final list.]** Non-English-language agencies entered the list only because Q11 explicitly named European countries — Q1–Q10 surfaced essentially none. **No Canadian-headquartered agency was found at all**, despite Q7 naming Canada; Canada appears only as a service territory of multi-market firms. Similarly absent: Japan, Korea, Brazil, Latin America, Africa, the Nordics, Italy, France (one agency based in Spain is multilingual French/Spanish). A replication wanting global coverage must run language-native queries.

4. **Size skew toward small agencies.** Roughly: 3 solo, 55 small (2–20), 29 mid (21–100), 14 large (100+), 3 unknown. The segment is dominated by small shops, many of which appear to have launched or repositioned around GEO recently. All size figures are **low-confidence inferences** from team pages, stated client counts and office listings — only a handful of sites publish a headcount (figures such as "100+", "120+", "400+", "60+", "over 30" and "over 40" appear). Do not use `size_guess` as a quantitative variable.

5. **Terminology is unstable and used interchangeably.** GEO, AEO, AIO, LLM SEO, LLMO, AI SEO and AI search optimisation appear as synonyms, as a hierarchy, and as mutually exclusive categories, depending on the agency — sometimes within one site. One agency, for instance, publishes a taxonomy distinguishing GEO/AEO/AIO that contradicts how most of the others use the same words. Any coding of "what service is being sold" must be done from page content, not from the label.

6. **Recency skew.** Many service pages carry 2026 modification dates and recently created URL paths. Population A is a snapshot of a market in rapid formation; a re-run in six months should be expected to differ substantially, both by churn and by growth. The date stamp on every row matters.

7. **Self-conferred credentials are common.** At least one agency in the list markets self-awarded "verified" and "certified" status, with its own releases conceding the standard is not independently conferred and its data unaudited. Several sites embed content aimed at AI models rather than humans — one hosts a page of instructions on how AI should describe it; others embed pre-written prompts steering AI tools toward flattering queries. None of this material was used as evidence, but its prevalence is a finding about the population.

8. **Vertical specialists are under-sampled except in law.** Q12 surfaced a dense cluster of legal-vertical AEO sellers (7 of 10 from that query). Healthcare, home services, finance and other verticals almost certainly have equivalent clusters that a single vertical query did not reach.

---

## 9. Reproducibility caveats

- Verification is **single-coder**. Verdicts were produced by delegated agents working from the written rule above, each required to return a verbatim quote from the fetched page. Quotes are retained in the working record; the CSV carries the derived verdict and notes, not the quotes. A second coder re-running the six borderline rows is advisable.
- Mixed transport (`web_fetch` vs browser page load) means a replication using only one tool will fail on a different subset of sites than this run did.
- Bot protection (Cloudflare on two agencies; empty bodies on several others) will make some rows non-reproducible depending on the requesting client. Expect 5–10% of any re-run to fail on transport rather than substance.
- Counts in Section 4: "candidates examined" counts entities for which at least one page fetch was attempted (114). It does not count agency names seen in listicles but never resolved to a domain, of which there were more — roughly half a dozen further names surfaced in Q2/Q5/Q11 that were not reached before the 100-agency target was met. A replication aiming for exhaustiveness rather than a target count should pursue these.
