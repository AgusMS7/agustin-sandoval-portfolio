"use client";

/**
 * Crosshair de plano a pantalla completa (DESIGN.md §5).
 *
 * Port prolijo del efecto React Bits probado en borrador, adaptado al
 * sistema Q: esquema `mixto` por defecto (ver crosshair-config.ts),
 * pulse cuadrado (radio 0), dot con respaldo `--paper` para
 * leerse sobre botones sólidos; sobre campos de texto el dot morpha
 * a una barra de inserción sin lag, y sobre campos no-texto el
 * crosshair se retira y manda el cursor nativo.
 *
 * Solo se activa con puntero fino (mouse/trackpad). Con
 * `prefers-reduced-motion` no hay inercia ni pulse. El canvas es
 * decorativo: `aria-hidden`, `pointer-events: none`, sin foco.
 */

import { useEffect, useRef } from "react";
import {
  CROSSHAIR_SCHEMES,
  DEFAULT_CROSSHAIR_CONFIG,
  type CrosshairConfig,
} from "./crosshair-config";
import { REDUCED_MOTION_QUERY } from "./motion-config";

const HIDDEN_CLASS = "crosshair-cursor-hidden";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const NATIVE_ZONE_SELECTOR =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
/** Inputs donde manda la barra de inserción (el resto: cursor nativo). */
const TEXT_INPUT_TYPES = new Set([
  "text",
  "email",
  "search",
  "url",
  "tel",
  "password",
  "number",
]);

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function resolveConfig(
  config?: Partial<CrosshairConfig>,
): CrosshairConfig {
  const resolved = { ...DEFAULT_CROSSHAIR_CONFIG, ...config };
  return {
    ...resolved,
    thickness: clamp(resolved.thickness, 0.5, 8),
    opacity: clamp(resolved.opacity, 0, 1),
    gap: Math.max(0, resolved.gap),
    smoothing: clamp(resolved.smoothing, 0, 1),
    textCursor: {
      height: clamp(resolved.textCursor.height, 3, 64),
      capWidth: clamp(resolved.textCursor.capWidth, 1, 64),
      stemWidth: clamp(resolved.textCursor.stemWidth, 0.5, 8),
      fadeSeconds: clamp(resolved.textCursor.fadeSeconds, 0.01, 2),
    },
  };
}

