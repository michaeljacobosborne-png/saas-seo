# Study selection rule

Written 2026-11-08, **before any site was run**. This is the pre-registration.
It is published with the study. Nothing in it changes after the first audit.

If this rule turns out to be wrong, the honest move is to say so in the
published piece and state what changed, not to quietly amend this file.

---

## The question

The industry has said this about itself already. RSW/US, "The State of Agency
Positioning and AI Search Readiness", 12 August 2026: 66% of agencies help
clients with AI search, while 11% rate their own site as very optimised and 20%
say it is not optimised at all. They called it Cobbler's Children Syndrome.

Nobody has measured whether it is true.

**So: do the firms selling AI search readiness have sites that are themselves
retrievable and citable, and how do they compare with the companies they sell
into?**

---

## Population A: agencies that publicly sell GEO or AEO

**Rule.** An agency qualifies if its own website has a page offering generative
engine optimisation, answer engine optimisation, or AI search optimisation as a
service to clients.

- A dedicated service page qualifies. A blog post about the topic does not.
- The service must be offered to clients. A page describing the agency's own AI
  use does not qualify.
- The agency must have a reachable homepage at the time of the run.

**How found.** A stated set of search queries, run on a stated date, taking
results in the order returned. The queries and the date are published. Results
are taken in order with no skipping, apart from the disqualifications below.

**Target size:** 100.

**Why this population.** Measuring agencies in general invites the fair reply
that nobody has got to their own site yet. Measuring the ones selling the
service removes that reply. It also means every site in the study has already
decided this category is real, which makes them better conversations later.

## Population B: the companies they sell into

**Rule.** B2B SaaS companies taken in order from a single named, publicly
published ranked list, captured on a stated date, with the list URL and capture
date published.

- Taken strictly in list order.
- Must have a reachable marketing homepage.

**Target size:** 100.

**This is the weakest part of the design and I know it.** Any such list carries
its own selection bias, and the comparison inherits it. The published piece
says so plainly rather than hoping nobody notices. The alternative, choosing
companies myself, is worse, because it is unreproducible.

---

## Disqualifications, decided in advance

A site is dropped from the population, and the drop is counted and reported,
only for these reasons:

1. The domain does not resolve.
2. The homepage returns a 404 or 5xx on every attempt across the run window.
3. It is a duplicate of a site already in the population.
4. For Population A only: on inspection the GEO or AEO page does not exist or
   does not offer the service to clients.

**No site is ever dropped for its result.** Not for scoring badly, not for
scoring well, not for being boring, not for being a friend, not for being a
prospect. The count of drops and the reason for each is published.

---

## What is measured

Every site gets one homepage audit on engine 2026.15, plus the crawler access
probe. The engine version is recorded on every row, because scores are not
comparable across versions.

**Access, where the edge is:**

- Whether robots.txt permits a crawler that the origin then refuses.
- Whether a 200 response is actually a JavaScript challenge with no content,
  which other tools would count as success.
- Whether one vendor's crawler is served while another's is refused.
- Whether a plain browser request is refused too, in which case nothing about
  that site is attributable and every row reports as unknown, never as blocked.

**The page:**

- Retrievable score distribution, and the four pillars separately.
- Citable band distribution, with named authorship and original evidence broken
  out, since those are the two most often absent.
- Sites where too little could be assessed to publish a score at all.

---

## Stated limits, published near the top and not in a footnote

- Requests carry each vendor's published user-agent string, sent from our
  network. A real crawler verified by its own IP range may be treated
  differently, in either direction.
- This is what the origin served when asked, at a stated time, from a stated
  place. It is not a measurement of what any engine has retrieved, indexed or
  cited.
- Readiness is not visibility. Nothing here says whether any site is cited.
- One homepage is not a site. The audit is of a single page per domain.

---

## Publication commitment, made before looking

The result is published whichever way it falls, including the boring case where
every site serves every crawler and the only finding is on citability.

**No site is named in the published piece.** Aggregate in public, specific in
private.

Every site in the study is told before publication, not after: that they are in
it, what their own row says, and that the piece names nobody. Notifications go
out over three to four days from bylineseo.com, paced, and publication waits
for the last one to be sent.

---

## Open, for Michael

1. The named list for Population B. This is the weakest link and he should pick
   it or approve mine.
2. Whether 100 each is right, or whether 50 each is enough given the
   notification load.
