import { useState, type FormEvent } from "react";
import { ArrowDiagonal } from "./icons";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from "@/data/bitfy";

const PROJECT_TYPES = [
  "Landing",
  "Catálogo",
  "Institucional",
  "Sistema de reservas",
  "Otra solución simple",
] as const;
const TIMELINES = ["Lo antes posible", "En 2 a 4 semanas", "Estoy explorando"] as const;

export function Contact() {
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState<(typeof PROJECT_TYPES)[number]>("Landing");
  const [timeline, setTimeline] = useState<(typeof TIMELINES)[number]>("En 2 a 4 semanas");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const composedBrief = `Hola Bitfy! Soy ${name.trim() || "[Tu nombre]"}.\nNecesito: ${projectType}\nPlazo estimado: ${timeline}\nDetalle: ${message.trim() || "[Contanos brevemente tu proyecto]"}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(composedBrief);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`+54 9 ${WHATSAPP_DISPLAY}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <section id="contact" className="relative bg-hielo py-24 md:py-36">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-espresso/14 pb-5">
          <span className="font-mono text-[11px] tracking-[0.2em] text-castano uppercase">
            Contacto
          </span>
          <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            Respuesta directa · AR
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.2rem,4.3vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.03em] text-espresso">
              Pedí una cotización{" "}
              <span className="font-serif font-normal italic text-castano">por WhatsApp.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted md:text-base">
              Escribime directo. Definimos alcance, plazos y siguiente paso en una charla corta, sin
              vueltas ni presupuestos indescifrables.
            </p>

            <div className="mt-10 rounded-2xl border border-espresso/14 bg-crema p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.16em] text-castano uppercase">
                  WhatsApp directo
                </span>
                <span className="font-mono text-[10px] text-muted uppercase">Lun–Vie</span>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                data-cursor="CHAT"
                className="mt-4 block font-display text-3xl font-semibold tracking-tight text-castano transition-colors hover:text-espresso md:text-4xl"
              >
                {WHATSAPP_DISPLAY}
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-espresso/12 pt-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-xs font-medium text-crema transition-colors hover:bg-castano"
                >
                  <span>Abrir chat</span>
                  <ArrowDiagonal className="h-3 w-3 text-trigo-light" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-full border border-espresso/20 px-4 py-2 text-xs font-medium text-espresso transition-colors hover:border-castano hover:text-castano"
                >
                  {copied ? "Número copiado" : "Copiar número"}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-espresso/14 bg-crema p-6 shadow-xl shadow-espresso/5 md:p-10"
            >
              <div className="mb-8 flex items-center justify-between border-b border-espresso/12 pb-4">
                <span className="font-mono text-[11px] tracking-[0.16em] text-castano uppercase">
                  Armá tu brief en 30 segundos
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  Envío a WhatsApp
                </span>
              </div>

              <div>
                <label className="block font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  Qué necesitás
                </label>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {PROJECT_TYPES.map((type) => {
                    const active = projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                          active
                            ? "bg-espresso text-crema shadow-sm"
                            : "border border-espresso/18 bg-hielo/60 text-espresso hover:border-castano hover:text-castano"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7">
                <label className="block font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  Plazo ideal
                </label>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {TIMELINES.map((item) => {
                    const active = timeline === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTimeline(item)}
                        className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                          active
                            ? "bg-castano text-crema"
                            : "border border-espresso/18 bg-transparent text-espresso hover:border-castano"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-7">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.14em] text-muted uppercase"
                  >
                    Nombre o emprendimiento
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Tomás — Estudio / Marca"
                    className="mt-2 w-full border-b border-espresso/25 bg-transparent py-3 text-base text-espresso placeholder:text-muted/70 focus:border-castano focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block font-mono text-[11px] tracking-[0.14em] text-muted uppercase"
                  >
                    Contanos brevemente de qué se trata
                  </label>
                  <textarea
                    id="contact-msg"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Qué vendés o qué ofrecés, si ya tenés web/Instagram y cuál es tu objetivo..."
                    className="mt-2 w-full resize-none border-b border-espresso/25 bg-transparent py-3 text-base text-espresso placeholder:text-muted/70 focus:border-castano focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs text-muted">
                  Se abrirá WhatsApp con tu consulta pre-armada lista para enviar.
                </p>
                <button
                  type="submit"
                  data-cursor="ENVIAR"
                  className="group inline-flex items-center gap-3 rounded-full bg-espresso px-7 py-4 text-sm font-medium text-crema shadow-lg shadow-espresso/15 transition-all duration-300 hover:bg-castano"
                >
                  <span>Escribir por WhatsApp</span>
                  <ArrowDiagonal className="h-3.5 w-3.5 text-trigo-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crema" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
