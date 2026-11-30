"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { CalendarCheck, ChartNoAxesCombined, ClipboardCheck, Mail, MessageSquareText, Settings } from "lucide-react";
import type { MouseEvent } from "react";
import { HeroToasts } from "./hero-toasts";

const HAND = { src: "/images/shahidex-ai-robot-hand.png", w: 1609, h: 941 };
const EARTH = { src: "/images/earth-network.png", w: 1672, h: 941 };

/* Geometry measured on the hand image (percent of its box). */
const CUBE = { cx: 41.5, cy: 28, left: 26.5, top: 2, width: 30, height: 53 };
const RINGS = { left: 14.7, top: 10, width: 59.7, height: 45 };

/* Floating tiles, positioned in the hand box (may sit outside it). */
const tiles = [
  { Icon: MessageSquareText, x: 12, y: -16, d: 0 },
  { Icon: ChartNoAxesCombined, x: -4, y: 12, d: 1.1 },
  { Icon: ClipboardCheck, x: -8, y: 42, d: 2.2 },
  { Icon: CalendarCheck, x: 62, y: -20, d: 0.5 },
  { Icon: Mail, x: 78, y: -2, d: 1.7 },
  { Icon: Settings, x: 82, y: 26, d: 2.7 },
];

/* Bright network nodes on the Earth image (percent of its box). */
const nodes = [
  [61, 52], [44.6, 63], [31, 58], [21.5, 58], [35, 82], [52.3, 68], [65.8, 84], [80, 68], [85.2, 60], [57.8, 46], [69.4, 49], [79.5, 55], [11.5, 88],
];

const TILE = 8.5; // tile size in % of hand-box width

