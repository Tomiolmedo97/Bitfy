interface BitfyMonogramProps {
  className?: string;
  size?: number;
}

export function BitfyMonogram({ className = "", size = 28 }: BitfyMonogramProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      role="img"
      aria-label="Bitfy monogram"
      className={className}
    >
      <rect width="32" height="32" rx="7" fill="#2C211C" />
      <g transform="translate(16 16) skewX(-10) translate(-16 -16)">
        <path
          fill="#C4A574"
          fillRule="evenodd"
          d="M8.5 5.5h9.1c3.7 0 6.1 2 6.1 5.15 0 2.15-1.2 3.7-3.15 4.35 2.4.5 4.15 2.25 4.15 5.05 0 3.5-2.85 6.45-7.4 6.45H8.5zm3.7 2.85v6.05h5.05c2.15 0 3.4-1.05 3.4-2.95s-1.25-3.1-3.4-3.1zm0 8.7v6.55h5.55c2.55 0 4.05-1.3 4.05-3.25s-1.5-3.3-4.05-3.3z"
        />
      </g>
    </svg>
  );
}

interface BitfyWordmarkProps {
  tone?: "castano" | "trigo" | "espresso" | "crema";
  showMonogram?: boolean;
  className?: string;
}

const toneClasses: Record<NonNullable<BitfyWordmarkProps["tone"]>, string> = {
  castano: "text-espresso md:text-castano",
  trigo: "text-trigo-light",
  espresso: "text-espresso",
  crema: "text-crema",
};

export function BitfyWordmark({
  tone = "castano",
  showMonogram = false,
  className = "",
}: BitfyWordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {showMonogram && (
        <BitfyMonogram
          size={26}
          className="shrink-0 shadow-sm ring-1 ring-trigo/25 transition-transform duration-500 group-hover:-rotate-6"
        />
      )}
      <span
        className={`font-logo text-[22px] font-extrabold leading-none tracking-[-0.03em] ${toneClasses[tone]}`}
      >
        Bitfy
      </span>
    </span>
  );
}
