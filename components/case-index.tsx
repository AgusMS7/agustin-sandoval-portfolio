"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { CaseSection } from "@/content/cases";
import styles from "./case-index.module.css";
import { REDUCED_MOTION_QUERY } from "@/components/motion-config";
import { beginInstantScroll } from "@/lib/scroll";
import { useTranslations } from "next-intl";

const anchorId = (id: string) => `caso-${id}`;

/**
 * Progreso de lectura del caso. Funciona igual con el documento como scroller
 * (página completa) o con `.case__scroll` (overlay interceptado): se escucha
 * al contenedor real y se mide por rectángulos, con el marcador al 60% de la
 * pantalla, igual que el índice de "Sobre mí".
 */
function useCaseProgress(sections: CaseSection[]) {
  const [active, setActive] = useState(0);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(anchorId(section.id)))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;

    const scroller = nodes[0].closest<HTMLElement>(".case__scroll");
    const fill = fillRef.current;
    let frame = 0;
    let lastActive = -1;

    const update = () => {
      frame = 0;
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
        const first = nodes[0].getBoundingClientRect().top;
        const end = nodes[nodes.length - 1].getBoundingClientRect().bottom;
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
    scroller?.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      scroller?.removeEventListener("scroll", onScroll);
    };
  }, [sections]);

  return { active, fillRef };
}

/** Scroll con easing hasta el bloque elegido, en el scroller que corresponda. */
function scrollToAnchor(event: MouseEvent<HTMLAnchorElement>, id: string) {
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
  const target = document.getElementById(id);
  if (!target) return;

  // `.case__scroll` solo scrollea en el overlay: en la página completa el
  // scroll es del documento y usarlo como contenedor dejaba el índice muerto.
  const candidate = target.closest<HTMLElement>(".case__scroll");
  const scroller =
    candidate &&
    candidate.scrollHeight > candidate.clientHeight + 1 &&
    getComputedStyle(candidate).overflowY !== "visible"
      ? candidate
      : null;

  event.preventDefault();

  // Offset: mobile = alto real de la barra-header (fija en ambos
  // contextos) + aire; desktop 24.
  const containerTop = scroller ? scroller.getBoundingClientRect().top : 0;
  const isMobile = window.matchMedia("(max-width: 720px)").matches;
  const barHeight = isMobile
    ? (document
        .getElementById("case-mobile-index")
        ?.previousElementSibling?.getBoundingClientRect().height ?? 76)
    : 0;
  const offset = isMobile ? barHeight + 12 : 24;

  // Destino en vivo: al saltar desde el índice móvil el panel se cierra y
  // el contenido sube; el destino se recalcula en cada frame (y en el
  // salto instantáneo, ya con el panel cerrado) para no aterrizar corrido.
  const liveEnd = () =>
    target.getBoundingClientRect().top -
    containerTop +
    (scroller ? scroller.scrollTop : window.scrollY) -
    offset;

  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
    requestAnimationFrame(() => {
      if (scroller) scroller.scrollTop = liveEnd();
      else window.scrollTo(0, liveEnd());
    });
    return;
  }

  const start = scroller ? scroller.scrollTop : window.scrollY;
  const end =
    target.getBoundingClientRect().top - containerTop + start - offset;
  const distance = end - start;
  if (Math.abs(distance) < 2) return;

  const duration = Math.min(1100, Math.max(420, Math.abs(distance) * 0.55));
  const ease = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  let cancelled = false;
  const cancel = () => {
    cancelled = true;
  };
  window.addEventListener("wheel", cancel, { passive: true, once: true });
  window.addEventListener("touchstart", cancel, { passive: true, once: true });

  // `html { scroll-behavior: smooth }` animaría cada paso del rAF: se anula
  // durante el recorrido y se restaura al terminar. Con contenedor propio
  // (overlay) el scroll no pasa por el documento y no hay nada que anular.
  const restore = scroller ? () => {} : beginInstantScroll();

  let startTime: number | null = null;
  const step = (now: number) => {
    if (cancelled) {
      restore();
      return;
    }
    const started = startTime ?? now;
    startTime = started;
    const p = Math.min(1, (now - started) / duration);
    const y = start + (liveEnd() - start) * ease(p);
    if (scroller) scroller.scrollTop = y;
    else window.scrollTo(0, y);
    if (p < 1) requestAnimationFrame(step);
    else restore();
  };
  requestAnimationFrame(step);
}

type CaseIndexProps = {
  sections: CaseSection[];
};

