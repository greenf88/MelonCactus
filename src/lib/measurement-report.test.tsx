import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DutchInsightPage, { generateMetadata } from "@/app/(nl)/nl/artikelen/[slug]/page";
import DutchInsightsPage from "@/app/(nl)/nl/artikelen/page";
import sitemap from "@/app/sitemap";
import { redactAnalyticsEvent } from "@/components/privacy-analytics";
import { measurementReportInsightNl as article } from "@/data/measurement-report-insight";
import { counterpartPath, localizedAlternates } from "@/lib/i18n";

const path = "/nl/artikelen/ai-meetrapport-controleren-waarden-eenheden";
const canonical = "https://meloncactus.com" + path;

describe("Nederlandse meetrapportproef", () => {
  it("houdt bronwaarden, eenheden en versies gekoppeld en fouten expliciet fictief", () => {
    const source = article.sections.find((section) => section.table?.caption.startsWith("Voorbeeldwaarden uit oefenrapport"))?.table;
    expect(source?.rows).toHaveLength(5);
    expect(source?.rows[0]).toEqual(["M-01", "12,05", "mm", "p. 1, tabel 1, rij 1", "MR-FICT-001 · B"]);
    expect(source?.rows[2]).toEqual(["M-03", "35,2", "°C", "p. 1, tabel 1, rij 3", "MR-FICT-001 · B"]);
    expect(source?.rows[3][1]).toBe("— (niet ingevuld)");
    const text = JSON.stringify(article.sections);
    expect(text).toContain("met voorbeeldwaarden");
    expect(text).toContain("bewust aangebrachte fouten");
    expect(text).toContain("Welke versie geldig is");
    expect(text).toContain("Een onopgeloste afwijking houdt de betreffende overdracht tegen.");
    expect(text).toContain("vergelijk ze dan met vaste regels");
  });

  it("gebruikt de zelfstandige NL-route in metadata en sitemap met behoud van ontbrekende vertaling", async () => {
    const alternates = { canonical, languages: { "nl-NL": canonical } };
    expect(localizedAlternates(path, "nl")).toEqual(alternates);
    expect(counterpartPath(path)).toBeNull();
    expect(sitemap().find((entry) => entry.url === canonical)).toMatchObject({
      lastModified: new Date("2026-12-02"), alternates: { languages: alternates.languages },
    });
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: article.slug }) });
    expect(metadata.alternates).toEqual(alternates);
    expect(metadata.openGraph).toMatchObject({ type: "article", locale: "nl_NL", publishedTime: "2026-12-02" });
  });

  it("rendert de tabellen, checklist, bronverwijzingen en toegankelijke illustratie via de gewone route", async () => {
    const html = renderToStaticMarkup(await DutchInsightPage({ params: Promise.resolve({ slug: article.slug }) }));
    expect(renderToStaticMarkup(createElement(DutchInsightsPage))).toContain(path);
    expect(html).toContain("12,05");
    expect(html).toContain("MR-FICT-001");
    expect(html).toContain("In te vullen vergelijking per proefronde");
    expect(html).toContain("Controleer iedere waarde, eenheid en bronlocatie vóór overdracht.");
    expect(html).toContain("Uitleg van de meetrapportcontrole in tekst");
    expect(html).toContain("/article-visuals/meetrapport-broncontrole-nl-mobile.svg");
    expect(html).toContain('href="/nl/ai-hulp-nederland"');
    expect(html).toContain('href="/nl/contact?topic=ai-guidance"');
    const data = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]) as { "@type": string; citation?: string[]; inLanguage?: string });
    expect(data.find((entry) => entry["@type"] === "Article")).toMatchObject({
      citation: article.sources?.map((source) => source.url), inLanguage: "nl-NL",
    });
  });

  it("laat Analytics alleen het bekende pad door en verwijdert testquery en fragment", () => {
    expect(redactAnalyticsEvent({ type: "pageview", url: canonical + "?meetwaarde=fictief#M-01" }))
      .toEqual({ type: "pageview", url: canonical });
    expect(redactAnalyticsEvent({ type: "pageview", url: canonical + "-onbekend" })).toBeNull();
  });
});
