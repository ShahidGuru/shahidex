import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { authors, getPublishedArticle, publishedArticles } from "@/content/articles";
import { ArticleView } from "@/components/article/article-view";
import { FinalCta } from "@/components/home/sections-b";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { stockPhoto } from "@/content/stock-photos";

/** Social/structured-data image for an article: its cover photo, cropped to 1200×630. */
const cover = (slug: string) => {
  const ph = stockPhoto(`/images/blog/${slug}.jpg`);
  return ph ? { url: `${ph.url}?w=1200&h=630&fit=crop&q=80&fm=jpg`, alt: ph.alt } : undefined;
};

export function generateStaticParams() {
  return publishedArticles().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getPublishedArticle((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle ?? p.title, description: p.metaDescription ?? p.excerpt, path: `/blog/${p.slug}`, type: "article", noindex: p.noindex, image: cover(p.slug), publishedTime: p.date, modifiedTime: p.updated });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const p = getPublishedArticle((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const author = authors[p.author] ?? authors.editorial;
  return (
    <>
      <ArticleView a={p} />
      <FinalCta />
      <JsonLd
        data={[
          articleSchema({ title: p.title, description: p.metaDescription ?? p.excerpt, path, date: p.date, updated: p.updated, author, keywords: [p.primaryKeyword, ...(p.secondaryKeywords ?? [])].filter(Boolean) as string[], image: cover(p.slug)?.url, section: p.category }),
          ...(p.faqs?.length ? [faqSchema(p.faqs)] : []),
        ]}
      />
    </>
  );
}
