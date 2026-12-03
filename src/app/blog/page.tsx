import type { Metadata } from "next";
import { publishedArticles } from "@/content/articles";
import { PageHero } from "@/components/inner/page-parts";
import { BlogList, PER_PAGE } from "@/components/blog/blog-list";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog — AI Automation, Chatbots & CRM Insights",
  description: "Practical guides on AI business automation, chatbots, AI receptionists and CRM automation for growing service businesses.",
  path: "/blog",
});

export default function BlogPage() {
  const all = publishedArticles().sort((a, b) => b.date.localeCompare(a.date));
  const pages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  return (
    <>
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }]} eyebrow="Insights" title={<>Practical advice on <span className="text-gradient">automation that works</span></>} text="No hype, no invented statistics — just clear explanations and examples you can use." />
      <BlogList posts={all.slice(0, PER_PAGE)} page={1} pages={pages} />
    </>
  );
}
