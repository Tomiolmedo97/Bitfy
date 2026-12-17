import { ArrowDiagonal } from "./icons";
import { BitfyWordmark } from "./logo";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from "@/data/bitfy";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-crema">
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 pt-20 pb-10 md:px-10 md:pt-28">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          data-cursor="CREEMOS JUNTOS"
          className="group block border-b border-crema/15 pb-14 md:pb-20"
        >
          <p className="font-mono text-[11px] tracking-[0.2em] text-trigo-light uppercase">
            Próximo proyecto
          </p>

          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="font-display text-[clamp(2.6rem,6.4vw,5.8rem)] font-medium leading-[0.96] tracking-[-0.035em]">
              <span className="font-serif font-normal italic text-trigo-light">
                Let&apos;s create
              </span>
              <span className="block text-crema transition-transform duration-500 group-hover:translate-x-2">
                something great.
              </span>
            </h2>

            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-trigo-light/55 bg-espresso-deep text-trigo-light transition-all duration-500 group-hover:scale-110 group-hover:bg-trigo-light group-hover:text-espresso-deep md:h-24 md:w-24">
              <ArrowDiagonal className="h-8 w-8 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </div>
        </a>

        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BitfyWordmark tone="trigo" showMonogram />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-crema-soft">
              Landings, catálogos con pedido por WhatsApp, sistemas de reservas y sitios
              institucionales para emprendedores, profesionales y PyMEs en Argentina.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.18em] text-trigo-light uppercase">
              Navegación
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-crema">
              <li>
                <a href="#about" className="transition-colors hover:text-trigo-light">
                  Estudio
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-trigo-light">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#work" className="transition-colors hover:text-trigo-light">
                  Proyectos
                </a>
              </li>
              <li>
                <a href="#process" className="transition-colors hover:text-trigo-light">
                  Proceso
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-trigo-light">
                  Preguntas frecuentes
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-trigo-light">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.18em] text-trigo-light uppercase">
              Contacto directo
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-display text-lg font-medium text-crema transition-colors hover:text-trigo-light"
            >
              <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
              <ArrowDiagonal className="h-4 w-4 text-trigo-light" />
            </a>
            <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-crema-soft uppercase">
              Buenos Aires, Argentina
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-crema/15 pt-6 font-mono text-[11px] tracking-[0.12em] text-crema-soft uppercase sm:flex-row sm:items-center">
          <span>© 2026 Bitfy · Todos los derechos reservados</span>
          <a href="#top" className="text-crema transition-colors hover:text-trigo-light">
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
