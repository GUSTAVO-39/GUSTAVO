"use client";

import { useRef } from "react";

const glow = {
  blue: "rgba(59,130,246,0.18)",
  indigo: "rgba(99,102,241,0.2)",
  violet: "rgba(167,139,250,0.18)",
};

type Props = {
  tone?: keyof typeof glow;
  className?: string;
  children: React.ReactNode;
};

/** A card whose light follows the cursor, and whose border lights up near it. */
export default function SpotlightCard({ tone = "indigo", className = "", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      style={{ ["--glow" as string]: glow[tone] }}
      className={`spotlight group relative overflow-hidden rounded-[1.75rem] border border-line/70 bg-navy/50 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x) var(--y), var(--glow), transparent 65%)" }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
