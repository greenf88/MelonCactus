import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DutchArticlePage, { generateMetadata } from "@/app/(nl)/nl/artikelen/[slug]/page";
import DutchInsightsPage from "@/app/(nl)/nl/artikelen/page";
import sitemap from "@/app/sitemap";
import { redactAnalyticsEvent } from "@/components/privacy-analytics";
import { systemTestEvidenceInsightNl as article } from "@/data/system-test-evidence-insight";
import { counterpartPath, localizedAlternates, standaloneArticlePaths } from "@/lib/i18n";
import { entityIds } from "@/lib/seo";

const path = "/nl/artikelen/componenttest-systeemtest-testbewijs-leverancier";
const canonical = "https://meloncactus.com" + path;

describe("component- and system-test evidence", () => {
  it("keeps the worked dossier illustrative and each attributed claim traceable", () => {
    const text = JSON.stringify(article.sections);
    expect(text).toContain("fictieve documentcodes en configuraties");
    expect(text).toContain("geen specifieke klantopdracht");
    expect(text).toContain("geen universele testvereisten");
    expect(text).toContain("Afwezigheid van openbaar bewijs is geen bewijs");
    expect(article.sources).toHaveLength(4);
    const citations = article.sections.flatMap((section) => section.paragraphs ?? [])
      .flatMap((paragraph) => typeof paragraph === "string" ? [] : paragraph.sourceIds);
    expect(new Set(citations)).toEqual(new Set(article.sources?.map((source) => source.id)));
    expect(article.sources?.every((source) => source.accessed === "2026-12-04")).toBe(true);
    expect(article.sources?.[1]).toMatchObject({ date: "2026-11-01", datePrecision: "month" });
  });

  it("publishes a standalone Dutch route without an invented translation", async () => {
    const alternates = localizedAlternates(path, "nl");
    expect(alternates).toEqual({ canonical, languages: { "nl-NL": canonical } });
    expect(counterpartPath(path)).toBeNull();
    expect(standaloneArticlePaths).toContain(path);
    expect(sitemap().find((entry) => entry.url === canonical)).toMatchObject({
      lastModified: new Date("2026-12-04"), alternates: { languages: alternates.languages },
    });
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: article.slug }) });
    expect(metadata.alternates).toEqual(alternates);
    expect(metadata.openGraph).toMatchObject({ type: "article", publishedTime: "2026-12-04" });
  });

  it("renders the complete dossier checks, sources, visual and organization authorship", async () => {
    const index = renderToStaticMarkup(createElement(DutchInsightsPage));
    const html = renderToStaticMarkup(await DutchArticlePage({ params: Promise.resolve({ slug: article.slug }) }));
    expect(index).toContain(article.title);
    expect(html.match(/<table>/g)).toHaveLength(3);
    for (const heading of ["Configuratie en versie", "Interfaces", "Omstandigheden", "Afwijkingen en hertest"]) expect(html).toContain(heading);
    expect(html).toContain("De vier koppelingen uitgelegd");
    expect(html).toContain("/article-visuals/component-systeem-testbewijs-nl-mobile.svg");
    expect(html).toContain('href="/nl/themas/leveranciersonderzoek"');
    expect(html).toContain("Technische kwalificatie, de beoordeling van toepasselijke eisen en vrijgave blijven afzonderlijke stappen");
    expect(html).toContain("Gepubliceerd november 2026");
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1])).find((entry) => entry["@type"] === "Article");
    expect(schema).toMatchObject({
      headline: article.title, datePublished: article.date,
      author: { "@id": entityIds.organization }, publisher: { "@id": entityIds.organization },
      citation: article.sources?.map((source) => source.url),
    });
  });

  it("recognizes the known route for analytics while preserving URL redaction", () => {
    expect(redactAnalyticsEvent({ type: "pageview", url: canonical + "?part=TEST-ONLY#configuration" }))
      .toEqual({ type: "pageview", url: canonical });
    expect(redactAnalyticsEvent({ type: "pageview", url: canonical + "-unknown?part=TEST-ONLY" })).toBeNull();
  });
});
