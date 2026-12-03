import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publishedArticles } from "@/content/articles";
import { PageHero } from "@/components/inner/page-parts";
import { BlogList, PER_PAGE } from "@/components/blog/blog-list";
import { pageMetadata } from "@/lib/seo";

const sorted = () => publishedArticles().sort((a, b) => b.date.localeCompare(a.date));
const pageCount = () => Math.max(1, Math.ceil(sorted().length / PER_PAGE));

export function generateStaticParams() {
  return Array.from({ length: Math.max(0, pageCount() - 1) }, (_, i) => ({ n: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  return pageMetadata({
    title: `Blog — Page ${n} | AI Automation, Chatbots & CRM Insights`,
    description: `Page ${n} of practical guides on AI business automation, chatbots, AI receptionists and CRM automation.`,
    path: `/blog/page/${n}`,
  });
}

export default async function BlogPageN({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const page = Number(n);
  const pages = pageCount();
  if (!Number.isInteger(page) || page < 2 || page > pages) notFound();
  const posts = sorted().slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return (
    <>
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }, { name: `Page ${page}`, path: `/blog/page/${page}` }]} eyebrow="Insights" title={<>Practical advice on <span className="text-gradient">automation that works</span></>} text={`Page ${page} of ${pages}`} />
      <BlogList posts={posts} page={page} pages={pages} />
    </>
  );
}
