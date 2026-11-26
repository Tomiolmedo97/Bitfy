import { useEffect, useState } from "react";
import { BitfyMonogram } from "./logo";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDone(true);
      return;
    }

    const start = performance.now();
    const duration = 820;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 120);
        setTimeout(() => setDone(true), 820);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[90] flex flex-col justify-between bg-espresso-deep px-6 py-8 text-crema transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:px-12 ${
        exiting ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-crema/45 uppercase">
        <span>ESTUDIO DIGITAL · AR</span>
        <span>BUENOS AIRES</span>
      </div>

      <div className="mx-auto flex flex-col items-center gap-6">
        <div className="flex items-center gap-4">
          <BitfyMonogram size={42} className="ring-1 ring-trigo/35" />
          <span className="font-logo text-4xl font-extrabold tracking-[-0.03em] text-trigo">
            Bitfy
          </span>
        </div>
        <div className="h-[1px] w-48 overflow-hidden bg-crema/15">
          <div
            className="h-full bg-trigo transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-end justify-between">
        <p className="font-serif text-lg italic text-crema/60">
          Tu presencia digital, sin vueltas.
        </p>
        <span className="font-mono text-2xl font-medium tabular-nums text-trigo md:text-3xl">
          {String(progress).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
