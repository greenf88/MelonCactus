import type { Locale } from "@/lib/i18n";

const summaries: Record<Locale, Record<string, string>> = {
  en: {
    "metal-am-supplier-whole-batch-evidence": "A metal AM quotation is not complete when it states printer capacity. This guide compares the accepted quantity after post-processing and inspection. It maps responsibility for each step and tests the replacement route when a fictional batch falls short.",
    "laser-cutting-supplier-independence-check": "Two machine brands are not automatically two independent supply routes. This guide separates legal entity, ownership, service and critical-parts support before a buyer treats offers as diversification. A fictional comparison sheet shows how one unresolved question can change the shortlist.",
    "fictional-ai-case-internal-knowledge-search": "An internal AI search could help a technical service team locate approved information across manuals and instructions. Each answer would retain its source passage and document version. A trial should compare it with ordinary search and record the review needed before a specialist acts.",
    "fictional-ai-case-tender-document-review": "AI-assisted comparison could bring tender requirements and revisions into one traceable matrix. Reviewers would check each requirement against its original passage and resolve possible changes. Technical and commercial specialists remain responsible for scope, price and contractual commitments.",
    "fictional-ai-case-meeting-follow-up": "An authorised transcript could become a draft summary and action list for participant review. The proposed workflow keeps decisions, owners, dates and open questions together. Recording arrangements, source checks and approval come before sharing notes or updating operational systems.",
    "fictional-ai-case-service-request-intake": "AI-assisted intake could organise customer messages and attachments into an internal draft with visible sources. A trial should check missing information, conflicts and routing to the right employee. Product choices, prices, delivery commitments and external replies remain subject to authorised review.",
    "industrial-ai-decision-loop-manufacturing": "Industrial AI becomes operationally useful when a signal leads through context and accountable decision rights to bounded action. A governed decision loop defines evidence, ownership, approval, fallback and feedback before automation scales. The objective is a traceable decision, not maximum autonomy.",
    "what-is-industrial-competitive-intelligence": "This article explains how public-source research can inform a defined industrial decision. It shows why source quality, timing and competing interpretations matter more than the volume of collected material. Public evidence can narrow uncertainty, but it cannot reveal every private plan or operating fact.",
    "what-public-images-can-reveal-about-industrial-capabilities": "This article examines what public photographs and videos can reveal about industrial facilities and equipment. Visual clues become useful only when their origin, date and context can be tested against other sources. An image cannot by itself establish throughput, utilisation or current production.",
    "separate-evidence-assessment-inference-osint": "This article separates direct evidence from assessment and inference in open-source research. It offers a way to record sources, alternative explanations and confidence before making a business decision. An inference remains uncertain even when it sounds plausible.",
    "how-industrial-companies-expose-competitive-information": "This article looks at how a company's own public material can reveal more when several signals are combined. It sets out a proportionate review of websites, public channels and imagery. The aim is deliberate publication, not a claim that every disclosure is harmful or that all exposure can be eliminated.",
    "what-a-factory-expansion-announcement-proves": "ASML's announced Eindhoven campus illustrates the difference between construction, intended capacity and realised production. The company has reported a construction start and phased plans, not a measured increase in output from the new site. Later operational evidence is needed before drawing conclusions about delivered capacity.",
    "factory-opening-versus-full-production-infineon": "Infineon's Dresden opening illustrates why a factory milestone is not the same as steady output for every product. The company's investment and capacity statements show its plans and reported progress. They do not independently establish present shipments, yield or availability of a specific component.",
    "battery-factory-from-pilot-to-commercial-scale": "The European Commission's Battery Booster Facility highlights the difficult transition from pilot to commercial battery-cell production. Announced GWh capacity, equipment installation and stable qualified output are different measures. The programme is evidence of a policy response, not proof that an individual factory has reached its target.",
    "asml-capacity-plans-reading-manufacturing-forecasts": "This article reads ASML's capacity outlook as a forecast with assumptions rather than a completed result. Public figures can clarify intended manufacturing scale and timing. They do not prove that a future production or delivery target has already been achieved.",
  },
  nl: {
    "ai-meetrapport-controleren-waarden-eenheden": "Toets AI bij meetrapporten op het behoud van kenmerk-ID, oorspronkelijke waarde, eenheid, bronlocatie en documentversie. Vergelijk handmatige en AI-ondersteunde voorbereiding met dezelfde oefenregels. Houd ontbrekende gegevens en versieconflicten open en laat een bevoegde medewerker de overdracht beoordelen.",
    "werkbon-tekeningrevisie-controleren-voor-productie": "Controleer tekeningnummer, revisie en vrijgavestatus eerst met een vaste regel. Gebruik AI alleen om velden uit scans of vrije tekst voor te stellen en houd de bron zichtbaar. Registreer gemiste verschillen, onterechte meldingen en correctiewerk met vijf voorbeeldwerkbonnen en laat werkvoorbereiding over iedere vervolgactie beslissen.",
    "ai-lasnaadinspectie-test-bestaande-fotos": "Test AI voor lasnaadfoto's op één afgebakend lasnaadtype met vaste beeldcriteria, vooraf vastgelegde vaklabels en een afgescheiden testset. Tel gemiste zichtbare afwijkingen, onterechte meldingen, onbruikbare foto's en herbeoordelingstijd. Een bevoegde vakbeoordelaar houdt de kwaliteitsvrijgave en bepaalt wanneer aanvullende meting nodig is.",
    "ai-productieplanning-maakindustrie-orderfamilie": "Test één orderfamilie met dezelfde historische orders, beschikbare informatie en meetlat voor de huidige regel en een AI-voorstel. Vergelijk niet alleen late orders en wachttijd, maar ook handmatige correcties en technisch onuitvoerbare voorstellen. Een planner houdt de vrijgave en beslist op vooraf gekozen criteria of een beperkte vervolgproef verantwoord is.",
    "marktanalyse-maakindustrie-meerdere-indicatoren": "Eén industriecijfer is context, geen verkoopprognose. Dit artikel vertaalt actuele CBS-signalen naar een praktisch selectiekader voor industriële marktsegmenten. Het resultaat is een shortlist met technische fit, afnemersactiviteit, concurrentiedruk, bronzekerheid en een concrete volgende verificatiestap.",
    "herkomst-composietgrondstoffen-leveranciersrisico": "Een EU-onderzoek naar de invoer van bepaalde composietgrondstoffen is aanleiding om uw leverroute te controleren. Leg voor één materiaal fabrikantcode, herkomst en productielocatie vast voordat u een tweede offerte als uitwijkmogelijkheid meetelt. Een fictief inkoopblad laat zien welk bewijs inkoop kan opvragen en wat kwaliteit moet beoordelen vóór een wissel.",
    "fictieve-ai-case-aanbestedingsdocumenten-vergelijken": "AI kan eisen en wijzigingen uit aanbestedingsdocumenten bijeenbrengen in een herleidbare beoordelingsmatrix. Controleer ieder voorstel tegen de oorspronkelijke passage en los versieconflicten op. Technische en commerciële specialisten blijven verantwoordelijk voor omvang, prijs en contractuele toezeggingen.",
    "fictieve-ai-case-gespreksverslagen-automatiseren": "Een toegestaan transcript kan het vertrekpunt zijn voor een conceptsamenvatting en actielijst. De voorgestelde werkwijze brengt besluiten, verantwoordelijken, data en open vragen bijeen. Instemming, broncontrole en goedkeuring gaan vooraf aan delen of bijwerken van systemen.",
    "fictieve-ai-case-klantaanvragen-automatiseren": "AI kan offerteaanvragen ordenen tot een intern controleblad voor onderdeel, hoeveelheid, materiaal, tekening en gewenste datum. Iedere voorgestelde waarde houdt een zichtbare bron. Toets met vijf voorbeeldaanvragen of de calculator ontbrekende gegevens en conflicten kan herkennen en de juiste vervolgstap kan kiezen.",
    "industriele-ai-beslislus-productie": "Industriële AI wordt operationeel bruikbaar wanneer een signaal via context en verantwoordelijke beslisrechten tot begrensde actie leidt. Een beheerste beslislus legt bewijs, eigenaarschap, goedkeuring, terugval en terugkoppeling vast vóór opschaling. Het doel is een herleidbare beslissing, niet maximale autonomie.",
    "wat-is-industriele-concurrentie-intelligentie": "Bepaal eerst welk besluit uw concurrentieonderzoek moet ondersteunen. Vergelijk directe concurrenten en alternatieven op dezelfde criteria en toets belangrijke claims aan openbare bronnen. Een voorbeeld met verpakkingsmachines laat zien hoe u vastlegt wat bevestigd is en wat nog onbekend blijft.",
    "wat-publieke-beelden-vertellen-over-industriele-capaciteiten": "Dit artikel onderzoekt wat openbare foto's en video's over industriële locaties en apparatuur kunnen laten zien. Beeldsignalen worden pas bruikbaar als herkomst, datum en context tegen andere bronnen zijn getoetst. Een beeld bewijst op zichzelf geen productievolume, bezettingsgraad of actuele output.",
    "onderscheid-tussen-bewijs-beoordeling-en-gevolgtrekking": "Dit artikel onderscheidt directe waarnemingen, beoordelingen en gevolgtrekkingen in onderzoek met openbare bronnen. Het biedt een manier om bronnen, alternatieve verklaringen en zekerheid vast te leggen vóór een zakelijke beslissing. Een aannemelijke gevolgtrekking blijft onzeker zolang aanvullend bewijs ontbreekt.",
    "hoe-industriele-bedrijven-concurrentie-informatie-prijsgeven": "Dit artikel laat zien hoe eigen openbare publicaties in samenhang meer kunnen onthullen dan afzonderlijk. Het beschrijft een proportionele beoordeling van websites, publieke kanalen en beeldmateriaal. Het doel is bewuster publiceren, niet de stelling dat iedere openbaarmaking schadelijk is of dat alle zichtbaarheid verdwijnt.",
    "wat-bewijst-een-aangekondigde-fabrieksuitbreiding": "Een aankondiging bewijst investeringsrichting, maar nog geen productie of leveranciersopdracht. De ASML-campus maakt de bewijsladder zichtbaar. Het fictieve Hoboken-voorbeeld laat zien dat een leverancier pas calculatietijd reserveert nadat scope, inkooproute en beslismoment zijn bevestigd.",
    "nieuwe-fabriek-openen-versus-volledig-produceren": "De opening van Infineons fabriek in Dresden laat zien waarom een projectmijlpaal niet gelijkstaat aan stabiele productie van elk product. Investeringen en capaciteitsuitspraken tonen de plannen en gemelde voortgang van het bedrijf. Zij bewijzen niet onafhankelijk de huidige leveringen, opbrengst of beschikbaarheid van een specifiek component.",
    "batterijfabriek-van-proefproductie-naar-commerciele-schaal": "De Europese Battery Booster Facility vestigt de aandacht op de stap van proefproductie naar commerciële batterijcelproductie. Aangekondigde GWh-capaciteit, geïnstalleerde apparatuur en stabiele gekwalificeerde output zijn verschillende maten. De regeling bewijst niet dat een afzonderlijke fabriek haar doel al heeft bereikt.",
    "asml-capaciteitsprognose-wat-zeggen-de-cijfers": "Dit artikel leest de capaciteitsverwachting van ASML als een prognose met aannames, niet als een bereikt resultaat. Openbare cijfers kunnen de beoogde productieschaal en timing verduidelijken. Zij bewijzen niet dat een toekomstig productie- of leverdoel al is gerealiseerd.",
    "fictieve-ai-case-interne-kennisbank": "Een interne AI-kennisbank kan medewerkers helpen de geldige technische passage te vinden. Vergelijk AI-zoeken met gewoon zoeken op dezelfde vijf voorbeeldvragen. Controleer bronversie, toegangsrecht en correctiewerk en leg vast wanneer een specialist nodig is.",
  },
};

