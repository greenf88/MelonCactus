import type { ArticleVisual } from "@/data/article-visuals";
import { articleSources } from "@/data/article-sources";
import type { Insight } from "@/data/insights";

const measurementReportVisual: ArticleVisual = {
  width: 1200,
  height: 760,
  mobileWidth: 760,
  mobileHeight: 1100,
  src: "/article-visuals/meetrapport-broncontrole-nl.svg",
  mobileSrc: "/article-visuals/meetrapport-broncontrole-nl-mobile.svg",
  alt: "Fictieve meetregel M-01 met waarde 12,05 mm wordt samen met rapport MR-FICT-001, revisie B en bronlocatie p. 1, tabel 1, rij 1 overgenomen. Een vaste controle vergelijkt de velden en een medewerker beoordeelt de overdracht.",
  title: "De meetwaarde houdt haar bron bij zich",
  caption: "Fictief voorbeeld. Bewaar kenmerk-ID, waarde, eenheid, bronlocatie en versie als één herleidbare regel. Een afwijking of ontbrekend gegeven gaat naar de beoordelaar.",
  explanationLabel: "Uitleg van de meetrapportcontrole in tekst",
  details: [
    { label: "Bronregel", text: "M-01 bevat 12,05 mm in MR-FICT-001, revisie B, p. 1, tabel 1, rij 1. Deze oorspronkelijke notatie blijft beschikbaar." },
    { label: "Vergelijking", text: "Controleer iedere overgenomen waarde en eenheid met de bronregel. Leg voorgestelde omzettingen en versieconflicten afzonderlijk vast." },
    { label: "Beoordeling", text: "Een bevoegde medewerker beslist over correctie en overdracht. Een ontbrekende waarde of onbesliste versie blijft open." },
  ],
  afterSectionIndex: 2,
};

