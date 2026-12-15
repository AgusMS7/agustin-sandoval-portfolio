"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { StrokeText } from "@/components/ui/stroke-text";
import { WindowTerminalIcon } from "@/components/window-terminal-icon";
import { MOTION_QUERY } from "@/components/motion-config";

const FALLBACK_SIZE = 88;
const TRACKING_EM = -0.06;
const LINE_HEIGHT = 0.94;
const ICON_GAP = 24;

// ── Valores del formado / wipe ─────────────────────────────────────────────
// El timeline de StrokeText es: dibujo del outline → wipe del relleno →
// retiro del outline. Estos valores solo cambian el reparto interno.
const LINE = {
  // Peso relativo del dibujo del outline (más alto = el dibujo ocupa más
  // parte del progreso antes de que arranque el relleno).
  drawDuration: 4,
  // Espera entre el fin del dibujo y el comienzo del wipe.
  fillDelay: 0.15,
  // Cuánto tarda en retirarse el outline después del relleno.
  eraseDuration: 1.8,
  // Escalonado por carácter: afecta dibujo, wipe y retiro.
  stagger: 0.045,
} as const;

// `fillMode="wipe"` = el relleno se descubre con un rectángulo clip-path que
// crece desde `wipeFrom` ("left": izquierda → derecha). `fillColor` es el
// color final del texto; `lineFillColors`, el color por línea.

/**
 * Título de la preview de Contacto (escena 10). Un único objeto de texto de
 * dos líneas con colores por línea, más el ícono de terminal que queda a la
 * derecha y no se mueve cuando el texto se transforma.
 */
export function ContactPreviewTitle() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState(FALLBACK_SIZE);
  const [driven, setDriven] = useState(true);

  useEffect(() => {
    const query = window.matchMedia(MOTION_QUERY);
    const sync = () => setDriven(query.matches);
    sync();
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const node = titleRef.current;
    if (!node) return;

    const read = () => {
      const size = Number.parseFloat(getComputedStyle(node).fontSize);
      if (!Number.isFinite(size) || size <= 0) return;
      setFontSize((previous) =>
        Math.abs(previous - size) < 0.1 ? previous : size,
      );
    };

    read();
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(read);
    observer?.observe(node);
    window.addEventListener("resize", read);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", read);
    };
  }, []);

  // El ícono se ubica al costado derecho de la segunda línea y queda ahí:
  // no hereda el transform del texto, porque es hermano del H2.
  useLayoutEffect(() => {
    const title = titleRef.current;
    const icon = iconRef.current;
    if (!title || !icon) return;

    const place = () => {
      // Bloque contenedor del seed (su ancestro posicionado). No se usa
      // icon.offsetParent: con el seed oculto vale null y nunca volvería a
      // medirse.
      let parent: HTMLElement | null = icon.parentElement;
      while (
        parent &&
        parent !== document.body &&
        getComputedStyle(parent).position === "static"
      ) {
        parent = parent.parentElement;
      }
      if (!parent) return;
      // Medidas de layout (offset*), no del rect transformado: el dock del H2
      // mueve y escala el título con GSAP y el seed no debe seguirlo (saltaba
      // al terminar el snap).
      const titleParent = title.offsetParent as HTMLElement | null;
      const parentRect = parent.getBoundingClientRect();
      const titleParentRect = (titleParent ?? parent).getBoundingClientRect();
      const baseLeft =
        titleParentRect.left - parentRect.left + title.offsetLeft;
      const baseTop = titleParentRect.top - parentRect.top + title.offsetTop;
      const iconHeight = icon.offsetHeight || 72;
      const iconWidth = icon.offsetWidth || 72;
      // A la derecha del bloque de texto, centrado a su altura. Si no entra,
      // no se muestra: acercarlo lo superpondría al H2 (y ensanchaba el
      // documento en mobile).
      const desiredLeft = baseLeft + title.offsetWidth + ICON_GAP;
      const fits = desiredLeft + iconWidth <= parentRect.width;
      icon.style.display = fits ? "" : "none";
      if (!fits) return;
      icon.style.left = `${desiredLeft}px`;
      icon.style.top = `${baseTop + title.offsetHeight / 2 - iconHeight / 2}px`;
    };

    place();
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(place);
    observer?.observe(title);
    // El resize dispara el refresh del pin: se reubica cuando el layout ya se
    // asentó, no en medio del re-mapeo (quedaba oculto o corrido).
    let placeTimer: ReturnType<typeof setTimeout> | undefined;
    const schedulePlace = () => {
      clearTimeout(placeTimer);
      placeTimer = setTimeout(place, 400);
    };
    window.addEventListener("resize", schedulePlace);
    // Las fuentes cambian el alto/ancho natural del bloque: se reubica al
    // terminar de cargar (no por scroll: las medidas de layout no cambian).
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) place();
    });
    return () => {
      cancelled = true;
      clearTimeout(placeTimer);
      observer?.disconnect();
      window.removeEventListener("resize", schedulePlace);
    };
  }, [fontSize]);

  const sizing = { "--contact-preview-font": `${fontSize}px` } as CSSProperties;

  return (
    <>
      <h2
        className="contact-preview__title"
        ref={titleRef}
        style={sizing}
        data-preview-lead
      >
        <StrokeText
          ariaLabel="Contame qué tenés en mente."
          className="contact-preview__line"
          {...LINE}
          eraseStroke
          fillColor="var(--ink)"
          fillMode="wipe"
          fontSize={fontSize}
          fontWeight={600}
          letterSpacing={fontSize * TRACKING_EM}
          lineFillColors={["var(--ink)", "var(--accent)"]}
          lineHeight={fontSize * LINE_HEIGHT}
          progress={driven ? 0 : 1}
          strokeColor="var(--accent)"
          strokeWidth={1}
          text={"Contame qué tenés\nen mente."}
          wipeFrom="left"
        />
      </h2>
      <span ref={iconRef} className="contact-preview__seed-wrap">
        <WindowTerminalIcon
          className="contact-preview__seed"
          strokeWidth={1.25}
        />
      </span>
    </>
  );
}

export default ContactPreviewTitle;
