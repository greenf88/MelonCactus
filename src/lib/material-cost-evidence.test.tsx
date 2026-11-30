import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import EnglishInsightPage, { generateMetadata } from "@/app/(en)/insights/[slug]/page";
import EnglishInsightsPage from "@/app/(en)/insights/page";
import sitemap from "@/app/sitemap";
import { redactAnalyticsEvent } from "@/components/privacy-analytics";
import { materialCostEvidenceInsightEn as article } from "@/data/material-cost-evidence-insight";
import { seoTopics } from "@/data/seo-topics";
import { counterpartPath, localizedAlternates } from "@/lib/i18n";

const path = "/insights/supplier-material-cost-increase-evidence";
const canonical = "https://meloncactus.com" + path;

describe("material surcharge evidence guide", () => {
  it("keeps the cost-share calculation and its fictional assumptions visible", () => {
    const table = article.sections.find((section) => section.table?.caption.includes("quotation calculation"))?.table;
    const baseline = 100;
    const materialShare = 40;
    const materialChange = 0.12;
    const supportedPrice = baseline + materialShare * materialChange;
    const quote = baseline * (1 + materialChange);
    expect(table?.rows.map((row) => row[2])).toEqual([
      "€100.00", "€4.80", "€" + supportedPrice.toFixed(2), "€" + quote.toFixed(2), "€" + (quote - supportedPrice).toFixed(2),
    ]);
    const text = JSON.stringify(article.sections);
    expect(text).toContain("entirely fictional");
    expect(text).toContain("excluding VAT");
    expect(text).toContain("provisional and estimated");
    expect(text).toContain("payment occurs when certificates are purchased");
    expect(text).toContain("An estimate, provision or expected future cost");
  });

  it("uses an English-only canonical and sitemap entry with matching Article metadata", async () => {
    const alternates = localizedAlternates(path, "en");
    expect(alternates).toEqual({ canonical, languages: { en: canonical, "x-default": canonical } });
    expect(counterpartPath(path)).toBeNull();
    expect(sitemap().find((entry) => entry.url === canonical)).toMatchObject({
      lastModified: new Date("2026-11-30"), alternates: { languages: alternates.languages },
    });
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: article.slug }) });
    expect(metadata.alternates).toEqual(alternates);
    expect(metadata.openGraph).toMatchObject({ type: "article", publishedTime: "2026-11-30" });
  });

  it("renders the guide through the normal article route with citations, visual and discovery links", async () => {
    const html = renderToStaticMarkup(await EnglishInsightPage({ params: Promise.resolve({ slug: article.slug }) }));
    expect(renderToStaticMarkup(createElement(EnglishInsightsPage))).toContain(path);
    expect(seoTopics.en.find((topic) => topic.slug === "supplier-research")?.articlePaths).toContain(path);
    expect(html).toContain("€104.80");
    expect(html).toContain("€7.20");
    expect(html).toContain("material-cost-bridge-en-mobile.svg");
    expect(html).toContain("Material cost bridge explained in text");
    expect(html).toContain("Record or request");
    expect(html).toContain("Recheck the record when the quote, material route or applicable reference period changes.");
    expect(html).toContain('href="/topics/supplier-research"');
    expect(html).toContain('href="/contact"');
    const articleData = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]) as { "@type": string; citation?: string[] })
      .find((schema) => schema["@type"] === "Article");
    expect(articleData?.citation).toEqual(article.sources?.map((source) => source.url));
  });

  it("allows the known article in Analytics while redacting query and fragment values", () => {
    expect(redactAnalyticsEvent({ type: "pageview", url: canonical + "?material=fictional#quote" }))
      .toEqual({ type: "pageview", url: canonical });
    expect(redactAnalyticsEvent({ type: "pageview", url: canonical + "-unknown" })).toBeNull();
  });
});
