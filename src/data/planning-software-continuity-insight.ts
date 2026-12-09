import type { ArticleVisual } from "@/data/article-visuals";
import { articleSources } from "@/data/article-sources";
import type { Insight } from "@/data/insights";

const continuityVisual: ArticleVisual = {
  width: 1200, height: 760, mobileWidth: 760, mobileHeight: 1100,
  src: "/article-visuals/planning-software-continuity-en.svg",
  mobileSrc: "/article-visuals/planning-software-continuity-en-mobile.svg",
  alt: "Four checks connect the installed planning-software version to its support owner, the ERP and MES interfaces and a recorded renewal or change decision. Each check needs installation-specific evidence.",
  title: "Follow the installation, not just the ownership announcement",
  caption: "A continuity review links the software you use to named responsibilities and interface evidence. A public announcement starts the enquiry; it does not complete these checks.",
  explanationLabel: "The continuity checks in text",
  details: [
    { label: "Installation", text: "Identify the scheduler build, licence, configuration and interface revisions covered by the decision." },
    { label: "Support", text: "Connect the contract and implementation partner to a named support and escalation owner." },
    { label: "Interfaces", text: "Record who checks ERP inputs and MES feedback, including missing, repeated and changed records." },
    { label: "Decision", text: "Separate continuing an existing arrangement from approving an upgrade or a new integration." },
  ],
  afterSectionIndex: 2,
};

