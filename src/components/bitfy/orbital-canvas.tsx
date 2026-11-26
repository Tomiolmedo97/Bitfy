import { useEffect, useRef } from "react";

interface OrbitalCanvasProps {
  activeStep: number;
}

export function OrbitalCanvas({ activeStep }: OrbitalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stepRef = useRef(activeStep);

  useEffect(() => {
    stepRef.current = activeStep;
  }, [activeStep]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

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
        mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", onMove, { passive: true });

    const rings = [
      { rx: 0.41, ry: 0.16, tilt: -0.32, speed: 0.55, dots: 3 },
      { rx: 0.34, ry: 0.23, tilt: 0.42, speed: -0.72, dots: 4 },
      { rx: 0.27, ry: 0.14, tilt: -0.68, speed: 0.95, dots: 3 },
      { rx: 0.45, ry: 0.29, tilt: 0.14, speed: 0.38, dots: 5 },
    ];

    let t = 0;
    let smoothStep = activeStep;

    const draw = () => {
      t += 0.008;
      smoothStep += (stepRef.current - smoothStep) * 0.06;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2 + mouse.x * 16;
      const cy = height / 2 + mouse.y * 12;
      const scale = Math.min(width, height);

      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 0.46);
      glow.addColorStop(0, "rgba(196, 165, 116, 0.34)");
      glow.addColorStop(0.4, "rgba(139, 94, 60, 0.14)");
      glow.addColorStop(1, "rgba(26, 19, 16, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.strokeStyle = "rgba(247, 244, 240, 0.06)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(cx - scale * 0.46, cy);
      ctx.lineTo(cx + scale * 0.46, cy);
      ctx.moveTo(cx, cy - scale * 0.42);
      ctx.lineTo(cx, cy + scale * 0.42);
      ctx.stroke();
      ctx.restore();

      rings.forEach((ring, idx) => {
        const isFocused = idx === stepRef.current;
        const rx = scale * ring.rx;
        const ry = scale * ring.ry;
        const angle = ring.tilt + smoothStep * 0.18 + mouse.x * 0.08 * (idx % 2 === 0 ? 1 : -1);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isFocused
          ? "rgba(196, 165, 116, 0.65)"
          : "rgba(196, 165, 116, 0.18)";
        ctx.lineWidth = isFocused ? 1.4 : 0.9;
        ctx.stroke();

        for (let d = 0; d < ring.dots; d++) {
          const theta = t * ring.speed * (isFocused ? 1.5 : 1) + (d * Math.PI * 2) / ring.dots;
          const px = Math.cos(theta) * rx;
          const py = Math.sin(theta) * ry;

          const pGlow = ctx.createRadialGradient(px, py, 0.5, px, py, isFocused ? 12 : 7);
          pGlow.addColorStop(
            0,
            isFocused ? "rgba(247, 244, 240, 0.95)" : "rgba(196, 165, 116, 0.8)",
          );
          pGlow.addColorStop(0.5, "rgba(196, 165, 116, 0.35)");
          pGlow.addColorStop(1, "rgba(196, 165, 116, 0)");
          ctx.fillStyle = pGlow;
          ctx.beginPath();
          ctx.arc(px, py, isFocused ? 12 : 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isFocused ? "#f7f4f0" : "#c4a574";
          ctx.beginPath();
          ctx.arc(px, py, isFocused ? 2.6 : 1.7, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(26, 19, 16, 0.92)";
      ctx.fill();
      ctx.strokeStyle = "rgba(196, 165, 116, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = "#c4a574";
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`0${stepRef.current + 1}`, cx, cy);

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Visualización orbital del proceso de trabajo"
      className="h-full w-full"
    />
  );
}
