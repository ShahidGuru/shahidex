"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Play, Star } from "lucide-react";
import { platforms, proofStats } from "@/content/proof";
import { ButtonLink } from "@/components/ui/button";
import { HeroArt } from "./hero-art";

const ease = [0.22, 1, 0.36, 1] as const;

function Words({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0, filter: "blur(8px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: delay + i * 0.08, ease }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}



export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-0 pt-28 md:pt-36 lg:min-h-[620px] lg:pb-12 xl:min-h-[660px]">
      {/* Background layers */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -left-40 top-10 size-[520px] rounded-full bg-electric/20 blur-[120px]" />
        <motion.div
          className="absolute -right-20 top-1/3 size-[460px] rounded-full bg-sky/15 blur-[120px]"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container-x relative">
        <div className="relative z-10 lg:max-w-[50%] lg:py-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-electric/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            AI &amp; CRM automation for service businesses
          </motion.p>

          <h1 className="mt-6 text-[2.1rem] font-extrabold leading-[1.1] sm:text-[2.9rem] lg:text-[clamp(2.1rem,2.7vw,3.1rem)]">
            <Words text="Every lead answered, logged and followed up," className="block text-ink" delay={0.1} />
            <Words text="inside the software you already use." className="text-gradient block" delay={0.55} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            AI and CRM automation for real estate teams, law firms, insurance agencies and auto shops. Projects from $200.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href="/book-a-call" size="lg" arrow>
              Book a Free Discovery Call
            </ButtonLink>
            <span aria-hidden className="hidden h-10 w-px bg-line sm:block" />
            <a href="#demo" className="group flex items-center gap-3 text-sm font-semibold text-ink">
              <span className="relative grid size-11 place-items-center rounded-full border border-sky/50 bg-navy-800">
                <span className="absolute inset-0 animate-ping rounded-full border border-sky/40" />
                <Play className="size-4 fill-sky text-sky transition-transform group-hover:scale-110" />
              </span>
              See how it works
            </a>
            <Link href="/solutions" className="text-sm font-semibold text-sky underline-offset-4 hover:underline sm:hidden">
              Explore our solutions →
            </Link>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.2 } } }}
            aria-label="Client ratings on freelance platforms"
            className="mt-10 grid max-w-xl grid-cols-1 gap-3 min-[480px]:grid-cols-3"
          >
            {proofStats.map((p) => (
              <motion.li key={p.platform} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
                <a
                  href={platforms[p.platform].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-start gap-2.5 rounded-xl border border-line bg-navy-800/40 px-3 py-2.5 transition hover:border-sky/50"
                >
                  <Star className="mt-0.5 size-4 shrink-0 fill-sky text-sky" aria-hidden />
                  <span className="text-xs leading-snug text-muted">
                    <span className="block text-sm font-semibold text-ink">{p.value} <span className="font-normal text-muted">{p.label}</span></span>
                    on {platforms[p.platform].name} ↗
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>

      </div>

      {/* Robot hand art */}
      <div className="relative mx-auto mt-6 aspect-[1.15] w-full max-w-[640px] lg:absolute lg:top-16 lg:bottom-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[50%] lg:max-w-none">
        <HeroArt />
      </div>
    </section>
  );
}
