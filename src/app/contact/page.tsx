import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import { PageHero } from "@/components/inner/page-parts";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal, SpotlightCard } from "@/components/ui/motion";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Get a Reply Within an Hour",
  description: `Tell us what you'd like to automate — AI chatbots, CRM, workflows, websites, SEO or Shopify. ${site.name} replies within one working day by email or WhatsApp.`,
  path: "/contact",
});

export default function ContactPage() {
  const wa = site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}` : "";
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", path: "/contact" }]} eyebrow="Contact" title={<>Let&apos;s talk about <span className="text-gradient">your business</span></>} text="Tell us what's slowing you down. We'll reply within one working day with honest next steps — even if that means we're not the right fit." />
      <section className="container-x grid gap-8 pb-10 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <SpotlightCard tilt={false} className="p-6 md:p-9"><ContactForm /></SpotlightCard>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4">
          {[
            { Icon: Mail, title: "Email", body: <a href={`mailto:${site.contact.email}`} className="text-sky hover:underline">{site.contact.email}</a> },
            { Icon: Clock, title: "Response time", body: "Within an hour" },
            { Icon: MapPin, title: "Where we work", body: site.contact.location },
            ...(wa ? [{ Icon: MessageCircle, title: "WhatsApp", body: <a href={wa} target="_blank" rel="noopener noreferrer" className="text-sky hover:underline">+92 302 1855995 — message us</a> }] : []),
          ].map(({ Icon, title, body }) => (
            <SpotlightCard key={title} className="flex gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric/15 text-sky"><Icon className="size-5" /></span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="mt-0.5 text-sm text-muted">{body}</p>
              </div>
            </SpotlightCard>
          ))}
        </Reveal>
      </section>
    </>
  );
}
