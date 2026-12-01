import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { Icon } from "./icon";
import type { IconKey } from "@/content/types";
import { stockPhoto } from "@/content/stock-photos";

/**
 * Renders /public{src} when the file exists (checked at build time),
 * otherwise a branded gradient placeholder with an icon — so the layout
 * always looks finished while images are being produced.
 */
export function Photo({
  src, alt, icon = "bot", className = "", sizes = "(min-width: 1024px) 33vw, 100vw", priority = false,
}: { src: string; alt: string; icon?: IconKey; className?: string; sizes?: string; priority?: boolean }) {
  const exists = existsSync(path.join(process.cwd(), "public", src));
  if (exists) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
  }
  const stock = stockPhoto(src);
  if (stock) {
    return <Image src={`${stock.url}?auto=format&fit=crop&w=1600&q=70`} alt={alt || stock.alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
  }
  const [c1, c2] = palette[hash(src) % palette.length];
  return (
    <div role="img" aria-label={alt} className={`absolute inset-0 overflow-hidden bg-navy-900 ${className}`}>
      <div className="absolute -left-1/4 -top-1/4 size-[90%] rounded-full blur-3xl [animation:aurora_14s_ease-in-out_infinite]" style={{ background: c1 }} />
      <div className="absolute -bottom-1/3 -right-1/4 size-[85%] rounded-full blur-3xl [animation:aurora_18s_ease-in-out_infinite_reverse]" style={{ background: c2 }} />
      <div className="grid-bg absolute inset-0 opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_30%,rgba(5,13,27,0.7))]" />
      <span className="absolute left-1/2 top-1/2 grid size-[34%] max-h-24 max-w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[28%] border border-white/25 bg-white/10 text-white shadow-[0_0_40px_-6px_rgba(69,163,255,0.9)] backdrop-blur-md">
        <Icon name={icon} className="size-1/2" strokeWidth={1.4} />
      </span>
    </div>
  );
}

const palette: [string, string][] = [
  ["rgba(40,123,255,0.55)", "rgba(56,214,255,0.35)"],
  ["rgba(99,102,241,0.5)", "rgba(40,123,255,0.4)"],
  ["rgba(14,165,233,0.5)", "rgba(16,185,129,0.3)"],
  ["rgba(59,130,246,0.55)", "rgba(168,85,247,0.3)"],
  ["rgba(6,182,212,0.45)", "rgba(37,99,235,0.45)"],
];
const hash = (s: string) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);

export const hasImage = (src: string) => existsSync(path.join(process.cwd(), "public", src)) || Boolean(stockPhoto(src));
