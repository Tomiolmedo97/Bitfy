import { ArrowUpRight } from "lucide-react";
import { BitfyWordmark } from "./logo";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from "@/data/bitfy";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-crema">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-castano/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 pt-20 pb-10 md:px-10 md:pt-28">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          data-cursor="CREEMOS JUNTOS"
          className="group block border-b border-crema/12 pb-14 md:pb-20"
        >
          <p className="font-mono text-[11px] tracking-[0.22em] text-trigo/85 uppercase">
            PRÓXIMO PROYECTO · AGENDA ABIERTA
          </p>

          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="font-display text-[clamp(2.8rem,7.2vw,6.8rem)] font-medium leading-[0.95] tracking-[-0.04em]">
              <span className="font-serif text-[1.1em] font-normal italic text-trigo">
                Let&apos;s create
              </span>
              <span className="block text-crema transition-transform duration-500 group-hover:translate-x-2">
                something great.
              </span>
            </h2>

            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-trigo/40 bg-trigo/10 text-trigo transition-all duration-500 group-hover:scale-110 group-hover:bg-trigo group-hover:text-espresso-deep md:h-24 md:w-24">
              <ArrowUpRight className="h-9 w-9 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </div>
        </a>

        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BitfyWordmark tone="trigo" showMonogram />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-crema/65">
              Tu presencia digital, sin vueltas. Diseño y desarrollo web con foco editorial para
              emprendedores, profesionales y PyMEs en Argentina.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.2em] text-crema/40 uppercase">
              NAVEGACIÓN
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-crema/75">
              <li>
                <a href="#about" className="transition-colors hover:text-trigo">
                  Estudio
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-trigo">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#work" className="transition-colors hover:text-trigo">
                  Proyectos
                </a>
              </li>
              <li>
                <a href="#process" className="transition-colors hover:text-trigo">
                  Proceso
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-trigo">
                  Preguntas frecuentes
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-trigo">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.2em] text-crema/40 uppercase">
              CONTACTO DIRECTO
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-display text-lg font-medium text-trigo transition-colors hover:text-crema"
            >
              <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-crema/45 uppercase">
              Buenos Aires, Argentina · 34°36&apos;S 58°22&apos;W
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-crema/10 pt-6 font-mono text-[11px] tracking-[0.14em] text-crema/45 uppercase sm:flex-row sm:items-center">
          <span>© 2026 Bitfy · Todos los derechos reservados</span>
          <a href="#top" className="transition-colors hover:text-trigo">
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