export function HeroArt() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 45, damping: 16 });
  const sy = useSpring(my, { stiffness: 45, damping: 16 });
  const earthX = useTransform(sx, (v) => v * -14);
  const earthY = useTransform(sy, (v) => v * -8);
  const handX = useTransform(sx, (v) => v * 16);
  const handY = useTransform(sy, (v) => v * 12);
  const tileX = useTransform(sx, (v) => v * 30);
  const tileY = useTransform(sy, (v) => v * 22);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }} className="relative h-full w-full select-none" aria-hidden>
      {/* ── Earth ── */}
      <motion.div
        style={{ x: earthX, y: earthY }}
        initial={{ opacity: 0, y: 120 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -bottom-[26%] -right-[20%] w-[130%] lg:-bottom-[4%] lg:-right-[14%] lg:w-[118%]"
      >
        <div className="relative" style={{ aspectRatio: `${EARTH.w} / ${EARTH.h}` }}>
          {/* atmosphere pulse */}
          <motion.div
            className="absolute inset-x-[4%] top-[28%] h-[40%] rounded-[50%] bg-electric/40 blur-[60px]"
            animate={{ opacity: [0.45, 0.85, 0.45] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <Image src={EARTH.src} alt="" fill priority sizes="(min-width: 1024px) 70vw, 120vw" className="object-contain" />
          {/* network node pings */}
          {nodes.map(([x, y], i) => (
            <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              <span className="absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/70 [animation:node-ping_3.6s_ease-out_infinite]" style={{ animationDelay: `${(i * 0.53) % 3.6}s` }} />
              <span className="block size-1.5 rounded-full bg-white shadow-[0_0_10px_3px_rgba(120,200,255,0.9)]" />
            </span>
          ))}
          {/* slow light sweep across the globe */}
          <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_30%,#000_45%)]">
            <span className="absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-sky/15 to-transparent [animation:sheen_9s_ease-in-out_infinite]" />
          </div>
        </div>
      </motion.div>

      <HeroToasts />

      {/* ── Robot hand + AI cube ── */}
      <motion.div
        style={{ x: handX, y: handY }}
        initial={{ opacity: 0, x: 80, scale: 0.94 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 1.3, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-[-2%] top-[14%] w-[96%] lg:right-[-4%] lg:top-[22%] lg:w-[90%]"
      >
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, -0.6, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
          style={{ aspectRatio: `${HAND.w} / ${HAND.h}` }}
        >
          {/* glow behind the cube */}
          <motion.div
            className="absolute rounded-full bg-electric/60 blur-[50px]"
            style={{ left: `${CUBE.left}%`, top: `${CUBE.top}%`, width: `${CUBE.width}%`, height: `${CUBE.height}%` }}
            animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          />

          <Image src={HAND.src} alt="AI automation powered by Shahidex" fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-contain" />

          {/* soft core flare on the cube */}
          <motion.span
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/40 blur-2xl mix-blend-screen"
            style={{ left: `${CUBE.cx}%`, top: `${CUBE.cy}%`, width: "16%", height: "26%" }}
            animate={{ opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* sparkles orbiting along the image's rings */}
          <svg
            viewBox="0 0 227 100"
            className="absolute overflow-visible"
            style={{ left: `${RINGS.left}%`, top: `${RINGS.top}%`, width: `${RINGS.width}%`, height: `${RINGS.height}%` }}
          >
            <defs>
              <radialGradient id="spark">
                <stop offset="0" stopColor="#fff" />
                <stop offset="0.4" stopColor="#7cc4ff" />
                <stop offset="1" stopColor="#287bff" stopOpacity="0" />
              </radialGradient>
            </defs>
            {[
              { d: "M4 62 A110 34 -8 1 0 223 38 A110 34 -8 1 0 4 62", dur: 7, r: 5 },
              { d: "M14 48 A100 40 10 1 1 213 52 A100 40 10 1 1 14 48", dur: 9.5, r: 4 },
              { d: "M30 70 A84 26 -4 1 0 197 58 A84 26 -4 1 0 30 70", dur: 6, r: 3.5 },
            ].map((o, i) => (
              <circle key={i} r={o.r} fill="url(#spark)">
                <animateMotion dur={`${o.dur}s`} repeatCount="indefinite" path={o.d} begin={`${i * 0.8}s`} />
              </circle>
            ))}
          </svg>

          {/* wires from tiles to the cube */}
          <motion.svg style={{ x: tileX, y: tileY }} viewBox="0 0 100 58.5" className="absolute inset-0 size-full overflow-visible">
            <defs>
              <linearGradient id="wire2" x1="0" x2="1">
                <stop offset="0" stopColor="#45a3ff" stopOpacity="0.05" />
                <stop offset="1" stopColor="#45a3ff" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            {tiles.map((t, i) => {
              const x = t.x + TILE / 2;
              const y = t.y * 0.585 + TILE / 2;
              const cx = CUBE.cx;
              const cy = CUBE.cy * 0.585;
              const d = `M${x} ${y} Q ${(x + cx) / 2} ${Math.min(y, cy) - 4} ${cx} ${cy}`;
              return (
                <g key={i}>
                  <motion.path d={d} fill="none" stroke="url(#wire2)" strokeWidth="0.25" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 1 + i * 0.12 }} />
                  <circle r="0.6" fill="#7fe3ff">
                    <animateMotion dur={`${2.4 + i * 0.35}s`} begin={`${1.6 + i * 0.3}s`} repeatCount="indefinite" path={d} />
                  </circle>
                </g>
              );
            })}
          </motion.svg>

          {/* floating tool tiles */}
          <motion.div style={{ x: tileX, y: tileY }} className="absolute inset-0">
            {tiles.map(({ Icon, x, y, d }, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{ left: `${x}%`, top: `${y}%`, width: `${TILE}%` }}
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1 + i * 0.12, type: "spring", stiffness: 200, damping: 14 }}
              >
                <div className="animate-float" style={{ animationDelay: `${d}s`, animationDuration: `${5 + (i % 3)}s` }}>
                  <div className="glass grid aspect-square w-full place-items-center rounded-[22%] text-sky shadow-[0_0_30px_-6px_rgba(40,123,255,0.9)] ring-1 ring-sky/30">
                    <Icon className="size-[45%]" strokeWidth={1.7} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
