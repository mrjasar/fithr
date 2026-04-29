// Recreates the Moony mark — two overlapping circles + wordmark.
// Pure SVG so it scales for the sidebar (large) and login (XL).
export function MoonyLogo({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Moony"
    >
      <defs>
        <linearGradient id="moonyPurple" x1="0" x2="1" y1="1" y2="0">
          <stop offset="0%" stopColor="#5B2A8A" />
          <stop offset="100%" stopColor="#D9B7F2" />
        </linearGradient>
      </defs>
      <circle cx="76" cy="100" r="56" fill="#D9D9D9" opacity="0.8" />
      <circle cx="124" cy="108" r="56" fill="url(#moonyPurple)" />
      {/* Stopwatch knob on the purple circle */}
      <rect x="116" y="42" width="14" height="10" rx="3" fill="url(#moonyPurple)" />
      <rect x="120" y="36" width="6" height="8" rx="2" fill="url(#moonyPurple)" />
    </svg>
  );
}

export function MoonyWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`tracking-[0.4em] text-slate-200 ${className}`}
      style={{ fontFamily: "var(--font-sans)" }}
    >
      MOONY
    </span>
  );
}
