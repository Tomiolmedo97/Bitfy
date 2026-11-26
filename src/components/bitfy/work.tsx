import { useState } from "react";
import { ArrowUpRight, ExternalLink, Layers, X } from "lucide-react";
import {
  buildWhatsAppUrl,
  type ProjectCategory,
  type ProjectItem,
  PROJECTS,
} from "@/data/bitfy";

const CATEGORIES: ProjectCategory[] = ["Todos", "Institucional", "Catálogo", "Plataforma"];

export function Work() {
  const [filter, setFilter] = useState<ProjectCategory>("Todos");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered = filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative bg-hielo/55 py-24 md:py-36">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-espresso/12 pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-castano uppercase">
            <span>03</span>
            <span className="h-[1px] w-8 bg-castano/40" />
            <span>Obra seleccionada</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            0{PROJECTS.length} SITIOS EN PRODUCCIÓN
          </span>
        </div>

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.2rem,4.8vw,4.3rem)] font-medium leading-[1.03] tracking-[-0.035em] text-espresso">
              Sitios en el aire.{" "}
              <span className="font-serif text-[1.12em] font-normal italic text-castano">
                Negocios reales.
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted md:text-base">
              Landings, catálogos, plataformas e institucionales publicados. Cada proyecto se diseña
              a la medida de su rubro y audiencia.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "Todos"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  data-cursor="FILTRAR"
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                    active
                      ? "bg-espresso text-crema shadow-md shadow-espresso/15"
                      : "border border-espresso/15 bg-crema/70 text-espresso/75 hover:border-castano hover:text-castano"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`font-mono text-[10px] ${active ? "text-trigo" : "text-muted"}`}>
                    0{count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {filtered.map((project, idx) => {
            const isHeroSpan = filter === "Todos" && idx === 0;
            const isStaggered = filter === "Todos" && idx > 0 && idx % 2 === 0;

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-espresso/12 bg-crema transition-all duration-500 hover:border-castano/45 hover:shadow-2xl hover:shadow-espresso/10 ${
                  isHeroSpan ? "md:col-span-2 lg:grid lg:grid-cols-12" : ""
                } ${isStaggered ? "md:translate-y-8" : ""}`}
              >
                <div
                  onClick={() => setSelected(project)}
                  data-cursor="VER CASO"
                  className={`relative cursor-pointer overflow-hidden bg-espresso ${
                    isHeroSpan
                      ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[430px]"
                      : "aspect-[16/10]"
                  }`}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg, ${project.palette[0]}, ${project.palette[1]})`,
                    }}
                  />
                  <img
                    src={project.image}
                    alt={`Sitio web ${project.title} (${project.category}) — ${project.location}`}
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="relative h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />

                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-crema/20 bg-espresso-deep/75 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-trigo uppercase backdrop-blur-md">
                    <span>{project.index}</span>
                    <span className="text-crema/35">·</span>
                    <span className="text-crema">{project.category}</span>
                  </div>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-deep/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 md:p-8 ${
                    isHeroSpan ? "lg:col-span-5 lg:p-10" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-castano uppercase">
                      <span>{project.location}</span>
                      <span className="text-muted">{project.year}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-espresso md:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-espresso/10 bg-hielo/80 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-espresso/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-espresso/10 pt-5">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      data-cursor="DETALLES"
                      className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-espresso/75 uppercase transition-colors hover:text-castano"
                    >
                      <Layers className="h-3.5 w-3.5 text-castano" />
                      <span>Vista rápida</span>
                    </button>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="VER SITIO ↗"
                      className="group/link inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2 text-xs font-medium text-crema transition-colors duration-300 hover:bg-castano"
                    >
                      <span>Ver sitio</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-trigo transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-crema" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Caso ${selected.title}`}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-deep/75 p-4 backdrop-blur-md md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-trigo/25 bg-crema text-espresso shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-espresso/10 bg-crema/90 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-castano uppercase">
                <span>{selected.index}</span>
                <span>·</span>
                <span>{selected.category}</span>
                <span className="hidden text-muted sm:inline">· {selected.location}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar detalle"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/15 text-espresso transition-colors hover:bg-espresso hover:text-crema"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <div className="overflow-hidden rounded-xl border border-espresso/10 bg-espresso">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </div>

              <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-3xl font-medium tracking-tight text-espresso md:text-4xl">
                    {selected.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[15px] text-muted">{selected.summary}</p>
                </div>
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs font-medium text-crema transition-colors hover:bg-castano"
                >
                  <span>Abrir sitio en vivo</span>
                  <ExternalLink className="h-3.5 w-3.5 text-trigo" />
                </a>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-espresso/10 pt-6 md:grid-cols-2">
                <div className="rounded-xl bg-hielo/70 p-5">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-castano uppercase">
                    EL DESAFÍO
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-espresso/85">
                    {selected.challenge}
                  </p>
                </div>
                <div className="rounded-xl bg-espresso p-5 text-crema">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-trigo uppercase">
                    LA SOLUCIÓN BITFY
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-crema/80">
                    {selected.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-castano/20 bg-castano/5 px-5 py-4">
                <span className="text-sm text-espresso">
                  ¿Necesitás un proyecto con un enfoque similar para tu negocio?
                </span>
                <a
                  href={buildWhatsAppUrl(
                    `Hola Bitfy, vi el proyecto ${selected.title} y quiero cotizar algo similar.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.12em] text-castano uppercase hover:underline"
                >
                  <span>Pedir cotización</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
