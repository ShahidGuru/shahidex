import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPost } from "@/content/site-content";
import { services } from "@/content/services";
import { Breadcrumbs, LinkCards, Section } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { Reveal } from "@/components/ui/motion";
import { Photo } from "@/components/ui/photo";
import { img } from "@/components/home/design-sections";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}`, type: "article" });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const headings = p.body.filter((b): b is { h2: string } => "h2" in b).map((b) => b.h2);
  const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const related = services.filter((s) => ({ automation: "AI Business Automation", chatbots: "AI Chatbot Development", crm: "CRM Automation" })[s.pillar] === p.category).slice(0, 3);

  return (
    <>
      <article className="container-x pb-10 pt-32 md:pt-40">
        <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: p.title, path }]} />
        <Reveal>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-sky">{p.category}</p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-extrabold leading-tight md:text-5xl">{p.title}</h1>
          <p className="mt-4 text-sm text-muted">
            <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time> · {p.readMins} min read
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative mt-10 aspect-[16/7] overflow-hidden rounded-3xl border border-line">
            <Photo src={img.post(p.slug)} alt={p.title} icon={p.icon} priority sizes="(min-width: 1240px) 1180px, 100vw" />
          </div>
        </Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_260px]">
          <div className="prose-dark max-w-3xl">
            {p.body.map((b, i) =>
              "h2" in b ? <h2 key={i} id={slugify(b.h2)} className="scroll-mt-28">{b.h2}</h2> : "p" in b ? <p key={i}>{b.p}</p> : <ul key={i}>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>,
            )}
          </div>
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28 rounded-2xl border border-line bg-navy-800/50 p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">On this page</p>
              <ul className="mt-3 space-y-2 text-sm">
                {headings.map((h) => <li key={h}><a href={`#${slugify(h)}`} className="text-muted hover:text-sky">{h}</a></li>)}
              </ul>
              <Link href="/book-a-call" className="mt-5 block rounded-xl bg-gradient-to-r from-electric to-sky px-4 py-3 text-center text-sm font-semibold text-white">Book a free call</Link>
            </nav>
          </aside>
        </div>
      </article>
      {related.length > 0 && (
        <Section eyebrow="Related services" title="Put this into practice">
          <LinkCards items={related.map((s) => ({ href: `/services/${s.slug}`, title: s.title, text: s.short, icon: s.icon }))} />
        </Section>
      )}
      <FinalCta />
      <JsonLd data={articleSchema({ title: p.title, description: p.excerpt, path, date: p.date })} />
    </>
  );
}
