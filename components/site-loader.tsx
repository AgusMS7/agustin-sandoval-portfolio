"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/site";
import { LogoAnim } from "@/components/logo-anim";
import {
  LOGO_CYCLE_MS,
  REDUCED_MOTION_QUERY,
} from "@/components/motion-config";

/**
 * Pantalla de carga inicial, todos los tamaños: fondo oscuro y logo
 * animado centrado mientras calienta fuentes e imágenes de paneles.
 * El logo se forma una sola vez y queda formado (no se despinta): cuando
 * la página termina de cargar y el logo está completo, se expande y se
 * desvanece mientras la pantalla se funde en fade hacia la página;
 * recién al completar el fade marca `app-ready` en el body (libera las
 * animaciones de entrada del hero, que antes no corren) y desbloquea el
 * scroll. Tope duro de 8s. Se salta
 * en visitas siguientes de la misma sesión; la vuelta de un caso usa la
 * cortina con logo negro. Con reduced-motion: logo estático, abre al
 * cargar sin expansión.
 */
const HARD_TIMEOUT_MS = 8000;
/** Fade de la pantalla completa hacia la página; el logo sale en 0,55s (CSS). */
const EXIT_MS = 800;
const REDUCED_MIN_MS = 400;
/** Punto de logo completamente formado: el barrido del relleno termina al 58%. */
const FORMED_MS = Math.round(LOGO_CYCLE_MS * 0.58);
const SEEN_KEY = "as-site-loader-seen";

export function SiteLoader() {
  const [gone, setGone] = useState(false);
  const [exiting, setExiting] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const intervals: number[] = [];
    const root = document.documentElement;
    const prevRootOverflow = root.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    // Vuelta de un caso con navegación de documento: la cortina de salida
    // recreada en la home ya cubre la pantalla (su efecto corre antes que
    // este, hijo antes que padre); no sumar el loader inicial. El marcador
    // DOM se lee fuera del try: con el storage bloqueado, el getItem lanza
    // y el marcador es el único respaldo contra el apilamiento.
    const exitCurtain = document.querySelector(
      '[data-case-curtain="exit-home"]',
    );
    let seen = false;
    try {
      seen = Boolean(window.sessionStorage.getItem(SEEN_KEY));
    } catch {
      /* storage bloqueado: sin marca de sesión, se muestra la pantalla */
    }
    if (seen || exitCurtain) {
      document.body.classList.add("app-ready");
      // Un frame para no actualizar estado en el cuerpo del efecto.
      const frame = requestAnimationFrame(() => setGone(true));
      return () => cancelAnimationFrame(frame);
    }

    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;

    const clearTimers = () => {
      timers.forEach((t) => window.clearTimeout(t));
      intervals.forEach((t) => window.clearInterval(t));
    };
    const restoreScroll = () => {
      root.style.overflow = prevRootOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
    const markSeen = () => {
      try {
        window.sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* sin storage: se repite en la próxima visita, sin romper nada */
      }
    };
    const finishInstant = () => {
      if (cancelled) return;
      clearTimers();
      document.body.classList.add("app-ready");
      restoreScroll();
      markSeen();
      setGone(true);
    };

    const warmImages = Promise.all(
      projects.slice(0, 4).map((project) => {
        if (!project.image) return Promise.resolve();
        const img = new Image();
        img.decoding = "async";
        img.src = project.image;
        return img.decode().catch(() => undefined);
      }),
    );
    const ready = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      warmImages,
    ]);

    if (reduced) {
      const min = new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, REDUCED_MIN_MS));
      });
      const hard = new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, HARD_TIMEOUT_MS));
      });
      Promise.race([Promise.all([ready, min]), hard]).then(finishInstant);
    } else {
      let loadDone = false;
      let exitStarted = false;
      const mountStart = performance.now();

      // Tiempo real de la animación del logo (arranca en el primer paint,
      // antes de hidratar): a los FORMED_MS el logo está completo.
      const animationElapsed = () => {
        const path =
          loaderRef.current?.querySelector<SVGPathElement>(".as-stroke path");
        const anim = path
          ?.getAnimations()
          .find(
            (a) =>
              (a as CSSAnimation).animationName === "as-draw-stroke-in",
          );
        const ct = anim?.currentTime;
        return typeof ct === "number" ? ct : performance.now() - mountStart;
      };

      let animEndHandler: ((event: AnimationEvent) => void) | null = null;

      const finishExit = () => {
        if (cancelled) return;
        clearTimers();
        if (animEndHandler) {
          loaderRef.current?.removeEventListener(
            "animationend",
            animEndHandler,
          );
        }
        document.body.classList.add("app-ready");
        restoreScroll();
        setGone(true);
      };

      const beginExit = () => {
        if (cancelled || exitStarted) return;
        exitStarted = true;
        clearTimers();
        markSeen();
        setExiting(true);
        // El fin lo marca el fade real (no un timer): si el hilo viene
        // cargado, la animación puede arrancar tarde y el fade se
        // completa igual antes de liberar el hero. Fallback a los 1,6s.
        animEndHandler = (event) => {
          if (event.animationName === "site-loader-out") finishExit();
        };
        loaderRef.current?.addEventListener("animationend", animEndHandler);
        timers.push(window.setTimeout(finishExit, EXIT_MS + 800));
      };

      intervals.push(
        window.setInterval(() => {
          if (loadDone && animationElapsed() >= FORMED_MS) beginExit();
        }, 100),
      );
      ready.then(() => {
        loadDone = true;
      });
      timers.push(window.setTimeout(beginExit, HARD_TIMEOUT_MS));
    }

    return () => {
      cancelled = true;
      clearTimers();
      restoreScroll();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={loaderRef}
      className={`site-loader${exiting ? " is-exiting" : ""}`}
      aria-hidden="true"
    >
      <LogoAnim variant="cyan" className="site-loader-logo" />
    </div>
  );
}
