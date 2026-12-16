import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { AnswerBlock, PageHero, Section } from "@/components/inner/page-parts";
import { ButtonLink } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { SpotlightCard, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { FinalCta } from "@/components/home/sections-b";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Automation for Schools, Tutors & Courses",
  description: "Booking, admissions, e-signed forms, course setup and accessible PDFs for tutors, schools and course creators. Less admin, more teaching time.",
  path: "/industries/education",
});

const path = "/industries/education";

const paths = [
  { href: "/services/tutoring-business-automation", title: "Tutors and tutoring centres", price: "From $299", text: "One system for enquiries, booking, payment and parent updates." },
  { href: "/services/school-admissions-consent-forms", title: "Schools and colleges", price: "From $249", text: "Online admission and consent forms with e-signature, plus accessible PDFs." },
  { href: "/services/online-course-setup", title: "Course creators and trainers", price: "From $399", text: "Course platform setup with payment, welcome emails, quizzes and certificates." },
  { href: "/services/student-planners-and-tool-training", title: "Students", price: "Templates and training", text: "Study planners, revision trackers and thesis planners, plus live training in Excel, Notion and AI tools." },
];

const faqs = [
  { q: "Do I need new software?", a: "Often not. We start with the tools you already pay for." },
  { q: "Can you help with Moodle or Google Classroom?", a: "Ask us first. We'll confirm what we can do for your version and setup before quoting." },
  { q: "Do you help students with assignments?", a: "We can teach you the tools and help you plan your time. The graded work must be your own." },
];

export default function EducationPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }, { name: "Education", path }]}
        eyebrow="Education"
        icon="school"
        title={<>Automation for Tutors, Schools <span className="text-gradient">and Course Creators</span></>}
        text="Bookings, forms, payments and reminders that run themselves, so you can spend more time teaching."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/book-a-call" size="lg" arrow>Book a free call</ButtonLink>
          <ButtonLink href="#paths" size="lg" variant="secondary">Choose your path</ButtonLink>
        </div>
      </PageHero>

      <AnswerBlock
        q="What can education businesses automate?"
        a="Tutors can automate booking, payments, reminders and parent updates. Schools can automate admissions, consent forms and report documents. Course creators can automate enrolment, quizzes, certificates and emails. Most projects start with the tools you already use."
      />

      <section id="paths" className="scroll-mt-24">
        <Section eyebrow="Choose your path" title="Who we help">
          <Stagger className="grid gap-5 sm:grid-cols-2">
            {paths.map((p) => (
              <StaggerItem key={p.title}>
                <Link href={p.href} className="group block h-full">
                <SpotlightCard tilt={false} className="h-full p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky">{p.price}</p>
                  <h3 className="mt-2 text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-sky group-hover:underline">See the service →</span>
                </SpotlightCard>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-4 text-xs text-muted">Software subscriptions are billed to you by each provider.</p>
        </Section>
      </section>

      <Section eyebrow="Example" title="Example: tutoring centre">
        <ol className="max-w-3xl list-decimal space-y-2 pl-5 text-ink/85">
          <li>A parent completes the enquiry form.</li>
          <li>They choose a trial lesson time.</li>
          <li>Payment is taken and both sides get a reminder.</li>
          <li>The tutor adds short notes after the lesson.</li>
          <li>The parent receives a progress update.</li>
        </ol>
      </Section>

      <Section eyebrow="Example" title="Example: school consent form">
        <ol className="max-w-3xl list-decimal space-y-2 pl-5 text-ink/85">
          <li>The school sends one link to all parents.</li>
          <li>Each parent completes and signs on a phone.</li>
          <li>The list of missing replies updates by itself.</li>
          <li>Parents who have not replied get a reminder.</li>
        </ol>
      </Section>

      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-emerald-300/30 bg-emerald-300/[0.06] p-6">
              <ShieldCheck className="size-6 text-emerald-200" aria-hidden />
              <h2 className="mt-3 text-lg font-semibold text-ink">Our academic integrity promise</h2>
              <p className="mt-2 leading-relaxed text-ink/85">We teach, organise and format. We don&apos;t take exams, write assignments or complete graded work.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-line bg-navy-800/50 p-6">
              <h2 className="text-lg font-semibold text-ink">Student data</h2>
              <p className="mt-2 leading-relaxed text-ink/85">We build inside your accounts, collect only what is needed and follow your school&apos;s data agreement.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Questions">
        <Accordion items={faqs} />
      </Section>

      <Section>
        <p className="max-w-3xl text-lg leading-relaxed text-ink">Tell us which admin job takes the most time each week. We&apos;ll show you how to automate it.</p>
        <div className="mt-5"><ButtonLink href="/contact" arrow>Tell us about it</ButtonLink></div>
      </Section>

      <FinalCta />
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Industries", path: "/industries" }, { name: "Education", path }]),
          serviceSchema({ name: "Automation for tutors, schools and course creators", description: "Booking, admissions, e-signed forms, course setup and accessible PDFs for tutors, schools and course creators.", path }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
