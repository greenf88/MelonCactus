import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { InsightCard } from "@/components/insight-card";
import { PageHeader } from "@/components/page-header";
import { insights } from "@/data/insights";
import { seoTopics } from "@/data/seo-topics";
import { languageAlternates } from "@/lib/i18n";
import { socialImageMetadata } from "@/lib/seo";

const title = "Practical AI Examples and Industrial Intelligence Insights";
const description = "Practical AI examples for SMEs, with testable workflows and human review, alongside evidence-led industrial intelligence and public-source research.";
const social = socialImageMetadata("en", "default", title);
export const metadata: Metadata = {
  title, description, alternates: languageAlternates("/insights", "en"),
  openGraph: { type: "website", title, description, url: "/insights", ...social.openGraph },
  twitter: { title, description, ...social.twitter },
};

export default function InsightsPage() {
  const aiCases = insights.filter((insight) => insight.kind === "fictional-ai-case");
  const researchInsights = insights.filter((insight) => insight.kind !== "fictional-ai-case");
  return <><PageHeader eyebrow="Insights" title="Practical AI examples and evidence-led research." intro="Explore ways to support business tasks with AI, from technical knowledge search to reviewed action lists, alongside evidence-led industrial intelligence." breadcrumbs={[{ label: "Insights" }]} />
    <section className="section"><Container><div className="content-heading"><p className="eyebrow">Practical AI for SMEs</p><h2>A practical approach to a recognisable task.</h2><p>Each worked example connects a business problem with a proposed workflow, source checks and an intended outcome. Use the evaluation steps to assess a task in your own business.</p></div><div className="insights-grid">{aiCases.map((insight) => <InsightCard insight={insight} key={insight.slug} />)}</div></Container></section>
    <section className="section section-muted"><Container><div className="content-heading"><p className="eyebrow">Industrial intelligence</p><h2>Better use of public evidence.</h2></div><div className="insights-grid">{researchInsights.map((insight) => <InsightCard insight={insight} key={insight.slug} />)}</div></Container></section>
    <section className="section"><Container><div className="content-heading"><p className="eyebrow">Research topics</p><h2>Begin with the decision.</h2></div><div className="seo-link-grid">{seoTopics.en.map((topic) => <article key={topic.slug}><h3><Link href={`/topics/${topic.slug}`}>{topic.title}</Link></h3><p>{topic.description}</p></article>)}</div></Container></section></>;
}
