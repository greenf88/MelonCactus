import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { InsightCard } from "@/components/insight-card";
import { PageHeader } from "@/components/page-header";
import { insightsNl } from "@/data/insights-nl";
import { seoTopics } from "@/data/seo-topics";
import { languageAlternates } from "@/lib/i18n";
import { socialImageMetadata } from "@/lib/seo";

const title = "Praktische AI-handleidingen en industrieel onderzoek";
const description = "Praktijkvoorbeelden en handleidingen voor AI in het technisch mkb, naast onderbouwde artikelen over industriële concurrentieanalyse en openbaar bronnenonderzoek.";
const social = socialImageMetadata("nl", "default", title);
export const metadata: Metadata = {
  title, description,
  alternates: languageAlternates("/insights", "nl"),
  openGraph: { type: "website", title, description, url: "/nl/artikelen", ...social.openGraph },
  twitter: { title, description, ...social.twitter },
};

export default function DutchInsightsPage() {
  const practicalAiInsights = insightsNl.filter((insight) => insight.kind === "fictional-ai-case" || insight.kind === "practical-ai-guide");
  const researchInsights = insightsNl.filter((insight) => insight.kind !== "fictional-ai-case" && insight.kind !== "practical-ai-guide");
  return <>
    <PageHeader locale="nl" eyebrow="Artikelen" title="Praktische AI-handleidingen en onderbouwd onderzoek." intro="Verken hoe AI technische kennis, documentcontrole en opvolging kan ondersteunen. Lees daarnaast onderbouwde analyses voor technische en commerciële beslissingen." breadcrumbs={[{ label: "Artikelen" }]} />
    <section className="section"><Container><div className="content-heading"><p className="eyebrow">Praktische AI voor het mkb</p><h2>Een praktische aanpak voor een herkenbare taak.</h2><p>Elk uitgewerkt voorbeeld verbindt een bedrijfsprobleem aan een voorgestelde werkwijze, controles en een beoogde uitkomst. Gebruik de teststappen om een taak in uw eigen bedrijf te beoordelen.</p></div><div className="insights-grid">{practicalAiInsights.map((insight) => <InsightCard insight={insight} locale="nl" key={insight.slug} />)}</div></Container></section>
    <section className="section section-muted"><Container><div className="content-heading"><p className="eyebrow">Industrieel onderzoek</p><h2>Beter gebruik van openbaar bewijs.</h2></div><div className="insights-grid">{researchInsights.map((insight) => <InsightCard insight={insight} locale="nl" key={insight.slug} />)}</div></Container></section>
    <section className="section"><Container><div className="content-heading"><p className="eyebrow">Onderzoeksthema’s</p><h2>Begin bij de beslissing.</h2></div><div className="seo-link-grid">{seoTopics.nl.map((topic) => <article key={topic.slug}><h3><Link href={`/nl/themas/${topic.slug}`}>{topic.title}</Link></h3><p>{topic.description}</p></article>)}</div></Container></section>
  </>;
}
