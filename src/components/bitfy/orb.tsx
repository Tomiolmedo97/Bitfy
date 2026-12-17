import { useState } from "react";
import { OrbitalCanvas } from "./orbital-canvas";
import { PROCESS_STEPS } from "@/data/bitfy";

export function Orb() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-espresso/10 bg-crema py-24 text-espresso md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-espresso/14 pb-5">
          <span className="font-mono text-[11px] tracking-[0.2em] text-castano uppercase">
            Proceso
          </span>
          <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            Del brief al lanzamiento
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.2rem,4.3vw,3.7rem)] font-medium leading-[1.06] tracking-[-0.03em] text-espresso">
              Alcance cerrado.{" "}
              <span className="font-serif font-normal italic text-castano">Trato directo.</span>{" "}
              Web lista para usar.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted md:text-base">
              Tiempos cortos, precios accesibles y diseño enfocado en que el visitante entienda y
              contacte. Digitalizá tu negocio, a tu ritmo.
            </p>

            <div className="mt-10 border-t border-espresso/15">
              {PROCESS_STEPS.map((step, idx) => {
                const active = idx === activeStep;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    data-cursor="FASE"
                    className={`group flex w-full flex-col border-b border-espresso/15 py-5 text-left transition-all duration-300 ${
                      active ? "bg-hielo px-5" : "px-1 hover:bg-hielo/50"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <span className="font-display text-lg font-medium text-espresso md:text-xl">
                        {step.title}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-castano uppercase">
                        {step.duration}
                      </span>
                    </div>

                    <div
                      className={`grid transition-all duration-400 ease-out ${
                        active ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm leading-relaxed text-muted">{step.description}</p>
                        <p className="mt-2.5 font-mono text-[10px] tracking-[0.12em] text-castano uppercase">
                          Entregable: {step.deliverable}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-espresso/15 bg-espresso-deep p-5 text-crema shadow-2xl shadow-espresso/15">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-crema-soft uppercase">
                <span>Fase · {current.phase}</span>
                <span className="text-trigo-light">{current.duration}</span>
              </div>

              <div className="relative my-2 aspect-square w-full">
                <OrbitalCanvas activeStep={activeStep} />
              </div>

              <div className="flex items-center justify-between border-t border-crema/15 pt-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-crema-soft uppercase">
                    Entregable clave
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-trigo-light">
                    {current.deliverable}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {PROCESS_STEPS.map((s, idx) => (
                    <button
                      key={s.phase}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-label={`Ver fase ${s.phase}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeStep ? "w-6 bg-trigo-light" : "w-2 bg-crema/35"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
