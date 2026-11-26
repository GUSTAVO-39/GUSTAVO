"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { sides } from "@/data/profile";
import Reveal from "./Reveal";

const toneText = { blue: "text-blue-soft", indigo: "text-label", violet: "text-violet" } as const;
const toneBg = { blue: "bg-blue", indigo: "bg-indigo", violet: "bg-violet" } as const;
const toneHex = { blue: "#60a5fa", indigo: "#818cf8", violet: "#a78bfa" } as const;
const toneGlow = {
  blue: "rgba(59,130,246,0.55)",
  indigo: "rgba(99,102,241,0.55)",
  violet: "rgba(167,139,250,0.5)",
} as const;
const toneHalo = {
  blue: "rgba(59,130,246,0.2)",
  indigo: "rgba(99,102,241,0.22)",
  violet: "rgba(167,139,250,0.18)",
} as const;

const icons: Record<string, React.ReactNode> = {
  security: <path d="M12 3l7 3v6c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9V6l7-3z M9 12l2 2 4-4" />,
  development: <path d="M8 8l-4 4 4 4 M16 8l4 4-4 4 M14 5l-4 14" />,
  operations: <path d="M4 20V10 M10 20V4 M16 20v-7 M22 20H2" />,
  ai: <path d="M12 3v3 M12 18v3 M3 12h3 M18 12h3 M6.3 6.3l2.1 2.1 M15.6 15.6l2.1 2.1 M6.3 17.7l2.1-2.1 M15.6 8.4l2.1-2.1 M12 9a3 3 0 100 6 3 3 0 000-6z" />,
  design: <path d="M12 3a9 9 0 100 18c1.1 0 1.5-.8 1.2-1.6-.4-1 .3-2.4 1.6-2.4H17a4 4 0 004-4c0-5-4-10-9-10z M7.5 11.5h.01 M10.5 7.5h.01 M15 8h.01" />,
};

function Icon({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {icons[id]}
    </svg>
  );
}

export default function Sides() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const side = sides[active];

  function onKey(e: React.KeyboardEvent, i: number) {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % sides.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + sides.length) % sides.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = sides.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="skills" aria-labelledby="sides-title" className="mx-auto max-w-6xl scroll-mt-2 px-6 pt-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="sides-title" className="neon-text text-3xl font-medium tracking-tight sm:text-5xl">
          Five sides, one person
        </h2>
        <p className="max-w-[40ch] text-mist">
          Blue is the technical side, violet the creative side. Pick one to see what I do there.
        </p>
      </Reveal>

      {/* The spectrum: each side sits at its place between tech and creative */}
      <div className="-mx-6 mt-14 overflow-x-auto px-6 pb-2 [scrollbar-width:none]">
        <div className="relative min-w-[620px]">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[27px] h-[2px] bg-[linear-gradient(90deg,#3b82f6,#6366f1_50%,#a78bfa)] shadow-[0_0_14px_rgba(129,140,248,0.8)]"
          />
          <div role="tablist" aria-label="Skills" className="relative grid grid-cols-5">
            {sides.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  ref={(el) => { tabs.current[i] = el; }}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={on}
                  aria-controls="side-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className="group flex flex-col items-center gap-3 text-center"
                >
                  <span
                    className={`relative grid h-14 w-14 place-items-center rounded-2xl border transition-all duration-300 ${
                      on
                        ? `border-transparent ${toneBg[s.tone]} text-white`
                        : "border-line bg-navy text-mist group-hover:-translate-y-1 group-hover:border-label group-hover:text-ice"
                    }`}
                    style={on ? { boxShadow: `0 0 0 4px #081226, 0 0 28px 4px ${toneGlow[s.tone]}` } : undefined}
                  >
                    <Icon id={s.id} className="h-6 w-6" />
                  </span>
                  <span className={`text-sm leading-tight transition-colors sm:text-base ${on ? `${toneText[s.tone]} font-medium` : "text-mist group-hover:text-ice"}`}>
                    {s.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 -z-10 rounded-full blur-3xl transition-colors duration-700"
          style={{ background: `radial-gradient(closest-side, ${toneHalo[side.tone]}, transparent)` }}
        />
        <div
          id="side-panel"
          role="tabpanel"
          aria-labelledby={`tab-${side.id}`}
          className="beam overflow-hidden rounded-[2rem] border border-line/80 bg-navy/70 backdrop-blur-xl"
          style={{ ["--beam-color" as string]: toneHex[side.tone] }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={side.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-10 p-8 sm:p-12 md:grid-cols-[1.15fr_1fr]"
            >
              <div className="relative">
                <Icon id={side.id} className={`pointer-events-none absolute -right-4 -top-6 h-40 w-40 opacity-[0.07] ${toneText[side.tone]}`} />
                <p className={`text-5xl font-semibold tracking-tight sm:text-6xl ${toneText[side.tone]}`} style={{ textShadow: `0 0 28px ${toneGlow[side.tone]}` }}>
                  {side.years.replace(" years", "")}
                  <span className="ml-2 text-xl font-medium text-mist">years</span>
                </p>
                <h3 className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">{side.name}</h3>
                <p className="mt-5 max-w-[42ch] text-xl leading-relaxed text-ice/90">{side.line}</p>
              </div>

              <div className="space-y-8">
                <ul className="space-y-3">
                  {side.points.map((p, i) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.06 }}
                      className="flex items-center gap-3 rounded-2xl border border-line/60 bg-midnight/50 px-4 py-3 text-ice/90"
                    >
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${toneBg[side.tone]} text-white`}
                        style={{ boxShadow: `0 0 14px ${toneGlow[side.tone]}` }}
                      >
                        <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </span>
                      {p}
                    </motion.li>
                  ))}
                </ul>
                <div>
                  <p className="text-sm text-mist">Where you can see it</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {side.proof.map((p) => (
                      <span key={p} className="rounded-full border px-3 py-1 text-sm text-ice" style={{ borderColor: `${toneHex[side.tone]}66`, boxShadow: `0 0 12px -2px ${toneGlow[side.tone]}` }}>
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