export function articleSummary(locale: Locale, slug: string) {
  const summary = summaries[locale][slug];
  if (!summary) throw new Error(`Missing ${locale} summary for ${slug}`);
  return summary;
}

const seoDescriptions: Record<Locale, Record<string, string>> = {
  en: {
    "metal-am-supplier-whole-batch-evidence": "Metal AM supplier qualification: compare accepted batch quantity, post-processing, inspection evidence and replacement lead time before award.",
    "laser-cutting-supplier-independence-check": "Laser-cutting supplier due diligence: verify legal entities, ownership, service and parts before treating two brands as independent options.",
    "fictional-ai-case-internal-knowledge-search": "AI knowledge search for technical service: compare source passages, versions and access controls with ordinary search in a practical trial.",
    "fictional-ai-case-tender-document-review": "Compare tender requirements and revisions with AI-assisted document review. Keep sources traceable and commercial approval with your team.",
    "fictional-ai-case-meeting-follow-up": "AI meeting notes: prepare draft decisions and actions from an authorised transcript, with source checks, named owners and review before follow-up.",
    "fictional-ai-case-service-request-intake": "Prepare customer requests for review with AI-assisted intake. Keep attachments, missing fields and sources visible before an employee decides the next step.",
    "industrial-ai-decision-loop-manufacturing": "Learn how manufacturers connect signals, operational context, decision ownership and feedback to move industrial AI from insight to governed action.",
    "what-is-industrial-competitive-intelligence": "A practical guide to industrial competitive intelligence: define a decision, test public sources and separate supported findings from assumptions.",
    "what-public-images-can-reveal-about-industrial-capabilities": "How to assess public facility photographs and videos as industrial evidence while respecting uncertainty about timing, capacity and output.",
    "separate-evidence-assessment-inference-osint": "Learn to separate direct evidence, analyst assessment and inference in public-source research, with traceable sources and visible uncertainty.",
    "how-industrial-companies-expose-competitive-information": "How public websites, vacancies and images can reveal industrial context in combination—and how to review your own disclosures proportionately.",
    "battery-factory-from-pilot-to-commercial-scale": "A battery factory's announced GWh target is not actual output. The EU Battery Booster Facility highlights the shift from pilot to commercial production.",
    "asml-capacity-plans-reading-manufacturing-forecasts": "ASML's EUV and DUV capacity plans are forecasts, not delivered output. Learn to distinguish capability, orders, deliveries and scenarios.",
  },
  nl: {
    "ai-meetrapport-controleren-waarden-eenheden": "Controleer waarden, eenheden en bronnen bij AI-ondersteunde voorbereiding van meetrapporten. Met vijf oefenregels, versiecontrole en menselijke beoordeling.",
    "werkbon-tekeningrevisie-controleren-voor-productie": "Werkbon en tekeningrevisie controleren: test vijf voorbeeldwerkbonnen met vaste regels, begrensde AI-extractie en menselijke vrijgave.",
    "ai-lasnaadinspectie-test-bestaande-fotos": "AI voor lasnaadinspectie testen: gebruik één lasnaadtype, vaste foto's, vaklabels, foutentelling en menselijke kwaliteitsvrijgave.",
    "ai-productieplanning-maakindustrie-orderfamilie": "AI voor productieplanning: vergelijk één orderfamilie eerlijk met historische orders, een nulmeting, duidelijke criteria en menselijke vrijgave.",
    "marktanalyse-maakindustrie-meerdere-indicatoren": "Marktanalyse voor de maakindustrie: vertaal CBS-sectorsignalen naar een onderbouwde marktshortlist met technische fit en controleerbare bronnen.",
    "herkomst-composietgrondstoffen-leveranciersrisico": "Controleer bij de inkoop van composietgrondstoffen de herkomst, gedeelde leverrisico’s en technische geschiktheid van een alternatief.",
    "fictieve-ai-case-aanbestedingsdocumenten-vergelijken": "Vergelijk aanbestedingsdocumenten met AI. Orden eisen en wijzigingen met bronverwijzingen, versiecontrole en technische en commerciële beoordeling.",
    "fictieve-ai-case-gespreksverslagen-automatiseren": "AI voor gespreksverslagen: bereid besluiten en acties voor uit een toegestaan transcript, met broncontrole, duidelijke eigenaren en goedkeuring vóór opvolging.",
    "fictieve-ai-case-klantaanvragen-automatiseren": "AI voor technische offerteaanvragen: controleer onderdeel, hoeveelheid, materiaal, tekening en gewenste datum vóór menselijke calculatie.",
    "industriele-ai-beslislus-productie": "Zo verbindt u signalen, operationele context, besliseigenaarschap en feedback om industriële AI van inzicht naar beheerst handelen te brengen.",
    "wat-is-industriele-concurrentie-intelligentie": "Onderzoek concurrentie in vijf stappen: kies uw concurrenten, vergelijk hun aanbod en toets claims met openbare bronnen. Met een voorbeeld uit de maakindustrie.",
    "wat-publieke-beelden-vertellen-over-industriele-capaciteiten": "Zo beoordeelt u openbare foto's en video's als industrieel bewijs zonder meer te concluderen over planning, capaciteit of productie dan de bron toelaat.",
    "onderscheid-tussen-bewijs-beoordeling-en-gevolgtrekking": "Leer waarneming, beoordeling en gevolgtrekking te scheiden in openbaar bronnenonderzoek, met herleidbare bronnen en zichtbare onzekerheid.",
    "hoe-industriele-bedrijven-concurrentie-informatie-prijsgeven": "Websites, vacatures en beelden kunnen samen meer over een industriebedrijf onthullen. Lees hoe u eigen openbaarmakingen proportioneel beoordeelt.",
    "wat-bewijst-een-aangekondigde-fabrieksuitbreiding": "Fabrieksuitbreiding volgen als leverancier: onderscheid investeringsbesluit, werkpakket en inkooproute voordat u calculatietijd reserveert.",
    "batterijfabriek-van-proefproductie-naar-commerciele-schaal": "Aangekondigde batterijcapaciteit is geen gerealiseerde productie. De EU Battery Booster Facility toont de stap van proefserie naar commerciële schaal.",
    "fictieve-ai-case-interne-kennisbank": "Test een AI-kennisbank voor technische service op bronversies, toegangsrechten en correctiewerk. Vergelijk met gewoon zoeken, met een testblad voor vijf vragen.",
  },
};

