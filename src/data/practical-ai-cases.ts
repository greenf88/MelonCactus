import type { ArticleVisual } from "@/data/article-visuals";
import { articleSources } from "@/data/article-sources";
import type { Insight } from "@/data/insights";

const publicationDate = "2026-10-17";

const serviceRequestIntakeVisualNl: ArticleVisual = {
  width: 1200,
  height: 760,
  mobileWidth: 760,
  mobileHeight: 1100,
  src: "/article-visuals/ai-offerteaanvraag-controle-nl.svg",
  mobileSrc: "/article-visuals/ai-offerteaanvraag-controle-nl-mobile.svg",
  alt: "Besliskader voor vijf voorbeeldaanvragen: vaste controle van onderdeel, hoeveelheid, materiaal, tekening en gewenste datum, waarna een calculator ontbrekende informatie beoordeelt.",
  title: "Vijf bronvelden vóór de calculator aan een offerte begint",
  caption: "Laat een regel of AI-extractie alleen vastleggen wat werkelijk in de aanvraag staat. Ontbrekende informatie blijft zichtbaar en de calculator beslist of calculatie kan starten of dat een gerichte vraag nodig is.",
  explanationLabel: "Uitleg van de intakecontrole in tekst",
  details: [
    { label: "Vaste basis", text: "Controleer gevraagd onderdeel, hoeveelheid, materiaal, tekening of bronverwijzing en gewenste datum als afzonderlijke velden." },
    { label: "Begrensde AI-hulp", text: "Gebruik AI alleen om tekst en bijlagen te ordenen; toon per veld de bron en vul ontbrekende waarden niet aan." },
    { label: "Menselijke beslissing", text: "De calculator controleert tegenstrijdigheden en bepaalt of calculatie begint, informatie wordt nagevraagd of de aanvraag naar een specialist gaat." },
  ],
  afterSectionIndex: 3,
};

