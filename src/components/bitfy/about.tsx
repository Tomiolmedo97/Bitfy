import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { AUDIENCES, buildWhatsAppUrl, PILLARS } from "@/data/bitfy";

const MANIFESTO_WORDS = [
  { text: "Convertimos", accent: false },
  { text: "la", accent: false },
  { text: "oferta", accent: false },
  { text: "de", accent: false },
  { text: "un", accent: false },
  { text: "negocio", accent: false },
  { text: "en", accent: false },
  { text: "una", accent: false },
  { text: "experiencia", accent: true },
  { text: "digital", accent: true },
  { text: "clara.", accent: true },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealProgress, setRevealProgress] = useState(0.35);
  const [selectedAudience, setSelectedAudience] = useState(0);
  const [mousePos, setMousePos] = useState<{ x: number; y: number; idx: number | null }>({
    x: 0,
    y: 0,
    idx: null,
  });

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.85 - rect.top) / (vh * 0.65);
      setRevealProgress(Math.max(0.15, Math.min(1, raw)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const audience = AUDIENCES[selectedAudience];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-espresso py-24 text-crema md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-castano/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-trigo/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mb-10 flex items-center justify-between border-b border-crema/10 pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-trigo uppercase">
            <span>01</span>
            <span className="h-[1px] w-8 bg-trigo/40" />
            <span>Estudio</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-crema/40 uppercase">
            FILOSOFÍA &amp; ENFOQUE
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.035em] lg:col-span-9">
            {MANIFESTO_WORDS.map((word, idx) => {
              const threshold = idx / MANIFESTO_WORDS.length;
              const lit = revealProgress >= threshold;
              return (
                <span
                  key={`${word.text}-${idx}`}
                  className={`mr-[0.24em] inline-block transition-all duration-500 ${
                    word.accent
                      ? "font-serif text-[1.12em] font-normal italic text-trigo"
                      : "text-crema"
                  } ${lit ? "opacity-100" : "opacity-25"}`}
                >
                  {word.text}
                </span>
              );
            })}
          </h2>

          <p className="border-l border-trigo/30 pl-5 text-sm leading-relaxed text-crema/70 lg:col-span-3 md:text-[15px]">
            No apuntamos a plataformas sobredimensionadas. El foco está en soluciones web simples,
            estéticas y funcionales que sirvan como verdadera herramienta de negocio.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 border-t border-l border-crema/12 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.index}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setMousePos({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                  idx,
                });
              }}
              onMouseLeave={() => setMousePos((p) => ({ ...p, idx: null }))}
              className="group relative overflow-hidden border-r border-b border-crema/12 bg-espresso-deep/40 p-7 transition-colors duration-500 hover:bg-espresso-deep/75 md:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    mousePos.idx === idx
                      ? `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, rgba(196, 165, 116, 0.16), transparent 70%)`
                      : "none",
                }}
              />

              <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-trigo">{pillar.index}</span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-crema/35 uppercase">
                    {pillar.tag}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-medium tracking-tight text-trigo transition-transform duration-300 group-hover:translate-x-1">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-crema/65">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-2xl border border-crema/12 bg-espresso-deep/70 p-6 md:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-crema/10 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-trigo uppercase">
                PARA QUIÉN CONSTRUIMOS
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-crema md:text-3xl">
                Cada etapa necesita una{" "}
                <span className="font-serif italic font-normal text-trigo">web precisa.</span>
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {AUDIENCES.map((item, idx) => {
                const active = idx === selectedAudience;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedAudience(idx)}
                    data-cursor="VER"
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                      active
                        ? "bg-trigo text-espresso-deep shadow-lg shadow-trigo/15"
                        : "border border-crema/15 bg-crema/5 text-crema/70 hover:border-trigo/40 hover:text-crema"
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-75">{item.index}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.18em] text-crema/45 uppercase">
                PERFIL {audience.index} · {audience.label}
              </p>
              <h4 className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight text-crema md:text-3xl">
                {audience.headline}
              </h4>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-crema/70">
                {audience.description}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-xl border border-crema/10 bg-crema/[0.04] p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-crema/10 pb-3.5">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-trigo uppercase">
                    INCLUYE HABITUALMENTE
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-crema/75">
                    <Clock className="h-3.5 w-3.5 text-trigo" />
                    {audience.timeline}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {audience.deliverables.map((del) => (
                    <li key={del} className="flex items-center gap-2.5 text-sm text-crema/85">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-trigo/15 text-trigo">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hola Bitfy, soy del segmento ${audience.label} y quiero cotizar una web.`,
                )}
                target="_blank"
                rel="noreferrer"
                data-cursor="CHAT"
                className="group inline-flex items-center justify-between rounded-full border border-trigo/35 bg-trigo/10 px-5 py-3 text-xs font-medium tracking-[0.04em] text-trigo transition-all duration-300 hover:bg-trigo hover:text-espresso-deep"
              >
                <span>Cotizar solución para {audience.label.toLowerCase()}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
