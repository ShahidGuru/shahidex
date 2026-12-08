import type { Metadata } from "next";
import { CalendarClock, CheckCircle2 } from "lucide-react";
import { site } from "@/config/site";
import { PageHero } from "@/components/inner/page-parts";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal, SpotlightCard } from "@/components/ui/motion";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book a Free Discovery Call",
  description: "Book a free 30-minute discovery call to explore where AI automation, chatbots or CRM automation could help your business.",
  path: "/book-a-call",
});

const agenda = ["Understand your business and current tools", "Identify where time and leads are being lost", "Outline possible solutions and rough costs", "Agree clear next steps — no pressure"];

export default function BookPage() {
  const calendly = site.booking.calendlyUrl;
  const google = site.booking.googleBookingUrl;
  return (
    <>
      <PageHero crumbs={[{ name: "Book a Call", path: "/book-a-call" }]} eyebrow="Free discovery call" icon="calendar" title={<>Book your <span className="text-gradient">free discovery call</span></>} text="30 minutes, no obligation. You'll leave with a clearer picture of what to automate first." />
      <section className="container-x grid gap-8 pb-10 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <SpotlightCard tilt={false} className="p-7">
            <h2 className="text-xl font-semibold">What we&apos;ll cover</h2>
            <ul className="mt-5 space-y-3">
              {agenda.map((a) => <li key={a} className="flex gap-3 text-sm text-muted"><CheckCircle2 className="size-5 shrink-0 text-sky" />{a}</li>)}
            </ul>
          </SpotlightCard>
        </Reveal>
        <Reveal delay={0.1}>
          {google ? (
            <SpotlightCard tilt={false} className="overflow-hidden p-2">
              {/* Real availability from Google Calendar — times shown in the visitor's time zone; a Google Meet link is sent on booking. */}
              <div className="rounded-xl bg-white">
                <iframe title="Book a discovery call" src={`${google}?gv=true`} className="h-[760px] w-full rounded-xl" loading="lazy" />
              </div>
              <p className="px-3 py-2 text-center text-xs text-muted">
                Trouble seeing the calendar? <a href={site.booking.googleBookingShortUrl} target="_blank" rel="noopener noreferrer" className="text-sky underline">Open the booking page</a>.
              </p>
            </SpotlightCard>
          ) : calendly ? (
            <SpotlightCard tilt={false} className="overflow-hidden p-2">
              {/* Real availability from Calendly — times shown in the visitor's time zone. */}
              <iframe title="Book a discovery call" src={`${calendly}?hide_gdpr_banner=1&background_color=0d1d35&text_color=f5f8ff&primary_color=287bff`} className="h-[720px] w-full rounded-xl" loading="lazy" />
            </SpotlightCard>
          ) : (
            <SpotlightCard tilt={false} className="p-6 md:p-9">
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-sky/30 bg-electric/10 p-4 text-sm text-muted">
                <CalendarClock className="size-5 shrink-0 text-sky" />
                <span>Online scheduling isn&apos;t connected yet. Send your details and preferred times below and we&apos;ll confirm a slot by email.</span>
              </div>
              <ContactForm source="discovery_booking" />
            </SpotlightCard>
          )}
        </Reveal>
      </section>
    </>
  );
}