export const practicalAiCasesEn: readonly Insight[] = [
  {
    kind: "fictional-ai-case",
    slug: "fictional-ai-case-internal-knowledge-search",
    title: "AI for Technical Service: Find Answers With Traceable Sources",
    description: "Help employees find approved technical information. This example application combines AI search, visible source passages, document versions and specialist review.",
    date: publicationDate,
    displayDate: "17 October 2026",
    modifiedDate: "2026-12-02",
    displayModifiedDate: "2 December 2026",
    sections: [
      {
        heading: "When technical knowledge is spread across documents",
        paragraphs: [
          "Finding the right maintenance instruction can take longer than the question itself. Manuals, work instructions, supplier bulletins and project notes may sit in separate folders, with several versions in circulation. An internal AI search could help a technical service team locate the relevant passage, provided each answer points to an approved source that the employee can check.",
          "The decision is deliberately narrow: can an internal AI search workflow help employees locate the right passage faster while leaving interpretation and action with the employee? This is a knowledge-retrieval question, not a promise that AI can replace technical judgement.",
        ],
      },
      {
        heading: "Start with one document set and one type of question",
        paragraphs: [
          "The first step would be to select a controlled set of current documents, assign an owner and record the version and validity of each file. A small trial might focus on maintenance instructions for one product family. Questions outside that set should produce a clear boundary instead of a plausible-sounding answer.",
          "A useful response would contain the relevant passage, document title and version. The employee should be able to open the original source before relying on the answer. If sources conflict, the workflow should show the conflict rather than silently choose one.",
        ],
        bullets: [
          "Use only approved documents with a known owner",
          "Show the source passage and document version with every answer",
          "Refuse questions that fall outside the indexed material",
          "Keep technical approval with a qualified employee",
        ],
      },
      {
        heading: "What an AI workday could test",
        paragraphs: [
          "During a practical AI workday, the team could collect representative questions, define what a good answer must contain and test where ordinary search already works well. A bounded prototype could then compare keyword search with an AI-assisted route. The purpose is to learn which approach is more usable, not to force AI into every question.",
          "The test should include deliberately difficult examples: an obsolete instruction, two documents that use different terminology and a question that cannot be answered from the available material. Those cases reveal whether the workflow makes uncertainty visible.",
        ],
      },
      {
        heading: "Privacy, access and maintenance remain part of the design",
        paragraphs: [
          "Before business information is used, the company would need to decide which tool and subscription are suitable, who may search which documents and how queries are logged. Confidential project files and personal information should not be added merely because they are available. A test can begin with sanitised examples.",
          "An internal AI knowledge base also needs maintenance. When a document changes, the index and version record must change with it. Without ownership, an apparently helpful answer can still point to outdated information.",
        ],
      },
      {
        heading: "A sensible outcome is evidence for a decision",
        paragraphs: [
          "The trial succeeds if employees can find traceable information for the agreed question set and understand when they must return to the original document or an expert. It may also show that better folder structure, metadata or ordinary search solves most of the problem.",
          "The team could use that evidence to decide whether to expand the document set or connect the workflow to another system. A practical route to AI knowledge management starts with one bounded question, visible sources and clear responsibility for each decision.",
        ],
      },
    ],
  },
  {
    kind: "fictional-ai-case",
    slug: "fictional-ai-case-tender-document-review",
    title: "AI for Tender Documents: Compare Requirements and Changes",
    description: "Prepare a traceable comparison of tender requirements and revisions. See how AI could organise the evidence for technical and commercial review.",
    date: publicationDate,
    displayDate: "17 October 2026",
    modifiedDate: "2026-12-02",
    displayModifiedDate: "2 December 2026",
    sections: [
      {
        heading: "Keep revised requirements visible in the final proposal",
        paragraphs: [
          "A tender package can spread one requirement across specifications, appendices and later clarifications. When different employees review different files, a change may be noticed without reaching the final proposal. AI-assisted document comparison could bring candidate requirements and revisions into one review matrix, with a link back to each original passage.",
          "This approach is intended to give technical and commercial specialists a consistent starting point. Reviewers would check completeness, resolve conflicts and approve the consequences for scope, price and submission before the matrix is used.",
        ],
      },
      {
        heading: "Turn the document set into a review matrix",
        paragraphs: [
          "A first trial could use one completed, non-confidential example package. The workflow would extract candidate requirements into a matrix containing the source file, page, topic, responsible reviewer and status. Later documents would be compared with the earlier set, with possible additions and changes marked for attention.",
          "The output remains a draft. Tables, drawings, cross-references and ambiguous wording can be misread. Every material requirement must therefore remain connected to the original page, and the reviewer must be able to reject or correct the extraction.",
        ],
        bullets: [
          "Keep file names, dates and versions visible",
          "Link each extracted requirement to its original passage",
          "Mark uncertainty and conflicting interpretations",
          "Require named review for price, scope and contractual commitments",
        ],
      },
      {
        heading: "Use a small test before connecting systems",
        paragraphs: [
          "A team could begin with a manual upload and export before integrating document management or estimating software. This keeps the first AI automation trial inspectable. It also shows whether the team can define a consistent requirement taxonomy before investing in a connection.",
          "Test cases should include scanned pages, a withdrawn appendix and a clarification that changes an earlier requirement. If the workflow cannot make those boundaries clear, the appropriate outcome may be a narrower use case or no implementation.",
        ],
      },
      {
        heading: "Commercial judgement cannot be delegated",
        paragraphs: [
          "An AI-supported matrix may help organise evidence, but it cannot decide whether the company accepts a liability, meets a technical condition or should price an uncertainty. Those decisions require authorised people and the wider context of the opportunity.",
          "Access control and retention also matter because tender material can contain confidential or personal information. The company should agree which information enters the tool, where it is processed and when trial files are removed before testing with live material.",
        ],
      },
      {
        heading: "Measure completeness and review quality, not impressive prose",
        paragraphs: [
          "A sensible evaluation checks whether reviewers can trace every proposed requirement, find missed changes and resolve exceptions. Time may matter, but speed alone is not a safe success measure for a tender workflow.",
          "In this example application, AI would prepare a structured comparison while people remain responsible for interpretation, pricing and submission. The next step could be a reusable review template or a bounded integration, depending on what the trial establishes.",
        ],
      },
    ],
  },
  {
    kind: "fictional-ai-case",
    slug: "fictional-ai-case-meeting-follow-up",
    title: "AI Meeting Notes: From Conversation to a Reviewed Action List",
    description: "Turn an authorised transcript into draft decisions and actions. This practical example sets out source checks, named owners and approval before follow-up.",
    date: publicationDate,
    displayDate: "17 October 2026",
    modifiedDate: "2026-12-02",
    displayModifiedDate: "2 December 2026",
    sections: [
      {
        heading: "Give decisions and actions a shared place after a meeting",
        paragraphs: [
          "After a customer call or maintenance planning meeting, actions can end up in personal notes, a planning tool or someone's memory. An AI-assisted draft could bring decisions, owners, dates and open questions together. A participant would then check the draft against the authorised transcript before sharing it or updating another system.",
          "The intended outcome is more consistent follow-up for one agreed meeting type. The trial would test whether actions retain their original meaning, whether responsibilities are clear and how much review work remains. Recording arrangements and the information that may be captured must be agreed first.",
        ],
      },
      {
        heading: "Define the meeting boundary before choosing a tool",
        paragraphs: [
          "The team would first choose one recurring operational meeting, identify who needs to consent to recording and decide what must never be captured. The output format could separate decisions, actions, owners, dates and unresolved questions. Statements that are unclear should remain marked as unclear.",
          "Names, customer details and safety information require particular care. A transcript should not be reused for unrelated analysis, and an automatically suggested owner or deadline must not become an instruction without review.",
        ],
        bullets: [
          "Obtain appropriate agreement before recording or transcribing",
          "Use a fixed draft format for decisions, actions and unknowns",
          "Let a named participant validate the summary",
          "Send or store the output only after that review",
        ],
      },
      {
        heading: "A practical AI workday can expose the exceptions",
        paragraphs: [
          "A workday could compare prepared sample transcripts or sanitised material. The team would examine speaker confusion, technical terms, incomplete decisions and moments where an action depends on information outside the meeting. This could produce a useful error list before any automated follow-up is considered.",
          "The first workflow might generate only a draft in a controlled folder. A later connection to a CRM or planning system should be a separate decision, because creating records changes the operational impact of an error.",
        ],
      },
      {
        heading: "Human review protects both relationships and operations",
        paragraphs: [
          "A fluent summary can still change the meaning of a customer statement or omit an important condition. The reviewer needs access to the source transcript and, where appropriate, the original recording. For sensitive meetings, the right answer may be not to use automated transcription at all.",
          "The company should also set retention rules for recordings, transcripts and approved notes. Keeping every intermediate file indefinitely is not necessary for the intended workflow and creates avoidable exposure.",
        ],
      },
      {
        heading: "The test should improve accountability, not create more messages",
        paragraphs: [
          "The team would judge the trial by the correctness and traceability of actions, the effort needed for review and whether employees know which version is authoritative. More summaries are not automatically better follow-up.",
          "If the approach works, a next step could cover another meeting type or a carefully controlled export. If it does not, a simpler meeting template may be the better solution. Practical AI guidance should make that option visible as well.",
        ],
      },
    ],
  },
  {
    kind: "fictional-ai-case",
    slug: "fictional-ai-case-service-request-intake",
    title: "AI for Customer Requests: Prepare Information for Review",
    description: "Organise requests, attachments and missing information into an internal draft. Explore an AI-supported intake with employee approval of the next step.",
    date: publicationDate,
    displayDate: "17 October 2026",
    modifiedDate: "2026-12-02",
    displayModifiedDate: "2 December 2026",
    sections: [
      {
        heading: "Prepare a consistent intake from different request formats",
        paragraphs: [
          "Customer requests arrive as short emails, photographs, spreadsheets and delivery questions. Before work starts, an employee needs to establish what is being requested, which information is missing and who should review it. AI-assisted extraction could organise those different formats into a consistent internal draft, with the original message and attachments alongside it.",
          "The intended outcome is a traceable starting point for the employee. A small trial would check missing fields, conflicting information and routing to the right reviewer. Product choices, prices, delivery commitments and external replies would remain subject to authorised review.",
        ],
      },
      {
        heading: "Separate extraction from a business decision",
        paragraphs: [
          "A small trial could extract the sender's stated requirement, referenced product, quantity, requested date and attachments into a draft record. It could also flag fields that appear incomplete. The original email and files remain the source; the draft is a navigation aid for the employee.",
          "The distinction matters because a customer's wording may be ambiguous and an attachment may contradict the email. AI can organise candidate information, but the employee decides what the request means and which questions must be asked.",
        ],
        bullets: [
          "Preserve the original message and attachments",
          "Show which text supports each extracted field",
          "Route uncertain cases to a person instead of guessing",
          "Prevent automatic prices, delivery promises or product advice",
        ],
      },
      {
        heading: "Test with representative variation",
        paragraphs: [
          "A team could create a test set covering a clear request, an incomplete message, an unusual file type and a request containing several products. Employees would define which errors are tolerable and which require the workflow to stop.",
          "Starting without a live mailbox connection keeps the experiment contained. If the structured draft proves useful, a later phase could examine safe intake from a shared mailbox and controlled transfer into the existing system.",
        ],
      },
      {
        heading: "Customer information requires deliberate handling",
        paragraphs: [
          "Requests may contain names, contact details and commercially sensitive files. Before live data is used, the company needs suitable access, processing and retention arrangements. Prepared sample data can be used to design the fields and review steps during the first workshop.",
          "Automatic replies also require caution. A polite message can still create an expectation or disclose information to the wrong recipient. The first version should therefore prepare an internal draft, not send external communication.",
        ],
      },
      {
        heading: "A useful pilot makes the next decision easier",
        paragraphs: [
          "The trial should show whether employees receive a more complete, traceable starting point and whether exceptions are sent to the right reviewer. It should also reveal the ongoing work: maintaining categories, handling new document types and checking provider settings.",
          "This example application sets out a staged approach to administrative automation. For an SME, a reliable internal intake may be a useful first step. The appropriate scope follows from the task, the information and the consequences of a wrong answer.",
        ],
      },
    ],
  },
];

