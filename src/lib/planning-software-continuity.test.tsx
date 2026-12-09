import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ArticlePage, { generateMetadata } from "@/app/(en)/insights/[slug]/page";
import InsightsPage from "@/app/(en)/insights/page";
import sitemap from "@/app/sitemap";
import { redactAnalyticsEvent } from "@/components/privacy-analytics";
import { planningSoftwareContinuityInsightEn as article } from "@/data/planning-software-continuity-insight";
import { counterpartPath, localizedAlternates, standaloneArticlePaths } from "@/lib/i18n";
import { entityIds } from "@/lib/seo";

const path = "/insights/planning-software-acquisition-support-interfaces";
const canonical = "https://meloncactus.com" + path;

describe("planning-software continuity after an acquisition", () => {
  it("distinguishes supplier statements from installation evidence and sample records", () => {
    const text = JSON.stringify(article.sections);
    expect(text).toContain("does not describe a specific client engagement");
    expect(text).toContain("not FLEXSCHE release numbers");
    expect(text).toContain("sample version sequence is illustrative");
    expect(text).toContain("not independent performance tests");
    const citations = article.sections.flatMap((section) => section.paragraphs ?? [])
      .flatMap((paragraph) => typeof paragraph === "string" ? [] : paragraph.sourceIds);
    expect(new Set(citations)).toEqual(new Set(article.sources?.map((source) => source.id)));
    expect(article.sources).toHaveLength(3);
    expect(article.sources?.slice(1).every((source) => !("date" in source))).toBe(true);
  });

  it("exposes only the real English article in metadata and the sitemap", async () => {
    const alternates = localizedAlternates(path, "en");
    expect(alternates).toEqual({ canonical, languages: { en: canonical, "x-default": canonical } });
    expect(counterpartPath(path)).toBeNull();
    expect(standaloneArticlePaths).toContain(path);
    expect(sitemap().find((entry) => entry.url === canonical)).toMatchObject({
      lastModified: new Date(article.date), alternates: { languages: alternates.languages },
    });
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: article.slug }) });
    expect(metadata.alternates).toEqual(alternates);
    expect(metadata.openGraph).toMatchObject({ type: "article", publishedTime: article.date });
  });

  it("renders the review sheet, local visuals, source trail and organization authorship", async () => {
    const index = renderToStaticMarkup(createElement(InsightsPage));
    const html = renderToStaticMarkup(await ArticlePage({ params: Promise.resolve({ slug: article.slug }) }));
    expect(index).toContain(article.title);
    expect(html.match(/<table>/g)).toHaveLength(3);
    for (const item of ["Scheduler S-01", "ERP import E-01", "MES feedback M-01", "Renewal R-01"]) expect(html).toContain(item);
    expect(html).toContain("The continuity checks in text");
    expect(html).toContain("/article-visuals/planning-software-continuity-en-mobile.svg");
    expect(html).toContain('href="/topics/supplier-research"');
    expect(html).toContain("Contract review, installation testing and approval remain with the appropriate specialists");
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1])).find((entry) => entry["@type"] === "Article");
    expect(schema).toMatchObject({
      headline: article.title, datePublished: article.date,
      author: { "@id": entityIds.organization }, publisher: { "@id": entityIds.organization },
      citation: article.sources?.map((source) => source.url),
    });
  });

  it("permits the known analytics path while redacting query data and rejecting unknown paths", () => {
    expect(redactAnalyticsEvent({ type: "pageview", url: canonical + "?contract=TEST-ONLY#support" }))
      .toEqual({ type: "pageview", url: canonical });
    expect(redactAnalyticsEvent({ type: "pageview", url: canonical + "-unknown?contract=TEST-ONLY" })).toBeNull();
  });
});
