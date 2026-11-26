type Props = { size?: "hero" | "nav"; animate?: boolean };

export default function Signature({ size = "hero", animate = false }: Props) {
  const hero = size === "hero";
  return (
    <span
      role="img"
      aria-label="Gustavo"
      className={`relative inline-block whitespace-nowrap leading-none select-none ${hero ? "pr-[0.2em]" : ""}`}
    >
      <span aria-hidden="true" className={animate ? "sig-write inline-block" : "inline-block"}>
        <span
          className="font-sig-g text-violet"
          style={{ fontSize: hero ? "1.4em" : "1.35em" }}
        >
          G
        </span>
        <span className="font-sig text-ice">ustav</span>
        <span className="font-sig text-blue-soft">o</span>
      </span>
      {animate && (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 600 40"
            className="absolute -bottom-[0.18em] left-[0.25em] w-[92%] overflow-visible"
            preserveAspectRatio="none"
          >
            <path
              className="sig-swash"
              pathLength={1}
              d="M4 26 C 160 8, 380 40, 590 14"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="594" cy="13" r="4.5" fill="#3b82f6" className="after-sig" />
          </svg>
        </>
      )}
    </span>
  );
}
