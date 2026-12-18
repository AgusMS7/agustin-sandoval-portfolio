"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import styles from "./about-index.module.css";
import { REDUCED_MOTION_QUERY } from "@/components/motion-config";
import { beginInstantScroll } from "@/lib/scroll";
import { useTranslations } from "next-intl";

type AboutIndexItem = {
  id: string;
  title: string;
};

type AboutIndexProps = {
  items: AboutIndexItem[];
};

/**
 * Índice lateral de "Sobre mí": números de bloque, título activo y una línea
 * de progreso de 1px que se pinta con el scroll. El progreso se calcula por
 * rectángulos (posición real en pantalla): durante el pin de la revelación la
 * sección está fija y el valor no salta; al liberarse acompaña al contenido.
 */
export function AboutIndex({ items }: AboutIndexProps) {
  const t = useTranslations("about");
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const nodes = items
      .map((item) => document.getElementById(`about-${item.id}`))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;

    const fill = fillRef.current;
    let frame = 0;
    let lastActive = -1;

    const update = () => {
      frame = 0;
      // Misma referencia que la línea de lectura del reveal (40% desde abajo):
      // la barra marca lo que efectivamente está formado en pantalla.
      const marker = window.innerHeight * 0.6;
      let index = 0;
      nodes.forEach((node, position) => {
        if (node.getBoundingClientRect().top <= marker) index = position;
      });

      if (index !== lastActive) {
        lastActive = index;
        setActive(index);
      }

      if (fill) {
        // Progreso sobre el recorrido completo de lectura (del top del primer
        // bloque al bottom del último), no solo dentro del bloque activo.
        const first = nodes[0].getBoundingClientRect().top;
        const lastRect = nodes[nodes.length - 1].getBoundingClientRect();
        const end = lastRect.bottom;
        const progress = Math.min(
          1,
          Math.max(0, (marker - first) / Math.max(1, end - first)),
        );
        fill.style.transform = `scaleY(${progress})`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // Scroll con easing hasta el bloque elegido (en vez del salto del ancla).
  const scrollToBlock = (
    event: MouseEvent<HTMLAnchorElement>,
    position: number,
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const target = document.getElementById(`about-${items[position].id}`);
    if (!target) return;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    event.preventDefault();

    const start = window.scrollY;
    const end = target.getBoundingClientRect().top + start - 76;
    const distance = end - start;
    if (Math.abs(distance) < 2) return;

    // El recorrido mueve la vista frame a frame: el comportamiento
    // instantáneo se sostiene hasta el fin o la cancelación del loop.
    const restoreBehavior = beginInstantScroll();
    const duration = Math.min(1100, Math.max(420, Math.abs(distance) * 0.55));
    // El tiempo inicial sale del primer timestamp de rAF (puro), no de
    // performance.now().
    let startTime: number | null = null;
    const ease = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchstart", cancel, { passive: true, once: true });

    const step = (now: number) => {
      if (cancelled) {
        restoreBehavior();
        return;
      }
      const started = startTime ?? now;
      startTime = started;
      const p = Math.min(1, (now - started) / duration);
      window.scrollTo(0, start + distance * ease(p));
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        restoreBehavior();
        history.replaceState(null, "", `#about-${items[position].id}`);
      }
    };
    requestAnimationFrame(step);
  };

  return (
    <nav
      className={styles.index}
      aria-label={t("indexAria")}
      data-about-rail
    >
      <div className={styles.rail}>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.fill} ref={fillRef} />
        </span>
        <ol className={styles.list}>
          {items.map((item, position) => (
            <li key={item.id}>
              <a
                className={styles.link}
                href={`#about-${item.id}`}
                aria-label={`${String(position + 1).padStart(2, "0")} ${item.title}`}
                aria-current={active === position ? "location" : undefined}
                onClick={(event) => scrollToBlock(event, position)}
                onMouseEnter={() => setHovered(position)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(position)}
                onBlur={() => setHovered(null)}
              >
                <span className={styles.number}>
                  {String(position + 1).padStart(2, "0")}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <p className={styles.current} aria-hidden="true">
        {hovered === null ? "" : items[hovered]?.title}
      </p>
    </nav>
  );
}

export default AboutIndex;
