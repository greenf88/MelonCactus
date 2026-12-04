import type { ArticleVisual } from "@/data/article-visuals";
import { articleSources } from "@/data/article-sources";
import type { Insight } from "@/data/insights";

const testEvidenceVisual: ArticleVisual = {
  width: 1200,
  height: 760,
  mobileWidth: 760,
  mobileHeight: 1100,
  src: "/article-visuals/component-systeem-testbewijs-nl.svg",
  mobileSrc: "/article-visuals/component-systeem-testbewijs-nl-mobile.svg",
  alt: "Vergelijk in een inkoopvoorbeeld het rapport over sensor S-10 met de aangeboden telmodule TU-04. Controleer configuratie, aansluitingen, omstandigheden en afwijkingen of hertesten voordat een bevoegde medewerker de dekking beoordeelt.",
  title: "Koppel testbewijs aan de aangeboden levering",
  caption: "Een rapport over een onderdeel krijgt pas betekenis voor uw inkoopvraag wanneer duidelijk is welke configuratie en toepassing het dekt. Leg een ontbrekende koppeling vast als open vraag.",
  explanationLabel: "De vier koppelingen uitgelegd",
  details: [
    { label: "Configuratie", text: "Leg het geteste object, de revisie en eventuele softwareversie naast de aangeboden unit." },
    { label: "Aansluitingen", text: "Vraag welke mechanische, elektrische of gegevensverbindingen deel uitmaakten van de beoordeling." },
    { label: "Omstandigheden", text: "Vergelijk de beschreven testomgeving met de beoogde toepassing en laat verschillen beoordelen." },
    { label: "Afwijkingen en hertest", text: "Verbind gemelde afwijkingen, correcties en vervolgonderzoek met de geldige configuratie." },
  ],
  afterSectionIndex: 2,
};

