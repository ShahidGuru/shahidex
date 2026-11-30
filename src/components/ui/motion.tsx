"use client";

import { motion, useInView, useMotionValue, useSpring, type HTMLMotionProps } from "motion/react";
import { useRef, type ReactNode, type MouseEvent } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade + rise into view once. */
export function Reveal({
  children, delay = 0, y = 28, className, as = "div",
}: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "section" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </M>
  );
}

/** Container that staggers its <StaggerItem> children. */
export function Stagger({ children, className, gap = 0.08 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, ...rest }: { children: ReactNode; className?: string } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      className={className}
      variants={{ hidden: { opacity: 0, y: 30, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } } }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Card with a cursor-following glowing border and a gentle 3D tilt.
 * Sets --mx/--my for the `.spotlight` CSS utility.
 */
export function SpotlightCard({ children, className = "", tilt = true }: { children: ReactNode; className?: string; tilt?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (tilt) {
      ry.set((px - 0.5) * 8);
      rx.set(-(py - 0.5) * 8);
    }
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={`spotlight rounded-2xl border border-line bg-gradient-to-b from-navy-700/90 to-navy-800/90 transition-[border-color,box-shadow] duration-300 hover:border-sky/30 hover:shadow-[0_20px_60px_-25px_rgba(40,123,255,0.6)] ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Section heading with eyebrow, animated underline accents. */
export function SectionHeading({
  eyebrow, title, text, align = "center",
}: { eyebrow: string; title: ReactNode; text?: string; align?: "center" | "left" }) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-4xl text-center" : "max-w-2xl"}`}>
      <Reveal>
        <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-sky ${centered ? "justify-center" : ""}`}>
          <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} className="h-px w-8 origin-right bg-gradient-to-r from-transparent to-sky" />
          {eyebrow}
          {centered && (
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} className="h-px w-8 origin-left bg-gradient-to-l from-transparent to-sky" />
          )}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 text-balance text-3xl font-bold leading-tight text-ink md:text-[2.35rem]">{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{text}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Vertical line that draws as you scroll past it. */
export function DrawLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-electric via-sky to-cyan"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.6, ease }}
      />
    </div>
  );
}
