"use client";

import { useEffect, useRef, type ReactNode } from "react";

type InteractiveGridPatternProps = {
  children?: ReactNode;
  className?: string;
  activity?: number;
  color?: string;
  fade?: "none" | "bottom" | "radial" | string;
  fillColor?: string;
  intensity?: number;
  lineWidth?: number;
  opacity?: number;
  radius?: number;
  ripple?: number;
  seed?: number;
  size?: number;
  spotlight?: number;
  trail?: number;
};

function mulberry32(seed: number) {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function InteractiveGridPattern({
  children,
  className,
  activity = 0,
  color = "#FFFFFF",
  fade = "none",
  fillColor = "#FFFFFF",
  intensity = 1,
  lineWidth = 1,
  opacity = 0.5,
  radius = 120,
  ripple = 0,
  seed = 1,
  size = 32,
  spotlight = 0.5,
  trail = 0.4,
}: InteractiveGridPatternProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const random = mulberry32(seed);

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let energy = new Float32Array(0);
    let frame = 0;
    let last = performance.now();
    let lastActivity = 0;
    let ripples: { x: number; y: number; t: number }[] = [];

    const pointer = { x: -9999, y: -9999, active: false };

    const fadeAt = (x: number, y: number) => {
      if (fade === "bottom") {
        return 1 - Math.pow(Math.min(Math.max(y / Math.max(height, 1), 0), 1), 1.6);
      }
      if (fade === "radial") {
        const dx = (x - width / 2) / Math.max(width / 2, 1);
        const dy = (y - height / 2) / Math.max(height / 2, 1);
        const distance = Math.min(Math.sqrt(dx * dx + dy * dy), 1);
        return 1 - Math.pow(distance, 1.5);
      }
      return 1;
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / size) + 1;
      rows = Math.ceil(height / size) + 1;
      energy = new Float32Array(cols * rows);
    };

    const draw = (now: number, delta: number) => {
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;

      for (let y = 0; y < height; y += size) {
        const py = Math.floor(y) + 0.5;
        ctx.globalAlpha = opacity * 0.16 * fadeAt(width / 2, y + size / 2);
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
        ctx.stroke();
      }

      for (let x = 0; x <= width; x += size) {
        const px = Math.floor(x) + 0.5;
        for (let y = 0; y < height; y += size) {
          ctx.globalAlpha = opacity * 0.16 * fadeAt(x, y + size / 2);
          ctx.beginPath();
          ctx.moveTo(px, y);
          ctx.lineTo(px, Math.min(y + size, height));
          ctx.stroke();
        }
      }

      if (!reduced && activity > 0 && now - lastActivity > 140 / activity) {
        lastActivity = now;
        const c = Math.floor(random() * cols);
        const r = Math.floor(random() * rows);
        energy[r * cols + c] = Math.max(energy[r * cols + c], 0.35 * intensity);
      }

      const decay = reduced ? 0 : Math.pow(0.97 - trail * 0.06, delta * 60);
      const ringLimit = Math.max(width, height) * 0.55;

      ctx.fillStyle = fillColor;

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = r * cols + c;
          const cx = c * size + size / 2;
          const cy = r * size + size / 2;
          let value = energy[i];

          if (pointer.active) {
            const distance = Math.hypot(cx - pointer.x, cy - pointer.y);
            if (distance < radius) {
              value = Math.max(value, (1 - distance / radius) * spotlight);
            }
          }

          for (const ring of ripples) {
            const radiusNow = ring.t * ringLimit;
            const distance = Math.hypot(cx - ring.x, cy - ring.y);
            const band = size * 1.5;
            const difference = Math.abs(distance - radiusNow);
            if (difference < band) {
              value = Math.max(value, ripple * 2.5 * (1 - difference / band));
            }
          }

          energy[i] = value * decay;

          const alpha = Math.min(value, 1) * intensity * opacity * fadeAt(cx, cy);
          if (alpha < 0.004) continue;

          ctx.globalAlpha = alpha;
          ctx.fillRect(
            c * size,
            r * size,
            Math.max(size - 1, 1),
            Math.max(size - 1, 1),
          );
        }
      }

      ctx.globalAlpha = 1;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        pointer.active = false;
        return;
      }
      const rect = host.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      pointer.x = x;
      pointer.y = y;
      pointer.active = x >= 0 && x <= width && y >= 0 && y <= height;
    };

    const onDown = (event: PointerEvent) => {
      if (reduced || ripple <= 0 || event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || x > width || y < 0 || y > height) return;
      ripples.push({ x, y, t: 0 });
    };

    const render = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      ripples = ripples.filter((item) => {
        item.t += delta * 0.45;
        return item.t < 1;
      });
      draw(now, delta);
      frame = requestAnimationFrame(render);
    };

    resize();

    const observer = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0, 0);
    });
    observer.observe(host);

    if (reduced) {
      draw(0, 0);
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      frame = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [
    activity,
    color,
    fade,
    fillColor,
    intensity,
    lineWidth,
    opacity,
    radius,
    ripple,
    seed,
    size,
    spotlight,
    trail,
  ]);

  return (
    <div
      ref={hostRef}
      className={["interactive-grid-pattern", className].filter(Boolean).join(" ")}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 block h-full w-full"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
