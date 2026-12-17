import { useState } from "react";
import { ArrowDiagonal, PlusMark } from "./icons";
import { buildWhatsAppUrl, FAQS } from "@/data/bitfy";

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative border-t border-espresso/10 bg-crema py-24 md:py-32">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-espresso/14 pb-5">
          <span className="font-mono text-[11px] tracking-[0.2em] text-castano uppercase">
            Preguntas frecuentes
          </span>
          <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            Alcance · plazos · modalidad
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-espresso">
              Respuestas claras,{" "}
              <span className="font-serif font-normal italic text-castano">
                antes de empezar.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted md:text-base">
              Todo lo que suelen consultarnos emprendedores, profesionales y PyMEs antes de lanzar o
              renovar su web en Argentina.
            </p>

            <div className="mt-8 rounded-2xl border border-espresso/14 bg-hielo p-6">
              <p className="font-mono text-[10px] tracking-[0.18em] text-castano uppercase">
                ¿Tenés otra duda?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-espresso">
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
                <ArrowDiagonal className="h-3.5 w-3.5 text-trigo-light" />
              </a>
            </div>
          </div>

          <div className="border-t border-espresso/15 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question} className="border-b border-espresso/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    data-cursor={isOpen ? "CERRAR" : "ABRIR"}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors"
                  >
                    <h3 className="font-display text-lg font-medium leading-snug text-espresso transition-colors group-hover:text-castano md:text-xl">
                      {item.question}
                    </h3>

                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-espresso bg-espresso text-trigo-light"
                          : "border-espresso/20 text-espresso group-hover:border-castano group-hover:text-castano"
                      }`}
                    >
                      <PlusMark className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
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
