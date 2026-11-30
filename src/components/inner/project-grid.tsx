import { caseStudies } from "@/content/site-content";
import { Photo } from "@/components/ui/photo";
import { img } from "@/components/home/design-sections";
import { SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";

export function ProjectGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <Stagger className={`grid gap-6 ${detailed ? "lg:grid-cols-1" : "md:grid-cols-3"}`}>
      {caseStudies.map((c) => (
        <StaggerItem key={c.slug}>
          <SpotlightCard tilt={!detailed} className={`group overflow-hidden ${detailed ? "grid md:grid-cols-[280px_1fr]" : "h-full"}`}>
            <div className="relative min-h-44 overflow-hidden border-b border-line bg-gradient-to-br from-electric/30 via-navy-700 to-navy-800 md:border-b-0 md:border-r">
              <div className="absolute inset-0 transition-transform duration-[1.2s] group-hover:scale-110">
                <Photo src={img.caseStudy(c.slug)} alt={c.title} icon={c.icon} />
              </div>
              <span className="absolute left-4 top-4 rounded-full border border-amber-300/40 bg-amber-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-200">Demonstration</span>
            </div>
            <div className="p-6 md:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky">{c.industry}</p>
              <h2 className="mt-2 text-xl font-semibold">{c.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.summary}</p>
              {detailed && (
                <dl className="mt-5 grid gap-4 text-sm md:grid-cols-2">
                  <div><dt className="font-semibold text-ink">Problem</dt><dd className="mt-1 text-muted">{c.problem}</dd></div>
                  <div><dt className="font-semibold text-ink">Solution</dt><dd className="mt-1 text-muted">{c.solution}</dd></div>
                  <div className="md:col-span-2"><dt className="font-semibold text-ink">Results</dt><dd className="mt-1 text-muted">Demonstration build — no client results are claimed.</dd></div>
                </dl>
              )}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {c.stack.map((t) => <span key={t} className="rounded-md border border-line bg-navy-900/60 px-2 py-0.5 text-[11px] text-muted">{t}</span>)}
              </div>
            </div>
          </SpotlightCard>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
