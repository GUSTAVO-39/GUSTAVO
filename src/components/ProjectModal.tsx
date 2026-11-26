"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/data/profile";

const toneHead = {
  blue: "from-blue/45 via-blue/15",
  indigo: "from-indigo/45 via-indigo/15",
  violet: "from-violet/40 via-violet/15",
} as const;
const toneText = { blue: "text-blue-soft", indigo: "text-label", violet: "text-violet" } as const;
const toneCheck = {
  blue: "border-blue/40 bg-blue/15 text-blue-soft",
  indigo: "border-indigo/40 bg-indigo/15 text-label",
  violet: "border-violet/40 bg-violet/15 text-violet",
} as const;

type Props = { project: Project | null; onClose: () => void };

export default function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  useEffect(() => {
    if (!project) return;
    lastFocus.current = document.activeElement as HTMLElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const box = document.getElementById("project-dialog");
        const f = box?.querySelectorAll<HTMLElement>("a[href], button");
        if (!f || f.length === 0) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus();
    };
  }, [project, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close project details"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-[#030712]/75 backdrop-blur-md"
          />
          <motion.div
            id="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="beam relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border border-line bg-[#070d1f] shadow-[0_0_80px_-10px_rgba(99,102,241,0.55)]"
            style={{ ["--beam-color" as string]: project.tone === "violet" ? "#a78bfa" : project.tone === "blue" ? "#60a5fa" : "#818cf8" }}
          >
            <div className="overflow-y-auto [scrollbar-color:#3b82f6_transparent] [scrollbar-width:thin]">
              <header className={`relative bg-gradient-to-br ${toneHead[project.tone]} to-transparent px-7 pt-8 pb-10 sm:px-12 sm:pt-12`}>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-xl border border-ice/15 bg-midnight/40 text-ice transition-colors hover:bg-midnight/70"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-ice/20 bg-ice/10 px-3 py-1 text-xs font-semibold tracking-wide text-ice">
                    {project.category}
                  </span>
                  {project.status && (
                    <span className="rounded-lg border border-ice/10 bg-midnight/40 px-3 py-1 text-xs text-ice/80">{project.status}</span>
                  )}
                </div>
                <h2 id="project-title" className="mt-4 text-4xl font-semibold tracking-tight text-ice sm:text-5xl">
                  {project.name}
                </h2>
                <p className="mt-3 max-w-[56ch] text-lg leading-relaxed text-ice/85">{project.kind}. {project.summary}</p>
              </header>

              <div className="space-y-10 px-7 py-9 sm:px-12">
                <section>
                  <h3 className={`text-xl font-semibold ${toneText[project.tone]}`}>About this project</h3>
                  <p className="mt-3 leading-relaxed text-ice/80">{project.about}</p>
                </section>

                <section>
                  <h3 className={`text-xl font-semibold ${toneText[project.tone]}`}>Key features</h3>
                  <ul className="mt-4 grid gap-3">
                    {project.highlights.map((h, i) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.06 }}
                        className="flex items-center gap-4 rounded-2xl border border-line/70 bg-navy/50 p-4 text-ice/85"
                      >
                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border ${toneCheck[project.tone]}`}>
                          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </span>
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className={`text-xl font-semibold ${toneText[project.tone]}`}>Built with</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <li key={s} className="rounded-full border border-line bg-navy/60 px-4 py-1.5 text-sm text-ice">{s}</li>
                    ))}
                  </ul>
                </section>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine inline-flex rounded-full bg-indigo px-7 py-3 font-medium text-white"
                  >
                    Visit live site
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
