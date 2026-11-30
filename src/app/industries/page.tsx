import type { Metadata } from "next";
import { industries } from "@/content/industries";
import { PageHero } from "@/components/inner/page-parts";
import { FinalCta, Industries } from "@/components/home/sections-b";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve",
  description: `AI automation for ${industries.map((i) => i.name.toLowerCase()).join(", ")}.`,
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        eyebrow="Industries"
        icon="home"
        title={<>Automation that understands <span className="text-gradient">your industry</span></>}
        text="Each industry loses time and leads in different places. We design around the real problems — not a one-size-fits-all template."
      />
      <Industries />
      <FinalCta />
    </>
  );
}
