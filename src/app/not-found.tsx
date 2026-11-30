import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80dvh] place-items-center overflow-hidden px-5 pt-24 text-center">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/20 blur-[100px]" />
      <div>
        <p className="font-display text-[7rem] font-extrabold leading-none text-gradient md:text-[10rem]">404</p>
        <h1 className="mt-2 text-3xl font-bold">This page took an unscheduled break</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" arrow>Back to home</ButtonLink>
          <ButtonLink href="/services" variant="secondary">Browse services</ButtonLink>
        </div>
        <p className="mt-6 text-sm text-muted">Need help? <Link href="/contact" className="text-sky underline">Contact us</Link></p>
      </div>
    </section>
  );
}
