"use client";

import {
  Fragment,
  cloneElement,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type ReactElement,
  type ReactNode,
} from "react";
import { REDUCED_MOTION_QUERY } from "@/components/motion-config";
import styles from "./scroll-reveal.module.css";

export type ScrollRevealProps = {
  children: ReactNode;
  /** Clase extra para el contenedor (tipografía, color, ancho). */
  className?: string;
  /**
   * `true` (default): divide el texto en palabras y las pinta en cascada.
   * `false`: pinta el contenedor como una unidad (para bloques, listas o
   * elementos con bordes).
   */
  split?: boolean;
  /**
   * `fade` solo opacidad · `slide` lateral · `rise` vertical · `draw` dibuja
   * de izquierda a derecha · `wipe` se descubre de izquierda a derecha.
   */
  effect?: "fade" | "slide" | "rise" | "draw" | "wipe";
  /** Lado desde el que entra el contenido cuando `effect` es `slide`. */
  direction?: "right" | "left";
  /** Opacidad mínima antes de cruzar la línea (0–1). */
  baseOpacity?: number;
  /** Desplazamiento inicial en px del efecto `slide`/`rise`. */
  offset?: number;
  /**
   * Separación entre palabras, en segundos.
   * Se conserva por compatibilidad: con el pintado por posición el
   * escalonado lo da el propio scroll (cada palabra se forma al cruzar).
   */
  stagger?: number;
  /** Duración del reveal, en segundos. Se conserva por compatibilidad. */
  duration?: number;
  /** Tiñe la palabra en accent mientras se está formando. */
  highlight?: boolean;
  /** Rotación inicial en grados; se asienta a 0 al cruzar la línea. */
  rotation?: number;
  /**
   * Altura de la línea de activación, en % desde abajo del viewport.
   * Debajo de la línea el contenido se está formando; arriba queda formado.
   */
  line?: number;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);
const glowAt = (t: number) =>
  t <= 0 || t >= 1 ? 0 : t < 0.35 ? smooth(t / 0.35) : 1 - smooth((t - 0.35) / 0.65);

/*
 * Un único ticker de scroll para todos los reveals: un listener pasivo y un
 * rAF por evento, que reparte el pintado entre los componentes suscritos.
 */
type Painter = () => void;
const painters = new Set<Painter>();
let frame = 0;
let listening = false;

const requestPaint = () => {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    painters.forEach((paint) => paint());
  });
};

const onScroll = () => requestPaint();
const onResize = () => requestPaint();

/*
 * Desplazamiento opcional de la línea, para transiciones que no dependen de la
 * posición (por ejemplo la apertura de cortinas del hero): 0 deja la línea
 * arriba de todo (nada formado), 1 la deja en su posición configurada.
 */
let lineDriver: number | null = null;

export const setRevealLineDriver = (progress: number | null) => {
  lineDriver = progress === null ? null : clamp01(progress);
  requestPaint();
};

