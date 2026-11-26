import { useEffect, useState } from "react";

/**
 * Non-blocking editorial entrance progress rail.
 * Keeps hero H1 immediately visible at t=0 for optimal LCP / Core Web Vitals.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setWidth(100));
    const hide = setTimeout(() => setVisible(false), 680);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hide);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[95] h-[2px] overflow-hidden bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-castano via-trigo to-castano transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ width: `${width}%`, opacity: width === 100 ? 0 : 1 }}
      />
    </div>
  );
}
