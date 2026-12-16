/**
 * Configuración única del Crosshair (cursor de plano).
 *
 * Contrato (DESIGN.md §5): el esquema vigente es `mixto` — guías en
 * `--muted` apagadas, señal en `--accent` solo para dot, brackets,
 * pulse y barra de inserción sobre texto. Los demás esquemas quedan
 * como variantes accesibles:
 * cambiar el sistema es editar acá (o pasar `scheme` por prop), nunca
 * tocar el componente. El crosshair no dibuja números (ni coordenadas
 * en las guías ni dimensiones en el lock).
 *
 * Los colores van como tripletas `r,g,b` porque el canvas compone
 * alpha por rol.
 */

/** Tripleta RGB sin espacios, lista para `rgba(${c}, a)`. */
export type RgbTriplet = string;

export interface CrosshairScheme {
  /** Guías a pantalla completa. */
  line: RgbTriplet;
  /** Alpha de la guía en los bordes (fade). */
  lineEdgeAlpha: number;
  /** Alpha de la guía junto al cursor. */
  lineMidAlpha: number;
  /** Punto central. */
  dot: RgbTriplet;
  /** Brackets de lock sobre interactivos. */
  bracket: RgbTriplet;
  /** Pulso cuadrado al click. */
  pulse: RgbTriplet;
  /** Barra de inserción sobre campos de texto. */
  text: RgbTriplet;
  blendMode: "normal" | "difference";
}

export type CrosshairLineStyle = "solid" | "dashed" | "dotted";

/** `lock`: brackets sobre el interactivo. `none`: sin lock. */
export type CrosshairTargetEffect = "lock" | "none";

/**
 * Cursor sobre campos de texto: barra de inserción de plano que
 * reemplaza al dot cuando el puntero entra a un campo editable.
 * Solo se dibuja si `hideCursor` está activo (si no, manda el
 * I-beam nativo). La posición es siempre la del puntero sin
 * suavizado: sobre texto no se admite lag de aiming.
 */
export interface CrosshairTextCursorConfig {
  /** Alto total de la barra en px. */
  height: number;
  /** Ancho de los topes horizontales en px. */
  capWidth: number;
  /** Grosor del stem (y de los topes) en px. */
  stemWidth: number;
  /** Duración del morph dot → barra, en segundos. */
  fadeSeconds: number;
}

export interface CrosshairConfig {
  scheme: CrosshairScheme;
  /** Grosor de guías en px (sistema Q: 1). */
  thickness: number;
  /** Opacidad global del dibujo. */
  opacity: number;
  lineStyle: CrosshairLineStyle;
  /** Corte libre alrededor del punto central, en px. */
  gap: number;
  /** Suavizado de seguimiento 0..1 (frame-independent). */
  smoothing: number;
  targetEffect: CrosshairTargetEffect;
  /** Selector de elementos que disparan el lock. */
  targetSelector: string;
  clickPulse: boolean;
  /** Barra de inserción sobre campos de texto (ver arriba). */
  textCursor: CrosshairTextCursorConfig;
  /**
   * Oculta el cursor nativo mientras hay crosshair o barra de
   * inserción dibujados. En campos no-texto (select, checkbox,
   * radio) el crosshair se retira y el nativo queda visible.
   */
  hideCursor: boolean;
}

// Tokens del sistema (app/globals.css :root), como tripletas.
const INK: RgbTriplet = "242,242,239"; // --ink #f2f2ef
const MUTED: RgbTriplet = "143,148,156"; // --muted #8f949c
const ACCENT: RgbTriplet = "126,231,255"; // --accent #7ee7ff
const LIVE: RgbTriplet = "142,240,176"; // --live #8ef0b0
const WIP: RgbTriplet = "255,184,107"; // --wip #ffb86b

/**
 * Variantes de color por rol. `mixto` es el esquema vigente (DESIGN.md §5);
 * el resto queda registrado para probar sin reimplementar:
 * - `tinta`: todo neutro con blend difference (editorial).
 * - `cyan`: todo accent, con las guías más apagadas que el demo original.
 * - `ambar`: instrumento cálido (--wip) sobre el sistema cyan.
 * - `verde`: terminal (--live); compite con el estado "en producción",
 *   por eso no es el vigente.
 */
export const CROSSHAIR_SCHEMES = {
  mixto: {
    line: MUTED,
    lineEdgeAlpha: 0.07,
    lineMidAlpha: 0.34,
    dot: ACCENT,
    bracket: ACCENT,
    pulse: ACCENT,
    text: ACCENT,
    blendMode: "normal",
  },
  tinta: {
    line: INK,
    lineEdgeAlpha: 0.08,
    lineMidAlpha: 0.42,
    dot: INK,
    bracket: INK,
    pulse: INK,
    text: INK,
    blendMode: "difference",
  },
  cyan: {
    line: ACCENT,
    lineEdgeAlpha: 0.16,
    lineMidAlpha: 0.6,
    dot: ACCENT,
    bracket: ACCENT,
    pulse: ACCENT,
    text: ACCENT,
    blendMode: "normal",
  },
  ambar: {
    line: WIP,
    lineEdgeAlpha: 0.12,
    lineMidAlpha: 0.52,
    dot: WIP,
    bracket: WIP,
    pulse: WIP,
    text: WIP,
    blendMode: "normal",
  },
  verde: {
    line: LIVE,
    lineEdgeAlpha: 0.12,
    lineMidAlpha: 0.52,
    dot: LIVE,
    bracket: LIVE,
    pulse: LIVE,
    text: LIVE,
    blendMode: "normal",
  },
} as const satisfies Record<string, CrosshairScheme>;

export type CrosshairSchemeName = keyof typeof CROSSHAIR_SCHEMES;

/** Valores vigentes. Cambiar el sistema = cambiar acá. */
export const DEFAULT_CROSSHAIR_CONFIG: CrosshairConfig = {
  scheme: CROSSHAIR_SCHEMES.mixto,
  thickness: 1,
  opacity: 0.92,
  lineStyle: "solid",
  gap: 14,
  smoothing: 0.3,
  targetEffect: "lock",
  targetSelector: "a, button, [data-crosshair-target]",
  clickPulse: true,
  textCursor: {
    height: 16,
    capWidth: 7,
    stemWidth: 1,
    fadeSeconds: 0.12,
  },
  hideCursor: true,
};