const subscribe = (paint: Painter) => {
  painters.add(paint);
  if (!listening) {
    listening = true;
    // En captura: el scroll de un contenedor interno (el overlay del caso
    // scrollea dentro de `.case__scroll`) no burbujea, pero sí pasa por la
    // fase de captura de window y dispara el repintado.
    window.addEventListener("scroll", onScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", onResize);
  }
  requestPaint();
  return () => {
    painters.delete(paint);
    if (!painters.size && listening) {
      listening = false;
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }
  };
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Envuelve cada palabra en un span sin tocar el texto original: recorre los
 * children de React (strings, números, arrays y elementos) y conserva los
 * espacios, los links y el marcado inline. Nada se marca `aria-hidden`: el
 * árbol de accesibilidad queda igual que sin el efecto.
 */
function splitWords(node: ReactNode, keyPrefix = "sr"): ReactNode {
  if (typeof node === "string" || typeof node === "number") {
    const value = String(node);
    if (!value) return null;
    return value.split(/(\s+)/).map((token, index) => {
      if (!token) return null;
      if (/^\s+$/.test(token)) return token;
      return (
        <span
          className={styles.word}
          data-scroll-reveal-word
          key={`${keyPrefix}-${index}`}
        >
          {token}
        </span>
      );
    });
  }

  if (Array.isArray(node)) {
    return node.map((child, index) => (
      <Fragment key={`${keyPrefix}-${index}`}>
        {splitWords(child, `${keyPrefix}-${index}`)}
      </Fragment>
    ));
  }

  if (isValidElement(node)) {
    const element = node as ReactElement<{ children?: ReactNode }>;
    if (element.props.children === undefined) return element;
    return cloneElement(
      element,
      {},
      splitWords(element.props.children, `${keyPrefix}-child`),
    );
  }

  return node;
}

type Look = {
  effect: ScrollRevealProps["effect"];
  direction: ScrollRevealProps["direction"];
  baseOpacity: number;
  offset: number;
  highlight: boolean;
  rotation: number;
};

const paintPiece = (piece: HTMLElement, t: number, look: Look) => {
          if (t >= 1) {
            piece.style.opacity = "";
            piece.style.transform = "";
            piece.style.color = "";
            piece.style.clipPath = "";
            piece.style.visibility = "";
            return;
          }

          // Sin formar no es seleccionable ni copiable: recién al empezar a
          // pintarse entra en la selección y en el árbol de accesibilidad.
          piece.style.visibility = t > 0 ? "" : "hidden";

  const eased = smooth(t);
  piece.style.opacity = (
    look.baseOpacity +
    (1 - look.baseOpacity) * eased
  ).toFixed(3);

  const transforms: string[] = [];
  if (look.effect === "slide") {
    const sign = look.direction === "right" ? 1 : -1;
    transforms.push(
      `translateX(${(sign * (1 - eased) * look.offset).toFixed(2)}px)`,
    );
  } else if (look.effect === "rise") {
    transforms.push(`translateY(${((1 - eased) * look.offset).toFixed(2)}px)`);
  } else if (look.effect === "draw") {
    transforms.push(`scaleX(${eased.toFixed(4)})`);
  }
  if (look.rotation) {
    transforms.push(`rotate(${((1 - eased) * look.rotation).toFixed(2)}deg)`);
  }
  piece.style.transform = transforms.join(" ");

  if (look.effect === "wipe") {
    piece.style.clipPath = `inset(0% ${((1 - eased) * 100).toFixed(2)}% 0% 0%)`;
  }

  if (look.highlight) {
    const glow = glowAt(t);
    piece.style.color =
      glow > 0.002
        ? `color-mix(in srgb, var(--accent) ${(glow * 100).toFixed(
            1,
          )}%, currentColor)`
        : "";
  }
};

/**
 * Pintado de contenido ligado al scroll, adaptado al sistema Q.
 *
 * El progreso de cada pieza se calcula por su posición real en pantalla
 * contra una línea horizontal (por defecto al 40% desde abajo): lo que está
 * debajo se está formando y lo que la cruzó queda formado. Se pinta mientras
 * se scrollea y se destiñe al volver atrás, sin coordenadas de ScrollTrigger
 * (que dentro de secciones sticky no coinciden con lo que se ve).
 *
 * En modo texto preserva el marcado inline (links incluidos) y no oculta el
 * texto a lectores de pantalla. En modo unidad pinta el contenedor completo
 * (bordes incluidos), con el mismo criterio. Con `prefers-reduced-motion` no
 * anima y todo queda visible; sin JS, también.
 */
export function ScrollReveal({
  children,
  className,
  split = true,
  effect = "fade",
  direction = "right",
  baseOpacity = 0.1,
  offset = 32,
  highlight = false,
  rotation = 0,
  line = 20,
}: ScrollRevealProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const divRef = useRef<HTMLDivElement>(null);
  const content = useMemo(
    () => (split ? splitWords(children) : children),
    [children, split],
  );

  useIsomorphicLayoutEffect(() => {
    const root: HTMLElement | null = split ? spanRef.current : divRef.current;
    if (!root) return;
    if (
      typeof window === "undefined" ||
      window.matchMedia(REDUCED_MOTION_QUERY).matches
    ) {
      return;
    }

    const pieces: HTMLElement[] = split
      ? Array.from(
          root.querySelectorAll<HTMLElement>("[data-scroll-reveal-word]"),
        )
      : [root];
    if (!pieces.length) return;

    const look: Look = {
      effect,
      direction,
      baseOpacity: clamp01(baseOpacity),
      offset,
      highlight,
      rotation,
    };
    const lineFraction = Math.min(95, Math.max(0, line)) / 100;
    const last = pieces.map(() => -1);
    let offsets: number[] = [];
    let lastRotation = Number.NaN;
    let lastGated: boolean | null = null;
    let lastSelectable: boolean | null = null;

    const measure = () => {
      const rootTop = root.getBoundingClientRect().top;
      offsets = pieces.map((piece) => {
        const rect = piece.getBoundingClientRect();
        return rect.top - rootTop;
      });
    };

    const paint = () => {
      const vh = window.innerHeight;
      const band = Math.max(140, vh * 0.22);
      const lineBase = vh * (1 - lineFraction);
      // El driver de la línea pertenece a la transición del hero del home.
      // Otras vistas montadas encima (el caso, en overlay) tienen su propio
      // scroll: si heredaran el driver quedarían gated e invisibles.
      const driver = root.closest(".case") ? null : lineDriver;
      // Con driver activo la línea barre desde arriba del todo hasta su
      // posición: mismo estado final, pero pintando durante la transición.
      const lineY =
        driver === null
          ? lineBase
          : lineBase - (1 - driver) * (lineBase + band);
      const rootRect = root.getBoundingClientRect();

      // Durante la transición del hero (driver activo) no hay nada formado
      // hasta que la transición arranca: todo el contenido queda fuera de la
      // selección y del árbol de accesibilidad.
      const gated = driver !== null && driver <= 0;
      if (gated !== lastGated) {
        lastGated = gated;
        last.fill(-1);
      }

      // La información (09) no entra en la selección mientras dura la
      // transición desde 08: ahí solo se selecciona la escena abierta.
      const selectable = driver === null || driver >= 1;
      if (selectable !== lastSelectable) {
        lastSelectable = selectable;
        root.style.userSelect = selectable ? "" : "none";
      }

      if (rotation && split) {
        const overall = clamp01((lineY - rootRect.top) / band);
        const value = rotation * (1 - smooth(overall));
        if (Math.abs(value - lastRotation) > 0.05) {
          lastRotation = value;
          root.style.transform = `rotate(${value.toFixed(2)}deg)`;
        }
      }

      pieces.forEach((piece, index) => {
        const top = split ? rootRect.top + offsets[index] : rootRect.top;
        const t = gated ? 0 : clamp01(1 - (top - lineY) / band);
        if (t === last[index]) return;
        last[index] = t;
        paintPiece(piece, t, look);
      });
    };

    measure();
    paint();

    const unsubscribe = subscribe(paint);

    // Scroller propio: dentro del overlay del caso el scroll ocurre en
    // `.case__scroll`, no en la ventana. Se escucha directo al contenedor
    // para no depender de cómo propague el evento cada navegador.
    let scroller: HTMLElement | null = root.parentElement;
    while (scroller) {
      const overflowY = getComputedStyle(scroller).overflowY;
      if (
        (overflowY === "auto" || overflowY === "scroll") &&
        scroller.scrollHeight > scroller.clientHeight
      ) {
        break;
      }
      scroller = scroller.parentElement;
    }
    let localFrame = 0;
    const onLocalScroll = () => {
      if (localFrame) return;
      localFrame = requestAnimationFrame(() => {
        localFrame = 0;
        paint();
      });
    };
    scroller?.addEventListener("scroll", onLocalScroll, { passive: true });

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measure();
            last.fill(-1);
            paint();
          })
        : null;
    observer?.observe(root);

    return () => {
      unsubscribe();
      observer?.disconnect();
      if (localFrame) cancelAnimationFrame(localFrame);
      scroller?.removeEventListener("scroll", onLocalScroll);
      root.style.transform = "";
      root.style.userSelect = "";
      pieces.forEach((piece) => {
        piece.style.opacity = "";
        piece.style.transform = "";
        piece.style.clipPath = "";
        piece.style.color = "";
        piece.style.visibility = "";
      });
    };
  }, [
    split,
    effect,
    direction,
    baseOpacity,
    offset,
    highlight,
    rotation,
    line,
  ]);

  const rootClassName = [split ? styles.text : styles.unit, className]
    .filter(Boolean)
    .join(" ");

  if (!split) {
    return (
      <div ref={divRef} className={rootClassName} data-scroll-reveal>
        {content}
      </div>
    );
  }

  return (
    <span
      ref={spanRef}
      className={rootClassName}
      data-scroll-reveal
      data-rotated={rotation ? "" : undefined}
    >
      {content}
    </span>
  );
}

export default ScrollReveal;
