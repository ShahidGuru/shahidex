"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { MessageSquareText, ChartNoAxesCombined, CalendarCheck, Settings, ClipboardCheck, Mail } from "lucide-react";
import type { MouseEvent } from "react";

const tiles = [
  { Icon: MessageSquareText, x: 22, y: 8, d: 0, label: "Chat" },
  { Icon: ChartNoAxesCombined, x: 4, y: 30, d: 1.2, label: "Pipeline" },
  { Icon: ClipboardCheck, x: 8, y: 62, d: 2.1, label: "Tasks" },
  { Icon: CalendarCheck, x: 76, y: 6, d: 0.6, label: "Bookings" },
  { Icon: Settings, x: 86, y: 30, d: 1.6, label: "Workflows" },
  { Icon: Mail, x: 70, y: 0, d: 2.6, label: "Follow-ups" },
];

/** Deterministic star field for the twinkle layer. */
const stars = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37.7) % 100,
  y: (i * 53.3) % 100,
  s: 1 + (i % 3),
  d: (i % 7) * 0.6,
}));

function Face({ t, children }: { t: string; children?: React.ReactNode }) {
  return (
    <div
      className="absolute inset-0 grid place-items-center rounded-2xl border border-sky/60 bg-gradient-to-br from-[#1f5fe0] via-[#0f2a55] to-[#1a4fa8] shadow-[inset_0_0_40px_rgba(69,163,255,0.6),0_0_30px_rgba(40,123,255,0.45)] [backface-visibility:hidden]"
      style={{ transform: t }}
    >
      {children}
    </div>
  );
}

/**
 * Hero art. With `image` (the robot-hand render) the rotating cube floats
 * above the palm at (cubeX, cubeY) percent; without it, an orbit scene.
 */
