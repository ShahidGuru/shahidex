import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-2 sm:gap-2.5" aria-label={`${site.name} home`}>
      <Image
        src={site.logo.mark}
        alt=""
        width={419}
        height={352}
        priority
        className="h-8 w-auto drop-shadow-[0_0_12px_rgba(40,123,255,0.55)] sm:h-9 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.15rem] font-bold sm:text-[1.35rem] tracking-tight text-ink">
          {site.nameStart}
          <span className="text-sky">{site.nameAccent}</span>
        </span>
        {!compact && <span className="mt-1 hidden whitespace-nowrap text-[0.6rem] tracking-wide text-muted sm:block xl:hidden">{site.tagline}</span>}
      </span>
    </Link>
  );
}
