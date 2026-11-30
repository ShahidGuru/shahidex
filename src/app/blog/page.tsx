import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { publishedArticles } from "@/content/articles";
import { PageHero, Section } from "@/components/inner/page-parts";
import { Photo } from "@/components/ui/photo";
import { img } from "@/components/home/design-sections";
import { SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog — AI Automation, Chatbots & CRM Insights",
  description: "Practical guides on AI business automation, chatbots, AI receptionists and CRM automation for growing service businesses.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = publishedArticles().sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }]} eyebrow="Insights" title={<>Practical advice on <span className="text-gradient">automation that works</span></>} text="No hype, no invented statistics — just clear explanations and examples you can use." />
      <Section>
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <StaggerItem key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block h-full">
                <SpotlightCard className="flex h-full flex-col overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-[1.2s] group-hover:scale-110">
                      <Photo src={img.post(p.slug)} alt={p.title} icon={p.icon} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sky">{p.category}</p>
                    <h2 className="mt-2 text-lg font-semibold leading-snug transition-colors group-hover:text-sky">{p.title}</h2>
                    <p className="mt-2 flex-1 text-sm text-muted">{p.excerpt}</p>
                    <p className="mt-4 flex items-center justify-between text-xs text-muted">
                      <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
                      <span className="flex items-center gap-1 font-semibold text-sky">Read <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
                    </p>
                  </div>
                </SpotlightCard>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </>
  );
}
