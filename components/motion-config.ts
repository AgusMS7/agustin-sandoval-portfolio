/**
 * Constantes únicas del movimiento y del motor de scroll.
 *
 * Un cambio de breakpoint, de política de motion o de parámetros de snap se
 * hace acá y no en cada componente. Los valores de duración del scrollytelling
 * viven en los timelines (son parte de la narrativa); los de snap y las
 * queries son contrato compartido entre las dos regiones (hero y contacto).
 */

// Única query de motion del sitio: desktop con animación habilitada.
export const MOTION_QUERY =
  "(min-width: 721px) and (prefers-reduced-motion: no-preference)";

// Query de motion reducido: los componentes que deben apagar su animación la
// consultan desde acá en vez de repetir el literal.
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// Alto del header: se lee del token `--header-h` y solo cae al valor del
// diseño si el token no está disponible (SSR o CSS sin cargar).
const HEADER_HEIGHT_FALLBACK = 76;

export function headerHeight() {
  if (typeof window === "undefined") return HEADER_HEIGHT_FALLBACK;
  const value = getComputedStyle(document.documentElement).getPropertyValue(
    "--header-h",
  );
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) && parsed > 0
    ? parsed
    : HEADER_HEIGHT_FALLBACK;
}

// Parámetros de snap compartidos por las dos regiones (P17): mismo delay,
// misma curva y misma tolerancia de asentado.
export const SNAP_DELAY = 0.1;
export const SNAP_DURATION = { min: 0.25, max: 0.4 } as const;
export const SNAP_EASE = "power1.inOut";
export const SNAP_EPS = 0.002;

// Suavizado del scrub del pin del hero.
export const SCROLL_SCRUB = 0.35;

/** Ciclo del logo animado de las pantallas de carga (globals.css). */
export const LOGO_CYCLE_MS = 2800;
