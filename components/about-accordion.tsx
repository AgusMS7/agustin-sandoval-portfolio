"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { REDUCED_MOTION_QUERY } from "@/components/motion-config";

type AboutAccordionContextValue = {
  openId: string | null;
  setOpenId: (id: string | null) => void;
};

const AboutAccordionContext =
  createContext<AboutAccordionContextValue | null>(null);

type AboutAccordionProps = {
  children: ReactNode;
};

/**
 * Grupo de acordeones de "Sobre mí", exclusivo: una sola respuesta abierta a
 * la vez. Cada ítem es un disclosure animado: el panel se abre/cierra midiendo
 * su altura real con GSAP para que el movimiento sea suave (también al
 * interrumpir a mitad de camino) y las líneas separadoras se desplacen con el
 * contenido, sin saltos de layout.
 */
export function AboutAccordion({ children }: AboutAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <AboutAccordionContext.Provider value={{ openId, setOpenId }}>
      <div className="about-accordion">{children}</div>
    </AboutAccordionContext.Provider>
  );
}

type AboutAccordionItemProps = {
  question: string;
  children: ReactNode;
};

export function AboutAccordionItem({
  question,
  children,
}: AboutAccordionItemProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const buttonId = `about-accordion-${uid}-button`;
  const panelId = `about-accordion-${uid}-panel`;
  const context = useContext(AboutAccordionContext);
  const [localOpen, setLocalOpen] = useState(false);
  const isOpen = context ? context.openId === uid : localOpen;
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    const panel = panelRef.current;
    const content = contentRef.current;
    if (!panel || !content) return;

    if (!mounted.current) {
      mounted.current = true;
      panel.hidden = !isOpen;
      return;
    }
    // Si el estado ya está aplicado y no hay una animación en curso, no hay
    // nada que hacer. Si hay una (reapertura a mitad del cierre o al revés),
    // sigue y se reanima desde la altura actual.
    if (isOpen === !panel.hidden && !gsap.isTweening(panel)) return;

    gsap.killTweensOf(panel);

    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (reducedMotion) {
      panel.hidden = !isOpen;
      gsap.set(panel, { clearProps: "height,overflow" });
      return;
    }

    if (isOpen) {
      panel.hidden = false;
      gsap.fromTo(
        panel,
        { height: 0, overflow: "hidden" },
        {
          height: content.offsetHeight,
          duration: 0.45,
          ease: "power3.out",
          overwrite: true,
          clearProps: "height,overflow",
        },
      );
    } else {
      gsap.fromTo(
        panel,
        { height: panel.offsetHeight, overflow: "hidden" },
        {
          height: 0,
          duration: 0.35,
          ease: "power2.inOut",
          overwrite: true,
          onComplete: () => {
            panel.hidden = true;
            gsap.set(panel, { clearProps: "height,overflow" });
          },
        },
      );
    }
  }, [isOpen]);

  useEffect(
    () => () => {
      if (panelRef.current) gsap.killTweensOf(panelRef.current);
    },
    [],
  );

  const toggle = () => {
    if (context) context.setOpenId(isOpen ? null : uid);
    else setLocalOpen((open) => !open);
  };

  return (
    <div className={`about-question${isOpen ? " is-open" : ""}`}>
      <button
        id={buttonId}
        type="button"
        className="about-question__summary"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={toggle}
      >
        <span>{question}</span>
        <span className="about-question__icon" aria-hidden="true">
          +
        </span>
      </button>
      {/* `hidden` es estático a propósito: React no lo re-aplica porque el
          prop no cambia entre renders; la visibilidad la maneja el efecto. */}
      <div
        id={panelId}
        ref={panelRef}
        role="region"
        aria-labelledby={buttonId}
        className="about-question__panel"
        hidden
      >
        <div ref={contentRef} className="about-question__answer">
          {children}
        </div>
      </div>
    </div>
  );
}
