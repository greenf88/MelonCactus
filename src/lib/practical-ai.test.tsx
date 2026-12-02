import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DutchArticlePage from "@/app/(nl)/nl/artikelen/[slug]/page";
import DutchInsightsPage from "@/app/(nl)/nl/artikelen/page";
import sitemap from "@/app/sitemap";
import { ContactForm } from "@/components/contact-form";
import { PracticalAiPage, practicalAiMetadata } from "@/components/practical-ai-page";
import { enquiryTopics } from "@/config/enquiry-topics";
import { practicalAiNetherlands } from "@/config/practical-ai-netherlands";
import { aiPaths, nationalAiPaths, practicalAi } from "@/config/practical-ai";
import { practicalAiCasesEn, practicalAiCasesNl } from "@/data/practical-ai-cases";
import { productionPlanningInsightNl } from "@/data/production-planning-insight";
import { languageAlternates } from "@/lib/i18n";

describe("practical AI service", () => {
  const english = renderToStaticMarkup(createElement(PracticalAiPage, { locale: "en" }));
  const dutch = renderToStaticMarkup(createElement(PracticalAiPage, { locale: "nl" }));
  const englishNational = renderToStaticMarkup(createElement(PracticalAiPage, { locale: "en", area: "netherlands" }));
  const dutchNational = renderToStaticMarkup(createElement(PracticalAiPage, { locale: "nl", area: "netherlands" }));

  it("renders the three offers, bounded examples and responsible claims in both languages", () => {
    for (const [locale, html] of [["en", english], ["nl", dutch]] as const) {
      const content = practicalAi[locale];
      expect(content.offers).toHaveLength(3);
      expect(content.examples).toHaveLength(6);
      for (const offer of content.offers) expect(html).toContain(offer.title);
      for (const [title] of content.examples) expect(html).toContain(title);
      expect(html).toContain(content.examplesIntro);
      expect(html.replaceAll("&#x27;", "'")).toContain(content.privacyLimit);
      expect(html).toContain(content.vacancy);
      expect(html).not.toMatch(/client result|klantresultaat|guaranteed saving|gegarandeerde besparing/i);
    }
    expect(dutch).not.toMatch(/\bje\b|\bjouw\b/i);
    expect(`${english}${dutch}`).not.toMatch(/fixed AI tariffs|vaste AI-tarieven/i);
  });

  it("keeps matching canonicals, hreflang and sitemap entries", () => {
    expect(practicalAiMetadata("en").alternates).toEqual(languageAlternates(aiPaths.en, "en"));
    expect(practicalAiMetadata("nl").alternates).toEqual(languageAlternates(aiPaths.en, "nl"));
    expect(practicalAiMetadata("en", "netherlands").alternates).toEqual(languageAlternates(nationalAiPaths.en, "en"));
    expect(practicalAiMetadata("nl", "netherlands").alternates).toEqual(languageAlternates(nationalAiPaths.en, "nl"));
    const urls = sitemap().map((entry) => entry.url);
    for (const path of [aiPaths.en, nationalAiPaths.en]) {
      expect(urls).toContain(languageAlternates(path, "en").canonical);
      expect(urls).toContain(languageAlternates(path, "nl").canonical);
    }
  });

  it("publishes visible FAQ and Service structured data", () => {
    for (const [locale, html] of [["en", english], ["nl", dutch]] as const) {
      const scripts = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
        .map((match) => JSON.parse(match[1]) as { "@type": string; name?: string; mainEntity?: unknown[] });
      const service = scripts.find((schema) => schema["@type"] === "Service");
      const faq = scripts.find((schema) => schema["@type"] === "FAQPage");
      expect(service?.name).toBe(practicalAi[locale].title);
      expect(faq?.mainEntity).toHaveLength(practicalAi[locale].faq.length);
    }
  });

  it("keeps the national pages distinct, reciprocal and correctly scoped", () => {
    for (const [locale, html] of [["en", englishNational], ["nl", dutchNational]] as const) {
      const content = practicalAiNetherlands[locale];
      expect(html).toContain(content.h1);
      expect(html).toContain(content.examplesIntro);
      expect(html).toContain(`href="${aiPaths[locale]}"`);
      const scripts = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
        .map((match) => JSON.parse(match[1]) as { "@type": string; areaServed?: { "@type": string; name: string } });
      expect(scripts.find((schema) => schema["@type"] === "Service")?.areaServed)
        .toEqual({ "@type": "Country", name: "Netherlands" });
    }
    expect(english).toContain(`href="${nationalAiPaths.en}"`);
    expect(dutch).toContain(`href="${nationalAiPaths.nl}"`);
    expect(practicalAiNetherlands.en.intro).not.toBe(practicalAi.en.intro);
    expect(practicalAiNetherlands.nl.intro).not.toBe(practicalAi.nl.intro);
    expect(dutchNational).not.toMatch(/\bje\b|\bjouw\b/i);
  });

  it("publishes four paired fictional cases without presenting them as client results", () => {
    expect(practicalAiCasesEn).toHaveLength(4);
    expect(practicalAiCasesNl).toHaveLength(4);
    for (const [articles, html, pathPrefix] of [
      [practicalAiCasesEn, englishNational, "/insights/"],
      [practicalAiCasesNl, dutchNational, "/nl/artikelen/"],
    ] as const) {
      for (const article of articles) {
        expect(article.kind).toBe("fictional-ai-case");
        expect(article.sections.length).toBeGreaterThanOrEqual(5);
        expect(html).toContain(`href="${pathPrefix}${article.slug}"`);
        if (article.sources) expect(article.sources.length).toBeGreaterThan(0);
      }
    }
    expect(englishNational).toContain("From a business problem to a testable approach.");
    expect(dutchNational).toContain("Van bedrijfsprobleem naar een toetsbare aanpak.");
  });

  it("publishes the standalone production-planning guide as sourced practical AI, not as a client case", async () => {
    const indexHtml = renderToStaticMarkup(createElement(DutchInsightsPage));
    const articleHtml = renderToStaticMarkup(await DutchArticlePage({
      params: Promise.resolve({ slug: productionPlanningInsightNl.slug }),
    }));
    expect(productionPlanningInsightNl.kind).toBe("practical-ai-guide");
    expect(productionPlanningInsightNl.sources).toHaveLength(1);
    expect(indexHtml).toContain(`/nl/artikelen/${productionPlanningInsightNl.slug}`);
    expect(indexHtml).toContain("Praktische handleiding");
    expect(articleHtml).toContain("Praktische AI-handleiding");
    expect(articleHtml.match(/class="fictional-case-notice"/g)).toHaveLength(1);
    expect(articleHtml).toContain("Het beschrijft geen specifieke klantopdracht.");
    expect(articleHtml).toContain('href="/nl/ai-hulp-twente"');
    expect(articleHtml).toContain('href="/nl/artikelen/industriele-ai-beslislus-productie"');
    expect(articleHtml).toContain("article-sources");
  });

  it("defaults the contact form to research and respects valid AI preselection", () => {
    const defaultForm = renderToStaticMarkup(createElement(ContactForm));
    const aiForm = renderToStaticMarkup(createElement(ContactForm, { locale: "nl", initialTopic: "automation" }));
    const invalidForm = renderToStaticMarkup(createElement(ContactForm, { initialTopic: "untrusted-topic" }));
    expect(enquiryTopics).toHaveLength(5);
    expect(defaultForm).toMatch(/<option value="research" selected="">/);
    expect(invalidForm).toMatch(/<option value="research" selected="">/);
    expect(aiForm).toMatch(/<option value="automation" selected="">/);
    expect(aiForm).toContain('type="hidden" name="deliveryPriority" value="standard"');
    expect(aiForm).not.toContain("Kritiek / 24–48 uur");
  });
});
