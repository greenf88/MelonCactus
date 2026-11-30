import type { ArticleVisual } from "@/data/article-visuals";
import { articleSources } from "@/data/article-sources";
import type { Insight } from "@/data/insights";

const materialCostVisual: ArticleVisual = {
  width: 1200,
  height: 760,
  mobileWidth: 760,
  mobileHeight: 1100,
  src: "/article-visuals/material-cost-bridge-en.svg",
  mobileSrc: "/article-visuals/material-cost-bridge-en-mobile.svg",
  alt: "Fictional cost bridge from a €100 unit price, with €40 material and €60 other costs, to €104.80 after a 12% material increase. A €112 quote leaves €7.20 per unit to explain.",
  title: "Follow the cost change through the quotation",
  caption: "Fictional illustration. The calculation assumes a €40 material share, a matching 12% material-price increase and unchanged other costs. The remaining €7.20 needs an explanation before the buyer decides.",
  explanationLabel: "Material cost bridge explained in text",
  details: [
    { label: "Baseline", text: "Record the same specification and price basis. In this fictional example, €40 of the €100 unit price is material." },
    { label: "Calculation", text: "Apply 12% to the €40 material share. The increase is €4.80, bringing the conditional unit price to €104.80." },
    { label: "Open evidence", text: "The supplier quotes €112. The €7.20 difference needs a separate cost explanation or a commercial negotiation." },
  ],
  afterSectionIndex: 2,
};

