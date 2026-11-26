"use client";

import { useRef } from "react";
import Signature from "./Signature";
import { person } from "@/data/profile";

function Planet() {
  return (
    <div aria-hidden="true" className="relative aspect-square w-full max-w-[440px]">
      {/* glow */}
      <div className="absolute inset-[8%] rounded-full bg-indigo/40 blur-[70px]" />
      {/* orbit ring with a moon */}
      <div className="orbit absolute inset-0 rounded-full border border-label/25">
        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-soft shadow-[0_0_16px_4px_rgba(96,165,250,0.8)]" />
      </div>
      <div className="orbit absolute inset-[14%] rounded-full border border-dashed border-violet/25 [animation-direction:reverse] [animation-duration:28s]">
        <span className="absolute bottom-[14%] right-[3%] h-2 w-2 rounded-full bg-violet shadow-[0_0_12px_3px_rgba(167,139,250,0.8)]" />
      </div>
      {/* planet body */}
      <div className="absolute inset-[24%] overflow-hidden rounded-full shadow-[inset_-28px_-24px_60px_rgba(8,18,38,0.95),0_0_60px_rgba(99,102,241,0.55)]">
        <div className="planet-spin absolute -inset-1/2 bg-[conic-gradient(from_0deg,#1e3a8a,#6366f1,#a78bfa,#3b82f6,#312e81,#6366f1,#1e3a8a)] opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_28%,rgba(238,242,255,0.55),transparent_38%)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(170deg,transparent_0_14px,rgba(8,18,38,0.18)_14px_22px)]" />
      </div>
      {/* tilted ring */}
      <div className="absolute inset-x-[6%] top-1/2 h-[22%] -translate-y-1/2 -rotate-[18deg] rounded-[50%] border-[3px] border-label/50 shadow-[0_0_24px_rgba(129,140,248,0.45)] [mask-image:linear-gradient(180deg,#000_45%,transparent_55%)]" />
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onMove}
      className="relative isolate min-h-[100svh] overflow-hidden"
      style={{ ["--x" as string]: "30%", ["--y" as string]: "40%" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(520px circle at var(--x) var(--y), rgba(99,102,241,0.16), transparent 70%)" }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-36 pb-20 sm:pt-44 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line/80 bg-navy/60 px-4 py-1.5 text-sm text-mist backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]" />
            </span>
            Open to new projects, based in Mosul, Iraq
          </p>

          <div className="mt-8 text-[clamp(5rem,13vw,10.5rem)] drop-shadow-[0_0_30px_rgba(129,140,248,0.35)]">
            <Signature animate />
          </div>

          <h1 className="after-sig mt-10 max-w-[24ch] text-[clamp(1.5rem,2.8vw,2.25rem)] font-medium leading-[1.15] tracking-tight text-ice">
            {person.headline}.
          </h1>
          <p className="after-sig mt-5 max-w-[50ch] text-lg leading-relaxed text-mist">{person.intro}</p>
          <div className="after-sig mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-shine rounded-full bg-indigo px-7 py-3 font-medium text-white">
              See my projects
            </a>
            <a
              href="/Amjed_Ashraf_CV.pdf"
              download
              className="rounded-full border border-line bg-midnight/50 px-7 py-3 font-medium text-ice backdrop-blur transition-all hover:border-blue-soft hover:shadow-[0_0_24px_-4px_rgba(96,165,250,0.6)]"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="after-sig hidden justify-center lg:flex">
          <Planet />
        </div>
      </div>
    </section>
  );
}
