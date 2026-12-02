import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import EnglishArticlePage, { generateMetadata as englishMetadata } from "@/app/(en)/insights/[slug]/page";
import DutchArticlePage, { generateMetadata as dutchMetadata } from "@/app/(nl)/nl/artikelen/[slug]/page";
import { InsightCard } from "@/components/insight-card";
import { articleSummary } from "@/data/article-summaries";
import { practicalAiCasesEn, practicalAiCasesNl } from "@/data/practical-ai-cases";
import { productionPlanningInsightNl } from "@/data/production-planning-insight";
import { weldPhotoInspectionInsightNl } from "@/data/weld-photo-inspection-insight";
import { workOrderRevisionInsightNl } from "@/data/work-order-revision-insight";
import { measurementReportInsightNl } from "@/data/measurement-report-insight";
import { localizedAlternates } from "@/lib/i18n";
import { entityIds } from "@/lib/seo";

const examples = [
  ...practicalAiCasesEn.map((article) => ({ locale: "en" as const, article })),
  ...[...practicalAiCasesNl, productionPlanningInsightNl, weldPhotoInspectionInsightNl,
    workOrderRevisionInsightNl, measurementReportInsightNl].map((article) => ({ locale: "nl" as const, article })),
];

describe("AI example presentation", () => {
  it.each(examples)("keeps one introductory provenance statement and consistent metadata for $article.slug", async ({ locale, article }) => {
    const params = Promise.resolve({ slug: article.slug });
    const html = renderToStaticMarkup(await (locale === "nl" ? DutchArticlePage({ params }) : EnglishArticlePage({ params })));
    const metadata = await (locale === "nl" ? dutchMetadata({ params }) : englishMetadata({ params }));
    const path = `${locale === "nl" ? "/nl/artikelen/" : "/insights/"}${article.slug}`;
    const provenance = locale === "nl"
      ? "Het beschrijft geen specifieke klantopdracht."
      : "It does not describe a specific client engagement.";
    expect(html.match(/class="fictional-case-notice"/g)).toHaveLength(1);
    expect(html.split(provenance)).toHaveLength(2);
    expect(html.indexOf(provenance)).toBeLessThan(html.indexOf("</header>"));
    expect(article.title).not.toMatch(/ficti|hypothet|klantcase|case study/i);
    expect(article.description).not.toMatch(/ficti|hypothet|geen klant|not .*client/i);
    expect(articleSummary(locale, article.slug)).not.toMatch(/ficti|hypothet|geen klant|not .*client/i);
    expect(metadata.title).not.toMatch(/ficti|hypothet/i);
    expect(metadata.description).not.toMatch(/ficti|hypothet/i);
    expect(metadata.alternates).toEqual(localizedAlternates(path, locale));
    expect(metadata.openGraph).toMatchObject({ title: metadata.title, description: metadata.description });
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1])).find((entry) => entry["@type"] === "Article");
    expect(schema).toMatchObject({
      headline: article.title, datePublished: article.date, dateModified: "2026-12-02",
      author: { "@id": entityIds.organization }, publisher: { "@id": entityIds.organization },
    });
    expect(schema.articleSection).not.toMatch(/ficti|hypothet/i);
    const card = renderToStaticMarkup(createElement(InsightCard, { insight: article, locale }));
    expect(card).toContain(`href="${path}"`);
    expect(card.replace(/<[^>]+>/g, "")).not.toMatch(/ficti|hypothet|klantcase|case study/i);
  });
});
