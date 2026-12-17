import { useEffect, useState, type MouseEvent } from "react";
import { ArrowDiagonal } from "./icons";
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
    }, 4500);
    return () => clearInterval(id);
  }, [paused]);

  const activeProject = PROJECTS[activeIdx];

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 6 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-crema pt-24 pb-10 md:pt-28"
    >
      <HeroCanvas />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-6 py-8 md:px-10 md:py-12">
        {/* Asymmetric split: left editorial statement (5 cols), right live shipped work stage (7 cols) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start text-left lg:col-span-5">
            <h1 className="font-display text-[clamp(2.5rem,4.4vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-espresso">
              Sitios web que{" "}
              <span className="font-serif font-normal italic tracking-[-0.015em] text-castano">
                venden,
              </span>{" "}
              sin vueltas.
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-muted md:text-[17px]">
              Landings, catálogos con pedido por WhatsApp, sistemas de reservas y sitios
              institucionales para{" "}
              <span className="font-medium text-espresso">
                emprendedores, profesionales y PyMEs
              </span>{" "}
              — publicados en 7 a 14 días.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                data-cursor="HABLEMOS"
                className="group inline-flex items-center gap-3 rounded-full bg-espresso px-7 py-4 text-sm font-medium text-crema shadow-lg shadow-espresso/12 transition-colors duration-300 hover:bg-castano"
              >
                <span>Empezar un proyecto</span>
                <ArrowDiagonal className="h-3.5 w-3.5 text-trigo-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crema" />
              </a>

              <a
                href="#work"
                data-cursor="OBRA"
                className="border-b border-espresso/35 pb-1 text-sm font-medium text-espresso transition-colors hover:border-castano hover:text-castano"
              >
                Explorar sitios publicados
              </a>
            </div>
          </div>

          {/* Product-first showcase taking visual lead */}
          <div className="lg:col-span-7" style={{ perspective: "1200px" }}>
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
              className="group relative overflow-hidden rounded-2xl border border-espresso/15 bg-espresso-deep p-3.5 text-crema shadow-2xl shadow-espresso/18 transition-transform duration-300 ease-out md:p-4"
            >
              <div className="mb-3 flex items-center justify-between px-1.5">
                <span className="font-mono text-[11px] tracking-[0.14em] text-trigo-light uppercase">
                  Obra reciente · {activeProject.category}
                </span>
                <span className="font-mono text-[11px] tracking-[0.12em] text-crema-soft uppercase">
                  {activeProject.location}
                </span>
              </div>

              <a
                href={activeProject.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="VER SITIO"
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
                        ? "scale-100 opacity-100 group-hover:scale-[1.03]"
                        : "scale-105 opacity-0"
                    }`}
                  />
                ))}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-deep/90 via-espresso-deep/15 to-transparent" />

                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-xl font-semibold tracking-tight text-crema">
                      {activeProject.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 max-w-lg text-xs text-crema-soft">
                      {activeProject.summary}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-crema/30 bg-espresso-deep/85 text-trigo-light transition-transform duration-300 group-hover:scale-110">
                    <ArrowDiagonal className="h-4 w-4" />
                  </span>
                </div>
              </a>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {PROJECTS.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Ver ${project.title}`}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-300 ${
                        idx === activeIdx
                          ? "bg-trigo-light text-espresso-deep"
                          : "bg-crema/10 text-crema-soft hover:bg-crema/20"
                      }`}
                    >
                      {project.title.split(" — ")[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] items-center justify-between border-t border-espresso/12 px-6 pt-5 md:px-10">
        <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
          Emprendedores · Profesionales · PyMEs
        </p>
        <a
          href="#about"
          data-cursor="SCROLL"
          className="font-mono text-[11px] tracking-[0.18em] text-espresso uppercase transition-colors hover:text-castano"
        >
          Deslizar ↓
        </a>
      </div>
    </section>
  );
}
