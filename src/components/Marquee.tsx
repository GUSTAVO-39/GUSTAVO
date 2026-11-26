import { skills } from "@/data/profile";

const dot = ["bg-blue", "bg-indigo", "bg-violet"];

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Four copies: the strip moves by half its width, so two copies always cover the screen.
  const row = [...items, ...items, ...items, ...items];
  return (
    <ul className={`marquee flex w-max gap-4 pr-4 group-hover:[animation-play-state:paused] ${reverse ? "marquee-reverse" : ""}`}>
      {row.map((s, i) => (
        <li
          key={`${s}-${i}`}
          aria-hidden={i >= items.length || undefined}
          className="flex items-center gap-3 whitespace-nowrap rounded-full border border-line/80 bg-navy/60 px-5 py-2.5 text-base text-ice/85 backdrop-blur transition-colors hover:border-label hover:text-ice sm:text-lg"
        >
          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dot[i % 3]} shadow-[0_0_8px_2px_rgba(129,140,248,0.6)]`} />
          {s}
        </li>
      ))}
    </ul>
  );
}

/** Two endless rows of skills moving in opposite directions. Pauses on hover. */
export default function Marquee() {
  const half = Math.ceil(skills.length / 2);
  return (
    <div
      aria-label="Skills list"
      role="region"
      className="group relative space-y-4 overflow-hidden py-10 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <Row items={skills.slice(0, half)} />
      <Row items={skills.slice(half)} reverse />
    </div>
  );
}
