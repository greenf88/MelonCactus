# Planning-software continuity — editorial and technical review

Article ID: MC-20261209-II-01  
Scheduled slot: 9 December 2026, Industrial Intelligence, English only  
Candidate route: `/insights/planning-software-acquisition-support-interfaces`

## Decision and originality

The article asks how an industrial SME verifies support responsibility and its installed ERP/MES connections after the scheduler supplier is acquired. The 4 December backlog supplied the initial lead; the 9 December briefing subsequently confirmed the same topic and ID. No second article or catch-up for 7 December was created.

The existing supplier-independence article concerns separate supply routes and corporate ownership. The Dutch production-planning guide concerns comparing a bounded AI planning trial with a baseline. Neither answers this installation-continuity question. This article uses an original renewal/change review sheet, interface-event checklist and bounded decision table.

One explanation beside the worked example identifies it as illustrative and not a client engagement. S-01, E-01, M-01 and R-01 are sample identifiers, not actual product releases or customer records. Benefits, test results and support coverage are not invented. The diagram and HTML explanation describe proposed checks, not observed performance.

## Sources checked on 9 December

- [Yokogawa UK, 3 December 2026](https://www.yokogawa.com/uk/news/press-releases/2026/2026-12-03/): the English company announcement attributes the acquisition, stated support continuity and phased integration plans. The originally suggested US URL failed in the research tool; the English UK publication was read successfully and is the cited source.
- [FLEXSCHE Annual Maintenance](https://en.flexsche.com/support/maintenance/): public service description; no clear publication date. No listed fees, performance claims or entitlement for a particular buyer are adopted.
- [FLEXSCHE Version Upgrade Policy](https://en.flexsche.com/support/maintenance/vup.html): public guidance calls for verification when upgrading and labels its version history as illustrative. The article does not turn that sequence into an actual release history. No clear publication date is invented.

These are related supplier sources, not independent performance tests. Public documentation cannot verify a private contract, current licence coverage, partner responsibility or working installation. Source consultation dates are recorded separately from publication dates. No access to portals, contact forms, suppliers or live factory systems was used.

## Implementation

- English article, three-sentence summary, concise metadata title/description and generated Open Graph route using existing article infrastructure.
- Real English-only canonical/alternates and sitemap entry. No invented Dutch counterpart; language switcher must show Dutch as unavailable.
- Three visible source records matching `Article.citation`; existing Organization author and publisher retained.
- Local original SVGs at 1200×760 and 760×1100, reserved dimensions, alt text, caption and equivalent HTML checks. No external runtime resources or scripts.
- Link from supplier-research hub and relevant service/related-article links.
- Known standalone path added to the existing Analytics allowlist. Opt-out, query/fragment redaction and unknown-path blocking remain under the existing implementation and regression tests.

## Local checks

- ESLint and TypeScript: passed.
- Full suite: 127 tests in 27 files passed, including four focused regressions for this article. Existing bilingual pairs, standalone routes, metadata, source dates, visuals and Analytics rules remain covered.
- Production build: passed, 85 generated pages. Client-bundle check: 14 bundle files passed.
- Built article: real HTTP 200; three tables; correct title, description and canonical; English and x-default alternates only; three citations and Organization author/publisher.
- Sixteen internal destinations plus both SVGs returned HTTP 200. Open Graph image returned PNG 1200×630. Candidate Dutch counterpart returned HTTP 404. Sitemap includes the English route; article metadata does not carry noindex.
- `git diff --check`: passed before commit.

Hosted-preview deployment identity, viewport observations and screenshots are recorded separately in the PR and the article's operations record after checking the exact pushed commit. Local HTTP evidence is stored separately from hosted/browser evidence; none is a production check or a field-performance measurement.

## Release boundary

Independent branch from `origin/main` at `088c654d105b20c4ca5403889ad137f7ac3752db`. PRs #37, #38, #39 and #40 were still open drafts at this review and were not imported, merged or published. Individual `git merge-tree` trial merges with #38, #39 and #40 were clean. The #37 trial found one content conflict in `src/data/seo-topics.ts`: both branches add a link to the same single-line supplier-research list. When combining these releases, preserve both new article links and every existing link. There is no content dependency on those unmerged articles; the actual branch remains clean against current main.

The draft publication date is 9 December; check it against the actual first release date during release review. Existing content review and separate merge/publication authorization still apply. No production deployment, IndexNow submission/configuration, Analytics setting change or WORK article handoff is performed for a review-only article. No measured popularity, ranking benefit or customer result is claimed.
