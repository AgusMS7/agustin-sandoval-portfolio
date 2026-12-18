"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * La terminal de contacto aparece como en desktop (se abre) pero sin
 * depender del scroll scrubbed: animación temporal de entrada disparada
 * por su propio detector al 30% desde abajo, con descarga al salir bien
 * fuera de pantalla igual que FoldTitle. Solo afecta ≤720px vía CSS;
 * en desktop el wrapper es transparente.
 */
export function TerminalReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    el.classList.add("fold-armed");

    let ticking = false;
    const dischargeIfWellOut = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -40 || rect.top > window.innerHeight + 40) {
        el.classList.remove("is-in");
      }
    };
    // Gate del loader (igual que en FoldTitle/Reveal): intersectar antes
    // del app-ready deja la apertura pendiente hasta que la pantalla de
    // carga desaparezca del todo.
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
        } else {
          dischargeIfWellOut();
        }
      },
      { rootMargin: "0px 0px -30% 0px", threshold: 0 },
    );
    observer.observe(el);

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(dischargeIfWellOut);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      bodyObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="terminal-reveal">
      {children}
    </div>
  );
}