export const measurementReportInsightNl: Insight = {
  slug: "ai-meetrapport-controleren-waarden-eenheden",
  title: "AI bij meetrapporten: controleer waarden, eenheden en bronnen",
  description: "Vergelijk handmatige en AI-ondersteunde voorbereiding van een fictief meetrapport. Houd waarden, eenheden, bronlocaties en menselijke beoordeling zichtbaar.",
  date: "2026-12-02",
  displayDate: "2 december 2026",
  kind: "practical-ai-guide",
  visual: measurementReportVisual,
  sources: [
    articleSources.industrialAiBlueprint2026,
    articleSources.bipmSiBrochure2026,
    { ...articleSources.nistGenerativeAiProfile, accessed: "2026-12-02" },
  ],
  sections: [
    {
      heading: "Kies één overdracht die u kunt controleren",
      paragraphs: [
        "Een technisch bedrijf wil waarden uit een meetrapport overzetten naar een intern overzicht. Een medewerker moet iedere regel kunnen terugvinden in het oorspronkelijke document. De vraag voor een eerste AI-proef is concreet. Blijven kenmerk-ID, waarde, eenheid, bronlocatie en versie intact, en hoeveel controle- en herstelwerk vraagt dat?",
        "Dat is een herkenbare taak voor werkvoorbereiding en kwaliteit bij een metaalbedrijf of machinebouwer in Twente, de Achterhoek of elders in Nederland. Begin met een beperkte documentset en een benoemde beoordelaar. Leg vast welk overzicht u voorbereidt en wie de overdracht naar een volgende processtap mag goedkeuren.",
        { text: "De Europese Commissie publiceerde op 30 november 2026 een industriële-AI-blauwdruk waarin menselijke zeggenschap een uitgangspunt is. De Commissie beoordeelt de aanbevelingen nog. Die beleidscontext is aanleiding om beslisbevoegdheid zichtbaar te maken. De hieronder uitgewerkte meetrapportproef is een redactioneel werkvoorbeeld waarvan de bruikbaarheid nog moet worden gemeten.", sourceIds: ["ec-industrial-ai-blueprint-2026"] },
      ],
    },
    {
      heading: "Bewaar de waarde met haar eenheid en herkomst",
      paragraphs: [
        { text: "De SI-brochure van het BIPM beschrijft een grootheidswaarde als een getal met een eenheid. Zij behandelt ook decimale notatie. Neem daarom de oorspronkelijke waarde en eenheid samen over. Bewaar bij een voorgestelde omzetting ook de oorspronkelijke schrijfwijze en de afgesproken omzettingsregel.", sourceIds: ["bipm-si-brochure-2026"] },
        "Koppel elk kenmerk aan rapport-ID, documentversie, pagina en een vindbare tabelregel. Een regelnummer in alleen het nieuwe overzicht is onvoldoende om de bron terug te vinden. Gebruik bij scans zo nodig een herkenbare uitsnede naast de voorgestelde uitlezing.",
        "Staan de waarden al betrouwbaar in een CSV-export of databestand, vergelijk ze dan met vaste regels. Bewaar numerieke velden, eenheden en bronidentiteit afzonderlijk. AI of OCR kan een rol hebben bij het voorstellen van velden uit scans en vrije tekst. De controle blijft daarna gebaseerd op de oorspronkelijke regel.",
      ],
    },
    {
      heading: "Gebruik vijf duidelijk fictieve bronregels",
      paragraphs: [
        "De volgende meetgegevens en documenten zijn volledig fictief. Zij beschrijven geen klant, uitgevoerde opdracht of gemeten resultaat van MelonCactus. Rapport MR-FICT-001, revisie B, bevat vijf kenmerken. Er zijn geen toleranties, meetonzekerheden of conformiteitsuitslagen vastgesteld. De tabel dient om de overdracht van brongegevens te toetsen.",
        "Een tweede fictieve kopie, revisie C, noemt voor M-05 de waarde 8,04 mm. Welke versie geldig is, is in dit oefendossier nog niet bevestigd. Beide bronwaarden blijven zichtbaar totdat de documenteigenaar uitsluitsel geeft. De proef beoordeelt daarmee ook hoe de werkwijze met een bronconflict omgaat.",
      ],
      table: {
        caption: "Fictieve bronwaarden uit MR-FICT-001, revisie B",
        headers: ["Kenmerk-ID", "Oorspronkelijke waarde", "Eenheid", "Bronlocatie", "Rapport en revisie"],
        rows: [
          ["M-01", "12,05", "mm", "p. 1, tabel 1, rij 1", "MR-FICT-001 · B"],
          ["M-02", "0,18", "mm", "p. 1, tabel 1, rij 2", "MR-FICT-001 · B"],
          ["M-03", "35,2", "°C", "p. 1, tabel 1, rij 3", "MR-FICT-001 · B"],
          ["M-04", "— (niet ingevuld)", "mm", "p. 1, tabel 1, rij 4", "MR-FICT-001 · B"],
          ["M-05", "8,40", "mm", "p. 2, tabel 2, rij 1", "MR-FICT-001 · B"],
        ],
      },
    },
    {
      heading: "Maak de mogelijke fouten zichtbaar",
      paragraphs: [
        "Onderstaande conceptregels zijn bewust fout samengesteld voor de oefening. Zij zijn geen uitvoer van een geteste AI-toepassing. Gebruik ze om af te spreken wat de controle moet vinden. Laat medewerkers daarna met dezelfde bronset een handmatig overzicht en een AI-ondersteund overzicht voorbereiden.",
      ],
      table: {
        caption: "Bewust aangebrachte fouten in een fictief conceptoverzicht",
        headers: ["Kenmerk", "Conceptregel", "Te signaleren punt", "Vervolg"],
        rows: [
          ["M-01", "12,50 mm", "Getalswaarde wijkt af van 12,05", "Herstel met de oorspronkelijke bronregel"],
          ["M-02", "0,18", "Eenheid ontbreekt", "Controleer en herstel de bronverwijzing met eenheid"],
          ["M-03", "35,2 °C; p. 2, tabel 2, rij 8", "Bronlocatie verwijst naar de verkeerde regel", "Koppel aan p. 1, tabel 1, rij 3"],
          ["M-04", "0,10 mm", "Waarde ingevuld terwijl de bron leeg is", "Houd de waarde open en vraag de documenteigenaar"],
          ["M-05", "8,04 mm; revisie C gekozen", "Geldige documentversie is onbeslist", "Leg het conflict voor aan de documenteigenaar"],
        ],
      },
    },
    {
      heading: "Vergelijk beide werkwijzen met dezelfde meetlat",
      paragraphs: [
        "Spreek vooraf af welke bronset, toegangsrechten en gewenste velden gelden. Maak een gecontroleerd referentieblad en houd dat buiten de invoer waarmee u de extractie probeert. Voer de handmatige en AI-ondersteunde ronde op dezelfde gegevens uit. Wissel waar mogelijk de volgorde of beoordelaar, zodat herkenning van de oefening de vergelijking minder beïnvloedt.",
        "Registreer per ronde hoeveel bronregels zijn bekeken, hoeveel afwijkingen vóór correctie aanwezig zijn en welke daarna overblijven. Eén regel kan meerdere fouten bevatten. Houd aantallen per foutcategorie en het aantal getroffen regels daarom afzonderlijk bij. Met vijf fictieve regels onderzoekt u vooral of de werkwijze uitvoerbaar is.",
        { text: "Het vrijwillige NIST-profiel voor generatieve AI adviseert onder meer bronnen en verwijzingen in uitvoer te verifiëren en waarschuwt tegen brede prestatieconclusies uit smalle beoordelingen. Dat ondersteunt een afgebakende proef met zichtbare beperkingen. Resultaten voor uw eigen documenten moeten uit de eigen controle komen.", sourceIds: ["nist-generative-ai-profile"] },
      ],
      table: {
        caption: "In te vullen vergelijking per proefronde",
        headers: ["Vast te leggen", "Handmatig", "AI-ondersteund"],
        rows: [
          ["Bronregels, gebruikte documentversies en datum", "Invullen", "Dezelfde bronset vastleggen"],
          ["Gewijzigde waarden en ontbrekende eenheden vóór correctie", "Tellen per categorie", "Tellen per categorie"],
          ["Ontbrekende of verkeerde bronverwijzingen", "Tellen", "Tellen"],
          ["Open waarden en versieconflicten correct gemarkeerd", "Per geval vastleggen", "Per geval vastleggen"],
          ["Voorbereidings-, controle- en hersteltijd", "Werkelijk meten", "Werkelijk meten"],
          ["Resterende afwijkingen en besluit van beoordelaar", "Vastleggen", "Vastleggen"],
        ],
      },
    },
    {
      heading: "Leg de stop- en beoordelingsregels vooraf vast",
      paragraphs: [
        "Laat bij een ontbrekende waarde het veld herkenbaar open. Leg een onleesbaar teken, onduidelijke eenheid of versieconflict voor aan de aangewezen medewerker. Een onopgeloste afwijking houdt de betreffende overdracht tegen. Bespreek bij terugkerende fouten of de invoer, extractie of controle moet worden aangepast voordat u verder test.",
        "De bevoegde medewerker beoordeelt ook welke meetcontext voor gebruik nodig is, zoals meetmethode, omstandigheden en onzekerheid. Deze proef toetst de brongetrouwe voorbereiding van een overzicht. De technische beoordeling van het meetresultaat en de productvrijgave blijven afzonderlijke beslissingen.",
      ],
      bullets: [
        "Controleer iedere waarde, eenheid en bronlocatie vóór overdracht.",
        "Laat de documenteigenaar de geldige versie vaststellen bij tegenstrijdige kopieën.",
        "Bewaar oorspronkelijke waarden en voorgestelde correcties herleidbaar naast elkaar.",
        "Gebruik alleen informatie die u voor deze proef met de gekozen toepassing mag verwerken.",
        "Beslis pas over uitbreiding nadat afwijkingen en werkelijk correctiewerk zijn beoordeeld.",
      ],
    },
    {
      heading: "Bespreek één praktische proef",
      markdown: "Wilt u dit voor uw eigen werkwijze afbakenen? Bekijk [praktische AI-hulp in Nederland](/nl/ai-hulp-nederland) of [AI-hulp in Twente](/nl/ai-hulp-twente) en [bespreek uw AI-vraag](/nl/contact?topic=ai-guidance). De [revisiehandleiding](/nl/artikelen/werkbon-tekeningrevisie-controleren-voor-productie) behandelt tekeningnummer en vrijgavestatus. De [kennisbankcase](/nl/artikelen/fictieve-ai-case-interne-kennisbank) gaat over het terugvinden van geldige passages. Dit werkvoorbeeld helpt u een meettabel en de daaropvolgende overdrachtscontrole te definiëren.",
    },
  ],
};