export function HeroVisual({ image, cubeX = 50, cubeY = 50 }: { image?: string; cubeX?: number; cubeY?: number }) {
  const cx = image ? cubeX : 50;
  const cy = image ? cubeY : 50;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 16 });
  const sy = useSpring(my, { stiffness: 50, damping: 16 });
  const backX = useTransform(sx, (v) => v * -18);
  const backY = useTransform(sy, (v) => v * -18);
  const midX = useTransform(sx, (v) => v * 22);
  const midY = useTransform(sy, (v) => v * 22);
  const frontX = useTransform(sx, (v) => v * 40);
  const frontY = useTransform(sy, (v) => v * 40);
  const tiltX = useTransform(sy, (v) => -14 + v * -16);
  const tiltY = useTransform(sx, (v) => v * 24);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div onMouseMove={onMove} onMouseLeave={onLeave} className="relative mx-auto aspect-square w-full max-w-[560px] select-none" aria-hidden>
      {/* Back glow */}
      <motion.div style={{ x: backX, y: backY }} className="absolute inset-[12%] rounded-full bg-electric/30 blur-[80px]" />

      {/* Robot-hand render */}
      {image && (
        <motion.div
          style={{ x: backX, y: backY }}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -inset-x-[18%] -bottom-[14%] -top-[8%] [mask-image:radial-gradient(ellipse_70%_70%_at_55%_55%,#000_55%,transparent_100%)]"
        >
          <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </motion.div>
      )}

      {/* Twinkling particles */}
      <div className="absolute inset-0">
        {stars.map((st, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-sky shadow-[0_0_6px_1px_rgba(69,163,255,0.9)] [animation:twinkle_3.2s_ease-in-out_infinite]"
            style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s, animationDelay: `${st.d}s` }}
          />
        ))}
      </div>

      {/* Orbit rings */}
      <motion.div style={{ x: backX, y: backY, left: `${cx - 50}%`, top: `${cy - 50}%` }} className={`absolute inset-0 grid place-items-center [perspective:900px] ${image ? "scale-[0.62] opacity-70" : ""}`}>
        <div className="relative size-[86%] [transform:rotateX(68deg)] [transform-style:preserve-3d]">
          <div className="absolute inset-0 rounded-full border border-sky/25" />
          <div className="absolute inset-0 animate-spin-slow rounded-full">
            <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-cyan shadow-[0_0_16px_4px_rgba(56,214,255,0.8)]" />
            <span className="absolute -bottom-1 left-[30%] size-2 rounded-full bg-sky shadow-[0_0_12px_3px_rgba(69,163,255,0.8)]" />
          </div>
          <div className="absolute inset-[14%] rounded-full border border-dashed border-sky/30" />
          <div className="absolute inset-[14%] rounded-full [animation:spin_14s_linear_infinite_reverse]">
            <span className="absolute top-1/2 -right-1 size-2.5 rounded-full bg-sky shadow-[0_0_14px_4px_rgba(69,163,255,0.8)]" />
          </div>
        </div>
      </motion.div>

      {/* Wires from tiles to core with travelling pulses */}
      <motion.svg style={{ x: midX, y: midY }} viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="wire" x1="0" x2="1">
            <stop offset="0" stopColor="#45a3ff" stopOpacity="0.05" />
            <stop offset="1" stopColor="#45a3ff" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {tiles.map(({ x: tx, y: ty }, i) => {
          const x = tx + 6;
          const y = ty + 6;
          const d = `M${x} ${y} Q ${(x + cx) / 2} ${y < cy ? y - 6 : y + 6} ${cx} ${cy}`;
          return (
          <g key={i}>
            <motion.path
              d={d}
              fill="none"
              stroke="url(#wire)"
              strokeWidth="0.35"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 0.6 + i * 0.12, ease: "easeOut" }}
            />
            <circle r="0.9" fill="#38d6ff">
              <animateMotion dur={`${2.6 + i * 0.3}s`} begin={`${i * 0.4}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
          );
        })}
      </motion.svg>

      {/* Pulse rings under the core */}
      <div className="absolute -translate-x-1/2" style={{ left: `${cx}%`, top: `${cy + 14}%` }}>
        {[0, 1, 2].map((i) => (
          <span key={i} className="absolute left-1/2 top-1/2 h-16 w-48 -translate-x-1/2 -translate-y-1/2 animate-pulse-ring rounded-[50%] border border-sky/60" style={{ animationDelay: `${i * 1.05}s` }} />
        ))}
        <span className="absolute left-1/2 top-1/2 h-10 w-40 -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-electric/50 blur-xl" />
      </div>

      {/* 3D AI cube */}
      <motion.div style={{ x: midX, y: midY, left: `${cx - 50}%`, top: `${cy - 50}%` }} className="absolute inset-0 grid place-items-center [perspective:1000px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.4, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="animate-float"
        >
          <motion.div style={{ rotateX: tiltX, rotateY: tiltY }} className="[transform-style:preserve-3d]">
            <div className="cube3d relative size-32 [transform-style:preserve-3d] md:size-40">
              <Face t="translateZ(var(--h))">
                <span className="font-display text-5xl font-extrabold text-white drop-shadow-[0_0_18px_rgba(69,163,255,1)] md:text-6xl">AI</span>
              </Face>
              <Face t="rotateY(180deg) translateZ(var(--h))">
                <span className="font-display text-5xl font-extrabold text-white/90 drop-shadow-[0_0_18px_rgba(69,163,255,1)] md:text-6xl">AI</span>
              </Face>
              <Face t="rotateY(90deg) translateZ(var(--h))">
                <ChartNoAxesCombined className="size-12 text-sky" />
              </Face>
              <Face t="rotateY(-90deg) translateZ(var(--h))">
                <MessageSquareText className="size-12 text-sky" />
              </Face>
              <Face t="rotateX(90deg) translateZ(var(--h))" />
              <Face t="rotateX(-90deg) translateZ(var(--h))" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating tool tiles */}
      <motion.div style={{ x: frontX, y: frontY }} className="absolute inset-0">
        {tiles.map(({ Icon, x, y, d, label }, i) => (
          <motion.div
            key={label}
            className="absolute"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + i * 0.12, type: "spring", stiffness: 200, damping: 14 }}
          >
            <div className="group animate-float" style={{ animationDelay: `${d}s`, animationDuration: `${5 + (i % 3)}s` }}>
              <div className="glass grid size-14 place-items-center rounded-2xl text-sky shadow-[0_0_30px_-6px_rgba(40,123,255,0.8)] md:size-16">
                <Icon className="size-6 md:size-7" strokeWidth={1.7} />
              </div>
              <span className="sr-only">{label}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </div>
  );
}
