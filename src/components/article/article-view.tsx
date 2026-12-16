import Link from "next/link";
import type { ReactNode } from "react";
import { authors, getPublishedArticle, type Article, type Block } from "@/content/articles";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { AnswerBlock, Breadcrumbs, LinkCards, Section } from "@/components/inner/page-parts";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/motion";
import { Photo } from "@/components/ui/photo";
import { img } from "@/components/home/design-sections";

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const fmt = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/** Renders inline [text](/path) links; internal links use next/link, external open safely. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[3]) parts.push(<strong key={k++} className="text-ink">{m[3]}</strong>);
    else if (m[2].startsWith("/blog/") && !getPublishedArticle(m[2].slice(6).split("#")[0]))
      parts.push(<span key={k++} title="Linked article not yet published" className="underline decoration-dotted decoration-muted/50 underline-offset-2">{m[1]}</span>);
    else if (m[2].startsWith("/")) parts.push(<Link key={k++} href={m[2]} className="text-sky underline decoration-sky/40 underline-offset-2 hover:decoration-sky">{m[1]}</Link>);
    else parts.push(<a key={k++} href={m[2]} target="_blank" rel="noopener noreferrer" className="text-sky underline decoration-sky/40 underline-offset-2">{m[1]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function BlockView({ b }: { b: Block }) {
  if ("h2" in b) return <h2 id={slugify(b.h2)} className="scroll-mt-28">{b.h2}</h2>;
  if ("h3" in b) return <h3 id={slugify(b.h3)} className="scroll-mt-28">{b.h3}</h3>;
  if ("p" in b) return <p><Inline text={b.p} /></p>;
  if ("ul" in b) return <ul>{b.ul.map((li, i) => <li key={i}><Inline text={li} /></li>)}</ul>;
  if ("ol" in b) return <ol>{b.ol.map((li, i) => <li key={i}><Inline text={li} /></li>)}</ol>;
  if ("callout" in b)
    return (
      <div className={`not-prose my-6 rounded-2xl border p-5 text-sm leading-relaxed ${b.tone === "warn" ? "border-amber-300/30 bg-amber-300/5 text-ink/90" : "border-sky/25 bg-sky/5 text-ink/90"}`}>
        <Inline text={b.callout} />
      </div>
    );
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[520px] text-left text-sm">
        {b.table.caption && <caption className="px-4 pt-3 text-left text-xs text-muted">{b.table.caption}</caption>}
        <thead className="bg-white/5 text-ink"><tr>{b.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{b.table.rows.map((r, i) => <tr key={i} className="border-t border-line">{r.map((c, j) => <td key={j} className="px-4 py-3 align-top text-muted"><Inline text={c} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function ArticleView({ a, preview = false }: { a: Article; preview?: boolean }) {
  const path = `/blog/${a.slug}`;
  const author = authors[a.author] ?? authors.editorial;
  const headings = a.body.filter((b): b is { h2: string } => "h2" in b).map((b) => b.h2);
  const svc = services.find((s) => s.slug === a.service);
  const relSolutions = solutions.filter((s) => a.solutions?.includes(s.slug));
  const relIndustries = industries.filter((s) => a.industries?.includes(s.slug));
  const related = (a.related ?? []).map((s) => getPublishedArticle(s)).filter((x): x is Article => !!x);
  const cta = a.cta ?? { text: "Want to see what this could look like in your business?", button: "Book a Free Discovery Call", href: "/book-a-call" };

  return (
    <>
      {preview && (
        <div className="fixed inset-x-0 top-0 z-[60] bg-amber-400 px-4 py-2 text-center text-sm font-semibold text-navy-950">
          Preview — status: {a.status}{a.review?.humanApproved ? " · human-approved" : " · NOT yet human-approved"} · not indexed
        </div>
      )}
      <article className="container-x pb-10 pt-32 md:pt-40">
        <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: a.title, path }]} />
        <Reveal>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-sky">{a.category}</p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-extrabold leading-tight md:text-5xl">{a.title}</h1>
          <p className="mt-4 text-sm text-muted">
            By {author.isPerson ? <Link href="/about#founder" className="text-ink underline decoration-sky/40 underline-offset-2 hover:text-sky">{author.name}</Link> : <span className="text-ink">{author.name}</span>}
            {a.review?.humanApproved && a.review.reviewer && !(author.isPerson && a.review.reviewer.startsWith(author.name)) ? <> · Reviewed by {a.review.reviewer.startsWith("Shahid Iqbal") ? <Link href="/about#founder" className="text-ink underline decoration-sky/40 underline-offset-2 hover:text-sky">Shahid Iqbal</Link> : <span className="text-ink">{a.review.reviewer}</span>}</> : null}
            {" · "}<time dateTime={a.date}>{fmt(a.date)}</time>
            {a.updated && a.updated !== a.date ? <> · Updated <time dateTime={a.updated}>{fmt(a.updated)}</time></> : null}
            {" · "}{a.readMins} min read
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative mt-10 aspect-[16/7] overflow-hidden rounded-3xl border border-line">
            <Photo src={img.post(a.slug)} alt={`${a.title} — illustration`} icon={a.icon} priority sizes="(min-width: 1240px) 1180px, 100vw" />
          </div>
        </Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_260px]">
          <div className="max-w-3xl">
            {a.answer && (
              <div className="mb-8 rounded-2xl border border-sky/25 bg-gradient-to-br from-electric/10 to-navy-800/60 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">Short answer</p>
                <p className="mt-2 font-semibold text-ink">{a.answer.q}</p>
                <p className="mt-2 leading-relaxed text-ink/85">{a.answer.a}</p>
              </div>
            )}
            {a.keyTakeaways && a.keyTakeaways.length > 0 && (
              <div className="mb-8 rounded-2xl border border-line bg-navy-800/50 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Key takeaways</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/85">{a.keyTakeaways.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>
              </div>
            )}
            {headings.length > 4 && (
              <nav aria-label="Table of contents" className="mb-8 rounded-2xl border border-line p-6 lg:hidden">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">Contents</p>
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">{headings.map((h) => <li key={h}><a href={`#${slugify(h)}`} className="text-muted hover:text-sky">{h}</a></li>)}</ol>
              </nav>
            )}
            <div className="prose-dark">{a.body.map((b, i) => <BlockView key={i} b={b} />)}</div>

            <div className="mt-12 rounded-3xl border border-sky/30 bg-gradient-to-br from-electric/20 to-navy-800 p-7">
              <p className="font-display text-xl font-semibold text-ink">{cta.text}</p>
              <Link href={cta.href} className="mt-5 inline-flex rounded-full bg-gradient-to-r from-electric to-sky px-6 py-3 text-sm font-semibold text-white">{cta.button} →</Link>
            </div>

            {a.faqs && a.faqs.length > 0 && (
              <section className="mt-12" aria-labelledby="faq">
                <h2 id="faq" className="font-display text-2xl font-semibold text-ink">Frequently asked questions</h2>
                <div className="mt-5"><Accordion items={a.faqs} /></div>
              </section>
            )}
            {a.references && a.references.length > 0 && (
              <section className="mt-12" aria-labelledby="refs">
                <h2 id="refs" className="font-display text-lg font-semibold text-ink">Sources and references</h2>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-muted">
                  {a.references.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:text-sky">{r.title}</a>{r.accessed ? ` (accessed ${r.accessed})` : ""}</li>)}
                </ol>
              </section>
            )}
            <section className="mt-12 rounded-2xl border border-line bg-navy-800/40 p-6" aria-label="About the author">
              <p className="text-sm font-semibold text-ink">{author.name}</p>
              <p className="text-xs text-muted">{author.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{author.bio}</p>
            </section>
          </div>
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28 rounded-2xl border border-line bg-navy-800/50 p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">On this page</p>
              <ul className="mt-3 space-y-2 text-sm">{headings.map((h) => <li key={h}><a href={`#${slugify(h)}`} className="text-muted hover:text-sky">{h}</a></li>)}</ul>
              <Link href={cta.href} className="mt-5 block rounded-xl bg-gradient-to-r from-electric to-sky px-4 py-3 text-center text-sm font-semibold text-white">{cta.button}</Link>
            </nav>
          </aside>
        </div>
      </article>
      {(svc || relSolutions.length > 0 || relIndustries.length > 0) && (
        <Section eyebrow="Put this into practice" title="Related services and solutions">
          <LinkCards
            items={[
              ...(svc ? [{ href: `/services/${svc.slug}`, title: svc.title, text: svc.short, icon: svc.icon }] : []),
              ...relSolutions.map((s) => ({ href: `/solutions/${s.slug}`, title: s.name, text: s.short, icon: s.icon })),
              ...relIndustries.map((s) => ({ href: `/industries/${s.slug}`, title: s.name, text: s.short, icon: s.icon })),
            ].slice(0, 6)}
          />
        </Section>
      )}
      {related.length > 0 && (
        <Section eyebrow="Keep reading" title="Related articles">
          <LinkCards items={related.map((r) => ({ href: `/blog/${r.slug}`, title: r.title, text: r.excerpt, icon: r.icon }))} />
        </Section>
      )}
    </>
  );
}

export { AnswerBlock };
