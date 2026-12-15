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
      const text = title.querySelector<HTMLElement>("[data-stroke-text]");
      const parent = icon.offsetParent as HTMLElement | null;
      if (!text || !parent) return;
      const textRect = text.getBoundingClientRect();
      const parentRect = parent.getBoundingClientRect();
      const iconHeight = icon.offsetHeight || 72;
      const iconWidth = icon.offsetWidth || 72;
      // Centrado a la altura del bloque de texto (entre las dos líneas),
      // pero a la derecha, no en el medio horizontal.
      const textCenter = textRect.top + textRect.height / 2;
      const desiredLeft = textRect.right - parentRect.left + ICON_GAP;
      // Si no entra a la derecha del texto, no se muestra: acercarlo lo
      // superpondría al H2 (y en mobile ensanchaba el documento).
      const fits = desiredLeft + iconWidth <= parentRect.width;
      icon.style.display = fits ? "" : "none";
      if (!fits) return;
      icon.style.left = `${desiredLeft}px`;
      icon.style.top = `${textCenter - iconHeight / 2 - parentRect.top}px`;
    };

    place();
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(place);
    observer?.observe(title);
    window.addEventListener("resize", place);
    // El texto cambia de ancho con el scroll y con las fuentes: se reubica
    // cuando el scroll se asienta (no por frame) y al terminar de cargar.
    window.addEventListener("scrollend", place);
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) place();
    });
    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scrollend", place);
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
