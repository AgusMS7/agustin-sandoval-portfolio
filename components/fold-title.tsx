"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

/**
 * Sistema unificado de títulos con fold (adaptación simplificada de
 * FoldText de React Bits al sistema Q, sin GSAP ni ScrollTrigger):
 * cada carácter se despliega (rotateX desde su base) en cascada cuando
 * el título aparece en pantalla — detector IO al 30% desde abajo — y se
 * descarga al salir, igual que el H2 de proyectos. Sin JS o con
 * reduced-motion el título queda visible y estático.
 */
function foldWords(text: string, offset: number): ReactNode {
  let i = offset;
  return text
    .split(" ")
    .flatMap((word, wi) => {
      const wordSpan = (
        <span className="fold-word" key={`${text}-${wi}`}>
          {word.split("").map((ch) => {
            const idx = i++;
            return (
              <span
                className="fold-char"
                key={idx}
                style={{ "--fold-i": idx } as CSSProperties}
              >
                {ch}
              </span>
            );
          })}
        </span>
      );
      return wi === 0 ? [wordSpan] : [" ", wordSpan];
    });
}

type FoldTitleProps = {
  prefix: string;
  accent: string;
  className?: string;
  id?: string;
};

export function FoldTitle({ prefix, accent, className = "", id }: FoldTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    el.classList.add("fold-armed");
    // Gate del loader: si el título ya intersecta antes del app-ready
    // (escenas apiladas del stage o llegada por ancla), el despliegue
    // espera a que la pantalla de carga desaparezca del todo, igual que
    // en Reveal. Debajo del fold el detector normal no cambia.
    let pending = false;
    const bodyObserver = new MutationObserver(() => {
      if (!pending || !document.body.classList.contains("app-ready")) return;
      bodyObserver.disconnect();
      pending = false;
      el.classList.add("is-in");
    });
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          if (!document.body.classList.contains("app-ready")) {
            pending = true;
            return;
          }
          el.classList.add("is-in");
        }
      },
      { rootMargin: "0px 0px -30% 0px", threshold: 0 },
    );
    observer.observe(el);

    // Descarga con histéresis por scroll: el IO no vuelve a disparar una
    // vez que el elemento salió, así que el chequeo de "bien fuera" va por
    // scroll (rAF). Sin esto el título se desarma apenas cruza el borde
    // superior, todavía visible bajo el header.
    let ticking = false;
    const checkOut = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -40 || rect.top > window.innerHeight + 40) {
        el.classList.remove("is-in");
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkOut);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      bodyObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const accentOffset = prefix.replace(/ /g, "").length;

  return (
    <h2 ref={ref} id={id} className={`fold-title ${className}`.trim()}>
      {foldWords(prefix, 0)} <em>{foldWords(accent, accentOffset)}</em>
    </h2>
  );
}