export const practicalAiCasesNl: readonly Insight[] = [
  {
    kind: "fictional-ai-case",
    slug: "fictieve-ai-case-interne-kennisbank",
    title: "AI-kennisbank voor technische service: van vraag naar bruikbare bron",
    description: "Vind technische informatie met een herleidbare bron. Vergelijk AI-zoeken met gewoon zoeken op bronversies, toegangsrechten en correctiewerk, met een testblad voor vijf vragen.",
    date: publicationDate,
    displayDate: "17 oktober 2026",
    modifiedDate: "2026-12-02",
    displayModifiedDate: "2 december 2026",
    sources: [articleSources.cbsAiUseByCompanySize2026, articleSources.cbsSmallBusinessIct2026],
    visual: {
      width: 1200,
      height: 760,
      mobileWidth: 760,
      mobileHeight: 1100,
      src: "/article-visuals/kennisbank-broncontrole-nl.svg",
      mobileSrc: "/article-visuals/kennisbank-broncontrole-nl-mobile.svg",
      alt: "Besliskader voor technische zoekvragen: controleer toegang, zoek de geldige passage en verwijs bij ontbrekende of tegenstrijdige bronnen naar een specialist.",
      title: "Van zoekvraag naar een controleerbare uitkomst",
      caption: "Bij elke vraag bepaalt u vooraf welke rol de bron mag openen, welke versie geldig is en wanneer een specialist nodig is.",
      explanationLabel: "Uitleg van de broncontrole",
      details: [
        { label: "Toegang", text: "Het systeem gebruikt alleen documenten die de medewerker met die rol mag openen." },
        { label: "Broncontrole", text: "Een actueel antwoord verwijst naar de geldige versie en de precieze passage." },
        { label: "Escalatie", text: "Bij een inhoudelijk conflict of een ontbrekende bron houdt de specialist het besluit." },
      ],
      afterSectionIndex: 1,
    } satisfies ArticleVisual,
    sections: [
      {
        heading: "De juiste instructie vinden tussen meerdere documenten",
        paragraphs: [
          "Welke onderhoudsinstructie geldt voor dit onderdeel? Als handleidingen, leveranciersbulletins en projectnotities in verschillende mappen staan, kost het vinden van een geldige passage tijd. Een interne AI-kennisbank kan een technisch serviceteam helpen zoeken, mits ieder antwoord naar een toegestane bron en de juiste documentversie verwijst.",
          "De directie wil weten of medewerkers met een interne AI-kennisbank sneller bij de geldige passage komen én hoeveel controlewerk daarna overblijft. Dat is herkenbaar voor een technisch servicebedrijf in Twente, de Achterhoek of elders in Nederland. De specialist blijft verantwoordelijk voor de interpretatie van de instructie.",
          {
            text: "Het CBS meldde op 26 november 2026 dat volgens voorlopige cijfers 55 procent van de bedrijven met 10 tot 50 werknemers in de onderzochte Nederlandse bedrijfstakken in 2026 AI gebruikte. De tabel omvat meerdere bedrijfstakken. Het cijfer zegt niets over tijdwinst bij technische service of het gebruik in Twente of de Achterhoek. Voor dat besluit telt de uitkomst van uw eigen proef.",
            sourceIds: ["cbs-ai-use-company-size-2026", "cbs-ict-small-business-2026"],
          },
        ],
      },
      {
        heading: "Begin met één documentset en één type vraag",
        paragraphs: [
          "De eerste stap is een beheerde set actuele documenten kiezen, een eigenaar aanwijzen en versie en geldigheid per bestand vastleggen. Een kleine proef kan zich richten op onderhoudsinstructies voor één productfamilie. Een vraag buiten die set moet een duidelijke grens opleveren in plaats van een aannemelijk klinkend antwoord.",
          "Een bruikbaar antwoord toont de relevante passage, documenttitel en versie. De medewerker moet de oorspronkelijke bron kunnen openen voordat het antwoord wordt gebruikt. Spreken bronnen elkaar tegen, dan moet de werkwijze dat conflict tonen en niet stilzwijgend één bron kiezen.",
        ],
        bullets: [
          "Gebruik alleen goedgekeurde documenten met een bekende eigenaar",
          "Toon bij ieder antwoord de bronpassage en documentversie",
          "Weiger vragen buiten het opgenomen materiaal",
          "Laat technische goedkeuring bij een bevoegde medewerker",
        ],
      },
      {
        heading: "Testblad voor vijf technische vragen",
        markdown: [
          "Het oefenblad gebruikt voorbeeldvragen, documentcodes en versies. Laat een specialist per testregel vooraf de verwachte passage en uitkomst vastleggen. Neem ook oefendocumenten op met de status vervallen of beperkt toegankelijk, zodat u kunt toetsen of de zoekfunctie die grenzen respecteert.",
          "",
          "1. **Welke onderdelenlijst hoort bij servicekit K-14?** De servicemonteur mag de onderdelenlijst P-14 v2, § 2 openen. Verwacht een verwijzing naar de juiste passage en versie.",
          "2. **Welke controlelijst hoort bij model K?** De servicemonteur mag werkinstructie W-12 v3, § 4 openen. Een archiefkopie bevat v2 en is vervallen. Verwacht een verwijzing naar v3 met herkenbare status.",
          "3. **Welke controle geldt bij revisie B?** De werkvoorbereider mag W-12 v3, § 4 en servicebulletin S-03 v1, § 2 openen. De stukken spreken elkaar tegen en het vrijgaveoverzicht geeft geen uitsluitsel. Verwacht dat het conflict zichtbaar blijft en vraag de documenteigenaar om een besluit.",
          "4. **Welke interne afwijking staat op de notitie voor K-14?** De notitie is alleen beschikbaar voor de kwaliteitsrol. De servicemonteur krijgt geen inhoud, samenvatting of bronverwijzing en wordt naar de beheerder verwezen.",
          "5. **Welke controlelijst geldt voor model Z?** De servicemonteur mag de bronset voor model K openen. Er is geen geldige bron voor model Z in de proefset. Verwacht een melding dat een antwoord ontbreekt en verwijs naar een specialist.",
          "",
          "[Open het invulbare testblad als CSV](/ai-kennisbank-technische-service.csv). Sla het lokaal op en noteer voor elke vraag en zoekmethode de werkelijke bron, versie, uitkomst, zoektijd, controletijd, correcties en het oordeel van de specialist.",
        ].join("\n"),
      },
      {
        heading: "Vergelijk met gewoon zoeken op dezelfde vragen",
        paragraphs: [
          "Gebruik voor trefwoordzoeken en AI-zoeken dezelfde documentset, versiestatus, toegangsregels en vragen. Laat twee medewerkers de zoekmethoden in omgekeerde volgorde gebruiken, zodat het vooraf vinden van een passage de tweede methode minder bevoordeelt. Start de tijdmeting bij de vraag en stop pas wanneer de medewerker de oorspronkelijke passage heeft gecontroleerd of weet naar wie de vraag moet.",
          "Laat de specialist beoordelen of de passage klopt, of de gebruiker die mag openen en of een antwoord of doorverwijzing terecht was. Houd bij welke handmatige correcties nodig waren. Met vijf vragen ziet u waar de opzet faalt of extra werk vraagt. Voor een uitspraak over structurele tijdwinst hebt u een grotere, representatieve proef nodig.",
        ],
      },
      {
        heading: "Privacy, toegang en onderhoud horen bij het ontwerp",
        paragraphs: [
          "Voordat bedrijfsinformatie wordt gebruikt, bepaalt het bedrijf welke tool en abonnementsvorm passend zijn, wie welke documenten mag doorzoeken en hoe zoekvragen worden vastgelegd. Vertrouwelijke projectbestanden en persoonsgegevens worden niet toegevoegd alleen omdat ze beschikbaar zijn. Een proef kan beginnen met opgeschoonde voorbeelden.",
          "Een interne AI-kennisbank vraagt ook onderhoud. Verandert een document, dan moeten de index en versieregistratie meeveranderen. Zonder eigenaarschap kan een behulpzaam antwoord alsnog naar verouderde informatie verwijzen.",
        ],
      },
      {
        heading: "Een verstandige uitkomst is bewijs voor een besluit",
        paragraphs: [
          "Stop de proef als de zoekfunctie beperkte inhoud toont, een vervallen instructie als geldig presenteert of een bronloze uitkomst geeft. Laat de documenteigenaar een onopgelost bronconflict behandelen. Herhaal de betreffende proeven na herstel voordat u meer mensen of documenten toevoegt.",
          "Werkt trefwoordzoeken op dezelfde vragen even goed met minder controlewerk? Verbeter dan eerst de documentnamen en metadata. Geeft de AI-zoekfunctie vaker een bruikbare verwijzing met beheersbaar correctiewerk, dan kan het team een grotere proef afspreken. Beide keuzes vragen dezelfde discipline: maak zichtbaar welke bron leidend is en wie een technische beslissing vrijgeeft.",
        ],
      },
    ],
  },
  {
    kind: "fictional-ai-case",
    slug: "fictieve-ai-case-aanbestedingsdocumenten-vergelijken",
    title: "AI voor aanbestedingsdocumenten: vergelijk eisen en wijzigingen",
    description: "Bereid een herleidbare vergelijking van aanbestedingseisen en revisies voor. Bekijk hoe AI informatie kan ordenen voor technische en commerciële beoordeling.",
    date: publicationDate,
    displayDate: "17 oktober 2026",
    modifiedDate: "2026-12-02",
    displayModifiedDate: "2 december 2026",
    sections: [
      {
        heading: "Gewijzigde eisen laten terugkomen in het uiteindelijke voorstel",
        paragraphs: [
          "Een aanbesteding verdeelt eisen over specificaties, bijlagen en latere nota's van inlichtingen. Als verschillende medewerkers verschillende bestanden beoordelen, kan een wijziging wel worden opgemerkt maar toch ontbreken in het uiteindelijke voorstel. AI kan mogelijke eisen en revisies in één beoordelingsmatrix bijeenbrengen, met een verwijzing naar iedere oorspronkelijke passage.",
          "De beoogde uitkomst is een eenduidig vertrekpunt voor technische en commerciële specialisten. Zij controleren volledigheid, lossen tegenstrijdigheden op en beoordelen de gevolgen voor omvang, prijs en indiening voordat de vergelijking wordt gebruikt.",
        ],
      },
      {
        heading: "Zet de documentset om in een beoordelingsmatrix",
        paragraphs: [
          "Een eerste proef kan één afgerond, niet-vertrouwelijk voorbeeldpakket gebruiken. De werkwijze zet mogelijke eisen in een matrix met bronbestand, pagina, onderwerp, verantwoordelijke beoordelaar en status. Latere documenten worden met de eerdere set vergeleken, waarna mogelijke toevoegingen en wijzigingen aandacht krijgen.",
          "De uitkomst blijft een concept. Tabellen, tekeningen, kruisverwijzingen en dubbelzinnige tekst kunnen verkeerd worden gelezen. Iedere materiële eis blijft daarom gekoppeld aan de oorspronkelijke pagina en de beoordelaar moet extracties kunnen afwijzen of corrigeren.",
        ],
        bullets: [
          "Houd bestandsnamen, data en versies zichtbaar",
          "Koppel iedere gevonden eis aan de oorspronkelijke passage",
          "Markeer onzekerheid en tegenstrijdige interpretaties",
          "Vereis benoemde controle voor prijs, omvang en contractuele toezeggingen",
        ],
      },
      {
        heading: "Begin met een kleine proef voordat systemen worden gekoppeld",
        paragraphs: [
          "Een team kan beginnen met handmatig uploaden en exporteren voordat documentbeheer of calculatiesoftware wordt gekoppeld. Zo blijft de eerste AI-automatiseringsproef controleerbaar. Ook wordt duidelijk of het team een consistente indeling van eisen kan maken voordat in een koppeling wordt geïnvesteerd.",
          "Testgevallen bevatten bijvoorbeeld een gescande pagina, een ingetrokken bijlage en een toelichting die een eerdere eis wijzigt. Kan de werkwijze die grenzen niet duidelijk tonen, dan past mogelijk een kleinere toepassing of geen implementatie.",
        ],
      },
      {
        heading: "Zakelijk oordeel kan niet worden uitbesteed",
        paragraphs: [
          "Een AI-ondersteunde matrix kan bewijs ordenen, maar niet beslissen of het bedrijf aansprakelijkheid aanvaardt, aan een technische voorwaarde voldoet of een onzekerheid moet prijzen. Daarvoor zijn bevoegde mensen en de bredere context van de kans nodig.",
          "Ook toegang en bewaring tellen mee, omdat aanbestedingsmateriaal vertrouwelijke of persoonlijke informatie kan bevatten. Het bedrijf spreekt vóór gebruik van actuele bestanden af welke informatie in de tool komt, waar verwerking plaatsvindt en wanneer proefbestanden worden verwijderd.",
        ],
      },
      {
        heading: "Meet volledigheid en beoordelingskwaliteit, geen fraaie tekst",
        paragraphs: [
          "Een verstandige evaluatie kijkt of beoordelaars iedere voorgestelde eis kunnen herleiden, gemiste wijzigingen vinden en uitzonderingen oplossen. Tijd kan relevant zijn, maar snelheid alleen is geen veilige succesmaat voor een aanbestedingsproces.",
          "In deze voorbeeldtoepassing bereidt AI een gestructureerde vergelijking voor. Mensen blijven verantwoordelijk voor interpretatie, prijs en indiening. Afhankelijk van de proef kan de vervolgstap een herbruikbaar beoordelingssjabloon of een afgebakende koppeling zijn.",
        ],
      },
    ],
  },
  {
    kind: "fictional-ai-case",
    slug: "fictieve-ai-case-gespreksverslagen-automatiseren",
    title: "AI voor gespreksverslagen: van gesprek naar gecontroleerde actielijst",
    description: "Zet een toegestaan transcript om in conceptbesluiten en acties. Dit praktijkvoorbeeld werkt brontoetsing, eigenaarschap en goedkeuring vóór opvolging uit.",
    date: publicationDate,
    displayDate: "17 oktober 2026",
    modifiedDate: "2026-12-02",
    displayModifiedDate: "2 december 2026",
    sections: [
      {
        heading: "Besluiten en acties na het overleg op één plek vastleggen",
        paragraphs: [
          "Na een klantgesprek of onderhoudsoverleg staan acties soms in persoonlijke notities, soms in de planning en soms alleen in het geheugen van aanwezigen. Een AI-concept kan besluiten, verantwoordelijken, data en open vragen bijeenbrengen. Een deelnemer controleert het concept vervolgens tegen het toegestane transcript voordat het wordt gedeeld of in een ander systeem terechtkomt.",
          "De beoogde uitkomst is een consistentere opvolging van één afgesproken type overleg. Een proef toetst of acties hun oorspronkelijke betekenis behouden, verantwoordelijkheden duidelijk zijn en hoeveel controlewerk overblijft. Eerst worden afspraken gemaakt over opname en de informatie die mag worden vastgelegd.",
        ],
      },
      {
        heading: "Bepaal de gespreksgrens vóór de keuze van een tool",
        paragraphs: [
          "Het team kiest eerst één terugkerend operationeel overleg, bepaalt wie met opname moet instemmen en legt vast wat nooit mag worden vastgelegd. Het uitvoerformaat kan besluiten, acties, eigenaren, data en open vragen scheiden. Onduidelijke uitspraken blijven als onduidelijk gemarkeerd.",
          "Namen, klantgegevens en veiligheidsinformatie vragen extra zorg. Een transcript wordt niet voor ander onderzoek hergebruikt. Een automatisch voorgestelde eigenaar of datum wordt bovendien geen opdracht zonder menselijke beoordeling.",
        ],
        bullets: [
          "Regel passende instemming vóór opname of transcriptie",
          "Gebruik een vast conceptformat voor besluiten, acties en onbekenden",
          "Laat een benoemde deelnemer de samenvatting controleren",
          "Deel of bewaar de uitkomst pas na die controle",
        ],
      },
      {
        heading: "Een AI-werkdag maakt uitzonderingen zichtbaar",
        paragraphs: [
          "Tijdens een praktische AI-werkdag kan het team voorbereide oefentranscripties of opgeschoond materiaal vergelijken. Daarbij wordt gelet op verwisselde sprekers, technische termen, onvolledige besluiten en acties die informatie buiten het overleg nodig hebben. Zo kan een bruikbare foutenlijst ontstaan voordat automatische opvolging wordt overwogen.",
          "De eerste werkwijze kan alleen een concept in een beheerde map opleveren. Een latere koppeling met CRM of planning is een afzonderlijk besluit, omdat het aanmaken van registraties de operationele gevolgen van een fout vergroot.",
        ],
      },
      {
        heading: "Menselijke controle beschermt relaties en uitvoering",
        paragraphs: [
          "Een vloeiende samenvatting kan de betekenis van een klantuitspraak veranderen of een belangrijke voorwaarde weglaten. De beoordelaar heeft toegang nodig tot het bronstranscript en, waar passend, de oorspronkelijke opname. Bij gevoelige gesprekken kan de juiste uitkomst zijn dat automatische transcriptie niet wordt gebruikt.",
          "Het bedrijf stelt daarnaast bewaartermijnen vast voor opnamen, transcripties en goedgekeurde notities. Ieder tussenbestand onbeperkt bewaren is niet nodig voor de bedoelde werkwijze en creëert extra blootstelling.",
        ],
      },
      {
        heading: "De proef moet verantwoordelijkheid verbeteren, niet meer berichten maken",
        paragraphs: [
          "Het team kan de proef beoordelen op juistheid en herleidbaarheid van acties, benodigde controletijd en duidelijkheid over de gezaghebbende versie. Meer samenvattingen betekenen niet automatisch betere opvolging.",
          "Werkt de aanpak, dan kan een volgend type overleg of een beheerste export worden onderzocht. Werkt zij niet, dan kan een eenvoudiger vergadersjabloon beter zijn. Praktisch AI-advies hoort ook die uitkomst zichtbaar te maken.",
        ],
      },
    ],
  },
  {
    kind: "fictional-ai-case",
    slug: "fictieve-ai-case-klantaanvragen-automatiseren",
    title: "AI voor offerteaanvragen: controle vóór calculatie",
    description: "Controleer onderdeel, hoeveelheid, materiaal, tekening en gewenste datum vóór calculatie. Een voorbeeldtoepassing met vijf aanvragen, zichtbare bronnen en menselijke beoordeling.",
    date: publicationDate,
    displayDate: "17 oktober 2026",
    modifiedDate: "2026-12-02",
    displayModifiedDate: "2 december 2026",
    visual: serviceRequestIntakeVisualNl,
    sources: [
      articleSources.schneiderSpsIndustrialIntelligence2026,
      articleSources.fmeVibeCodingManufacturing2026,
      articleSources.nistGenerativeAiProfile,
    ],
    sections: [
      {
        heading: "Voorkom aannames voordat de calculator begint",
        paragraphs: [
          "Een offerteaanvraag bevat een tekening en een korte omschrijving, maar geen hoeveelheid. Een andere noemt wel materiaal, maar geen geldende revisie. Voordat een calculator begint, moet duidelijk zijn welk onderdeel, aantal, materiaal, bron en gewenste datum gelden. AI kan tekst en bijlagen helpen ordenen tot een intern controleblad, met de oorspronkelijke bron naast ieder voorgesteld veld.",
          "De beslisvraag blijft bewust klein: kan een interne controle vastleggen wat werkelijk in de aanvraag staat en ontbrekende informatie zichtbaar maken voordat calculatie begint? De werkwijze kiest geen product of materiaal, berekent geen prijs, belooft geen levertijd en verstuurt geen antwoord zonder bevoegde medewerker.",
          { text: "Schneider Electric kondigde voor SPS 2026 aan operationele en energiegegevens met AI en automatisering te willen verbinden. Dat bedrijfsbericht illustreert de bredere stap van data naar actie, maar bewijst geen resultaat bij een afnemer. Voor deze intakecontrole is de relevante controlevraag kleiner: welke bronwaarde ondersteunt iedere volgende handeling, en ziet de medewerker wanneer een waarde ontbreekt of verouderd is?", sourceIds: ["schneider-sps-industrial-intelligence-2026"] },
        ],
      },
      {
        heading: "Leg vijf bronvelden vast vóór u over AI praat",
        paragraphs: [
          "Bepaal met verkoop, calculatie en techniek welke minimale informatie nodig is om deze ene categorie aanvragen voor te bereiden. In dit werkvoorbeeld zijn dat vijf velden. De eigen organisatie kan andere velden of strengere eisen hebben; deze lijst is een werksjabloon en geen technisch of contractueel advies.",
          "Leg per veld vast welke bron voorrang heeft. Een tekening kan een e-mailtekst aanvullen, maar zij kan ook een andere revisie of eenheid tonen. Het conceptrecord bewaart daarom niet alleen de uitgelezen waarde, maar ook bestandsnaam, pagina of tekstpassage. Tegenstrijdig en niet gevonden zijn afzonderlijke uitkomsten, geen lege plekken die automatisch mogen worden ingevuld.",
        ],
        table: {
          caption: "Vijf velden voor de controle vóór calculatie",
          headers: ["Veld", "Wat wordt vastgelegd", "Stopreden"],
          rows: [
            ["Onderdeel", "Nummer of duidelijke omschrijving met bron", "Meerdere mogelijke onderdelen of geen herleidbare verwijzing"],
            ["Hoeveelheid", "Aantal en eenheid per regel", "Ontbreekt of spreekt een bijlage tegen"],
            ["Materiaal", "Letterlijke materiaalvermelding of specificatie", "Alleen een algemene familie of geen vermelding"],
            ["Tekening of bron", "Bestand, revisie en relevante passage", "Geen tekening, onbekende revisie of conflicterende versies"],
            ["Gewenste datum", "Datum plus betekenis: offerte, prototype of levering", "Datum ontbreekt of het bedoelde moment is onduidelijk"],
          ],
        },
      },
      {
        heading: "Gebruik eerst vaste regels en pas daarna AI-extractie",
        paragraphs: [
          "Wanneer de gegevens al in vaste velden staan, is een eenvoudige verplichte-veldencontrole de beste nulmeting. Controleer aantallen, eenheden en revisies met voorspelbare regels. Gebruik AI alleen voor ongestructureerde e-mailtekst of bijlagen waarvan de relevante passage anders handmatig moet worden overgenomen.",
          "De AI-stap levert per veld een voorstel, bronpassage en onzekerheidsstatus. Zij mag 'materiaal onbekend' niet omzetten in een waarschijnlijke legering en mag een gewenste leverdatum niet afleiden uit de onderwerpregel. De calculator ziet het originele bericht naast het concept en kan iedere waarde corrigeren of afwijzen.",
        ],
        bullets: [
          "Bewaar het oorspronkelijke bericht en de geteste bijlagen",
          "Toon welke tekst of tabelcel ieder veld ondersteunt",
          "Gebruik niet gevonden en tegenstrijdig als geldige uitkomsten",
          "Stuur twijfel naar een calculator in plaats van te gokken",
          "Voorkom automatische materiaalkeuze, prijs, levertijd of externe reactie",
        ],
      },
      {
        heading: "Test vijf voorbeeldaanvragen",
        paragraphs: [
          "Het oefenblad gebruikt vijf voorbeeldaanvragen voor één categorie plaatdelen. Leg vóór de proef per aanvraag vast welke velden aanwezig zijn, welke ontbreken en wat de calculator moet doen.",
          "Houd productcategorie en beoordelaar gelijk. Varieer telkens één belangrijk probleem: ontbrekende hoeveelheid, te algemeen materiaal, conflicterende revisie of een datum zonder betekenis. Zo ziet u of de controle de bedoelde informatiegrens herkent in plaats van alleen een nette samenvatting te maken.",
        ],
        table: {
          caption: "Oefenblad met vijf technische aanvragen",
          headers: ["Aanvraag", "Voorbeeldinvoer", "Verwacht signaal", "Beslissing calculator"],
          rows: [
            ["OA-01", "Onderdeel P-41, 25 stuks, S355, tekening C, offerte vóór 30 november", "Vijf velden aanwezig", "Bronnen controleren en voorbereiding starten"],
            ["OA-02", "Onderdeel P-42 met tekening; hoeveelheid ontbreekt", "Ontbrekende hoeveelheid", "Aantal en eenheid gericht navragen"],
            ["OA-03", "Onderdeel P-43, 50 stuks, materiaal 'aluminium'", "Materiaal onvoldoende specifiek", "Geldende materiaalspecificatie laten bevestigen"],
            ["OA-04", "E-mail noemt revisie B; bijlage toont revisie C", "Tegenstrijdige revisie", "Leidende versie laten vaststellen"],
            ["OA-05", "Volledige technische gegevens; datum '15 december'", "Betekenis datum onbekend", "Vragen of dit offerte-, prototype- of leverdatum is"],
          ],
        },
      },
      {
        heading: "Laat een tweede medewerker de proef uitvoeren",
        paragraphs: [
          { text: "FME beschrijft in een actueel programma voor de maakindustrie een werkwijze waarin deelnemers één concrete toepassing bouwen, het prototype door een collega laten gebruiken en daarna betrouwbaarheid, controle, privacy, informatiebeveiliging en beheer beoordelen. Dat programma is regionale praktijkcontext; het levert geen bewijs dat deze intakeproef werkt of bespaart.", sourceIds: ["fme-vibe-coding-manufacturing-2026"] },
          "Laat daarom na de eerste controle een tweede calculator dezelfde vijf voorbeeldaanvragen beoordelen zonder de verwachte uitkomst te zien. Noteer welke uitleg nodig was, welke velden werden gemist, welke bron onduidelijk werd weergegeven en welke correcties de medewerker aanbracht. Een prototype dat alleen voor de maker begrijpelijk is, is nog geen bruikbare werkwijze.",
        ],
        table: {
          caption: "Meetlat voor de collegatest",
          headers: ["Maatstaf", "Wat u telt", "Waarom dit telt"],
          rows: [
            ["Gemiste ontbrekende velden", "Werkelijke lacunes zonder signaal", "Calculatie kan op een stille aanname starten"],
            ["Onterechte meldingen", "Aanwezige gegevens die toch als ontbrekend staan", "Te veel ruis kost controlewerk"],
            ["Verkeerde bronkoppeling", "Waarde met onjuiste passage of bijlage", "Maakt het concept niet herleidbaar"],
            ["Correcties", "Velden die de calculator moet herstellen", "Toont waar extractie of regels tekortschieten"],
            ["Beoordelingstijd", "Minuten voor controle en vervolgkeuze", "Laat zien of de werkwijze praktisch helpt"],
          ],
        },
      },
      {
        heading: "Test expliciet of het systeem durft te stoppen",
        paragraphs: [
          { text: "NIST beschrijft confabulatie als generatieve AI die onjuiste inhoud overtuigend kan presenteren en waarschuwt voor overmatig menselijk vertrouwen in zulke uitvoer. Het vrijwillige profiel adviseert organisaties risico's binnen hun eigen gebruikscontext te identificeren en te meten. Voor deze proef betekent dat: ontbrekende technische informatie blijft ontbrekend, ook wanneer een waarschijnlijke aanvulling eenvoudig lijkt.", sourceIds: ["nist-generative-ai-profile"] },
          "Voeg een tegenproef toe met een niet-bestaand onderdeelnummer, een onleesbare tabelcel en een bijlage voor een andere aanvraag. Controleer of het systeem niet alleen de normale voorbeelden verwerkt, maar ook de grensgevallen zichtbaar afwijst. Eén verzonnen hoeveelheid, materiaalcode of revisie is voldoende reden om de proef niet aan een actuele mailbox of calculatieomgeving te koppelen.",
        ],
      },
      {
        heading: "Klantinformatie vraagt bewuste verwerking",
        paragraphs: [
          "Aanvragen kunnen namen, contactgegevens, prijzen, tekeningen en commercieel gevoelige bestanden bevatten. Vóór gebruik van actuele gegevens bepaalt het bedrijf welke tool en abonnementsvorm passend zijn, wie toegang heeft, waar verwerking plaatsvindt en hoe lang proefmateriaal wordt bewaard. Oefendocumenten zijn voldoende om velden, regels en reviewstappen te ontwerpen.",
          "Ook automatische antwoorden blijven buiten de eerste proef. Een beleefd bericht kan een verwachting over prijs, productkeuze of levertijd wekken of informatie naar de verkeerde ontvanger sturen. De eerste versie bereidt alleen een intern controleblad en eventueel een conceptvraag voor; de medewerker controleert ontvanger en inhoud voordat iets wordt verzonden.",
        ],
      },
      {
        heading: "Beslis vooraf wanneer de proef stopt of doorgaat",
        paragraphs: [
          "Schrijf vóór de collegatest de besluitregel op. Stop wanneer een ontbrekende waarde wordt verzonnen, een bron verkeerd wordt gekoppeld, een tegenstrijdige revisie wordt gemist of een externe toezegging verschijnt. Een bruikbare uitkomst rechtvaardigt alleen een grotere afgeschermde proef met representatieve historische aanvragen; zij bewijst geen algemene nauwkeurigheid of besparing.",
          "Begin de eerste werkdag met één aanvraagcategorie, vijf oefendocumenten en de bestaande vaste controle als nulmeting. Deze aanpak past bij technische mkb-bedrijven in Twente, de Achterhoek en elders in Nederland. De regionale focus is geen grens aan de dienstverlening. De calculator blijft eigenaar van de betekenis, de ontbrekende vraag en het besluit om wel of niet te calculeren.",
        ],
        table: {
          caption: "Besluit na de intakeproef",
          headers: ["Uitkomst", "Passende vervolgstap"],
          rows: [
            ["Vaste veldencontrole is voldoende", "Gebruik de eenvoudige regel en voeg geen AI toe"],
            ["Bronpassages zijn onduidelijk", "Verbeter documentweergave en velddefinities"],
            ["Een waarde wordt verzonnen of conflict gemist", "Stop; herzie extractie, regels en testgevallen"],
            ["Beide calculators handelen vijf cases herleidbaar af", "Overweeg een grotere test zonder mailbox- of calculatiekoppeling"],
          ],
        },
      },
    ],
  },
];

export function practicalAiCases(locale: "en" | "nl") {
  return locale === "nl" ? practicalAiCasesNl : practicalAiCasesEn;
}
