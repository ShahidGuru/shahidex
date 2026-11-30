import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60";
const sizes = { md: "h-11 px-5 text-sm", lg: "h-13 px-7 text-base" };
const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-electric to-sky text-white shadow-[0_8px_30px_-8px_rgba(40,123,255,0.8)] hover:shadow-[0_10px_40px_-6px_rgba(69,163,255,0.95)] hover:-translate-y-0.5",
  secondary: "border border-line bg-navy-800/60 text-ink hover:border-sky/60 hover:bg-navy-700",
  ghost: "text-sky hover:text-ink",
};

/** Shine sweep shown on hover for primary buttons. */
const Shine = () => (
  <span
    aria-hidden
    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
  />
);

type Common = { variant?: Variant; size?: keyof typeof sizes; arrow?: boolean; children: ReactNode; className?: string };

export function ButtonLink({ href, variant = "primary", size = "md", arrow, children, className = "", ...rest }: Common & ComponentProps<typeof Link>) {
  return (
    <Link href={href} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {variant === "primary" && <Shine />}
      <span className="relative">{children}</span>
      {arrow && <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" aria-hidden />}
    </Link>
  );
}

export function Button({ variant = "primary", size = "md", arrow, children, className = "", ...rest }: Common & ComponentProps<"button">) {
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {variant === "primary" && <Shine />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
      {arrow && <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" aria-hidden />}
    </button>
  );
}
