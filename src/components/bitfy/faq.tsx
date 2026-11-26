import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { buildWhatsAppUrl, FAQS } from "@/data/bitfy";

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-crema py-24 md:py-32">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-espresso/12 pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-castano uppercase">
            <span>05</span>
            <span className="h-[1px] w-8 bg-castano/40" />
            <span>Preguntas frecuentes</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            ALCANCE · PLAZOS · MODALIDAD
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-espresso">
              Respuestas claras,{" "}
              <span className="font-serif text-[1.12em] font-normal italic text-castano">
                antes de empezar.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted md:text-base">
              Todo lo que suelen consultarnos emprendedores, profesionales y PyMEs antes de lanzar o
              renovar su web en Argentina.
            </p>

            <div className="mt-8 rounded-2xl border border-espresso/12 bg-hielo/70 p-6">
              <p className="font-mono text-[10px] tracking-[0.18em] text-castano uppercase">
                ¿TENÉS OTRA DUDA?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-espresso/80">
                Escribime directo por WhatsApp y te respondo sin compromiso sobre tiempos, alcance o
                ideas para tu negocio.
              </p>
              <a
                href={buildWhatsAppUrl("Hola Bitfy, tengo una consulta sobre sus servicios web.")}
                target="_blank"
                rel="noreferrer"
                data-cursor="CONSULTAR"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-xs font-medium text-crema transition-colors hover:bg-castano"
              >
                <span>Hacer una consulta</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-trigo" />
              </a>
            </div>
          </div>

          <div className="border-t border-espresso/14 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.index} className="border-b border-espresso/14">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    data-cursor={isOpen ? "CERRAR" : "ABRIR"}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-castano/75">{item.index}</span>
                      <h3 className="font-display text-lg font-medium leading-snug text-espresso transition-colors group-hover:text-castano md:text-xl">
                        {item.question}
                      </h3>
                    </div>

                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-espresso bg-espresso text-trigo"
                          : "border-espresso/15 text-espresso/60 group-hover:border-castano group-hover:text-castano"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden pl-0 sm:pl-9">
                      <p className="max-w-2xl text-sm leading-relaxed text-muted md:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
