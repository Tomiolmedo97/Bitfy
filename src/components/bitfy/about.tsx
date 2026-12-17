import { useState } from "react";
import { ArrowDiagonal } from "./icons";
import { AUDIENCES, buildWhatsAppUrl, PILLARS } from "@/data/bitfy";

export function About() {
  const [selectedAudience, setSelectedAudience] = useState(0);
  const [mousePos, setMousePos] = useState<{ x: number; y: number; idx: number | null }>({
    x: 0,
    y: 0,
    idx: null,
  });

  const audience = AUDIENCES[selectedAudience];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-espresso py-24 text-crema md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mb-10 flex items-center justify-between border-b border-crema/15 pb-5">
          <span className="font-mono text-[11px] tracking-[0.2em] text-trigo-light uppercase">
            Estudio
          </span>
          <span className="font-mono text-[11px] tracking-[0.16em] text-crema-soft uppercase">
            Filosofía y enfoque
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-crema lg:col-span-8">
            Convertimos la oferta de un negocio en una{" "}
            <span className="font-serif font-normal italic text-trigo-light">
              experiencia digital clara.
            </span>
          </h2>

          <p className="border-l border-trigo-light/45 pl-5 text-sm leading-relaxed text-crema-soft lg:col-span-4 md:text-[15px]">
            No apuntamos a plataformas sobredimensionadas. El foco está en soluciones web simples,
            estéticas y funcionales que sirvan como verdadera herramienta de negocio.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 border-t border-l border-crema/15 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setMousePos({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                  idx,
                });
              }}
              onMouseLeave={() => setMousePos((p) => ({ ...p, idx: null }))}
              className="group relative overflow-hidden border-r border-b border-crema/15 bg-espresso-deep/65 p-7 transition-colors duration-500 hover:bg-espresso-deep md:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    mousePos.idx === idx
                      ? `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, rgba(224, 200, 159, 0.14), transparent 70%)`
                      : "none",
                }}
              />

              <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                <span className="font-mono text-[10px] tracking-[0.16em] text-trigo-light uppercase">
                  {pillar.tag}
                </span>

                <div>
                  <h3 className="font-display text-2xl font-medium tracking-tight text-crema transition-transform duration-300 group-hover:translate-x-1">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-crema-soft">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-2xl border border-crema/15 bg-espresso-deep p-6 md:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-crema/15 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-trigo-light uppercase">
                Para quién construimos
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-crema md:text-3xl">
                Cada etapa necesita una{" "}
                <span className="font-serif font-normal italic text-trigo-light">
                  web precisa.
                </span>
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
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                      active
                        ? "bg-trigo-light text-espresso-deep"
                        : "border border-crema/25 bg-crema/5 text-crema hover:border-trigo-light/70"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.16em] text-trigo-light uppercase">
                {audience.label}
              </p>
              <h4 className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight text-crema md:text-3xl">
                {audience.headline}
              </h4>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-crema-soft">
                {audience.description}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-xl border border-crema/15 bg-espresso p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-crema/15 pb-3.5">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-trigo-light uppercase">
                    Incluye habitualmente
                  </span>
                  <span className="font-mono text-[11px] text-crema">{audience.timeline}</span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {audience.deliverables.map((del) => (
                    <li key={del} className="flex items-baseline gap-3 text-sm text-crema">
                      <span aria-hidden="true" className="text-trigo-light">
                        —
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
                className="group inline-flex items-center justify-between rounded-full border border-trigo-light/50 bg-espresso-deep px-5 py-3 text-xs font-medium tracking-[0.04em] text-crema transition-all duration-300 hover:bg-trigo-light hover:text-espresso-deep"
              >
                <span>Cotizar solución para {audience.label.toLowerCase()}</span>
                <ArrowDiagonal className="h-3.5 w-3.5 text-trigo-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-espresso-deep" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