export const materialCostEvidenceInsightEn: Insight = {
  slug: "supplier-material-cost-increase-evidence",
  title: "What evidence supports a supplier's material cost increase?",
  description: "Check a material surcharge against the quoted specification, origin, price period and cost share, using a fictional industrial purchasing example.",
  date: "2026-11-30",
  displayDate: "30 November 2026",
  visual: materialCostVisual,
  sources: [
    articleSources.cbsCbamCostEstimate2026,
    articleSources.commissionCbamCertificatePrices,
    articleSources.neaCbamCertificates,
  ],
  sections: [
    {
      heading: "Start with the specific price decision",
      paragraphs: [
        "An industrial supplier sends a higher quotation and points to rising material or carbon costs. The buyer needs to decide whether to accept the revised price, request a breakdown, negotiate another arrangement or qualify an alternative. The useful starting point is the exact change in that quotation and the evidence connecting it to the ordered product.",
        "Keep the drawing revision, alloy or grade, quantity, processing route, delivery basis and currency constant when comparing prices. Record changes separately. A different order size or machining scope can change the price even when the material market is unchanged.",
        { text: "A current example of wider context is CBS's 26 November 2026 publication estimating €121.3 million in CBAM costs for Dutch imports during January–June 2026. The table marks the figures as provisional and estimated. This aggregate gives a reason to ask about exposure. Evidence for an individual surcharge still has to connect a particular product, origin and period to the supplier's cost claim.", sourceIds: ["cbs-cbam-cost-estimate-2026"] },
      ],
    },
    {
      heading: "Match five fields before using a price source",
      paragraphs: [
        "A broad index can help identify a question. A quotation comparison needs the relevant material, processing stage and purchase period. Record why a reference is suitable and which adjustments remain assumptions. A public price for primary metal may only explain part of a finished component's cost.",
      ],
      table: {
        caption: "Evidence fields for one material surcharge",
        headers: ["Field", "Record or request", "Question it resolves"],
        rows: [
          ["Specification", "Grade, drawing revision, finish and order quantity", "Are the old and new quotations comparable?"],
          ["Origin and route", "Manufacturer, production location, importer and available origin documents", "Which supply route does the claim concern?"],
          ["Period", "Baseline date, new purchase period and stock basis", "Does the reference match when the supplier bought or expects to buy?"],
          ["Price source", "Dated quotation, invoice extract or named index with units and currency", "What changed and how was it measured?"],
          ["Cost share", "Material share, yield assumptions and separately priced work", "How much of the unit price can this change affect?"],
        ],
      },
    },
    {
      heading: "Work through a fictional cost bridge",
      paragraphs: [
        "This example is entirely fictional. It does not describe a MelonCactus client, supplier quote or measured result. A buyer compares 1,000 machined steel brackets of the same revision. The original unit price is €100 and the revised quote is €112, both excluding VAT. The supplier attributes the €12 increase to a 12% rise in material prices.",
        "For this illustration, the parties have a baseline showing €40 of material and €60 of other costs per unit. They also assume the 12% reference matches the grade, origin, currency and purchase period, with unchanged yield and other costs. These assumptions are inputs to test. They are not findings about a real supplier.",
      ],
      table: {
        caption: "Fictional quotation calculation, excluding VAT",
        headers: ["Step", "Calculation", "Per unit"],
        rows: [
          ["Original quotation", "€40 material + €60 other costs", "€100.00"],
          ["Material increase", "€40 × 12%", "€4.80"],
          ["Conditional revised price", "€100 + €4.80", "€104.80"],
          ["Supplier's revised quotation", "€100 × 1.12", "€112.00"],
          ["Amount still to explain", "€112 − €104.80", "€7.20"],
        ],
      },
    },
    {
      heading: "Turn the difference into a supplier question",
      paragraphs: [
        "Under the stated assumptions, the material change explains a 4.8% increase in the complete unit price. Across 1,000 parts, the €7.20 difference amounts to €7,200. This identifies the size of the open question. The supplier may have additional energy, conversion, financing, freight or margin changes to discuss.",
        "Ask for a bridge from the original price to the revised price, with each changed component, its period and its basis. Where detailed cost information is commercially sensitive, agree a proportionate alternative such as an indexed adjustment formula or a limited supporting extract. The buyer still evaluates the total offer and continuity risk.",
        "The calculation supports a negotiation question. Contract terms and agreed adjustment clauses determine what can be passed through. A price can also be a new commercial offer. Record which explanation the supplier is making before judging its evidence.",
      ],
    },
    {
      heading: "Keep CBAM periods and payment evidence distinct",
      paragraphs: [
        { text: "The European Commission's certificate-price guidance describes quarterly reference prices for goods imported during 2026 and certificate purchases from February 2027. A supplier referring to carbon costs should identify the product, import period and basis used for the calculation. Product coverage and any relevant adjustments require a specific assessment.", sourceIds: ["ec-cbam-certificate-price-periods"] },
        { text: "The Dutch Emissions Authority states that purchases for 2026 imports start in 2027 and that payment occurs when certificates are purchased. A claim about an amount already paid therefore needs dated payment evidence for the stated charge. An estimate, provision or expected future cost should retain that description in the purchasing record.", sourceIds: ["nea-cbam-certificate-payment-timing"] },
        "This framework checks the evidence behind a quotation. Determining a CBAM liability requires the applicable product and emissions assessment. The fictional 12% calculation above is a material-price illustration and does not calculate a CBAM charge.",
      ],
    },
    {
      heading: "Make a bounded purchasing decision",
      paragraphs: [
        "Keep source facts, calculations and assumptions in separate fields. Date the record and name the person responsible for the next verification. If a claim remains incomplete, identify the missing document and the decision it could change.",
      ],
      bullets: [
        "Accept an explanation only to the extent that its scope, period and arithmetic are supported.",
        "Request the missing bridge when a general market statement is used to explain the complete unit price.",
        "Negotiate an explicit adjustment basis where confidential costs prevent a full breakdown.",
        "Assess an alternative against the same specification, qualification requirements and delivery basis.",
        "Recheck the record when the quote, material route or applicable reference period changes.",
      ],
    },
    {
      heading: "Frame the next evidence question",
      markdown: "Use [supplier research](/topics/supplier-research) to frame the public-source question, and the [supplier-independence guide](/insights/laser-cutting-supplier-independence-check) when a second offer may share the same supply route. A [focused intelligence assessment](/services/focused-intelligence-assessment) can investigate a defined public-evidence gap. Bring the quotation question to [MelonCactus](/contact) to discuss a bounded scope.",
    },
  ],
};
