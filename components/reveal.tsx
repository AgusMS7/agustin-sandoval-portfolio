"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { REDUCED_MOTION_QUERY } from "@/components/motion-config";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export function Reveal({ children, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reveal = () => element.classList.add("in");

    if (
      window.matchMedia(REDUCED_MOTION_QUERY).matches ||
      !("IntersectionObserver" in window)
    ) {
      reveal();
      return;
    }

    // La entrada espera a la pantalla de carga: si el elemento ya está a
    // la vista antes del app-ready (el hero), el reveal se dispara recién
    // cuando la pantalla desapareció del todo.
    let pending = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (!document.body.classList.contains("app-ready")) {
            pending = true;
            return;
          }
          reveal();
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    const bodyObserver = new MutationObserver(() => {
      if (!pending || !document.body.classList.contains("app-ready")) return;
      bodyObserver.disconnect();
      pending = false;
      reveal();
      observer.unobserve(element);
    });
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      bodyObserver.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </div>
  );
}