export const planningSoftwareContinuityInsightEn: Insight = {
  kind: "research",
  slug: "planning-software-acquisition-support-interfaces",
  title: "Planning software after an acquisition: verify support and interfaces",
  description: "Check the support owner, installed version and ERP/MES interfaces before renewing or changing production-planning software after a supplier acquisition.",
  date: "2026-12-09",
  displayDate: "9 December 2026",
  visual: continuityVisual,
  sources: [articleSources.yokogawaFlexscheAcquisition2026, articleSources.flexscheMaintenance, articleSources.flexscheVersionPolicy],
  sections: [
    {
      heading: "Start with the planning service your factory depends on",
      paragraphs: [
        "Your production scheduler has a new owner. The next purchasing decision may be a maintenance renewal, an upgrade or an additional connection to the shop floor. Before treating those as one decision, establish what must continue working: the installed software, its configuration, incoming orders and returned production information.",
        { text: "On 3 December 2026, Yokogawa announced its acquisition of FLEXSCHE. It stated that the existing business and support structure would remain in place, while stronger ERP and MES integration would be pursued in phases with partners. This is a dated company statement about continuity and future direction. It does not confirm the support entitlement or interface compatibility of a particular installation.", sourceIds: ["yokogawa-flexsche-acquisition-2026"] },
        "The useful follow-up is therefore specific: who remains responsible for our installed version and its connections, and what evidence supports the next proposed change? An acquisition alone establishes neither a disruption nor a reason to migrate. Keep the existing service and a proposed future capability on separate lines in the review.",
      ],
    },
    {
      heading: "Turn a general support statement into an installation record",
      paragraphs: [
        "Record the contracting entity, maintenance term, product and build, licence type, implementation partner and escalation contact. Ask the relevant parties to confirm which responsibilities they actually hold. A partner that configured a custom import may have a different role from the developer that maintains the scheduler.",
        { text: "FLEXSCHE's public annual-maintenance page describes access to new versions and corrections subject to its version policy. These published service descriptions help frame a question; they do not prove that a buyer holds the relevant entitlement or that a custom interface is covered by the same arrangement. The page has no clear publication date, so its consultation date is recorded in the source register.", sourceIds: ["flexsche-annual-maintenance"] },
      ],
      table: {
        caption: "Evidence to request for the installation you actually use",
        headers: ["Record", "Evidence to connect", "Question to resolve"],
        rows: [
          ["Contract and support", "Current agreement and named escalation route", "Who accepts the issue, and who resolves it?"],
          ["Version and licence", "Installed build and applicable support confirmation", "Is this exact build covered for the intended period?"],
          ["Custom connections", "Interface revision, specification and responsible partner", "Which party maintains each connection?"],
          ["Proposed change", "Release scope and installation-specific review", "What must be checked before approval?"],
        ],
      },
    },
    {
      heading: "Worked example: a renewal and an ERP connection",
      paragraphs: [
        "This illustrative example shows how an industrial buyer could organise the review. It does not describe a specific client engagement. The document codes below are sample identifiers, not FLEXSCHE release numbers or records from an actual installation.",
        "Consider a component manufacturer using a scheduler to prepare work for one machining cell. Orders arrive from its enterprise resource planning system (ERP); completion information returns from a manufacturing execution system (MES). A maintenance renewal and a proposed ERP-connector update arrive in the same discussion. The buyer needs to separate the existing entitlement from the evidence needed for that update.",
        "The proposed review sheet has four rows. A blank field remains an open question, rather than being filled from the acquisition announcement or a product brochure. Each answer should identify its document, revision, date and responsible person.",
      ],
      table: {
        caption: "Illustrative review sheet for one machining cell",
        headers: ["Item", "Starting information", "Next evidence request"],
        rows: [
          ["Scheduler S-01", "An installed-build record is available", "Confirmation of coverage for that build"],
          ["ERP import E-01", "A partner-maintained mapping is listed", "Owner and specification for the proposed revision"],
          ["MES feedback M-01", "A completion-data connection is listed", "Evidence that it remains in the change review"],
          ["Renewal R-01", "A renewal offer is available", "Scope of support and any separate change work"],
        ],
      },
    },
    {
      heading: "Check interfaces against business events, not a feature list",
      paragraphs: [
        { text: "FLEXSCHE's version policy explicitly notes that behaviour can change even where project data is designed to work in newer versions, and calls for operational confirmation during upgrades. Its sample version sequence is illustrative, not an actual release history. This supports checking an upgrade against the installation; it is not evidence that a specific connector fails or passes.", sourceIds: ["flexsche-version-upgrade-policy"] },
        "For the machining-cell example, the buyer could ask the implementation partner to propose checks on an authorised test copy. Use the same documented inputs and agreed expected results for the current arrangement and the proposed change. Include an amended order, a cancelled order, delayed completion feedback and a repeated record. Ask how missing identifiers, quantities, units and timestamps become visible to the planner.",
        "The comparison should show what arrived, what was accepted or rejected and what the planner must review. A returned message alone does not establish that the schedule reflects the intended business event. Record differences and the person authorised to judge them. No production update or automatic rescheduling follows simply because a test ran.",
        "Define a fallback before the trial: who pauses the change, how the last approved arrangement is retained and how unresolved orders are handled. These are questions for the plant's own process owners. This article supplies no universal acceptance threshold or instruction to change a live system.",
      ],
    },
    {
      heading: "Make a bounded renewal or change decision",
      paragraphs: [
        "A review can support continuing a documented arrangement while leaving a new integration unapproved. It can also reveal a missing responsibility that needs resolving before a renewal or upgrade decision. Record the consequence of each gap instead of treating every unanswered detail as proof of failure.",
      ],
      table: {
        caption: "Separate the decision from the remaining uncertainty",
        headers: ["Evidence position", "Possible next step", "Required owner"],
        rows: [
          ["Existing scope is confirmed", "Review renewal on that documented scope", "Contract and process owners"],
          ["Custom-interface ownership is unclear", "Request a named responsibility and scope", "Partner and internal IT owner"],
          ["Change evidence is incomplete", "Keep the change unapproved pending review", "Technical and planning owners"],
        ],
      },
      bullets: [
        "Keep the public statement, the supplier's direct confirmation and your own assessment distinguishable.",
        "Attach each conclusion to a product, version, period and document reference.",
        "Assign an owner and follow-up date to questions that affect the decision.",
        "Revisit the record when the proposed version, partner or interface scope changes.",
      ],
    },
    {
      heading: "Use supplier research to prepare the right conversation",
      markdown: "Public-source research can identify a transaction, published service boundaries and questions for the supplier. It cannot inspect a private maintenance contract or establish the behaviour of an installed ERP/MES connection. The manufacturer announcement and FLEXSCHE policy pages are related supplier sources, not independent performance tests. Missing public evidence is a reason for a targeted enquiry, not proof that support is absent.\n\nFor the broader method, see [supplier research from public sources](/topics/supplier-research). If your question concerns dependence on the same corporate group, the [supplier-independence guide](/insights/laser-cutting-supplier-independence-check) addresses that different decision.\n\nA [Focused Intelligence Assessment](/services/focused-intelligence-assessment) can help structure one defined public-source supplier question. [Discuss the software, period and decision in scope](/contact) before commissioning research. Contract review, installation testing and approval remain with the appropriate specialists.",
    },
  ],
};