export const systemTestEvidenceInsightNl: Insight = {
  kind: "research",
  slug: "componenttest-systeemtest-testbewijs-leverancier",
  title: "Wat bewijst een componenttest over het complete systeem?",
  description: "Beoordeel testbewijs van een leverancier op configuratie, aansluitingen, omstandigheden en hertesten. Met een inkoopvoorbeeld en vier gerichte dossierchecks.",
  date: "2026-12-04",
  displayDate: "4 december 2026",
  visual: testEvidenceVisual,
  sources: [articleSources.tnoOffshoreSolarLessons2026, articleSources.tnoOffshoreSolarQaReport2026, articleSources.nasaProductIntegration, articleSources.nasaProductVerification],
  sections: [
    {
      heading: "Begin bij de unit die u werkelijk wilt inkopen",
      paragraphs: [
        "Een leverancier stuurt een positief testrapport mee met een offerte voor een complete unit. In het rapport staat echter het typenummer van één onderdeel. De inkoper moet nu bepalen of dit document de aangeboden levering onderbouwt, of dat er nog een koppeling ontbreekt tussen onderdeel, samenstel en toepassing.",
        "Dat onderscheid kan uw volgende stap veranderen. U kunt de aanbieding inhoudelijk laten beoordelen, gericht aanvullende informatie vragen of de keuze voorlopig openhouden. Leg daarom eerst vast welk systeem, welke revisie en welke toepassing uw besluit betreft. Het woord getest is op zichzelf geen afbakening.",
        { text: "TNO benadrukte op 2 december 2026 naar aanleiding van een proef met zonne-energie op zee dat kwaliteitsborging ook het complete systeem, de verbindingen en relevante omstandigheden moet omvatten. Dat is een sectorspecifieke les. Zij levert geen testprotocol of conclusie over een willekeurige industriële leverancier.", sourceIds: ["tno-offshore-solar-lessons-2026"] },
      ],
    },
    {
      heading: "Leg vier koppelingen vast tussen rapport en offerte",
      paragraphs: [
        { text: "NASA beschrijft productintegratie als het samenbrengen van onderdelen met aandacht voor hun onderlinge interacties en omgeving. De documentatie omvat onder meer configuraties en interfaces. Dit systems-engineeringkader helpt de juiste dossiervragen formuleren, maar is geen algemene Nederlandse inkoopnorm.", sourceIds: ["nasa-product-integration"] },
        "Maak een eenvoudig vergelijkingsblad. Noteer per regel het rapportnummer, de passage of pagina, het bijbehorende offerteonderdeel en wat nog moet worden bevestigd. Een zichtbaar verschil hoeft geen afwijzingsgrond te zijn. Het vraagt om een onderbouwde beoordeling van de gevolgen voor uw toepassing.",
      ],
      table: {
        caption: "Vier dossierchecks voor testbewijs van een leverancier",
        headers: ["Koppeling", "Vastleggen uit het bewijs", "Vraag bij de aangeboden levering"],
        rows: [
          ["Configuratie en versie", "Object, type, revisie, softwareversie en rapportdatum", "Gaat het om dezelfde uitvoering, en waar staat de koppeling met de offerte?"],
          ["Interfaces", "Welke aansluitingen en gekoppelde onderdelen zijn beschreven?", "Welke verbindingen en externe systemen horen bij onze unit?"],
          ["Omstandigheden", "Beschreven omgeving, gebruikssituatie en begrenzing", "Welke verschillen met onze toepassing zijn beoordeeld, en door wie?"],
          ["Afwijkingen en hertest", "Gemelde afwijking, correctie, vervolgonderzoek en betrokken versie", "Is duidelijk welk bewijs na een wijziging nog van toepassing is?"],
        ],
      },
    },
    {
      heading: "Werkvoorbeeld: een sensorrapport bij een complete telmodule",
      paragraphs: [
        "Dit uitgewerkte inkoopvoorbeeld gebruikt fictieve documentcodes en configuraties. Het beschrijft geen specifieke klantopdracht.",
        "Neem een machinebouwer die een telmodule voor een verpakkingslijn vergelijkt. In het oefendossier beschrijft rapport R-01 een sensor S-10, revisie B, met testkabel K-01 op een laboratoriumopstelling. De offerte betreft telmodule TU-04, revisie C, met kabelset K-02 en bijbehorende verwerkingssoftware. Een relatie tussen die uitvoering en het rapport is nog niet aangeleverd.",
        "De inkoper kan uit dit dossier afleiden welk onderdeel het rapport noemt. Of de andere kabelset, de software en de omstandigheden van de lijn voldoende zijn meegenomen, blijft open. De documentcodes en de verschillen zijn gekozen om die informatievraag zichtbaar te maken, niet om technische prestaties te simuleren.",
      ],
      table: {
        caption: "Vergelijkingsblad van het oefendossier",
        headers: ["Onderwerp", "Wat is vastgelegd?", "Wat blijft open?", "Gerichte vervolgvraag"],
        rows: [
          ["Sensor en samenstel", "R-01 noemt S-10 B; de offerte noemt TU-04 C", "Relatie tussen het geteste onderdeel en de unit", "Welk document koppelt de sensor aan deze uitvoering?"],
          ["Kabel en software", "K-01 in het rapport; K-02 en software in de offerte", "Dekking van de aangeboden aansluitingen en verwerking", "Welke interfaces zijn beoordeeld en voor welke versie?"],
          ["Gebruik", "Het rapport noemt een laboratoriumopstelling", "Vergelijkbaarheid met de verpakkingslijn", "Waar zijn de relevante gebruiksomstandigheden beschreven en beoordeeld?"],
          ["Vervolg na wijziging", "In het oefendossier staat geen aanvullend wijzigingsdossier", "Eventuele correcties en toepasselijk vervolgonderzoek", "Welk overzicht verbindt wijzigingen, afwijkingen en eventuele hertest?"],
        ],
      },
    },
    {
      heading: "Vraag om herleidbare antwoorden op open punten",
      paragraphs: [
        "Vraag de leverancier bij iedere open regel om een documentverwijzing en een korte uitleg van de reikwijdte. Een algemene uitspraak als dezelfde sensor of uitgebreid getest vervangt die koppeling niet. Laat vastleggen wie het antwoord heeft opgesteld, welke uitvoering het betreft en welke beperkingen de leverancier zelf noemt.",
        { text: "NASA noemt bij verificatierapportage onder meer de gebruikte eisen, productversie, methode, omstandigheden, resultaten en afwijkingen. Ook corrigerende acties horen bij het vastgelegde bewijs. Dat ondersteunt een herleidbare uitvraag. Het maakt uw eigen dossier niet automatisch volledig en bepaalt geen acceptatiegrens voor uw product.", sourceIds: ["nasa-product-verification"] },
        "Een volledige rapportage hoeft niet openbaar te zijn. Ontbreekt iets in de publieke brochure, noteer dan dat de openbare onderbouwing beperkt is. De inkoper kan vervolgens rechtstreeks om passende documentatie vragen. Afwezigheid van openbaar bewijs is geen bewijs dat een leverancier de capaciteit mist.",
      ],
      bullets: [
        "Koppel elk antwoord aan een rapport, pagina, product en versie.",
        "Houd een feitelijke vermelding, een leveranciersverklaring en uw beoordeling apart.",
        "Laat de verantwoordelijke voor techniek of kwaliteit de gevolgen van verschillen bepalen.",
        "Leg een onbesliste vraag vast met eigenaar en vervolgmoment.",
      ],
    },
    {
      heading: "Beoordeel wijzigingen ook na de eerste documentronde",
      paragraphs: [
        { text: "Het onderliggende TNO-rapport van november 2026 bespreekt kwaliteitsborging op component- én systeemniveau. Het noemt ook aandacht voor assemblage en ingebruikname, waar aansluitingen en uitvoering van belang blijven. Die context ondersteunt de vraag of later gewijzigde onderdelen of verbindingen nog bij het eerder aangeleverde bewijs passen. De offshore-aanbevelingen zijn geen universele testvereisten voor andere machines.", sourceIds: ["tno-offshore-solar-qa-report-2026"] },
        "Voeg aan het inkoopdossier daarom een wijzigingsregel toe. Verandert de aangeboden kabelset, software of montage, vraag dan welke eerdere conclusie daardoor opnieuw moet worden beoordeeld. Een wijziging vraagt niet per definitie om iedere test te herhalen. De bevoegde technisch verantwoordelijke bepaalt welk aanvullend bewijs nodig is en legt de reden vast.",
        "Voor het telmodulevoorbeeld is de eerste stap een gerichte uitvraag over de relatie tussen R-01 en TU-04 C. Daarna kan de machinebouwer beoordelen of een technische vervolgronde zinvol is. Zonder dat antwoord blijft het rapport bruikbaar als informatie over de genoemde sensor, met een open vraag over het samenstel.",
      ],
      table: {
        caption: "Een passende vervolgstap per dossieruitkomst",
        headers: ["Dossieruitkomst", "Zakelijke vervolgstap", "Wie beoordeelt?"],
        rows: [
          ["Configuratie en toepassing zijn herleidbaar beschreven", "Leg het bewijs voor aan de eigen technische beoordeling", "Techniek of kwaliteit"],
          ["Er is een verklaarbaar verschil met aanvullende onderbouwing", "Laat vaststellen of de onderbouwing voor de eigen vraag voldoende is", "Aangewezen technisch verantwoordelijke"],
          ["Een relevante koppeling ontbreekt of is tegenstrijdig", "Houd de keuze open en vraag gericht om verduidelijking", "Inkoop met techniek"],
          ["Een latere wijziging raakt de eerdere onderbouwing", "Vraag om een bijgewerkt oordeel en eventueel aanvullend bewijs", "Wijzigingseigenaar en technisch verantwoordelijke"],
        ],
      },
    },
    {
      heading: "Gebruik openbaar onderzoek voor de eerstvolgende bewijsbeslissing",
      markdown: "Openbare technische documentatie, productwijzigingen en projectpublicaties kunnen helpen bepalen welke claim bij welke uitvoering hoort. Het resultaat is een overzicht van onderbouwde punten en gerichte vervolgvragen. Technische kwalificatie, de beoordeling van toepasselijke eisen en vrijgave blijven afzonderlijke stappen bij de verantwoordelijke partijen.\n\nWilt u de openbare onderbouwing van een leveranciersclaim laten onderzoeken? Bekijk [leveranciersonderzoek](/nl/themas/leveranciersonderzoek) en de [gerichte intelligencebeoordeling](/nl/diensten/gerichte-intelligencebeoordeling), of [bespreek uw leveranciersvraag](/nl/contact). Het artikel over [proefproductie en commerciële schaal](/nl/artikelen/batterijfabriek-van-proefproductie-naar-commerciele-schaal) behandelt de productiefase. De uitleg over [bewijs, beoordeling en gevolgtrekking](/nl/artikelen/onderscheid-tussen-bewijs-beoordeling-en-gevolgtrekking) helpt uw conclusies bij de bron te houden.",
    },
  ],
};
