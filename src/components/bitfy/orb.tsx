import { useState } from "react";
import { OrbitalCanvas } from "./orbital-canvas";
import { PROCESS_STEPS } from "@/data/bitfy";

export function Orb() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-espresso-deep py-24 text-crema md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-crema/10 pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-trigo uppercase">
            <span>04</span>
            <span className="h-[1px] w-8 bg-trigo/40" />
            <span>Proceso</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-crema/40 uppercase">
            DEL BRIEF AL LANZAMIENTO
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.035em] text-crema">
              Alcance cerrado.{" "}
              <span className="font-serif text-[1.12em] font-normal italic text-trigo">
                Trato directo.
              </span>{" "}
              Web lista para usar.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-crema/65 md:text-base">
              Tiempos cortos, precios accesibles y diseño enfocado en que el visitante entienda y
              contacte. Digitalizá tu negocio, a tu ritmo.
            </p>

            <div className="mt-10 border-t border-crema/12">
              {PROCESS_STEPS.map((step, idx) => {
                const active = idx === activeStep;
                return (
                  <button
                    key={step.index}
                    type="button"
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    data-cursor="FASE"
                    className={`group flex w-full flex-col border-b border-crema/12 py-5 text-left transition-all duration-300 ${
                      active ? "bg-crema/[0.04] px-4" : "px-1 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs ${
                            active ? "text-trigo" : "text-crema/45"
                          }`}
                        >
                          {step.index}
                        </span>
                        <span className="font-display text-lg font-medium text-crema md:text-xl">
                          {step.title}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-trigo/85 uppercase">
                        {step.duration}
                      </span>
                    </div>

                    <div
                      className={`grid transition-all duration-400 ease-out ${
                        active ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden pl-8">
                        <p className="text-sm leading-relaxed text-crema/70">{step.description}</p>
                        <p className="mt-2.5 font-mono text-[10px] tracking-[0.14em] text-trigo uppercase">
                          ENTREGABLE: {step.deliverable}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-crema/12 bg-espresso/65 p-5 shadow-2xl">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-crema/45 uppercase">
                <span>FASE ACTIVA · {current.phase}</span>
                <span className="text-trigo">{current.duration}</span>
              </div>

              <div className="relative my-2 aspect-square w-full">
                <OrbitalCanvas activeStep={activeStep} />
              </div>

              <div className="flex items-center justify-between border-t border-crema/10 pt-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-crema/45 uppercase">
                    Entregable clave
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-trigo">{current.deliverable}</p>
                </div>
                <div className="flex gap-1.5">
                  {PROCESS_STEPS.map((s, idx) => (
                    <button
                      key={s.index}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-label={`Fase ${s.index}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeStep ? "w-6 bg-trigo" : "w-2 bg-crema/20"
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
