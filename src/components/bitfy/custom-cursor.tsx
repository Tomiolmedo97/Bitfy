import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? "");
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const hasLabel = Boolean(label);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] hidden transition-opacity duration-300 md:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
            hasLabel
              ? "h-10 min-w-[84px] border-trigo/70 bg-espresso/95 px-4 font-mono text-[10px] font-medium tracking-[0.18em] text-trigo uppercase shadow-xl backdrop-blur-md"
              : isPressed
                ? "h-7 w-7 border-castano bg-castano/15"
                : "h-9 w-9 border-castano/45 bg-crema/10 backdrop-blur-[1px]"
          }`}
        >
          {hasLabel && <span className="whitespace-nowrap">{label}</span>}
        </div>
      </div>

      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 will-change-transform ${
          hasLabel ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-castano" />
      </div>
    </div>
  );
}
