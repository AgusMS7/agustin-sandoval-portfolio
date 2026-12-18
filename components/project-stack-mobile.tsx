"use client";

import { useEffect } from "react";

/**
 * Ruta A / Bloque 2 — Scroll Stack mobile para los paneles de proyecto.
 *
 * Adaptación al sistema Q de la matemática de React Bits "Scroll Stack"
 * (slots sticky + profundidad por cobertura → escala/dim), sin su
 * scroller propio ni Lenis: el scroll es el nativo de la página y el
 * trabajo ocurre solo en ≤720px. En desktop no hace nada (el pin de
 * HeroScroll sigue siendo dueño de los paneles).
 *
 * - Escala/oscurecimiento por profundidad: solo sin reduced-motion.
 * - Único snap vigente: el de proyectos. Activo solo dentro del tramo del
 *   stack (desde 80px antes del primer dockeo hasta el último); hero,
 *   intro y Experiencia scrollean libres, sin asentamientos.
 * - `inert` en las cards enterradas: solo la card de arriba es focuseable.
 *   En desktop este componente no toca nada (nunca limpia atributos que
 *   no aplicó: GSAP maneja su propio inert ahí).
 */
const ITEM_SCALE = 0.05;
const BASE_SCALE = 0.8;
const DIM_AMOUNT = 0.2;
const MOBILE_QUERY = "(max-width: 720px)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

