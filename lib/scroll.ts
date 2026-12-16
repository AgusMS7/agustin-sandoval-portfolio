/**
 * Único lugar que escribe `scroll-behavior` en el documento.
 *
 * El sitio usa `scroll-behavior: smooth` global (globals.css): los saltos
 * programáticos que deben ser instantáneos (snap, restauración de posición)
 * anulan ese comportamiento durante el salto y lo restauran después. Los
 * loops de rAF que mueven la vista frame a frame sostienen el comportamiento
 * anulado con `beginInstantScroll` hasta terminar o cancelarse; el loop en
 * sí no se toca acá.
 */

/** Deja el scroll del documento en instantáneo y devuelve la restauración. */
export function beginInstantScroll(): () => void {
  const html = document.documentElement;
  const previousBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  let restored = false;
  return () => {
    if (restored) return;
    restored = true;
    html.style.scrollBehavior = previousBehavior;
  };
}

/** Corre `fn` con el scroll instantáneo y restaura el comportamiento al salir. */
export function withInstantScroll<T>(fn: () => T): T {
  const restore = beginInstantScroll();
  try {
    return fn();
  } finally {
    restore();
  }
}

/**
 * Lleva la vista (o `target`) a la posición vertical `y`. Con `instant`, el
 * salto no anima aunque el CSS pida smooth; sin él, manda el CSS vigente.
 */
export function scrollToY(
  y: number,
  options: { instant?: boolean; target?: HTMLElement | null } = {},
) {
  const { instant = false, target } = options;
  if (target) {
    if (instant) target.scrollTop = y;
    else target.scrollTo({ top: y });
    return;
  }
  if (instant) withInstantScroll(() => window.scrollTo(0, y));
  else window.scrollTo(0, y);
}
