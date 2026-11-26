export function Marquee() {
  const row1 = [
    { text: "CREAMOS", style: "font-display font-semibold text-espresso" },
    { text: "experiencias", style: "font-serif italic font-normal text-castano text-[1.12em]" },
    { text: "DIGITALES", style: "font-display font-semibold text-stroke-espresso" },
    { text: "·", style: "text-trigo" },
  ];

  const row2 = [
    { text: "ALCANCE CERRADO", style: "font-mono text-sm tracking-[0.25em] text-muted" },
    { text: "—", style: "text-castano/50" },
    { text: "TRATO DIRECTO", style: "font-mono text-sm tracking-[0.25em] text-espresso" },
    { text: "—", style: "text-castano/50" },
    { text: "DISEÑO CON CRITERIO", style: "font-mono text-sm tracking-[0.25em] text-castano" },
    { text: "—", style: "text-castano/50" },
    { text: "SIN VUELTAS", style: "font-mono text-sm tracking-[0.25em] text-muted" },
    { text: "—", style: "text-castano/50" },
  ];

  return (
    <section
      aria-label="Manifiesto Bitfy"
      className="relative overflow-hidden border-y border-espresso/10 bg-hielo/60 py-10 md:py-14"
    >
      <div className="flex w-max animate-marquee-left items-center gap-10 will-change-transform">
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex items-center gap-10">
            {row1.map((item, i) => (
              <span
                key={`${copy}-${i}`}
                className={`whitespace-nowrap text-[clamp(2.4rem,5.4vw,4.8rem)] leading-none tracking-[-0.03em] ${item.style}`}
              >
                {item.text}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="my-6 h-[1px] w-full bg-espresso/8" />

      <div className="flex w-max animate-marquee-right items-center gap-8 will-change-transform">
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex items-center gap-8">
            {row2.map((item, i) => (
              <span key={`${copy}-${i}`} className={`whitespace-nowrap ${item.style}`}>
                {item.text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
