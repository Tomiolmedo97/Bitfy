import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl, SERVICES } from "@/data/bitfy";

export function Services() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = SERVICES[activeIdx];

  return (
    <section id="services" className="relative bg-crema py-24 md:py-36">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-espresso/12 pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-castano uppercase">
            <span>02</span>
            <span className="h-[1px] w-8 bg-castano/40" />
            <span>Servicios</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            0{SERVICES.length} FORMATOS DE ENTREGA
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-medium leading-[1.04] tracking-[-0.035em] text-espresso lg:col-span-8">
            La web justa para el{" "}
            <span className="font-serif text-[1.12em] font-normal italic text-castano">
              momento
            </span>{" "}
            de tu negocio.
          </h2>
          <p className="text-sm leading-relaxed text-muted lg:col-span-4 md:text-[15px]">
            Pasá el cursor o elegí cada formato para explorar el alcance y cómo resolvemos cada tipo
            de proyecto.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="border-t border-espresso/14 lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={service.index}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  data-cursor="EXPLORAR"
                  className={`group relative cursor-pointer overflow-hidden border-b border-espresso/14 transition-colors duration-500 ${
                    isActive
                      ? "bg-espresso text-crema"
                      : "bg-transparent text-espresso hover:bg-hielo/70"
                  }`}
                >
                  <div className="relative z-10 px-5 py-7 md:px-7 md:py-8">
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-mono text-xs transition-colors duration-300 ${
                            isActive ? "text-trigo" : "text-castano/75"
                          }`}
                        >
                          {service.index}
                        </span>
                        <h3 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
                          {service.title}
                        </h3>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-400 ${
                          isActive
                            ? "rotate-45 border-trigo/40 bg-trigo text-espresso-deep"
                            : "border-espresso/15 text-espresso/60 group-hover:border-castano group-hover:text-castano"
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div
                      className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? "mt-5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden pl-0 sm:pl-10">
                        <p className="max-w-xl text-sm leading-relaxed text-crema/75 md:text-[15px]">
                          {service.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {service.highlights.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-full border border-crema/15 bg-crema/5 px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-trigo uppercase"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-crema/10 pt-4">
                          <span className="font-mono text-[10px] tracking-[0.14em] text-crema/50 uppercase">
                            IDEAL: {service.idealFor}
                          </span>
                          <a
                            href={buildWhatsAppUrl(
                              `Hola Bitfy, me interesa cotizar: ${service.title}.`,
                            )}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-trigo underline-offset-4 hover:underline"
                          >
                            <span>Consultar este formato</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-espresso/12 bg-espresso-deep p-4 text-crema shadow-2xl shadow-espresso/15">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-mono text-[10px] tracking-[0.18em] text-trigo uppercase">
                  {activeService.index} · {activeService.accentLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-crema/20" />
                  <span className="h-2 w-2 rounded-full bg-crema/20" />
                  <span className="h-2 w-2 rounded-full bg-trigo/70" />
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-espresso">
                {SERVICES.map((service, idx) => (
                  <div
                    key={service.index}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      idx === activeIdx
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-105 opacity-0"
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.fallbackTone}`} />
                    <img
                      src={service.image}
                      alt={`${service.title} — diseño web a medida por Bitfy`}
                      width={1280}
                      height={960}
                      loading="lazy"
                      decoding="async"
                      className="relative h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/85 via-espresso-deep/15 to-transparent" />
                  </div>
                ))}

                <div className="absolute right-4 bottom-4 left-4 z-10">
                  <p className="font-serif text-2xl italic text-trigo">{activeService.title}</p>
                  <p className="mt-1 text-xs text-crema/75">{activeService.idealFor}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-1">
                <span className="font-mono text-[10px] tracking-[0.14em] text-crema/45 uppercase">
                  Preview de referencia real
                </span>
                <a
                  href={buildWhatsAppUrl(
                    `Hola Bitfy, quiero pedir cotización para ${activeService.title}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CHAT"
                  className="inline-flex items-center gap-1.5 rounded-full bg-trigo px-4 py-2 text-xs font-semibold text-espresso-deep transition-colors hover:bg-crema"
                >
                  <span>Cotizar</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
