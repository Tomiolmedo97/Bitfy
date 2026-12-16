import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, MessageCircle } from "lucide-react";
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
        <div className="mb-12 flex items-center justify-between border-b border-espresso/12 pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-castano uppercase">
            <span>06</span>
            <span className="h-[1px] w-8 bg-castano/40" />
            <span>Contacto</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            RESPUESTA DIRECTA · AR
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[1.04] tracking-[-0.035em] text-espresso">
              Pedí una cotización{" "}
              <span className="font-serif text-[1.12em] font-normal italic text-castano">
                por WhatsApp.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted md:text-base">
              Escribime directo. Definimos alcance, plazos y siguiente paso en una charla corta, sin
              vueltas ni presupuestos indescifrables.
            </p>

            <div className="mt-10 rounded-2xl border border-espresso/12 bg-crema p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-castano uppercase">
                  <MessageCircle className="h-3.5 w-3.5" />
                  WHATSAPP DIRECTO
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-castano" />
                  Online · Lun–Vie
                </span>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                data-cursor="LLAMAR / CHAT"
                className="mt-4 block font-display text-3xl font-semibold tracking-tight text-castano transition-colors hover:text-espresso md:text-4xl"
              >
                {WHATSAPP_DISPLAY}
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-espresso/10 pt-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-xs font-medium text-crema transition-colors hover:bg-castano"
                >
                  <span>Abrir chat</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-trigo" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 px-4 py-2 text-xs font-medium text-espresso transition-colors hover:border-castano hover:text-castano"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-castano" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar número</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-espresso/12 bg-crema p-6 shadow-xl shadow-espresso/5 md:p-10"
            >
              <div className="mb-8 flex items-center justify-between border-b border-espresso/10 pb-4">
                <span className="font-mono text-[11px] tracking-[0.18em] text-castano uppercase">
                  ARMÁ TU BRIEF EN 30 SEGUNDOS
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  ENVÍO A WHATSAPP
                </span>
              </div>

              <div>
                <label className="block font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  01 · Qué necesitás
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
                            : "border border-espresso/15 bg-hielo/50 text-espresso/80 hover:border-castano hover:text-castano"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7">
                <label className="block font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  02 · Plazo ideal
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
                            : "border border-espresso/15 bg-transparent text-espresso/75 hover:border-castano"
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
                    className="block font-mono text-[11px] tracking-[0.16em] text-muted uppercase"
                  >
                    03 · Nombre o emprendimiento
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Tomás — Estudio / Marca"
                    className="mt-2 w-full border-b border-espresso/20 bg-transparent py-3 text-base text-espresso placeholder:text-muted/50 focus:border-castano focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block font-mono text-[11px] tracking-[0.16em] text-muted uppercase"
                  >
                    04 · Contanos brevemente de qué se trata
                  </label>
                  <textarea
                    id="contact-msg"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Qué vendés o qué ofrecés, si ya tenés web/Instagram y cuál es tu objetivo..."
                    className="mt-2 w-full resize-none border-b border-espresso/20 bg-transparent py-3 text-base text-espresso placeholder:text-muted/50 focus:border-castano focus:outline-none"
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
                  <ArrowUpRight className="h-4 w-4 text-trigo transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crema" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
