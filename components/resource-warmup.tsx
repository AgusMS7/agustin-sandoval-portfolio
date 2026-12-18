"use client";

import { useEffect } from "react";
import { projects } from "@/content/site";

/**
 * Warm-up invisible de imágenes de paneles.
 *
 * Las imágenes de los proyectos son background-image: el navegador las
 * descubre tarde (recién al acercarse al viewport) y el decode se paga en
 * la primera pasada de scroll — se siente como trabada solo de ida.
 * Precargarlas con baja prioridad al entrar en idle y decodificarlas con
 * `decode()` mueve ese costo al arranque, sin bloquear nada.
 */
export function ResourceWarmup() {
  useEffect(() => {
    let cancelled = false;

    const warm = () => {
      if (cancelled) return;
      projects.slice(0, 4).forEach((project) => {
        if (!project.image) return;
        const img = new Image();
        img.decoding = "async";
        img.src = project.image;
        img.decode().catch(() => {
          /* si falla, el background lo reintenta al hacerse visible */
        });
      });
    };

    const ric = (
      window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: { timeout: number },
        ) => number;
      }
    ).requestIdleCallback;
    let timer = 0;
    if (ric) {
      ric.call(window, warm, { timeout: 4000 });
    } else {
      timer = window.setTimeout(warm, 1200);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
