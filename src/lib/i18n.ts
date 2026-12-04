import { siteConfig } from "@/config/site";

export type Locale = "en" | "nl";

export const routePairs = [
  ["/", "/nl"],
  ["/services", "/nl/diensten"],
  ["/ai-help-netherlands", "/nl/ai-hulp-nederland"],
  ["/ai-help-twente", "/nl/ai-hulp-twente"],
  ["/services/public-profile-exposure-scan", "/nl/diensten/openbare-informatiescan"],
  ["/services/focused-intelligence-assessment", "/nl/diensten/gerichte-intelligencebeoordeling"],
  ["/services/technical-competitive-intelligence", "/nl/diensten/technische-concurrentie-intelligence"],
  ["/services/strategic-intelligence-engagement", "/nl/diensten/strategische-intelligenceopdracht"],
  ["/topics/industrial-competitor-analysis", "/nl/themas/concurrentieanalyse-industrie"],
  ["/topics/technology-scouting", "/nl/themas/technologieverkenning"],
  ["/topics/supplier-research", "/nl/themas/leveranciersonderzoek"],
  ["/topics/public-company-profile", "/nl/themas/openbaar-bedrijfsprofiel"],
  ["/methodology", "/nl/werkwijze"],
  ["/sample-report", "/nl/voorbeeldrapport"],
  ["/example-case/fourth-pillar", "/nl/voorbeeldcase/vierde-pijler"],
  ["/example-case/public-profile", "/nl/voorbeeldcase/openbaar-profiel"],
  ["/about", "/nl/over-ons"],
  ["/insights", "/nl/artikelen"],
  ["/insights/fictional-ai-case-internal-knowledge-search", "/nl/artikelen/fictieve-ai-case-interne-kennisbank"],
  ["/insights/fictional-ai-case-tender-document-review", "/nl/artikelen/fictieve-ai-case-aanbestedingsdocumenten-vergelijken"],
  ["/insights/fictional-ai-case-meeting-follow-up", "/nl/artikelen/fictieve-ai-case-gespreksverslagen-automatiseren"],
  ["/insights/fictional-ai-case-service-request-intake", "/nl/artikelen/fictieve-ai-case-klantaanvragen-automatiseren"],
  ["/contact", "/nl/contact"],
  ["/privacy", "/nl/privacy"],
  ["/terms", "/nl/voorwaarden"],
  ["/insights/what-is-industrial-competitive-intelligence", "/nl/artikelen/wat-is-industriele-concurrentie-intelligentie"],
  ["/insights/what-public-images-can-reveal-about-industrial-capabilities", "/nl/artikelen/wat-publieke-beelden-vertellen-over-industriele-capaciteiten"],
  ["/insights/separate-evidence-assessment-inference-osint", "/nl/artikelen/onderscheid-tussen-bewijs-beoordeling-en-gevolgtrekking"],
  ["/insights/how-industrial-companies-expose-competitive-information", "/nl/artikelen/hoe-industriele-bedrijven-concurrentie-informatie-prijsgeven"],
  ["/insights/what-a-factory-expansion-announcement-proves", "/nl/artikelen/wat-bewijst-een-aangekondigde-fabrieksuitbreiding"],
  ["/insights/factory-opening-versus-full-production-infineon", "/nl/artikelen/nieuwe-fabriek-openen-versus-volledig-produceren"],
  ["/insights/battery-factory-from-pilot-to-commercial-scale", "/nl/artikelen/batterijfabriek-van-proefproductie-naar-commerciele-schaal"],
  ["/insights/asml-capacity-plans-reading-manufacturing-forecasts", "/nl/artikelen/asml-capaciteitsprognose-wat-zeggen-de-cijfers"],
  ["/insights/industrial-ai-decision-loop-manufacturing", "/nl/artikelen/industriele-ai-beslislus-productie"],
] as const;

// Keep this list lightweight: it is imported by the client-side Analytics
// filter, so it must not pull the full article data set into the browser.
export const standaloneArticlePaths = [
  "/insights/metal-am-supplier-whole-batch-evidence",
  "/insights/laser-cutting-supplier-independence-check",
  "/nl/artikelen/werkbon-tekeningrevisie-controleren-voor-productie",
  "/nl/artikelen/ai-lasnaadinspectie-test-bestaande-fotos",
  "/nl/artikelen/ai-productieplanning-maakindustrie-orderfamilie",
  "/nl/artikelen/marktanalyse-maakindustrie-meerdere-indicatoren",
  "/nl/artikelen/herkomst-composietgrondstoffen-leveranciersrisico",
  "/nl/artikelen/componenttest-systeemtest-testbewijs-leverancier",
] as const;

export const publicRoutePaths: readonly string[] = [
  ...routePairs.flat(),
  ...standaloneArticlePaths,
];

const enToNl = new Map<string, string>(routePairs);
const nlToEn = new Map<string, string>(routePairs.map(([en, nl]) => [nl, en]));

export function pathForLocale(englishPath: string, locale: Locale): string {
  if (locale === "en") return englishPath;
  const path = enToNl.get(englishPath);
  if (!path) throw new Error(`No Dutch equivalent for ${englishPath}`);
  return path;
}

export function counterpartPath(pathname: string): string | null {
  return enToNl.get(pathname) ?? nlToEn.get(pathname) ?? null;
}

export function languageAlternates(englishPath: string, locale: Locale) {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  const en = englishPath === "/" ? base : `${base}${englishPath}`;
  const nl = `${siteConfig.siteUrl}${pathForLocale(englishPath, "nl")}`;
  return {
    canonical: locale === "en" ? en : nl,
    languages: { en, "nl-NL": nl, "x-default": en },
  };
}

export function localizedAlternates(pathname: string, locale: Locale) {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  const canonical = pathname === "/" ? base : `${base}${pathname}`;
  const counterpart = counterpartPath(pathname);
  if (!counterpart) {
    return {
      canonical,
      languages: locale === "nl"
        ? { "nl-NL": canonical }
        : { en: canonical, "x-default": canonical },
    };
  }
  const englishPath = locale === "en" ? pathname : counterpart;
  return languageAlternates(englishPath, locale);
}
