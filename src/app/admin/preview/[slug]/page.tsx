import { notFound } from "next/navigation";
import { allArticles, getArticle } from "@/content/articles";
import { ArticleView } from "@/components/article/article-view";

export function generateStaticParams() {
  return allArticles.map((a) => ({ slug: a.slug }));
}

export default async function PreviewPage({ params }: PageProps<"/admin/preview/[slug]">) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  return <ArticleView a={a} preview />;
}
