import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import EnglishArticlePage from "@/app/(en)/insights/[slug]/page";
import DutchArticlePage from "@/app/(nl)/nl/artikelen/[slug]/page";
import { siteConfig } from "@/config/site";
import { insights } from "@/data/insights";
import { insightsNl } from "@/data/insights-nl";
import { entityIds } from "@/lib/seo";
import { counterpartPath, routePairs } from "@/lib/i18n";

function jsonLd(html: string) {
  return [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .map((match) => JSON.parse(match[1]) as Record<string, unknown>);
}

function escapeHtmlText(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;");
}

function articlePairs() {
  return routePairs
    .filter(([en]) => en.startsWith("/insights/"))
    .map(([enPath, nlPath]) => {
      const en = insights.find((article) => enPath.endsWith(`/${article.slug}`));
      const nl = insightsNl.find((article) => nlPath.endsWith(`/${article.slug}`));
      if (!en || !nl) throw new Error(`Missing article data for ${enPath} or ${nlPath}`);
      return { enPath, nlPath, en, nl };
    });
}

function articleEntries() {
  return [
    ...insights.map((article) => ({ article, locale: "en" as const, path: `/insights/${article.slug}` })),
    ...insightsNl.map((article) => ({ article, locale: "nl-NL" as const, path: `/nl/artikelen/${article.slug}` })),
  ];
}

describe("GEO content regression", () => {
  it("keeps every article dated without future dates, with evidence assets only where appropriate", () => {
    const today = new Date().toISOString().slice(0, 10);
    for (const { article } of articleEntries()) {
      expect(article.date, article.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(article.date <= today, article.slug).toBe(true);
      expect((article.modifiedDate ?? article.date) <= today, article.slug).toBe(true);
      if (article.kind === "fictional-ai-case" && !article.sources) {
        expect(article.visual, article.slug).toBeUndefined();
      } else {
        expect(article.sources?.length, article.slug).toBeGreaterThan(0);
        expect(article.visual, article.slug).toBeDefined();
        expect(article.visual?.alt.length, article.slug).toBeGreaterThan(80);
        expect(article.visual?.width, article.slug).toBe(1200);
        expect(article.visual?.height, article.slug).toBe(760);
        expect(article.visual?.mobileWidth, article.slug).toBe(760);
        expect(article.visual?.mobileHeight, article.slug).toBe(1100);
      }
    }
    for (const { en, nl } of articlePairs()) {
      const englishIds = en.sources?.map((source) => source.id) ?? [];
      const dutchIds = nl.sources?.map((source) => source.id) ?? [];
      expect(dutchIds).toEqual(expect.arrayContaining(englishIds));
      if (nl.slug === "fictieve-ai-case-interne-kennisbank") {
        expect(englishIds).toEqual([]);
        expect(dutchIds).toEqual(["cbs-ai-use-company-size-2026", "cbs-ict-small-business-2026"]);
      } else if (nl.slug === "wat-bewijst-een-aangekondigde-fabrieksuitbreiding") {
        expect(dutchIds).toEqual([...englishIds, "umicore-hoboken-growth-2026"]);
      } else if (nl.slug === "fictieve-ai-case-klantaanvragen-automatiseren") {
        expect(dutchIds).toEqual([
          "schneider-sps-industrial-intelligence-2026",
          "fme-vibe-coding-manufacturing-2026",
          "nist-generative-ai-profile",
        ]);
      } else {
        expect(dutchIds).toEqual(englishIds);
      }
    }
  });

  it("keeps sitemap dates, canonical language sets and production-only URLs coherent", () => {
    const entries = sitemap();
    const expectedPaths = new Set([
      ...routePairs.flatMap(([en, nl]) => [en, nl]),
      ...articleEntries().map(({ path }) => path),
    ]);
    expect(entries).toHaveLength(expectedPaths.size);
    for (const entry of entries) {
      const url = new URL(entry.url);
      expect(url.origin).toBe(siteConfig.siteUrl);
      expect(url.search).toBe("");
      expect(url.hash).toBe("");
      expect(url.hostname).not.toMatch(/vercel|localhost|preview/i);
      const counterpart = counterpartPath(url.pathname);
      const expectedLanguages = counterpart
        ? ["en", "nl-NL", "x-default"]
        : url.pathname.startsWith("/nl/") ? ["nl-NL"] : ["en", "x-default"];
      expect(Object.keys(entry.alternates?.languages ?? {}).sort()).toEqual(expectedLanguages.sort());
    }
    for (const { path, article } of articleEntries()) {
      const entry = entries.find((item) => item.url === `${siteConfig.siteUrl}${path}`);
      expect(entry, path).toBeDefined();
      expect(new Date(entry?.lastModified ?? 0).toISOString().slice(0, 10), path)
        .toBe(article.modifiedDate ?? article.date);
    }
  });

  it("renders primary article content, breadcrumb microdata and matching Article JSON-LD in source HTML", async () => {
    for (const { article, locale } of articleEntries()) {
      const html = renderToStaticMarkup(locale === "en"
        ? await EnglishArticlePage({ params: Promise.resolve({ slug: article.slug }) })
        : await DutchArticlePage({ params: Promise.resolve({ slug: article.slug }) }));
      expect(html, article.slug).toContain(`<h1>${escapeHtmlText(article.title)}</h1>`);
      expect(html, article.slug).toContain("article-summary");
      if (article.kind === "fictional-ai-case") {
        expect(html, article.slug).toContain("fictional-case-notice");
      }
      if (article.sources?.length) {
        expect(html, article.slug).toContain("article-sources");
        expect(html, article.slug).toContain(article.visual?.src);
      } else {
        expect(html, article.slug).not.toContain("article-sources");
      }
      expect(html, article.slug).toContain('itemType="https://schema.org/BreadcrumbList"');
      expect(html, article.slug).toContain('itemProp="itemListElement"');
      const schemas = jsonLd(html);
      expect(schemas.length, article.slug).toBeGreaterThanOrEqual(1);
      const schema = schemas.find((item) => item["@type"] === "Article");
      expect(schema, article.slug).toBeDefined();
      expect(schema?.inLanguage, article.slug).toBe(locale);
      expect(schema?.datePublished, article.slug).toBe(article.date);
      expect(schema?.dateModified, article.slug).toBe(article.modifiedDate ?? article.date);
      expect(schema?.author, article.slug).toEqual({ "@id": entityIds.organization });
      expect(schema?.publisher, article.slug).toEqual({ "@id": entityIds.organization });
      expect(schema?.citation, article.slug).toEqual(article.sources?.map((source) => source.url));
      for (const source of article.sources ?? []) expect(html, article.slug).toContain(`href="${source.url}"`);
    }
  });

  it("keeps robots open in production and llms.txt compact, canonical and bilingual", () => {
    expect(robots().rules).toMatchObject({ userAgent: "*", allow: "/" });
    const llms = readFileSync(join(process.cwd(), "public", "llms.txt"), "utf8");
    const links = [...llms.matchAll(/https:\/\/meloncactus\.com[^\s|]+/g)].map((match) => match[0]);
    const sitemapUrls = new Set(sitemap().map((entry) => entry.url));
    for (const link of links) {
      const url = new URL(link);
      expect(url.search).toBe("");
      expect(url.hash).toBe("");
      expect(sitemapUrls.has(link), link).toBe(true);
    }
    const articleLinks = links.filter((link) => link.includes("/insights/") || link.includes("/nl/artikelen/"));
    expect(articleLinks).toHaveLength(6);
    expect(articleLinks.filter((link) => link.includes("/insights/"))).toHaveLength(3);
    expect(articleLinks.filter((link) => link.includes("/nl/artikelen/"))).toHaveLength(3);
  });
});