/** Índice lateral del caso: números, subsecciones del bloque activo y progreso. */
export function CaseIndex({ sections }: CaseIndexProps) {
  const t = useTranslations("case");
  const { active, fillRef } = useCaseProgress(sections);
  const [hovered, setHovered] = useState<{
    section: number;
    sub?: number;
  } | null>(null);

  const hoveredTitle = hovered
    ? hovered.sub === undefined
      ? sections[hovered.section]?.title
      : sections[hovered.section]?.subsections?.[hovered.sub]?.title
    : undefined;
  const currentTitle = hoveredTitle ?? sections[active]?.title ?? "";

  return (
    <nav className={styles.index} aria-label={t("indexAria")}>
      <div className={styles.rail}>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.fill} ref={fillRef} />
        </span>
        <ol className={styles.list}>
          {sections.map((section, position) => (
            <li
              key={section.id}
              onMouseEnter={() => setHovered({ section: position })}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered({ section: position })}
              onBlur={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget as Node | null,
                  )
                ) {
                  setHovered(null);
                }
              }}
            >
              <a
                className={styles.link}
                href={`#${anchorId(section.id)}`}
                aria-label={`${section.number} ${section.title}`}
                aria-current={active === position ? "location" : undefined}
                onClick={(event) =>
                  scrollToAnchor(event, anchorId(section.id))
                }
              >
                <span className={styles.number}>{section.number}</span>
              </a>
              {hovered?.section === position &&
              section.subsections?.length ? (
                <ol className={styles.subList}>
                  {section.subsections.map((sub, subPosition) => (
                    <li key={sub.id}>
                      <a
                        className={styles.subLink}
                        href={`#${anchorId(sub.id)}`}
                        aria-label={`${sub.number} ${sub.title}`}
                        onClick={(event) =>
                          scrollToAnchor(event, anchorId(sub.id))
                        }
                        onMouseEnter={() =>
                          setHovered({ section: position, sub: subPosition })
                        }
                        onFocus={() =>
                          setHovered({ section: position, sub: subPosition })
                        }
                      >
                        <span className={styles.number}>{sub.number}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
      <p
        className={`${styles.current}${hovered ? ` ${styles.currentOn}` : ""}`}
        aria-hidden="true"
      >
        {currentTitle}
      </p>
    </nav>
  );
}

type CaseMobileBarProps = {
  sections: CaseSection[];
  back: ReactNode;
};

/** Barra móvil: Volver + índice desplegable con la lista completa. */
export function CaseMobileBar({ sections, back }: CaseMobileBarProps) {
  const t = useTranslations("case");
  const { active } = useCaseProgress(sections);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  // El estado abierto se refleja en el artículo del caso: los flotantes
  // (GH/demo) quedan atrás del panel mientras el índice está desplegado.
  const setIndexOpen = (next: boolean) => {
    setOpen(next);
    toggleRef.current
      ?.closest(".case")
      ?.setAttribute("data-case-index-open", String(next));
  };

  useEffect(() => {
    const root = toggleRef.current?.closest(".case");
    return () => root?.removeAttribute("data-case-index-open");
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIndexOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const total = String(sections.length).padStart(2, "0");
  const current = sections[active]?.number ?? sections[0]?.number ?? "01";

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    scrollToAnchor(event, id);
    setIndexOpen(false);
  };

  return (
    <div className={styles.mobile}>
      <div className={styles.bar}>
        {back}
        <button
          ref={toggleRef}
          className={`${styles.toggle}${open ? ` ${styles.toggleOpen}` : ""}`}
          type="button"
          aria-expanded={open}
          aria-controls="case-mobile-index"
          onClick={() => setIndexOpen(!open)}
        >
          <span>{t("index")}</span>
          <span className={styles.count}>
            {current}/{total}
          </span>
          <span className={styles.toggleIcon} aria-hidden="true" />
        </button>
      </div>
      <div
        id="case-mobile-index"
        className={styles.panel}
        hidden={!open}
      >
        <nav aria-label={t("indexAria")}>
          <ol className={styles.panelList}>
            {sections.map((section, position) => (
              <li key={section.id}>
                <a
                  className={styles.panelSection}
                  href={`#${anchorId(section.id)}`}
                  aria-current={active === position ? "location" : undefined}
                  onClick={(event) => go(event, anchorId(section.id))}
                >
                  <span className={styles.panelNumber}>{section.number}</span>
                  <span>{section.title}</span>
                </a>
                {section.subsections?.length ? (
                  <ol className={styles.panelSubList}>
                    {section.subsections.map((sub) => (
                      <li key={sub.id}>
                        <a
                          className={styles.panelSub}
                          href={`#${anchorId(sub.id)}`}
                          onClick={(event) => go(event, anchorId(sub.id))}
                        >
                          <span className={styles.panelNumber}>
                            {sub.number}
                          </span>
                          <span>{sub.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
