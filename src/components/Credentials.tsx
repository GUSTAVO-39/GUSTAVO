"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import { certificates, type Certificate } from "@/data/profile";

const toneText = { blue: "text-blue-soft", indigo: "text-label", violet: "text-violet" } as const;

function Lightbox({ cert, onClose }: { cert: Certificate | null; onClose: () => void }) {
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  useEffect(() => {
    if (!cert) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [cert, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {cert && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" aria-label="Close certificate" onClick={onClose} className="absolute inset-0 cursor-zoom-out bg-[#030712]/85 backdrop-blur-md" />
          <motion.figure
            role="dialog"
            aria-modal="true"
            aria-label={cert.name}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative w-full max-w-4xl"
          >
            <div className="overflow-hidden rounded-2xl border border-line shadow-[0_0_80px_-10px_rgba(99,102,241,0.6)]">
              <Image src={cert.image} alt={`${cert.name} certificate`} width={1200} height={850} className="h-auto w-full" />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-lg font-medium text-ice">{cert.name}</p>
                <p className="text-sm text-mist">{cert.issuer}, {cert.date}</p>
              </div>
              <button type="button" autoFocus onClick={onClose} className="rounded-full border border-line px-5 py-2 text-sm text-ice hover:border-label">
                Close
              </button>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** Neon badge for competitions: a CTF flag and a hackathon trophy. */
function CompetitionMark() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-36 w-40">
      <div className="absolute inset-4 rounded-full bg-blue/30 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      {/* Flag tile */}
      <div className="absolute left-1 top-2 grid h-24 w-24 rotate-[-8deg] place-items-center rounded-2xl border border-blue/50 bg-[#0b1a3d] shadow-[0_0_30px_-4px_rgba(59,130,246,0.7)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
        <svg viewBox="0 0 24 24" className="h-12 w-12 text-blue-soft drop-shadow-[0_0_8px_rgba(96,165,250,0.9)]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 21V4" />
          <path d="M5 4h11l-2 4 2 4H5" fill="currentColor" fillOpacity="0.25" />
        </svg>
        <span className="absolute bottom-2 text-[10px] font-semibold tracking-[0.2em] text-blue-soft">CTF</span>
      </div>
      {/* Trophy tile */}
      <div className="absolute bottom-0 right-0 grid h-20 w-20 rotate-[8deg] place-items-center rounded-2xl border border-violet/50 bg-[#1a1440] shadow-[0_0_30px_-4px_rgba(167,139,250,0.7)] transition-transform duration-500 group-hover:translate-y-1 group-hover:rotate-[4deg]">
        <svg viewBox="0 0 24 24" className="h-10 w-10 text-violet drop-shadow-[0_0_8px_rgba(167,139,250,0.9)]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 21h8 M12 17v4 M7 4h10v5a5 5 0 01-10 0z" fill="currentColor" fillOpacity="0.2" />
          <path d="M7 6H4v1a3 3 0 003 3 M17 6h3v1a3 3 0 01-3 3" />
        </svg>
      </div>
      {/* Code spark */}
      <span className="absolute right-3 top-1 rounded-md border border-label/40 bg-midnight/80 px-1.5 py-0.5 font-mono text-[10px] text-label shadow-[0_0_12px_rgba(129,140,248,0.6)]">{"{ }"}</span>
    </div>
  );
}

export default function Credentials() {
  const [open, setOpen] = useState<Certificate | null>(null);
  const [showAll, setShowAll] = useState(false);
  const close = useCallback(() => setOpen(null), []);
  const [ejpt, ...rest] = certificates;

  return (
    <section id="credentials" aria-labelledby="cred-title" className="mx-auto max-w-6xl scroll-mt-2 px-6 py-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="cred-title" className="neon-text text-3xl font-medium tracking-tight sm:text-5xl">
          Credentials
        </h2>
        <p className="max-w-[44ch] text-mist">Click a certificate to view it.</p>
      </Reveal>

      {/* Featured: eJPT, plus competitions and hackathons in the same style */}
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <Reveal>
          <SpotlightCard tone={ejpt.tone} className="beam h-full">
            <button type="button" onClick={() => setOpen(ejpt)} className="grid h-full w-full gap-6 p-7 text-left sm:grid-cols-[1fr_auto] sm:items-center" aria-haspopup="dialog">
              <div>
                <p className={`text-sm ${toneText[ejpt.tone]}`}>{ejpt.issuer}, {ejpt.date}</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">{ejpt.name}</h3>
                {ejpt.note && <p className="mt-3 text-mist">{ejpt.note}</p>}
              </div>
              <div className="relative mx-auto w-40 rotate-[-4deg] overflow-hidden rounded-xl border border-line shadow-[0_20px_50px_-20px_rgba(167,139,250,0.6)] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105">
                <Image src={ejpt.image} alt="" width={400} height={300} className="h-auto w-full" />
              </div>
            </button>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.08}>
          <SpotlightCard tone="blue" className="beam h-full">
            <div className="grid h-full w-full gap-6 p-7 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-sm text-blue-soft">CTF and hackathons</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">Competitions &amp; Hackathons</h3>
                <p className="mt-3 text-mist">Participant in national cybersecurity CTF competitions and hackathons.</p>
              </div>
              <CompetitionMark />
            </div>
          </SpotlightCard>
        </Reveal>
      </div>

      {/* The rest, behind a "+N" button */}
      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          aria-controls="more-certificates"
          className="group inline-flex items-center gap-3 rounded-full border border-line bg-navy/70 py-2 pl-2 pr-5 text-sm font-medium text-ice backdrop-blur transition-all hover:border-label hover:shadow-[0_0_28px_-6px_rgba(99,102,241,0.7)]"
        >
          <span className="flex -space-x-3" aria-hidden="true">
            {rest.slice(0, 3).map((c) => (
              <span key={c.name} className="relative h-8 w-11 overflow-hidden rounded-md border-2 border-navy">
                <Image src={c.image} alt="" fill sizes="44px" className="object-cover" />
              </span>
            ))}
          </span>
          {showAll ? "Show less" : `+${rest.length} more certificates`}
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={`transition-transform ${showAll ? "rotate-180" : ""}`}>
            <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {showAll && (
          <motion.ul
            id="more-certificates"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-4 overflow-hidden pt-6 sm:grid-cols-3 lg:grid-cols-4"
          >
            {rest.map((c, i) => (
              <motion.li key={c.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                <button
                  type="button"
                  onClick={() => setOpen(c)}
                  aria-haspopup="dialog"
                  className="group block w-full overflow-hidden rounded-2xl border border-line/70 bg-navy/60 text-left transition-all duration-300 hover:-translate-y-1 hover:border-label/60 hover:shadow-[0_0_36px_-8px_rgba(99,102,241,0.6)]"
                >
                  <div className="relative aspect-[1.41] overflow-hidden">
                    <Image src={c.image} alt="" fill sizes="(min-width:1024px) 280px, 45vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-3.5">
                    <p className="text-sm font-medium leading-snug text-ice">{c.name}</p>
                    <p className="mt-0.5 text-xs text-mist">{c.issuer}, {c.date}</p>
                  </div>
                </button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <Lightbox cert={open} onClose={close} />
    </section>
  );
}
