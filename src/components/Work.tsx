"use client";

import { useCallback, useState } from "react";
import SpotlightCard from "./SpotlightCard";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";
import { featured, more, type Project } from "@/data/profile";

const toneText = { blue: "text-blue-soft", indigo: "text-label", violet: "text-violet" } as const;
const toneDot = { blue: "bg-blue", indigo: "bg-indigo", violet: "bg-violet" } as const;

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Built with">
      {items.map((s) => (
        <li key={s} className="rounded-full border border-line bg-midnight/40 px-3 py-1 text-xs text-mist">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Status({ p }: { p: Project }) {
  if (!p.status) return null;
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-line/50 px-3 py-1 text-xs text-ice">
      <span className="relative flex h-2 w-2">
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${toneDot[p.tone]}`} />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${toneDot[p.tone]}`} />
      </span>
      {p.status}
    </span>
  );
}

function OpenHint() {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-mist transition-colors group-hover:text-ice">
      View details
      <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full border border-line transition-all duration-300 group-hover:translate-x-1 group-hover:border-label group-hover:shadow-[0_0_14px_rgba(129,140,248,0.6)]">
        <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6h8M7 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </span>
  );
}

export default function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const [lead, ...rest] = featured;

  return (
    <section id="projects" aria-labelledby="work-title" className="mx-auto max-w-6xl scroll-mt-2 px-6 py-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="work-title" className="neon-text text-3xl font-medium tracking-tight sm:text-5xl">
          Projects
        </h2>
        <p className="max-w-[42ch] text-mist">
          Real systems for real businesses. Open any project to see how it works.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 md:grid-cols-6">
        <Reveal className="md:col-span-6 lg:col-span-4 lg:row-span-2">
          <SpotlightCard tone={lead.tone} className="beam h-full">
            <button type="button" onClick={() => setOpen(lead)} className="flex h-full w-full flex-col p-8 text-left sm:p-10" aria-haspopup="dialog">
              <div className="flex w-full flex-wrap items-center justify-between gap-3">
                <p className={toneText[lead.tone]}>{lead.kind}</p>
                <Status p={lead} />
              </div>
              <h3 className="mt-4 text-4xl font-medium tracking-tight sm:text-6xl">{lead.name}</h3>
              <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-ice/85">{lead.summary}</p>
              <ul className="mt-8 grid w-full gap-3 sm:grid-cols-2">
                {lead.highlights.map((h) => (
                  <li key={h} className="rounded-2xl border border-line/60 bg-midnight/50 p-4 text-sm leading-relaxed text-ice/85">
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex w-full flex-wrap items-end justify-between gap-4 pt-8">
                <Stack items={lead.stack} />
                <OpenHint />
              </div>
            </button>
          </SpotlightCard>
        </Reveal>

        {rest.map((p, i) => (
          <Reveal key={p.name} delay={0.08 * (i + 1)} className={i < 2 ? "md:col-span-3 lg:col-span-2" : "md:col-span-6"}>
            <SpotlightCard tone={p.tone} className="h-full">
              <button
                type="button"
                onClick={() => setOpen(p)}
                aria-haspopup="dialog"
                className={`flex h-full w-full flex-col p-7 text-left ${i === 2 ? "md:flex-row md:items-center md:gap-10" : ""}`}
              >
                <div className={i === 2 ? "md:flex-1" : "w-full"}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className={`text-sm ${toneText[p.tone]}`}>{p.kind}</p>
                    <Status p={p} />
                  </div>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{p.name}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{p.summary}</p>
                </div>
                <div className={`flex w-full flex-col gap-4 ${i === 2 ? "mt-6 md:mt-0 md:w-72" : "mt-auto pt-6"}`}>
                  <Stack items={p.stack} />
                  <OpenHint />
                </div>
              </button>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20">
        <h3 className="text-xl font-medium text-ice">More projects</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {more.map((p) => (
            <li key={p.name}>
              <SpotlightCard tone={p.tone} className="h-full">
                <button type="button" onClick={() => setOpen(p)} aria-haspopup="dialog" className="flex h-full w-full flex-col p-6 text-left">
                  <p className={`text-sm ${toneText[p.tone]}`}>{p.kind}</p>
                  <p className="mt-2 text-2xl font-medium text-ice">{p.name}</p>
                  <p className="mt-3 leading-relaxed text-mist">{p.summary}</p>
                  <div className="mt-auto pt-6">
                    <OpenHint />
                  </div>
                </button>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </Reveal>

      <ProjectModal project={open} onClose={close} />
    </section>
  );
}