export function ProjectStackMobile() {
  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY);
    const reduced = window.matchMedia(REDUCED_QUERY);
    let frame = 0;
    let applied = false;
    let topIndex = -1;
    // Cachés de performance: medidas por resize y escrituras solo si el
    // valor cambió (sin esto, cada frame de scroll fuerza layout+repaint).
    let measureCache: {
      stickTops: number[];
      heights: number[];
      gap: number;
      w: number;
      h: number;
    } | null = null;
    const writeCache = new Map<number, string>();

    const panels = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>(".projects-track > .project-panel"),
      );

    // La card visual (wrapper interno) es la que se transforma; el slot
    // sticky nunca recibe transforms (en mobile eso rompe el pegado).
    const cardCache = new WeakMap<HTMLElement, HTMLElement>();
    const cardOf = (panel: HTMLElement) => {
      let card = cardCache.get(panel);
      if (!card) {
        card =
          panel.querySelector<HTMLElement>(".project-panel__card") ?? panel;
        cardCache.set(panel, card);
      }
      return card;
    };

    const clearApplied = () => {
      if (!applied) return;
      applied = false;
      topIndex = -1;
      measureCache = null;
      writeCache.clear();
      panels().forEach((panel) => {
        const card = cardOf(panel);
        card.style.transform = "";
        card.style.willChange = "";
        panel.style.setProperty("--scroll-stack-dim", "0");
        panel.removeAttribute("inert");
      });
    };

    const update = () => {
      frame = 0;
      if (!mobile.matches) {
        clearApplied();
        return;
      }
      const list = panels();
      if (!list.length) return;
      applied = true;

      // Corte temprano: lejos del track no hay nada que medir ni escribir.
      const track = list[0].parentElement;
      if (track) {
        const tr = track.getBoundingClientRect();
        if (tr.bottom < -100) {
          if (topIndex !== list.length - 1) {
            topIndex = list.length - 1;
            list.forEach((panel, i) => {
              panel.toggleAttribute("inert", i !== topIndex);
            });
          }
          return;
        }
        if (tr.top > window.innerHeight + 100) return;
      }

      if (
        !measureCache ||
        measureCache.w !== window.innerWidth ||
        measureCache.h !== window.innerHeight ||
        measureCache.stickTops.length !== list.length
      ) {
        measureCache = {
          stickTops: list.map(
            (panel) => parseFloat(getComputedStyle(panel).top) || 0,
          ),
          heights: list.map((panel) => panel.offsetHeight),
          gap: parseFloat(getComputedStyle(list[0]).marginBottom) || 24,
          w: window.innerWidth,
          h: window.innerHeight,
        };
      }
      const { stickTops, heights } = measureCache;
      const tops = list.map((panel) => panel.getBoundingClientRect().top);
      const offset = list.length > 1 ? stickTops[1] - stickTops[0] : 0;

      // Profundidad por cobertura, igual que en el componente original:
      // la card j tapa a las anteriores de a una a medida que llega.
      const depths = list.map(() => 0);
      for (let j = 1; j < list.length; j++) {
        const pinBefore = stickTops[j - 1];
        const start = pinBefore + heights[j - 1];
        const span = Math.max(1, start - pinBefore - offset);
        const cover = Math.min(1, Math.max(0, (start - tops[j]) / span));
        for (let i = 0; i < j; i++) depths[i] += cover;
      }

      const nextTop = list.reduce((found, _panel, i) => {
        return tops[i] <= stickTops[i] + 1 ? i : found;
      }, 0);
      if (nextTop !== topIndex) {
        topIndex = nextTop;
        list.forEach((panel, i) => {
          panel.toggleAttribute("inert", i !== nextTop);
        });
      }

      if (reduced.matches) {
        list.forEach((panel, i) => {
          if (writeCache.get(i) !== "reduced") {
            writeCache.set(i, "reduced");
            const card = cardOf(panel);
            card.style.transform = "";
            card.style.willChange = "";
            panel.style.setProperty("--scroll-stack-dim", "0");
          }
        });
        return;
      }

      list.forEach((panel, i) => {
        const depth = depths[i];
        const scale = Math.max(BASE_SCALE, 1 - depth * ITEM_SCALE);
        // Cuantizado a 2 decimales: menos escrituras distintas por frame.
        const transformValue =
          depth < 0.005 ? "" : `scale(${scale.toFixed(2)})`;
        const dim = 1 - Math.pow(1 - DIM_AMOUNT, depth);
        const key = `${transformValue}|${dim.toFixed(2)}`;
        if (writeCache.get(i) !== key) {
          writeCache.set(i, key);
          const card = cardOf(panel);
          card.style.transform = transformValue;
          // will-change solo mientras la card se está transformando:
          // permanente en 4 capas enormes agota la memoria GPU mobile.
          card.style.willChange = transformValue ? "transform" : "";
          panel.style.setProperty("--scroll-stack-dim", dim.toFixed(2));
        }
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Snap con zonas (la prop `snap` del original, sin su glide por rAF:
    // acá el asentamiento es un scrollTo nativo suave). Los puntos son las
    // posiciones de scroll donde cada card queda dockeada.
    let gliding = false;
    let pressed = false;
    let rest = 0;
    let goal = 0;
    let glideWatch = 0;

    const dockPoints = () => {
      const list = panels();
      const track = list[0]?.parentElement;
      if (!list.length || !track) return { points: [] as number[], reach: 0 };
      const stickTops = list.map(
        (panel) => parseFloat(getComputedStyle(panel).top) || 0,
      );
      const gap = parseFloat(getComputedStyle(list[0]).marginBottom) || 24;
      let flow = track.getBoundingClientRect().top + window.scrollY;
      const points = list.map((panel, i) => {
        const point = flow - stickTops[i];
        flow += panel.offsetHeight + gap;
        return point;
      });
      // Mitad del spacing + 1: sin zona muerta entre dockeos.
      const reach = Math.max(40, (list[0].offsetHeight + gap) / 2 + 1);
      return { points, reach };
    };

    const glideToPoint = (point: number) => {
      gliding = true;
      goal = point;
      window.scrollTo({ top: point, behavior: "smooth" });
      // Watchdog: si el usuario interrumpe el glide con su scroll, el
      // smooth se cancela pero la bandera quedaría pegada y el stack
      // dejaría de asentar. Se recupera sola y re-arma el asentamiento.
      window.clearTimeout(glideWatch);
      glideWatch = window.setTimeout(() => {
        gliding = false;
        settleSoon();
      }, 900);
    };

    const settle = () => {
      rest = 0;
      if (gliding || pressed || reduced.matches || !mobile.matches) return;
      const { points } = dockPoints();
      if (!points.length) return;
      const now = window.scrollY;
      // Único tramo con snap: el stack. Activo desde 80px antes del primer
      // dockeo hasta el último; todo lo demás (hero, intro, Experiencia)
      // scrollea libre, sin asentamientos.
      if (now < points[0] - 80 || now > points[points.length - 1]) return;
      // Confirmación de quietud: con momentum vivo el scrollY sigue
      // moviéndose y el glide pelearía contra la inercia al entrar
      // (en el celu se siente como un tirón en la primera card).
      window.setTimeout(() => {
        if (gliding || pressed || reduced.matches || !mobile.matches) return;
        if (Math.abs(window.scrollY - now) > 1) {
          settleSoon();
          return;
        }
        const next = dockPoints();
        const nearest = next.points.reduce((best, point) =>
          Math.abs(point - now) < Math.abs(best - now) ? point : best,
        );
        if (
          Math.abs(nearest - now) > 1 &&
          Math.abs(nearest - now) < next.reach
        ) {
          glideToPoint(nearest);
        }
      }, 90);
    };

    const settleSoon = () => {
      window.clearTimeout(rest);
      rest = window.setTimeout(settle, 140);
    };

    const onScroll = () => {
      schedule();
      if (gliding && Math.abs(window.scrollY - goal) < 2) gliding = false;
      if (!gliding) settleSoon();
    };

    const onPress = () => {
      pressed = true;
      gliding = false;
      window.clearTimeout(glideWatch);
      window.clearTimeout(rest);
    };

    const onRelease = () => {
      if (!pressed) return;
      pressed = false;
      settleSoon();
    };

    // Rueda del usuario durante un glide: se cancela al instante (el
    // asentamiento vuelve a armarse desde onScroll cuando el scroll para).
    const onWheel = () => {
      gliding = false;
      window.clearTimeout(glideWatch);
      window.clearTimeout(rest);
    };

    const onResize = () => {
      schedule();
      // Un cambio de alto (barra del navegador que aparece/desaparece,
      // rotación) puede despegar la card dockeada del tope: re-asentar
      // tras re-medir para que vuelva a su punto de dockeo.
      settleSoon();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onPress, { passive: true });
    window.addEventListener("pointerup", onRelease, { passive: true });
    window.addEventListener("pointercancel", onRelease, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", onResize);
    mobile.addEventListener("change", schedule);
    reduced.addEventListener("change", schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(rest);
      window.clearTimeout(glideWatch);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPress);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      mobile.removeEventListener("change", schedule);
      reduced.removeEventListener("change", schedule);
      clearApplied();
    };
  }, []);

  return null;
}
