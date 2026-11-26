import { useEffect, useRef } from "react";

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: 0.65, y: 0.42, tx: 0.65, ty: 0.42 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouse.tx = (e.clientX - rect.left) / rect.width;
        mouse.ty = (e.clientY - rect.top) / rect.height;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    let time = 0;

    const draw = () => {
      time += 0.0055;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const gx = mouse.x * width;
      const gy = mouse.y * height;
      const aura = ctx.createRadialGradient(
        gx,
        gy,
        10,
        gx,
        gy,
        Math.max(width, height) * 0.52,
      );
      aura.addColorStop(0, "rgba(196, 165, 116, 0.22)");
      aura.addColorStop(0.45, "rgba(139, 94, 60, 0.06)");
      aura.addColorStop(1, "rgba(247, 244, 240, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      const lines = 11;
      const segments = 64;

      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const baseY = height * (0.14 + ratio * 0.78);
        ctx.beginPath();

        for (let s = 0; s <= segments; s++) {
          const u = s / segments;
          const x = u * width;

          const distX = u - mouse.x;
          const distY = baseY / height - mouse.y;
          const dist = Math.sqrt(distX * distX + distY * distY);
          const pull = Math.exp(-dist * dist * 7.5) * 44;

          const wave1 = Math.sin(u * 4.2 + time * 1.6 + i * 0.48) * 18;
          const wave2 = Math.cos(u * 2.1 - time * 1.1 + i * 0.3) * 12;
          const y = baseY + wave1 + wave2 + (distY >= 0 ? pull : -pull);

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const isAccent = i === 4 || i === 7;
        ctx.strokeStyle = isAccent
          ? "rgba(139, 94, 60, 0.16)"
          : `rgba(44, 33, 28, ${0.045 + (1 - Math.abs(ratio - 0.5) * 2) * 0.04})`;
        ctx.lineWidth = isAccent ? 1.15 : 0.85;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
