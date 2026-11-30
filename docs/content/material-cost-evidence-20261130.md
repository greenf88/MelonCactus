# Material surcharge guide — editorial evidence record

Article ID MC-20261130-II-01 covers the planned English Industrial Intelligence slot of 30 November 2026. The article starts from `origin/main` at `088c654d105b20c4ca5403889ad137f7ac3752db`. Its intended route is `/insights/supplier-material-cost-increase-evidence`.

## Search intent and overlap

The current registry, article records and latest Trendwatch briefing were checked before creating the route. Existing supplier articles cover corporate independence, accepted metal-AM batch quantity and capacity milestones. This guide answers the separate question of which evidence and arithmetic support a material surcharge on a specific quotation. Search terms are editorial hypotheses. Search volume, audience demand and performance have no new measurement in this review.

## Primary sources checked on 30 November 2026

| Source | Supported statement | Evidence boundary |
| --- | --- | --- |
| [CBS, 26 November 2026](https://www.cbs.nl/nl-nl/nieuws/2026/48/co2-heffing-voor-import-bedraagt-ruim-120-miljoen-euro-in-eerste-halfjaar) | The January–June 2026 table gives provisional estimated CBAM costs of €121.3 million for Dutch imports. | The article uses the table's estimate label. The release also uses payment language. Actual payment timing is checked separately with the Commission and NEa. The aggregate does not establish any individual surcharge. |
| [European Commission, certificate prices](https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/price-cbam-certificates_en) | Quarterly prices apply to 2026 imports and certificate purchases start from February 2027. | The live guidance has no stated publication date. Product coverage, emissions, adjustments and individual contract treatment require a specific assessment. |
| [NEa, CBAM certificates](https://www.emissieautoriteit.nl/regelgeving/cbam/verplichtingen/cbam-certificaten) | Purchases for 2026 imports start in 2027 and payment occurs on purchase. | This is general regulatory guidance. Individual invoices, actual payments and commercial recovery remain unverified. |

Each source was readable through the web research tool during this run. The visible article source register and inline references use these exact URLs and the actual access date. The article provides a purchasing evidence framework. It does not provide a CBAM liability calculation or determine a contract's adjustment rights.

## Original contribution

The buyer's five-field checklist connects specification, origin and supply route, period, price source and cost share. A visibly fictional example compares a €100 original unit price with a €112 quote. Under an assumed €40 material share and 12% material increase, unchanged other costs give €104.80. The €7.20 remainder is an open question. None of these numbers describes an observed quote, customer, supplier or MelonCactus price.

Original local desktop and mobile SVGs reproduce that conditional calculation. Accessible HTML carries the calculation and its assumptions. The existing renderer supplies the source register, organization authorship, computed reading time, Article citations and Open Graph image. The English standalone route has an English canonical and `en`/`x-default` alternates. A Dutch translation has not been created.

## Review boundary

The new article follows the existing draft-PR and separate content-approval procedure. Publication date in this review candidate is 30 November 2026 and must be checked against the actual release date before publication. Production publication and the WORK transfer follow only after the approved release and live verification. Contact submission, IndexNow activation and production configuration changes are outside this change.

## Verification

- ESLint and TypeScript passed. All 127 tests in 27 files passed, including the new quotation arithmetic, source rendering, standalone metadata and Analytics route tests.
- The production build generated 85 pages. The client-bundle check passed for 14 files. `git diff --check` passed.
- The production server returned HTTP 200 for the article and 25 checked local destinations, including internal links, sitemap, Open Graph image and both SVGs. The rendered Article data contains the three exact source URLs. The displayed reading time is 6 minutes.
- Edge checks at 1440 × 900 and 390 × 844 confirmed the correct image variant, alt text, caption, accessible HTML explanation and English metadata. The Dutch option is visibly unavailable. The calculation and purchasing checklist are present in the rendered page.
- The SVGs are 3,027 and 2,550 bytes. The page has no horizontal overflow or console errors. On mobile, both tables scroll inside their own containers.
- The temporary dependency junction was replaced with a local `npm ci --offline` install after Turbopack rejected an out-of-root link. The final standard production build used network access for the existing Google Fonts build step. Repository dependency and font configuration are unchanged.
- The exact reviewed head and Vercel preview status are recorded in the draft PR. The previous four article releases and their confirmed WORK handoffs retain their own records.
