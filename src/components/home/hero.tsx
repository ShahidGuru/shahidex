"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Clock, HeartHandshake, Play, TrendingUp } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { HeroVisual } from "./hero-visual";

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

const perks = [
  { Icon: Clock, title: "Save time", text: "& reduce admin" },
  { Icon: TrendingUp, title: "Capture more", text: "qualified leads" },
  { Icon: HeartHandshake, title: "Delight your", text: "customers" },
];

export function Hero({ heroImage }: { heroImage?: string }) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-32 md:pt-40 lg:pb-24">
      {/* Background layers */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -left-40 top-10 size-[520px] rounded-full bg-electric/20 blur-[120px]" />
        <motion.div
          className="absolute -right-20 top-1/3 size-[460px] rounded-full bg-sky/15 blur-[120px]"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Glowing horizon */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="earth absolute -right-[40%] top-[86%] aspect-square w-[160%] rounded-full lg:-right-[12%] lg:top-[74%] lg:w-[72%]"
        />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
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
            AI Automation &amp; CRM Solutions
          </motion.p>

          <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.08] sm:text-[3.4rem] lg:text-[clamp(2.4rem,3.05vw,3.5rem)]">
            <Words text="Automate Your Business." className="block text-ink lg:whitespace-nowrap" delay={0.1} />
            <Words text="Unlock Your Growth." className="text-gradient block lg:whitespace-nowrap" delay={0.45} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            We design intelligent AI systems that help businesses capture leads, automate operations and deliver better customer experiences.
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
              Watch Demo
            </a>
            <Link href="/solutions" className="text-sm font-semibold text-sky underline-offset-4 hover:underline sm:hidden">
              Explore our solutions →
            </Link>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.2 } } }}
            className="mt-12 grid max-w-lg grid-cols-1 gap-4 min-[480px]:grid-cols-3"
          >
            {perks.map(({ Icon, title, text }) => (
              <motion.li key={title} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} className="flex items-start gap-2.5">
                <Icon className="mt-0.5 size-6 shrink-0 text-sky" strokeWidth={1.6} />
                <span className="text-xs leading-snug text-muted sm:text-sm">
                  <span className="block font-semibold text-ink">{title}</span>
                  {text}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <HeroVisual image={heroImage} cubeX={52} cubeY={38} />
      </div>
    </section>
  );
}
