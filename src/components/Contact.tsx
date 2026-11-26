"use client";

import { useState } from "react";
import Signature from "./Signature";
import Reveal from "./Reveal";
import { person } from "@/data/profile";

const paths = {
  mail: "M4 6h16v12H4z M4 7l8 6 8-6",
  linkedin: "M6 9v9 M6 6v.01 M10 18v-5a3 3 0 016 0v5 M10 9v9",
  github: "M9 19c-4 1.5-4-2-6-2.5 M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 00-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
  instagram: "M4 8a4 4 0 014-4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4z M12 9a3 3 0 100 6 3 3 0 000-6z M16.5 7.5v.01",
  copy: "M8 8h11v11H8z M5 16V5h11",
  check: "M5 12.5l4.5 4.5L19 7",
  arrow: "M7 17L17 7 M8 7h9v9",
};

function Icon({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  }

  const channels = [
    { label: "LinkedIn", value: "Amjed Ashraf", href: person.links.linkedin, icon: paths.linkedin },
    { label: "GitHub", value: "GUSTAVO-39", href: person.links.github, icon: paths.github },
    { label: "Instagram", value: "@ac_d7_", href: person.links.instagram, icon: paths.instagram },
  ];

  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl scroll-mt-2 px-6 py-24">
        <Reveal className="beam relative overflow-hidden rounded-[2.5rem] border border-line/70 bg-navy/70 backdrop-blur-xl">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo/25 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-violet/15 blur-3xl" />

          <div className="relative grid gap-12 p-8 sm:p-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="flex flex-col">
              <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-4 py-1.5 text-sm text-[#6ee7b7]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]" />
                </span>
                Available for freelance and full-time roles
              </p>
              <h2 id="contact-title" className="neon-text mt-6 max-w-[16ch] text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                Let&apos;s build something secure and beautiful
              </h2>
              <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-mist">
                Security testing, a business system, or a visual campaign: send a short message about the project and I&apos;ll reply within 24 hours.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${person.email}?subject=Project%20inquiry`} className="btn-shine inline-flex items-center gap-2 rounded-full bg-indigo px-7 py-3.5 font-medium text-white">
                  <Icon d={paths.mail} className="h-4 w-4" />
                  Send an email
                </a>
                <a
                  href="/Amjed_Ashraf_CV.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-midnight/40 px-7 py-3.5 font-medium text-ice transition-all hover:border-blue-soft hover:shadow-[0_0_24px_-4px_rgba(96,165,250,0.6)]"
                >
                  Download CV
                </a>
              </div>

            </div>

            <div className="space-y-3">
              {/* Email with copy */}
              <div className="group flex items-center gap-4 rounded-2xl border border-line/70 bg-midnight/50 p-4 transition-all hover:border-label/60 hover:shadow-[0_0_30px_-8px_rgba(99,102,241,0.6)]">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-indigo/20 text-label"><Icon d={paths.mail} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-mist">Email</p>
                  <a href={`mailto:${person.email}`} className="block truncate font-medium text-ice hover:underline">{person.email}</a>
                </div>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-mist transition-colors hover:border-label hover:text-ice"
                >
                  <Icon d={copied ? paths.check : paths.copy} className={`h-4 w-4 ${copied ? "text-[#34d399]" : ""}`} />
                </button>
                <span aria-live="polite" className="sr-only">{copied ? "Email copied" : ""}</span>
              </div>

              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line/70 bg-midnight/50 p-4 transition-all hover:-translate-y-0.5 hover:border-label/60 hover:shadow-[0_0_30px_-8px_rgba(99,102,241,0.6)]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-indigo/20 text-label transition-colors group-hover:bg-indigo group-hover:text-white">
                    <Icon d={c.icon} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-mist">{c.label}</p>
                    <p className="truncate font-medium text-ice">{c.value}</p>
                  </div>
                  <Icon d={paths.arrow} className="h-5 w-5 text-mist transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ice" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-line/50 bg-[#060d20]/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-[1.9rem]"><Signature size="nav" /></span>
            <p className="mt-1 text-sm text-mist">Cyber security, development, and design.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
            {["home", "skills", "experience", "projects", "contact"].map((id) => (
              <a key={id} href={`#${id}`} className="capitalize transition-colors hover:text-ice">{id}</a>
            ))}
          </nav>
          <p className="text-sm text-mist">© {new Date().getFullYear()} Amjed Ashraf</p>
        </div>
      </footer>
    </>
  );
}
