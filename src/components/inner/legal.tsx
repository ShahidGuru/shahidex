import type { ReactNode } from "react";
import { Breadcrumbs } from "./page-parts";

export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  return (
    <article className="container-x max-w-3xl pb-10 pt-32 md:pt-40">
      <Breadcrumbs items={[{ name: title, path }]} />
      <h1 className="mt-8 text-4xl font-extrabold">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
      <div role="note" className="mt-6 rounded-xl border border-amber-300/30 bg-amber-300/5 p-4 text-sm text-amber-100/90">
        Template notice: this document is a starting point and must be reviewed by a qualified legal professional for the US, UK, Canada and Australia before launch.
      </div>
      <div className="prose-dark mt-8">{children}</div>
    </article>
  );
}
