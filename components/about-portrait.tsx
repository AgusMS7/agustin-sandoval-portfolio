"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

/**
 * Retrato de "Sobre mí" con revelado sincronizado al sistema de títulos:
 * la imagen emerge desde el centro (clip-path) mientras su línea accent
 * se dibuja progresivamente, disparado por el mismo detector al 30% desde
 * abajo. Al salir de pantalla se descarga y vuelve a revelarse al entrar.
 * Sin JS o con reduced-motion la imagen se ve normal.
 */
export function AboutPortrait() {
  const t = useTranslations("about");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    el.classList.add("fold-armed");
    // Descarga solo bien fuera de pantalla (histéresis por scroll, igual
    // que FoldTitle): al bajar, la imagen no se desarma mientras todavía
    // se está viendo entrar/salir por los bordes.
    let ticking = false;
    const dischargeIfWellOut = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -40 || rect.top > window.innerHeight + 40) {
        el.classList.remove("is-in");
      }
    };
    // Gate del loader (igual que en FoldTitle/Reveal): intersectar antes
    // del app-ready deja el revelado pendiente hasta que la pantalla de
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
    <div ref={ref} className="about-intro__portrait">
      <span className="about-portrait-line about-portrait-line--top" aria-hidden="true" />
      <span className="about-portrait-line about-portrait-line--right" aria-hidden="true" />
      <span className="about-portrait-line about-portrait-line--bottom" aria-hidden="true" />
      <span className="about-portrait-line about-portrait-line--left" aria-hidden="true" />
      <Image
        alt={t("portraitAlt")}
        height={920}
        priority
        sizes="(max-width: 720px) 78vw, 38vw"
        src="/images/agustin-sandoval/portrait.webp"
        width={920}
      />
    </div>
  );
}
