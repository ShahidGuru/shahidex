/**
 * Glass "AI" cube drawn in SVG (front, top and right faces), matching the
 * design: glowing edges, an inner circuit pattern and a light sweep across
 * the front face. Motion (float/tilt) is applied by the parent.
 */
export function AiCube({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={`overflow-visible ${className}`} aria-hidden>
      <defs>
        <linearGradient id="cube-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f8cff" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#1546b8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#0a2a72" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="cube-top" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#5aa8ff" />
          <stop offset="1" stopColor="#9fd0ff" />
        </linearGradient>
        <linearGradient id="cube-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1a4fc4" />
          <stop offset="1" stopColor="#0b2460" />
        </linearGradient>
        <linearGradient id="cube-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="cube-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="text-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="cube-front-clip"><rect x="40" y="76" width="130" height="130" rx="14" /></clipPath>
        <pattern id="cube-circuit" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M0 13h9l4-4h13M13 26v-8l4-4" fill="none" stroke="#8fc6ff" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="9" cy="13" r="1.4" fill="#bfe0ff" fillOpacity="0.5" />
        </pattern>
      </defs>

      {/* Outer glow */}
      <rect x="40" y="76" width="130" height="130" rx="14" fill="#287bff" opacity="0.5" filter="url(#cube-glow)">
        <animate attributeName="opacity" values="0.35;0.7;0.35" dur="3.2s" repeatCount="indefinite" />
      </rect>

      {/* Top face */}
      <path d="M54 76 L170 76 Q184 76 196 64 L208 52 Q196 40 182 40 L80 40 Q68 40 58 50 L46 62 Q42 70 54 76Z" fill="url(#cube-top)" opacity="0.85" />
      {/* Right face */}
      <path d="M170 76 L208 52 Q212 50 212 56 L212 166 Q212 176 204 182 L178 200 Q170 206 170 194Z" fill="url(#cube-side)" opacity="0.95" />

      {/* Front face */}
      <rect x="40" y="76" width="130" height="130" rx="14" fill="url(#cube-front)" />
      <g clipPath="url(#cube-front-clip)">
        <rect x="40" y="76" width="130" height="130" fill="url(#cube-circuit)" />
        <rect x="-60" y="60" width="60" height="170" fill="url(#cube-sweep)" transform="skewX(-18)">
          <animateTransform attributeName="transform" type="translate" values="0 0;300 0;300 0" keyTimes="0;0.45;1" dur="4.5s" repeatCount="indefinite" additive="sum" />
        </rect>
      </g>

      {/* Glowing edges */}
      <rect x="40" y="76" width="130" height="130" rx="14" fill="none" stroke="#9fd0ff" strokeWidth="2" opacity="0.9" />
      <path d="M170 82 L208 56 M54 76 L80 42 M170 76 L196 44" stroke="#cfe8ff" strokeWidth="1.4" opacity="0.7" fill="none" />

      {/* AI label */}
      <text x="105" y="158" textAnchor="middle" fontFamily="var(--font-sora), sans-serif" fontWeight="800" fontSize="58" fill="#fff" filter="url(#text-glow)">
        AI
      </text>
    </svg>
  );
}
