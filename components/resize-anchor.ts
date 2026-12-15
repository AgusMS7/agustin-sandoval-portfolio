import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Conserva el progreso de una región pinneada cuando cambia el viewport.
 *
 * El pin se mide en pantallas, así que al redimensionar la misma posición de
 * scroll cae en otra escena. El progreso se deriva del scroll real en el
 * momento del resize (con la geometría que todavía está vigente) y se
 * restaura cuando el resize se asienta. Mientras dura el re-mapeo se suprime
 * el snap para que no pelee con la restauración.
 */
export type ResizeAnchor = {
  suppressUntil: number;
  pending: number | null;
};

export const createResizeAnchor = (): ResizeAnchor => ({
  suppressUntil: 0,
  pending: null,
});

/** Para que el snap no reaccione mientras se re-mapea el progreso. */
export const isResizeSuppressed = (anchor: ResizeAnchor) =>
  performance.now() < anchor.suppressUntil;

/**
 * Escucha el resize en fase de captura: corre antes del refresh interno de
 * ScrollTrigger, cuando el scroll y las medidas todavía son los reales.
 * `onRestore` recibe el progreso conservado para re-derivar el ancla del snap.
 */
export function keepProgressOnResize(
  anchor: ResizeAnchor,
  getTrigger: () => ScrollTrigger | undefined,
  onRestore: (progress: number) => void,
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const onResize = () => {
    const trigger = getTrigger();
    const y = window.scrollY;
    // Solo dentro del tramo: más abajo (Sobre mí, Contacto) el pin no manda.
    if (
      anchor.pending === null &&
      trigger &&
      trigger.end > trigger.start &&
      y >= trigger.start - 1 &&
      y <= trigger.end + 1
    ) {
      anchor.pending = Math.min(
        1,
        Math.max(0, (y - trigger.start) / (trigger.end - trigger.start)),
      );
      anchor.suppressUntil = performance.now() + 1200;
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      const progress = anchor.pending;
      anchor.pending = null;
      const current = getTrigger();
      if (
        progress === null ||
        !current ||
        !(current.end > current.start)
      ) {
        return;
      }
      const target =
        current.start + progress * (current.end - current.start);
      if (Math.abs(window.scrollY - target) < 2) return;
      const html = document.documentElement;
      const previousBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, target);
      html.style.scrollBehavior = previousBehavior;
      onRestore(progress);
      ScrollTrigger.update();
    }, 250);
  };
  window.addEventListener("resize", onResize, { capture: true });
  return () => {
    clearTimeout(timer);
    window.removeEventListener("resize", onResize, { capture: true });
  };
}
