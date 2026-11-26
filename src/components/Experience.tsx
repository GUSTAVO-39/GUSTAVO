"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { experience, education } from "@/data/profile";

const toneText = { blue: "text-blue-soft", indigo: "text-label", violet: "text-violet" } as const;
const toneDot = { blue: "bg-blue", indigo: "bg-indigo", violet: "bg-violet" } as const;

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" aria-labelledby="exp-title" className="mx-auto max-w-6xl scroll-mt-2 px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="exp-title" className="neon-text text-3xl font-medium tracking-tight sm:text-5xl">
            Experience
          </h2>
          <p className="mt-5 max-w-[34ch] text-mist">
            Three roles at the same time: running operations, building software, and making the visuals.
          </p>
          <div className="mt-10 rounded-3xl border border-line/70 bg-navy/50 p-6">
            <p className="text-sm text-mist">Education</p>
            <p className="mt-2 font-medium text-ice">{education.degree}</p>
            <p className="mt-1 text-mist">
              {education.school}, {education.year}
            </p>
          </div>
        </div>

        <ol ref={ref} className="relative space-y-14 pl-10">
          <span aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-line/60" />
          <motion.span
            aria-hidden="true"
            style={{ height }}
            className="absolute left-[7px] top-2 w-[2px] bg-[linear-gradient(180deg,#6366f1,#3b82f6,#a78bfa)]"
          />
          {experience.map((job) => (
            <li key={job.role} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-10 top-1.5 h-4 w-4 rounded-full border-[3px] border-midnight ${toneDot[job.tone]}`}
              />
              <p className={`text-sm ${toneText[job.tone]}`}>{job.years}</p>
              <h3 className="mt-1 text-2xl font-medium tracking-tight sm:text-3xl">{job.role}</h3>
              <p className="mt-1 text-mist">{job.org}</p>
              <ul className="mt-5 space-y-2.5">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed text-ice/85">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-line" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
