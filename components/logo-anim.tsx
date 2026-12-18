import { useId } from "react";

/*
 * Monograma A.S animado (assets Logo/cyan+white y Logo/negro): el contorno
 * se dibuja, el relleno sube en un barrido y se retira antes de que el
 * contorno se desarme. Ciclo CSS de 2,8s definido en globals.css
 * (.logo-anim); los colores van por variante (.logo-anim--cyan usa los
 * tokens --accent/--ink; --black usa el negro del asset sobre la cortina).
 * Los paths salen tal cual de los SVG provistos; el clipPath lleva id
 * único por instancia para que loader y cortinas no colisionen.
 */
const PATH_1 = "m207.5 631.6-4.1 7.3-23.4 41.3-7.7 13.7-19.8 34.9-11.4 20.1-16.1 28.5-15 26.5H0l15-26.5 16.1-28.5 11.4-20.1 19.8-34.9 7.7-13.7 23.4-41.3 4.1-7.3 27-47.7.5-.9 27.5-48.5L180 583l-.5.9h1z";
const PATH_2 = "M690 803.9H220l15-26.5 16.1-28.5 11.4-20.1 19.8-34.9h235.4l-7.7-13.7-23.4-41.3h-165l-4.1-7.3-27-47.7-.5-.9-27.5-48.5-3.2-5.6-24.3-43-6.8-12-20.7-36.6 10.4-18.4 17.1-30.2 14-24.8 13.5-23.8 17.7-31.2 9.8-17.4 21.3-37.6 6.2-11 24.9-44 2.6-4.6 2.6 4.6 24.9 44 6.2 11 21.3 37.6 9.8 17.4 17.7 31.2 13.5 23.8 14 24.8 17.1 30.2 10.4 18.4 20.7 36.6h-110l-20.7-36.6-10.4-18.4-17.1-30.2-17.1 30.2-10.4 18.4 20.7 36.6 6.8 12 24.3 43h165l3.2 5.6L565 583l.5.9 27 47.7 4.1 7.3 23.4 41.3 7.7 13.7 19.8 34.9 11.4 20.1 16.1 28.5z";
const PATH_3 = "M910 803.9H800l-15-26.5-16.1-28.5-11.4-20.1-19.8-34.9-7.7-13.7-23.4-41.3-4.1-7.3-27-47.7-.5-.9-27.5-48.5-3.2-5.6-24.3-43-6.8-12-20.7-36.6-10.4-18.4-17.1-30.2-14-24.8-13.5-23.8-17.7-31.2-9.8-17.4-21.3-37.6-6.2-11-24.9-44-2.6-4.6-27.5-48.5-1-1.9L400 97.2l4.7-8.3 22.8-40.3 8.3-14.7L455 0l19.2 33.9 8.3 14.7 22.8 40.3 4.7 8.3 26.5 46.7 1 1.9 27.5 48.5 2.6 4.6 24.9 44 6.2 11 21.3 37.6 9.8 17.4 17.7 31.2 13.5 23.8 14 24.8 17.1 30.2 10.4 18.4 20.7 36.6 6.8 12 24.3 43 3.2 5.6L785 583l-.5.9h1l27 47.7 4.1 7.3 23.4 41.3 7.7 13.7 19.8 34.9 11.4 20.1 16.1 28.5z";
const PATHS = [PATH_1, PATH_2, PATH_3];

export type LogoAnimVariant = "cyan" | "black";

export function logoAnimSvgMarkup(clipId: string): string {
  const fills = PATHS.map(
    (d, i) => `<path class="as-p${i + 1}" d="${d}"/>`,
  ).join("");
  const strokes = PATHS.map(
    (d, i) => `<path class="as-p${i + 1}" pathLength="1" d="${d}"/>`,
  ).join("");
  return `<svg viewBox="-12 -12 934 827.9" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><defs><clipPath id="${clipId}" clipPathUnits="userSpaceOnUse"><rect class="as-sweep-rect" x="0" y="0" width="910" height="803.9"/></clipPath></defs><g class="as-fill" clip-path="url(#${clipId})">${fills}</g><g class="as-stroke">${strokes}</g></svg>`;
}

export function logoAnimHtml(variant: LogoAnimVariant, clipId: string): string {
  return `<span class="logo-anim logo-anim--${variant}">${logoAnimSvgMarkup(clipId)}</span>`;
}

export function LogoAnim({
  variant,
  className = "",
}: {
  variant: LogoAnimVariant;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <span
      className={`logo-anim logo-anim--${variant} ${className}`.trim()}
      aria-hidden="true"
      dangerouslySetInnerHTML={
        { __html: logoAnimSvgMarkup(`as-logo-${uid}`) }
      }
    />
  );
}
