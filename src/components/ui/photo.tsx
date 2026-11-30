import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { Icon } from "./icon";
import type { IconKey } from "@/content/types";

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
  return (
    <div role="img" aria-label={alt} className={`absolute inset-0 bg-gradient-to-br from-electric/45 via-navy-700 to-navy-900 ${className}`}>
      <div className="grid-bg absolute inset-0 opacity-70" />
      <Icon name={icon} className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 text-sky/50" strokeWidth={1.2} />
    </div>
  );
}

export const hasImage = (src: string) => existsSync(path.join(process.cwd(), "public", src));
