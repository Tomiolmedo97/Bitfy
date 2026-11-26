import { useEffect, useState, type MouseEvent } from "react";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { HeroCanvas } from "./hero-canvas";
import { buildWhatsAppUrl, PROJECTS } from "@/data/bitfy";

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PROJECTS.length);
    }, 4200);
    return () => clearInterval(id);
  }, [paused]);

  const activeProject = PROJECTS[activeIdx];

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 8 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-crema pt-24 pb-8 md:pt-28"
    >
      <HeroCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 mx-auto max-w-[1380px] px-6 md:px-10"
      >
        <div className="h-[1px] w-full bg-espresso/10" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-6 py-10 md:px-10 md:py-12">
        <div
          className="reveal-stagger mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-espresso/10 pb-4 font-mono text-[11px] tracking-[0.18em] text-muted uppercase md:mb-12"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-castano">
              <Sparkles className="h-3 w-3" />
              ESTUDIO DIGITAL · AR
            </span>
            <span className="hidden text-espresso/25 sm:inline">/</span>
            <span className="hidden sm:inline">34°36&apos;S · 58°22&apos;W</span>
          </div>
          <div className="flex items-center gap-4">
            <span>DISEÑO &amp; CÓDIGO A MEDIDA</span>
            <span className="hidden rounded-full border border-castano/30 bg-castano/5 px-3 py-0.5 text-[10px] text-castano sm:inline-flex">
              AGENDA ABIERTA
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(3rem,6.8vw,6.2rem)] font-medium leading-[0.96] tracking-[-0.045em] text-espresso">
              <span className="block">Tu presencia</span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-4">
                <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.015em] text-castano">
                  digital,
                </span>
                <span>sin vueltas.</span>
              </span>
            </h1>

            <div
              className="reveal-stagger mt-8 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-12 sm:items-end"
              style={{ animationDelay: "0.42s" }}
            >
              <p className="text-base leading-relaxed text-muted sm:col-span-7 md:text-[17px]">
                Diseño y desarrollo web para{" "}
                <span className="font-medium text-espresso">
                  emprendedores, profesionales y PyMEs.
                </span>{" "}
                Sitios claros, rápidos de lanzar y pensados con criterio editorial para generar
                consultas reales.
              </p>

              <div className="flex items-center gap-4 border-l border-espresso/15 pl-4 sm:col-span-5">
                <div>
                  <p className="font-display text-2xl font-semibold tracking-tight text-espresso">
                    7–14<span className="text-castano">d</span>
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    Entrega promedio
                  </p>
                </div>
                <div className="h-8 w-[1px] bg-espresso/10" />
                <div>
                  <p className="font-display text-2xl font-semibold tracking-tight text-espresso">
                    100<span className="text-castano">%</span>
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    Trato directo
                  </p>
                </div>
              </div>
            </div>

            <div
              className="reveal-stagger mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "0.54s" }}
            >
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                data-cursor="HABLEMOS"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-espresso px-7 py-4 text-sm font-medium text-crema shadow-lg shadow-espresso/15 transition-all duration-500 hover:bg-castano"
              >
                <span className="relative z-10">Empezar un proyecto</span>
                <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-crema/15 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-crema/25">
                  <ArrowUpRight className="h-3.5 w-3.5 text-trigo group-hover:text-crema" />
                </span>
              </a>

              <a
                href="#work"
                data-cursor="OBRA"
                className="group inline-flex items-center gap-2.5 rounded-full border border-espresso/20 bg-crema/70 px-7 py-4 text-sm font-medium text-espresso backdrop-blur-sm transition-all duration-300 hover:border-castano hover:bg-hielo"
              >
                <span>Ver sitios en el aire</span>
                <ArrowDownRight className="h-4 w-4 text-castano transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          <div
            className="reveal-stagger lg:col-span-5"
            style={{ animationDelay: "0.48s", perspective: "1100px" }}
          >
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => {
                setPaused(false);
                resetTilt();
              }}
              onMouseMove={handleCardMove}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
              className="group relative overflow-hidden rounded-2xl border border-espresso/12 bg-espresso-deep p-3.5 text-crema shadow-2xl shadow-espresso/20 transition-transform duration-300 ease-out"
            >
              <div className="mb-3 flex items-center justify-between px-1.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-trigo" />
                  <span className="font-mono text-[10px] tracking-[0.18em] text-trigo uppercase">
                    REEL · {activeProject.index} / 0{PROJECTS.length}
                  </span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] text-crema/50 uppercase">
                  {activeProject.category}
                </span>
              </div>

              <a
                href={activeProject.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="VER SITIO ↗"
                className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-espresso"
              >
                {PROJECTS.map((project, idx) => (
                  <img
                    key={project.id}
                    src={project.image}
                    alt={`${project.title} — ${project.category} diseñado por Bitfy`}
                    width={1280}
                    height={800}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "low"}
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                      idx === activeIdx
                        ? "scale-100 opacity-100 group-hover:scale-[1.04]"
                        : "scale-105 opacity-0"
                    }`}
                  />
                ))}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-deep/80 via-transparent to-transparent" />

                <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between">
                  <div>
                    <p className="font-display text-lg font-medium tracking-tight text-crema">
                      {activeProject.title}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-crema/70 uppercase">
                      {activeProject.location}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-crema/20 bg-espresso-deep/75 text-trigo backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>

              <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-1.5">
                  {PROJECTS.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Ver ${project.title}`}
                      className={`h-1.5 rounded-full transition-all duration-400 ${
                        idx === activeIdx
                          ? "w-8 bg-trigo"
                          : "w-2.5 bg-crema/20 hover:bg-crema/45"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] text-crema/45 uppercase">
                  En producción
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] items-center justify-between border-t border-espresso/10 px-6 pt-5 md:px-10">
        <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
          Emprendedores · Profesionales · PyMEs
        </p>
        <a
          href="#about"
          data-cursor="SCROLL"
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-espresso/70 uppercase transition-colors hover:text-castano"
        >
          <span>Scroll</span>
          <span className="relative block h-4 w-[1px] overflow-hidden bg-espresso/20">
            <span className="absolute top-0 left-0 h-2 w-full animate-bounce bg-castano" />
          </span>
        </a>
      </div>
    </section>
  );
}
