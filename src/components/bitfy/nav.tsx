import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BitfyWordmark } from "./logo";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from "@/data/bitfy";

const NAV_ITEMS = [
  { label: "Estudio", href: "#about", index: "01" },
  { label: "Servicios", href: "#services", index: "02" },
  { label: "Obra", href: "#work", index: "03" },
  { label: "Proceso", href: "#process", index: "04" },
  { label: "Contacto", href: "#contact", index: "05" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [baTime, setBaTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("es-AR", {
          timeZone: "America/Argentina/Buenos_Aires",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setBaTime(formatted);
      } catch {
        setBaTime("ART");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-castano via-trigo to-castano transition-[width] duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-espresso/10 bg-crema/82 py-3.5 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-6">
            <a
              href="#top"
              data-cursor="INICIO"
              className="group inline-flex items-center focus:outline-none"
            >
              <BitfyWordmark tone="castano" showMonogram />
            </a>

            <div className="hidden items-center gap-2.5 border-l border-espresso/15 pl-5 font-mono text-[11px] tracking-[0.14em] text-muted uppercase lg:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-castano opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-castano" />
              </span>
              <span>BA {baTime || "ART"} ART</span>
            </div>
          </div>

          <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="IR"
                className="group inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.16em] text-espresso/80 uppercase transition-colors hover:text-castano"
              >
                <span className="font-mono text-[10px] text-castano/60 transition-colors group-hover:text-castano">
                  {item.index}
                </span>
                <span className="roll-link">
                  <span className="roll-link__inner">{item.label}</span>
                  <span aria-hidden="true" className="roll-link__clone text-castano">
                    {item.label}
                  </span>
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              data-cursor="CHAT"
              className="group hidden items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-[12px] font-medium tracking-[0.04em] text-crema transition-all duration-300 hover:bg-castano md:inline-flex"
            >
              <span>Cotizar proyecto</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-trigo transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crema" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-espresso/15 bg-crema/70 text-espresso transition-colors hover:border-castano hover:text-castano md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 flex flex-col justify-between bg-espresso-deep px-6 pt-28 pb-10 text-crema transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] md:hidden ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-6 opacity-0"
        }`}
      >
        <nav className="flex flex-col border-t border-crema/10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline justify-between border-b border-crema/10 py-5"
            >
              <span className="font-display text-3xl font-medium tracking-tight text-crema">
                {item.label}
              </span>
              <span className="font-mono text-xs text-trigo">{item.index}</span>
            </a>
          ))}
        </nav>

        <div className="space-y-4">
          <p className="font-mono text-[11px] tracking-[0.2em] text-crema/45 uppercase">
            Trato directo · WhatsApp
          </p>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-full bg-trigo px-6 py-4 font-display text-sm font-semibold text-espresso-deep"
          >
            <span>Escribir a {WHATSAPP_DISPLAY}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  );
}
