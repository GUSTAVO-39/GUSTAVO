"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import Signature from "./Signature";

const links = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id === "credentials" ? "projects" : e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...links.map((l) => l.id), "credentials"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[linear-gradient(90deg,#3b82f6,#6366f1,#a78bfa)] shadow-[0_0_12px_rgba(129,140,248,0.9)]"
      />
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <nav
          aria-label="Main"
          className={`pointer-events-auto flex w-full items-center justify-between gap-2 rounded-full border border-line/80 bg-[#0a1430]/90 px-3 py-2 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500 ${
            scrolled
              ? "max-w-4xl shadow-[0_0_0_1px_rgba(99,102,241,0.15),0_12px_50px_-10px_rgba(99,102,241,0.45)]"
              : "max-w-6xl shadow-[0_0_40px_-12px_rgba(99,102,241,0.35)]"
          }`}
        >
          <a href="#home" aria-label="Gustavo, back to top" className="px-3 text-[1.75rem] transition-[filter] hover:drop-shadow-[0_0_12px_rgba(167,139,250,0.8)]">
            <Signature size="nav" />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const on = active === l.id;
              return (
                <li key={l.id} className="relative">
                  <a
                    href={`#${l.id}`}
                    aria-current={on ? "location" : undefined}
                    className={`group relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      on ? "text-ice" : "text-mist hover:text-ice"
                    }`}
                  >
                    {/* hover wash */}
                    <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-blue/20 to-violet/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    {l.label}
                    {/* neon underline: grows on hover, full when active */}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-[3px] left-1/2 h-[3px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue to-blue-soft shadow-[0_0_10px_2px_rgba(59,130,246,0.75)] transition-all duration-300 ${
                        on ? "w-2/3 opacity-100" : "w-0 opacity-0 group-hover:w-2/3 group-hover:opacity-100"
                      }`}
                    />
                  </a>
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-indigo/30 bg-line/70 shadow-[0_0_18px_-2px_rgba(99,102,241,0.6)]"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a href="/Amjed_Ashraf_CV.pdf" download className="btn-shine rounded-full bg-indigo px-5 py-2 text-sm font-medium text-white">
              Download CV
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ice md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-line bg-navy/95 p-3 shadow-[0_20px_60px_-10px_rgba(99,102,241,0.5)] backdrop-blur-xl md:hidden"
          >
            <ul>
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-lg ${active === l.id ? "bg-line/60 text-ice" : "text-mist"}`}
                  >
                    {l.label}
                    {active === l.id && <span className="h-2 w-2 rounded-full bg-blue shadow-[0_0_10px_2px_rgba(59,130,246,0.8)]" />}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
