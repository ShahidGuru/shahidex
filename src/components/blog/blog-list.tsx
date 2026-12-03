import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/content/articles";
import { Section } from "@/components/inner/page-parts";
import { Photo } from "@/components/ui/photo";
import { img } from "@/components/home/design-sections";
import { SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";

export const PER_PAGE = 24;
const href = (n: number) => (n <= 1 ? "/blog" : `/blog/page/${n}`);

/** Paginated grid of blog cards with numbered page links (plain <a> links, crawlable). */
export function BlogList({ posts, page, pages }: { posts: Article[]; page: number; pages: number }) {
  return (
    <>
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
      {pages > 1 && (
        <nav aria-label="Blog pages" className="mx-auto -mt-6 mb-16 flex max-w-7xl flex-wrap items-center justify-center gap-2 px-6">
          {page > 1 && <Link href={href(page - 1)} rel="prev" className="rounded-full border border-line px-4 py-2 text-sm text-muted hover:text-ink">← Newer</Link>}
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link key={n} href={href(n)} aria-current={n === page ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm ${n === page ? "bg-gradient-to-r from-electric to-sky font-semibold text-white" : "border border-line text-muted hover:text-ink"}`}>{n}</Link>
          ))}
          {page < pages && <Link href={href(page + 1)} rel="next" className="rounded-full border border-line px-4 py-2 text-sm text-muted hover:text-ink">Older →</Link>}
        </nav>
      )}
    </>
  );
}