export function CrosshairCursor({
  config,
}: {
  config?: Partial<CrosshairConfig>;
}) {
  const resolved = resolveConfig(config);
  const configRef = useRef<CrosshairConfig>(resolved);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Los cambios de prop se leen dentro del loop sin reatar listeners.
  useEffect(() => {
    configRef.current = resolved;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const finePointer =
      window.matchMedia?.(FINE_POINTER_QUERY).matches ?? false;
    if (!finePointer) return;

    const reduced =
      window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;
    const paperToken =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--paper")
        .trim() || "#0b0c0e";

    const state = {
      x: 0,
      y: 0,
      clientX: 0,
      clientY: 0,
      inside: false,
      seen: false,
      contextLost: false,
      nativeZone: false,
      textZone: false,
      presence: 0,
      textPresence: 0,
      target: null as Element | null,
      lock: { x: 0, y: 0, w: 20, h: 20, alpha: 0 },
      pulses: [] as { x: number; y: number; age: number }[],
    };
    const size = { w: 1, h: 1, dpr: 1 };
    let raf = 0;
    let last = 0;

    // Ya resuelta y clamped en `resolveConfig`: el loop solo lee el ref.
    const settings = (): CrosshairConfig => configRef.current;
    const rgba = (rgb: string, alpha: number) =>
      `rgba(${rgb},${clamp(alpha, 0, 1)})`;

    function resize() {
      // El backing store tiene que igualar el tamaño CSS real del canvas
      // (getBoundingClientRect), no `window.innerWidth`: este último
      // incluye la scrollbar clásica (~15px en Windows) y el dibujo
      // entero quedaba escalado hacia la izquierda (lock corrido).
      const rect = canvas!.getBoundingClientRect();
      size.dpr = Math.min(window.devicePixelRatio || 1, 2);
      size.w = Math.max(1, rect.width);
      size.h = Math.max(1, rect.height);
      canvas!.width = Math.max(1, Math.round(size.w * size.dpr));
      canvas!.height = Math.max(1, Math.round(size.h * size.dpr));
    }

    function crisp(value: number, width: number): number {
      const device = Math.round(width * size.dpr);
      return (
        Math.round(value * size.dpr) + (device % 2 ? 0.5 : 0)
      ) / size.dpr;
    }

    function setCursorHidden() {
      const s = settings();
      // Oculto en modo crosshair y en modo texto (barra de inserción).
      // Visible en campos no-texto (select/checkbox/radio): ahí el
      // crosshair se retira y manda el nativo.
      const hidden =
        s.hideCursor &&
        state.inside &&
        !state.contextLost &&
        (!state.nativeZone || state.textZone);
      document.documentElement.classList.toggle(HIDDEN_CLASS, hidden);
    }

    function segment(
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      horizontal: boolean,
    ) {
      const length = horizontal ? x2 - x1 : y2 - y1;
      if (length <= 0) return;
      const s = settings();
      const gradient = horizontal
        ? ctx!.createLinearGradient(0, 0, size.w, 0)
        : ctx!.createLinearGradient(0, 0, 0, size.h);
      const at = clamp(
        horizontal ? state.x / size.w : state.y / size.h,
        0.001,
        0.999,
      );
      gradient.addColorStop(
        0,
        rgba(s.scheme.line, s.scheme.lineEdgeAlpha),
      );
      gradient.addColorStop(at, rgba(s.scheme.line, s.scheme.lineMidAlpha));
      gradient.addColorStop(
        1,
        rgba(s.scheme.line, s.scheme.lineEdgeAlpha),
      );
      ctx!.strokeStyle = gradient;
      ctx!.beginPath();
      ctx!.moveTo(x1, y1);
      ctx!.lineTo(x2, y2);
      ctx!.stroke();
    }

    function brackets(x: number, y: number, w: number, h: number, alpha: number) {
      const s = settings();
      const arm = Math.min(14, w / 3, h / 3);
      ctx!.strokeStyle = rgba(s.scheme.bracket, alpha);
      ctx!.lineWidth = 1;
      ctx!.lineCap = "square";
      ctx!.setLineDash([]);
      ctx!.beginPath();
      ctx!.moveTo(x, y + arm);
      ctx!.lineTo(x, y);
      ctx!.lineTo(x + arm, y);
      ctx!.moveTo(x + w - arm, y);
      ctx!.lineTo(x + w, y);
      ctx!.lineTo(x + w, y + arm);
      ctx!.moveTo(x + w, y + h - arm);
      ctx!.lineTo(x + w, y + h);
      ctx!.lineTo(x + w - arm, y + h);
      ctx!.moveTo(x + arm, y + h);
      ctx!.lineTo(x, y + h);
      ctx!.lineTo(x, y + h - arm);
      ctx!.stroke();
    }

    /**
     * Barra de inserción sobre campos de texto: morpha desde el dot
     * (3px) hasta la barra completa. La posición es la del puntero
     * sin suavizar (`clientX/Y` redondeados): sobre texto no se
     * admite lag de aiming. El respaldo `--paper` separa la barra
     * de texto rescatado en accent o de glifos claros.
     */
    function drawTextCursor() {
      const s = settings();
      if (!s.hideCursor || state.textPresence <= 0.001) return;
      const raw = clamp(state.textPresence, 0, 1);
      const t = raw * raw * (3 - 2 * raw);
      const tc = s.textCursor;
      const height = 3 + (tc.height - 3) * t;
      const capWidth = 3 + (tc.capWidth - 3) * t;
      const stemWidth = Math.max(1, 3 + (tc.stemWidth - 3) * t);
      const cx = Math.round(state.clientX);
      const cy = Math.round(state.clientY);

      ctx!.globalAlpha = state.textPresence * s.opacity;
      ctx!.fillStyle = paperToken;
      ctx!.fillRect(
        cx - (capWidth + 2) / 2,
        cy - (height + 2) / 2,
        capWidth + 2,
        height + 2,
      );
      ctx!.fillStyle = rgba(s.scheme.text, 1);
      ctx!.fillRect(cx - stemWidth / 2, cy - height / 2, stemWidth, height);
      ctx!.fillRect(cx - capWidth / 2, cy - height / 2, capWidth, stemWidth);
      ctx!.fillRect(
        cx - capWidth / 2,
        cy + height / 2 - stemWidth,
        capWidth,
        stemWidth,
      );
      ctx!.globalAlpha = 1;
    }

    function draw() {
      const s = settings();
      ctx!.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
      ctx!.clearRect(0, 0, size.w, size.h);
      const lock = state.lock;

      if (state.presence > 0.001) {
        ctx!.globalAlpha =
          state.presence * s.opacity * (1 - 0.6 * lock.alpha);
        ctx!.lineWidth = s.thickness;
        ctx!.lineCap = s.lineStyle === "dotted" ? "round" : "butt";
        if (s.lineStyle === "dashed") {
          ctx!.setLineDash([s.thickness * 6, s.thickness * 5]);
        } else if (s.lineStyle === "dotted") {
          ctx!.setLineDash([0, s.thickness * 4]);
        } else {
          ctx!.setLineDash([]);
        }
        const x = crisp(state.x, s.thickness);
        const y = crisp(state.y, s.thickness);
        segment(0, y, x - s.gap, y, true);
        segment(x + s.gap, y, size.w, y, true);
        segment(x, 0, x, y - s.gap, false);
        segment(x, y + s.gap, x, size.h, false);

        // Dot cuadrado con respaldo --paper: se lee sobre fondo oscuro
        // (--accent/--ink) y sobre botones sólidos (contorno papel).
        // Se apaga a medida que el dot morpha a barra de texto.
        const dotAlpha =
          state.presence * s.opacity * (1 - state.textPresence);
        if (dotAlpha > 0.001) {
          ctx!.globalAlpha = dotAlpha;
          ctx!.fillStyle = paperToken;
          ctx!.fillRect(state.x - 2.5, state.y - 2.5, 5, 5);
          ctx!.fillStyle = rgba(s.scheme.dot, 1);
          ctx!.fillRect(state.x - 1.5, state.y - 1.5, 3, 3);
          ctx!.globalAlpha =
            state.presence * s.opacity * (1 - 0.6 * lock.alpha);
        }
      }

      drawTextCursor();

      if (lock.alpha > 0.001) {
        ctx!.globalAlpha = lock.alpha * s.opacity;
        brackets(lock.x, lock.y, lock.w, lock.h, 1);
      }

      // Pulse cuadrado (Q): el original dibuja un círculo.
      for (const pulse of state.pulses) {
        const t = pulse.age / 0.55;
        const eased = 1 - (1 - t) ** 3;
        const half = 3 + 30 * eased;
        ctx!.globalAlpha = (1 - t) ** 2 * s.opacity;
        ctx!.strokeStyle = rgba(s.scheme.pulse, 1);
        ctx!.lineWidth = Math.max(1, s.thickness);
        ctx!.strokeRect(
          pulse.x - half,
          pulse.y - half,
          half * 2,
          half * 2,
        );
      }
      ctx!.globalAlpha = 1;
    }

    function tick(now: number) {
      raf = 0;
      const s = settings();
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const follow =
        reduced || s.smoothing === 0
          ? 1
          : 1 - Math.exp(-dt / (0.008 + s.smoothing * 0.16));
      state.x += (state.clientX - state.x) * follow;
      state.y += (state.clientY - state.y) * follow;

      const wanted = state.inside && !state.nativeZone ? 1 : 0;
      const presenceRate = reduced
        ? 1
        : 1 - Math.exp(-dt / (wanted ? 0.12 : 0.25));
      state.presence += (wanted - state.presence) * presenceRate;
      if (Math.abs(wanted - state.presence) < 0.002) {
        state.presence = wanted;
      }

      const textWanted =
        s.hideCursor && state.inside && state.textZone ? 1 : 0;
      const textRate = reduced
        ? 1
        : 1 -
          Math.exp(-dt / Math.max(s.textCursor.fadeSeconds, 0.001));
      state.textPresence += (textWanted - state.textPresence) * textRate;
      if (Math.abs(textWanted - state.textPresence) < 0.002) {
        state.textPresence = textWanted;
      }
      setCursorHidden();

      const lock = state.lock;
      const locked =
        s.targetEffect === "lock" && wanted === 1 ? state.target : null;
      const goal = locked
        ? (() => {
            const box = locked.getBoundingClientRect();
            return {
              x: box.left - 6,
              y: box.top - 6,
              w: box.width + 12,
              h: box.height + 12,
            };
          })()
        : { x: state.x - 10, y: state.y - 10, w: 20, h: 20 };
      const snap = reduced ? 1 : 1 - Math.exp(-dt / 0.085);
      lock.x += (goal.x - lock.x) * snap;
      lock.y += (goal.y - lock.y) * snap;
      lock.w += (goal.w - lock.w) * snap;
      lock.h += (goal.h - lock.h) * snap;
      const shown = locked ? 1 : 0;
      const lockRate = reduced
        ? 1
        : 1 - Math.exp(-dt / (shown ? 0.08 : 0.14));
      lock.alpha += (shown - lock.alpha) * lockRate;
      if (Math.abs(shown - lock.alpha) < 0.002) lock.alpha = shown;

      state.pulses = state.pulses.filter((pulse) => (pulse.age += dt) < 0.55);
      try {
        draw();
      } catch {
        // Sin dibujo no hay crosshair: vuelve el cursor nativo.
        document.documentElement.classList.remove(HIDDEN_CLASS);
        return;
      }

      // Sin esto el loop se cortaba con el lock todavía viajando hacia la
      // caja del elemento y el bracket quedaba corrido (bug visto en QA).
      const lockSettled =
        !locked ||
        (Math.abs(goal.x - lock.x) < 0.05 &&
          Math.abs(goal.y - lock.y) < 0.05 &&
          Math.abs(goal.w - lock.w) < 0.05 &&
          Math.abs(goal.h - lock.h) < 0.05);
      const settling =
        Math.abs(state.clientX - state.x) > 0.05 ||
        Math.abs(state.clientY - state.y) > 0.05 ||
        state.presence !== wanted ||
        state.textPresence !== textWanted ||
        lock.alpha !== shown ||
        !lockSettled ||
        state.pulses.length > 0;
      if (settling) raf = requestAnimationFrame(tick);
    }

    function wake() {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }

    function isNativeZone(el: EventTarget | null): boolean {
      return (
        el instanceof Element &&
        el.closest(NATIVE_ZONE_SELECTOR) !== null
      );
    }

    function isTextZone(el: EventTarget | null): boolean {
      if (!(el instanceof Element)) return false;
      const field = el.closest(
        'input, textarea, [contenteditable]:not([contenteditable="false"])',
      );
      if (!field) return false;
      if (field.tagName === "TEXTAREA") return true;
      if (field.tagName === "INPUT") {
        return TEXT_INPUT_TYPES.has(
          (field as HTMLInputElement).type.toLowerCase(),
        );
      }
      return true; // contenteditable
    }

    function pick(el: EventTarget | null): Element | null {
      const s = settings();
      if (s.targetEffect === "none" || !(el instanceof Element)) return null;
      if (isNativeZone(el)) return null;
      let found: Element | null = null;
      try {
        found = el.closest(s.targetSelector);
      } catch {
        found = null;
      }
      return found;
    }

    function retarget(el: EventTarget | null) {
      state.nativeZone = isNativeZone(el);
      state.textZone = isTextZone(el);
      const next = pick(el);
      if (next !== state.target) state.target = next;
    }

    function enter() {
      if (!state.seen) {
        state.seen = true;
        state.x = state.clientX;
        state.y = state.clientY;
        state.lock.x = state.x - 10;
        state.lock.y = state.y - 10;
        state.lock.w = 20;
        state.lock.h = 20;
      }
      state.inside = true;
    }

    function leave() {
      state.inside = false;
      state.nativeZone = false;
      state.textZone = false;
      state.target = null;
      document.documentElement.classList.remove(HIDDEN_CLASS);
      wake();
    }

    function onMove(event: PointerEvent) {
      state.clientX = event.clientX;
      state.clientY = event.clientY;
      if (event.pointerType === "touch" && event.buttons === 0) return;
      enter();
      retarget(event.target);
      setCursorHidden();
      wake();
    }

    function onDown(event: PointerEvent) {
      onMove(event);
      const s = settings();
      if (!s.clickPulse || reduced) return;
      state.pulses.push({
        x: event.clientX,
        y: event.clientY,
        age: 0,
      });
      wake();
    }

    function onUp(event: PointerEvent) {
      if (event.pointerType !== "mouse") leave();
    }

    function onWindowOut(event: MouseEvent) {
      if (!event.relatedTarget) leave();
    }

    function onScroll() {
      if (!state.inside) return;
      retarget(document.elementFromPoint(state.clientX, state.clientY));
      wake();
    }

    function onResize() {
      resize();
      wake();
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, {
      capture: true,
      passive: true,
    });
    document.addEventListener("pointerout", onWindowOut);
    // Si el contexto del canvas se pierde, el dibujo deja de existir:
    // el cursor nativo vuelve hasta que el contexto se restaure.
    const onContextLost = (event: Event) => {
      event.preventDefault();
      state.contextLost = true;
      document.documentElement.classList.remove(HIDDEN_CLASS);
    };
    const onContextRestored = () => {
      state.contextLost = false;
    };
    canvas.addEventListener("contextlost", onContextLost);
    canvas.addEventListener("contextrestored", onContextRestored);
    // Cubre cambios de tamaño que no disparan `window.resize`
    // (aparición/desaparición de la scrollbar clásica).
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(canvas);
    resize();

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, { capture: true });
      document.removeEventListener("pointerout", onWindowOut);
      canvas.removeEventListener("contextlost", onContextLost);
      canvas.removeEventListener("contextrestored", onContextRestored);
      document.documentElement.classList.remove(HIDDEN_CLASS);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="crosshair-canvas"
      aria-hidden="true"
      style={{ mixBlendMode: resolved.scheme.blendMode }}
    />
  );
}

// Re-export cómodo: el layout solo necesita el esquema vigente.
export { CROSSHAIR_SCHEMES };
