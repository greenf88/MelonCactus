# Meetrapportproef — inhoudelijke review

Artikel-ID MC-20261202-AI-01 hoort bij het geplande Nederlandstalige AI-slot van 2 december 2026. De eigen branch begint op actuele main `088c654d105b20c4ca5403889ad137f7ac3752db`. De bedoelde route is `/nl/artikelen/ai-meetrapport-controleren-waarden-eenheden`.

## Afbakening en overlap

De bestaande revisiehandleiding vergelijkt tekeningnummer, revisie en vrijgavestatus vóór productie. De kennisbankcase onderzoekt het terugvinden van een geldige passage. Dit artikel behandelt het brongetrouw overnemen van meettabelregels naar een intern overzicht, inclusief getalswaarde, eenheid, vindbare bronlocatie en versie. De volledige broncode van beide aangrenzende artikelen en de actuele artikelrecords zijn beoordeeld. Zoektermen en regionale relevantie zijn redactionele hypotheses.

PR #37 staat afzonderlijk draft op `e26612511c25be6cecabff59e8214c5d49816599`. De materiaalprijsinhoud is geen onderdeel van deze branch. De nieuwe bronregistraties en het zelfstandige artikelpad zijn op andere invoegposities geplaatst om overlap met die PR te beperken. Een proefmerge en de actuele previewstatus worden in de PR-beschrijving vastgelegd.

## Primaire bronnen, geraadpleegd op 2 december 2026

| Bron | Onderbouwing | Begrenzing |
| --- | --- | --- |
| [Europese Commissie, industriële-AI-blauwdruk](https://commission.europa.eu/topics/artificial-intelligence/industrial-ai-blueprint_en), pagina bijgewerkt 30 november 2026 | De hoofdpagina benoemt menselijke zeggenschap en aanbevelingen die de Commissie nog beoordeelt. | Beleidscontext. De meetrapportproef is een eigen toepassing. De gekoppelde rapport-pdf’s leveren geen aanvullende claims in dit artikel. |
| [BIPM, SI-brochure](https://www.bipm.org/en/publications/si-brochure), negende editie, bijgewerkt in 2026 | De gekoppelde Engelse brochure is gelezen bij paragrafen 2.1 en 5.4. Grootheidswaarde, eenheid en decimale notatie ondersteunen het samen bewaren van waarde en eenheid. | De brochure valideert geen extractie of software. Het correct overnemen van tekst geeft geen oordeel over meetjuistheid of productconformiteit. |
| [NIST AI 600-1](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), 26 juli 2024 | De gekoppelde primaire publicatie beschrijft onder MS-2.5-003 verificatie van bronnen en verwijzingen, en onder MS-2.5-001 de beperkingen van smalle prestatiebeoordelingen. | Vrijwillige sectoroverstijgende richtlijn. De proefopzet is geen gevalideerde toepassing of gemeten klantresultaat. Alleen de bronregistratie in dit nieuwe artikel krijgt de nieuwe raadpleegdatum. |

## Fictie en technische grenzen

De vijf bronregels van MR-FICT-001, revisie B, en de tweede kopie met revisie C zijn bewust fictief. De concepttabel bevat opzettelijk samengestelde fouten. Er is geen AI-model gedraaid voor deze voorbeelden. Er zijn geen toleranties, meetonzekerheden, conformiteitsuitslagen of besparingen verzonnen. Het invulblad vraagt werkelijk te meten voorbereidings-, controle- en hersteltijd voor dezelfde bronset en beide werkwijzen.

Gestructureerde invoer krijgt een vaste vergelijking. OCR of AI kan een uitleesvoorstel doen bij ongestructureerde invoer. Ontbrekende waarden en bronconflicten blijven open. Een bevoegde medewerker houdt beoordeling en overdracht, met afzonderlijke technische beoordeling en productvrijgave.

De eigen desktop- en mobiele SVGs bevatten dezelfde bronregel en beoordelingsroute als de HTML-uitleg. Ze gebruiken uitsluitend lokale, deterministisch opgebouwde vormen en tekst.

## Review en verificatie

De bestaande inhoudelijke review en afzonderlijke merge-/publicatievrijgave blijven van toepassing. De kandidaatpublicatiedatum is 2 december 2026 en moet bij de daadwerkelijke release worden gecontroleerd. De technische controles en previewbevindingen worden in de draft-PR vastgelegd. De eigen artikelregistratie blijft vóór live-verificatie op `review_ready`; de WORK-overdracht volgt pas na een geverifieerde openbare release.

Lokale controles op 2 december 2026 zijn geslaagd.

- ESLint, TypeScript en alle 127 tests in 27 bestanden.
- Productiebuild met 85 gegenereerde pagina's en client-bundlecontrole over 14 bestanden.
- HTTP 200 voor het artikel en 27 gecontroleerde bestemmingen, waaronder interne links, sitemap, Open Graph-beeld en beide SVGs.
- Correcte NL-canonical, uitsluitend de bestaande nl-NL-verwijzing, Article-broncitaties en oorspronkelijke organisatietoeschrijving. De ontbrekende Engelse route geeft HTTP 404.
- Edge op 1440 × 900 en 390 × 844 toont de juiste volledig geladen beeldvariant, alternatieve tekst, bijschrift, drie tabellen en de HTML-checklist. Er zijn geen browserconsolefouten of horizontale pagina-overflow. Tabellen scrollen op mobiel in hun eigen vak.
- De SVGs zijn 2.978 en 2.463 bytes. De berekende leestijd is 6 minuten.
- `git diff --check` is geslaagd.