export function articleMetadataDescription(locale: Locale, slug: string, fallback: string) {
  return seoDescriptions[locale][slug] ?? fallback;
}

export function articleMetadataTitle(locale: Locale, slug: string, fallback: string) {
  const conciseTitles: Record<Locale, Record<string, string>> = {
    en: {
      "metal-am-supplier-whole-batch-evidence": "Metal AM Supplier: Whole-Batch Evidence",
      "laser-cutting-supplier-independence-check": "Laser-Cutting Supplier Independence Check",
      "fictional-ai-case-internal-knowledge-search": "AI Knowledge Search for Technical Service",
      "fictional-ai-case-tender-document-review": "AI Tender Document Review: Requirements and Changes",
      "fictional-ai-case-meeting-follow-up": "AI Meeting Notes and Reviewed Action Lists",
      "fictional-ai-case-service-request-intake": "AI Customer Request Intake: Prepare and Review",
      "industrial-ai-decision-loop-manufacturing": "Industrial AI Decision Loops in Manufacturing",
      "what-public-images-can-reveal-about-industrial-capabilities": "Public Images as Evidence of Industrial Capabilities",
      "separate-evidence-assessment-inference-osint": "Evidence, Assessment and Inference in OSINT",
      "how-industrial-companies-expose-competitive-information": "How Industrial Firms Expose Competitive Information",
      "what-a-factory-expansion-announcement-proves": "ASML Factory Expansion: Claim Versus Evidence",
      "factory-opening-versus-full-production-infineon": "Infineon Fab: Opening Versus Full Production",
      "battery-factory-from-pilot-to-commercial-scale": "Battery Factory: Pilot to Commercial Scale",
    },
    nl: {
      "ai-meetrapport-controleren-waarden-eenheden": "AI bij meetrapporten: waarden en eenheden controleren",
      "werkbon-tekeningrevisie-controleren-voor-productie": "Werkbon en tekeningrevisie controleren",
      "herkomst-composietgrondstoffen-leveranciersrisico": "Herkomst van composietgrondstoffen controleren",
      "ai-lasnaadinspectie-test-bestaande-fotos": "AI-lasnaadinspectie: test met bestaande foto's",
      "ai-productieplanning-maakindustrie-orderfamilie": "AI-productieplanning: test één orderfamilie",
      "marktanalyse-maakindustrie-meerdere-indicatoren": "Marktanalyse maakindustrie: van cijfer naar marktkeuze",
      "fictieve-ai-case-interne-kennisbank": "AI-kennisbank voor technische service testen",
      "fictieve-ai-case-aanbestedingsdocumenten-vergelijken": "AI voor aanbestedingsdocumenten: eisen vergelijken",
      "fictieve-ai-case-gespreksverslagen-automatiseren": "AI voor gespreksverslagen en actielijsten",
      "fictieve-ai-case-klantaanvragen-automatiseren": "AI voor offerteaanvragen: controle vóór calculatie",
      "industriele-ai-beslislus-productie": "Beslislussen voor industriële AI in productie",
      "wat-is-industriele-concurrentie-intelligentie": "Onderzoek concurrentie: vijf stappen voor de industrie",
      "wat-publieke-beelden-vertellen-over-industriele-capaciteiten": "Openbare beelden en industriële capaciteit",
      "onderscheid-tussen-bewijs-beoordeling-en-gevolgtrekking": "Bewijs en gevolgtrekking in bronnenonderzoek",
      "hoe-industriele-bedrijven-concurrentie-informatie-prijsgeven": "Onbedoelde blootstelling van bedrijfsinformatie",
      "wat-bewijst-een-aangekondigde-fabrieksuitbreiding": "Fabrieksuitbreiding volgen als leverancier",
      "nieuwe-fabriek-openen-versus-volledig-produceren": "Infineon-fabriek: opening versus productie",
      "batterijfabriek-van-proefproductie-naar-commerciele-schaal": "Batterijfabriek: van proef naar productie",
    },
  };
  if (conciseTitles[locale][slug]) return conciseTitles[locale][slug];
  if (slug === "asml-capacity-plans-reading-manufacturing-forecasts") return "ASML Capacity Plans: Reading the Manufacturing Forecast";
  if (slug === "asml-capaciteitsprognose-wat-zeggen-de-cijfers") return "ASML-capaciteitsprognose: wat zeggen de cijfers?";
  return fallback;
}
