"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  Fragment,
  type MouseEvent,
} from "react";
import { ArrowLeft, Braces, MonitorPlay } from "lucide-react";
import {
  findCaseCurtain,
  leaveCaseCurtain,
  playCaseExitSweep,
} from "@/components/case-curtain";
import { CaseIndex, CaseMobileBar } from "@/components/case-index";
import { GithubLogo } from "@/components/footer-icons";
import { ActionButton } from "@/components/ui/action-button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import type { CaseBlock, CaseStudy } from "@/content/cases";
import {
  LOGO_CYCLE_MS,
  REDUCED_MOTION_QUERY,
} from "@/components/motion-config";
import { LogoAnim, logoAnimHtml } from "@/components/logo-anim";
import { scrollToY } from "@/lib/scroll";
import "./case.css";

type CaseViewProps = {
  study: CaseStudy;
  overlay?: boolean;
};

/* Mismos reveals que "Sobre mí": texto en cascada por palabra y elementos
   no textuales (figuras, tablas, reglas) como unidad. */
const textReveal = {
  effect: "rise",
  baseOpacity: 0,
  stagger: 0.04,
  duration: 0.8,
  rotation: 4,
  highlight: true,
  line: 20,
} as const;

const unitReveal = {
  split: false,
  effect: "wipe",
  baseOpacity: 0,
  duration: 0.8,
  line: 20,
} as const;

/**
 * Copy con marcado inline: los backticks se vuelven <code> y `**…**` <strong>.
 * Es una función, no un componente: ScrollReveal necesita ver el texto
 * resuelto para poder envolverlo palabra por palabra.
 */
function inlineText(text: string) {
  return text
    .split(/(`[^`]*`|\*\*[^*]+\*\*)/g)
    .map((part, index) => {
      if (!part) return null;
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code className="case__code" key={index}>
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
}

function CaseBlocks({ blocks }: { blocks: CaseBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p className="case__paragraph" key={index}>
                <ScrollReveal {...textReveal}>
                  <span className="case__tab" aria-hidden="true" />
                  {inlineText(block.text)}
                </ScrollReveal>
              </p>
            );
          case "figure":
            return (
              <ScrollReveal {...unitReveal} key={index}>
                <figure className="case__figure">
                  {block.figure.image ? (
                    <Image
                      className="case__figure-img"
                      src={block.figure.image}
                      alt={block.figure.alt ?? ""}
                      width={block.figure.width ?? 1200}
                      height={block.figure.height ?? 720}
                      sizes="(max-width: 720px) 100vw, 920px"
                      unoptimized={block.figure.image.endsWith(".svg")}
                    />
                  ) : null}
                  <figcaption>
                    {block.figure.label ? (
                      <span className="case__figure-label mono-label">
                        {block.figure.label}
                      </span>
                    ) : null}
                    <span className="case__figure-caption">
                      {block.figure.caption}
                    </span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            );
          case "table":
            return (
              <ScrollReveal {...unitReveal} key={index}>
                <figure className="case__table-figure">
                  {block.label || block.caption ? (
                    <figcaption className="case__figure-head">
                      {block.label ? (
                        <span className="case__figure-label mono-label">
                          {block.label}
                        </span>
                      ) : null}
                      {block.caption ? (
                        <span className="case__figure-caption">
                          {block.caption}
                        </span>
                      ) : null}
                    </figcaption>
                  ) : null}
                  <div className="case__table-wrap">
                    <table className="case__table">
                      <thead>
                        <tr>
                          {block.head.map((cell) => (
                            <th key={cell} scope="col">
                              {cell}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                data-label={block.head[cellIndex]}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </figure>
              </ScrollReveal>
            );
          case "callout":
            return (
              <ScrollReveal {...unitReveal} key={index}>
                <figure className="case__callout">
                  <span className="case__callout-value">{block.value}</span>
                  {block.unit ? (
                    <figcaption className="case__callout-caption">
                      {inlineText(block.unit)}
                    </figcaption>
                  ) : null}
                </figure>
              </ScrollReveal>
            );
          case "list":
            return (
              <ScrollReveal {...unitReveal} key={index}>
                <dl className="case__list">
                  {block.items.map((item) => (
                    <div className="case__list-row" key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{inlineText(item.value)}</dd>
                    </div>
                  ))}
                </dl>
              </ScrollReveal>
            );
          case "video":
            return (
              <ScrollReveal {...unitReveal} key={index}>
                <figure className="case__video">
                  <div className="case__video-frame">
                    <iframe
                      src={block.src}
                      title={block.title}
                      loading="lazy"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  {block.caption ? (
                    <figcaption className="case__figure-caption">
                      {block.caption}
                    </figcaption>
                  ) : null}
                </figure>
              </ScrollReveal>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

export function CaseView({ study, overlay = false }: CaseViewProps) {
  const t = useTranslations("case");
  const router = useRouter();
  const rootRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const backDesktopRef = useRef<HTMLButtonElement>(null);
  const backMobileRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);
  const navigatedRef = useRef(false);
  const externalCurtainRef = useRef<HTMLElement | null>(null);
  const ownCurtainStartRef = useRef(0);
  const orphanTimerRef = useRef(0);
  const [adoptedCurtain, setAdoptedCurtain] = useState(false);
  const [phase, setPhase] = useState<
    "enter" | "covering" | "covered" | "leaving" | "closing" | "done"
  >(overlay ? "enter" : "done");
  const loaded = phase === "leaving" || phase === "done";

  const goBack = useCallback(() => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  }, [router]);

  // Volver en página completa: barrido de salida antes de navegar (con
  // modificadores se abre en otra pestaña y no hay barrido).
  const handleBackLink = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    if (!playCaseExitSweep(goBack)) goBack();
  };

  // Vuelta: la cortina ya cubre. Se porta una copia al body para que
  // sobreviva a la navegación, se vuelve atrás y recién cuando la home está
  // visible la copia se retira con el barrido de salida.
  const finishClose = useCallback(() => {
    if (navigatedRef.current) return;
    navigatedRef.current = true;

    const clone = document.createElement("span");
    clone.className = "case__curtain is-covering";
    clone.dataset.startedAt = String(performance.now());
    clone.innerHTML = `<span class="case__curtain-logo">${logoAnimHtml(
      "black",
      "as-curtain-logo-close",
    )}</span>`;
    clone.setAttribute("aria-hidden", "true");
    document.body.appendChild(clone);

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      observer.disconnect();
      // Micro pausa en cyan pleno y mínimo un ciclo completo del logo
      // desde que la copia entró (la entrada y la salida se leen como
      // dos barridos distintos).
      const elapsed =
        performance.now() - Number(clone.dataset.startedAt ?? 0);
      const wait = Math.max(140, LOGO_CYCLE_MS - elapsed);
      window.setTimeout(() => {
        clone.classList.remove("is-covering");
        clone.classList.add("is-leaving");
        window.setTimeout(() => clone.remove(), 800);
      }, wait);
    };
    const observer = new MutationObserver(() => {
      if (!document.querySelector(".case--overlay")) reveal();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    // Failsafe: nunca dejar la pantalla tapada si la navegación no ocurre.
    window.setTimeout(reveal, 2000);

    goBack();
  }, [goBack]);

  // Entrada como overlay: bloquea el scroll del home y pausa su ScrollTrigger.
  useEffect(() => {
    if (!overlay) return;

    const html = document.documentElement;
    const body = document.body;
    const savedY = window.scrollY;
    const scrollbar = window.innerWidth - html.clientWidth;
    const previousOverflow = html.style.overflow;
    const previousPadding = body.style.paddingRight;
    const lastFocus = document.activeElement as HTMLElement | null;
    // El skip link del layout apunta a #contenido, que con el overlay abierto
    // queda tapado: mientras el caso está encima, apunta al propio overlay.
    const skipLink = document.querySelector<HTMLAnchorElement>(".skip-link");
    const previousSkipHref = skipLink?.getAttribute("href") ?? "#contenido";
    skipLink?.setAttribute("href", "#case-overlay");

    html.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    window.dispatchEvent(new CustomEvent("case:open"));
    const back = window.matchMedia("(max-width: 720px)").matches
      ? backMobileRef.current
      : backDesktopRef.current;
    back?.focus({ preventScroll: true });

    return () => {
      html.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      // El sitio usa scroll-behavior: smooth: se restaura la posición sin
      // animación para que el snap del ScrollTrigger no la intercepte.
      scrollToY(savedY, { instant: true });
      window.dispatchEvent(new CustomEvent("case:close"));
      skipLink?.setAttribute("href", previousSkipHref);
      lastFocus?.focus({ preventScroll: true });
    };
  }, [overlay]);

  // Cortina de entrada: dos frames para que el estado inicial (fuera de
  // pantalla) pinte sin transición y recién ahí barra desde la izquierda.
  // Si el botón ya disparó la cortina externa, el caso la adopta: el
  // barrido de entrada ya corrió (o está corriendo) en el clic y solo
  // falta la carga, con la pantalla cyan, hasta el barrido de salida.
  useEffect(() => {
    if (!overlay) return;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      // Un frame para no actualizar estado en el cuerpo del efecto.
      const reduced = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(reduced);
    }
    const external = findCaseCurtain();
    if (external && external.dataset.caseCurtain !== "leaving") {
      window.clearTimeout(orphanTimerRef.current);
      external.dataset.caseCurtain = "adopted";
      externalCurtainRef.current = external;
      if (!external.classList.contains("is-covering")) {
        requestAnimationFrame(() => external.classList.add("is-covering"));
      }
      const adopted = requestAnimationFrame(() => {
        setAdoptedCurtain(true);
        setPhase("covered");
      });
      return () => {
        cancelAnimationFrame(adopted);
        // Desmontaje real (p. ej. atrás del navegador): la cortina externa
        // vive en el body y hay que retirarla. El timer da el margen del
        // doble montaje de StrictMode, que readopta y lo cancela.
        orphanTimerRef.current = window.setTimeout(() => {
          if (external.dataset.caseCurtain === "adopted") {
            leaveCaseCurtain(external);
          }
        }, 0);
      };
    }
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setPhase("covering"));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [overlay]);

  // Cubierta: la cortina ya tapó la pantalla (fin de la transición de entrada,
  // con fallback por si no dispara).
  useEffect(() => {
    if (phase !== "covering") return;
    if (!ownCurtainStartRef.current) {
      ownCurtainStartRef.current = performance.now();
    }
    const timeout = window.setTimeout(() => setPhase("covered"), 700);
    return () => window.clearTimeout(timeout);
  }, [phase]);

  // Listo = imagen del hero cargada y mínimo un ciclo completo del logo
  // (2,8s) cumplido. Si la imagen no carga, la cortina queda pintada.
  // Con cortina externa, el ciclo arrancó en el clic del home.
  useEffect(() => {
    if (phase !== "covered") return;
    const min = 450;
    const start = performance.now();
    const startedAt = Number(
      externalCurtainRef.current?.dataset.startedAt ?? 0,
    );
    const entryDoneAt =
      startedAt > 0
        ? startedAt + LOGO_CYCLE_MS
        : ownCurtainStartRef.current + LOGO_CYCLE_MS;
    const readyAt = Math.max(start + min, entryDoneAt);
    let frame = 0;
    const tick = (now: number) => {
      const image =
        rootRef.current?.querySelector<HTMLImageElement>(".case__hero-img");
      const ready = image ? image.complete && image.naturalWidth > 0 : true;
      if (now >= readyAt && ready) {
        setPhase("leaving");
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  // La cortina salió: queda quieta fuera de pantalla. Si la entrada fue
  // la cortina externa del botón, su barrido de salida corre acá.
  useEffect(() => {
    if (phase !== "leaving") return;
    leaveCaseCurtain(externalCurtainRef.current);
    const timeout = window.setTimeout(() => setPhase("done"), 780);
    return () => window.clearTimeout(timeout);
  }, [phase]);

  // Vuelta: la cortina entra, cubre y recién ahí se navega atrás. El timeout
  // es fallback del transitionend.
  useEffect(() => {
    if (phase !== "closing") return;
    const timeout = window.setTimeout(finishClose, 900);
    return () => window.clearTimeout(timeout);
  }, [finishClose, phase]);

  const onCurtainTransitionEnd = (
    event: React.TransitionEvent<HTMLSpanElement>,
  ) => {
    if (event.propertyName !== "transform") return;
    if (phase === "covering") setPhase("covered");
    else if (phase === "closing") finishClose();
  };

  const close = useCallback(() => {
    if (!overlay || closingRef.current) return;
    closingRef.current = true;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      goBack();
      return;
    }
    setPhase("closing");
  }, [goBack, overlay]);

  // Escape y foco atrapado dentro del overlay.
  useEffect(() => {
    if (!overlay) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const root = rootRef.current;
      if (!root) return;
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [close, overlay]);

  const className = [
    "case",
    overlay ? "case--overlay" : "",
    loaded ? "is-loaded" : "",
    phase === "enter" ? "is-entering" : "",
    phase === "covered" ||
    phase === "leaving" ||
    phase === "closing" ||
    phase === "done"
      ? "is-covered"
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  const backContent = (
    <>
      <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
      <span>{t("back")}</span>
    </>
  );

  const backDesktop = overlay ? (
    <button
      ref={backDesktopRef}
      className="case__back"
      type="button"
      onClick={close}
    >
      {backContent}
    </button>
  ) : (
    <Link className="case__back" href="/" onClick={handleBackLink}>
      {backContent}
    </Link>
  );

  const backMobile = overlay ? (
    <button
      ref={backMobileRef}
      className="case__back"
      type="button"
      onClick={close}
    >
      {backContent}
    </button>
  ) : (
    <Link className="case__back" href="/" onClick={handleBackLink}>
      {backContent}
    </Link>
  );

  return (
    <article
      ref={rootRef}
      id={overlay ? "case-overlay" : "contenido"}
      tabIndex={overlay ? -1 : undefined}
      className={className}
      aria-labelledby="case-title"
      aria-busy={overlay ? !loaded : undefined}
      role={overlay ? "dialog" : "main"}
      aria-modal={overlay ? "true" : undefined}
    >
      <div className="case__scroll" ref={scrollRef}>
        <div className="case__layout">
          <aside className="case__rail">
            <div className="case__rail-top">{backDesktop}</div>
            <div className="case__rail-index">
              <CaseIndex sections={study.sections} />
            </div>
            <div className="case__rail-actions">
              {study.repo ? (
                <ActionButton
                  label={t("viewRepo")}
                  icon={<GithubLogo />}
                  tone="ink"
                  href={study.repo}
                  external
                  fullWidth
                />
              ) : null}
              {study.demo ? (
                <ActionButton
                  label={t("viewDemo")}
                  icon={<MonitorPlay size={18} strokeWidth={1.5} />}
                  tone="accent"
                  href={study.demo}
                  external
                  fullWidth
                />
              ) : null}
              {study.api ? (
                <ActionButton
                  label={t("viewApi")}
                  icon={<Braces size={18} strokeWidth={1.5} />}
                  tone="wip"
                  href={study.api}
                  external
                  fullWidth
                />
              ) : null}
            </div>
          </aside>

          <div className="case__main">
            <figure className="case-hero">
              <div className="case-hero__frame">
                <div className="case-hero__media">
                  <Image
                    className="case__hero-img"
                    src={study.image}
                    alt={study.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 720px) 100vw, calc(100vw - 232px)"
                  />
                </div>
                <div className="case-hero__shade" aria-hidden="true" />
                <div className="case-hero__inner">
                  <header className="case-hero__head">
                    <h1 className="case-hero__title" id="case-title">
                      <ScrollReveal {...textReveal}>{study.title}</ScrollReveal>
                    </h1>
                  </header>
                </div>
              </div>
            </figure>

            <CaseMobileBar sections={study.sections} back={backMobile} />

            <div className="case__content">
              <div className="case__body">
                {study.sections.map((section, position) => (
                  <Fragment key={section.id}>
                    {position > 0 ? (
                      <ScrollReveal {...unitReveal}>
                        <span
                          className="case__section-rule"
                          aria-hidden="true"
                        />
                      </ScrollReveal>
                    ) : null}
                    <section
                      className="case__section"
                      id={`caso-${section.id}`}
                      aria-labelledby={`caso-${section.id}-title`}
                    >
                    <header className="case__section-head">
                      <h2
                        className="case__section-title"
                        id={`caso-${section.id}-title`}
                      >
                        <ScrollReveal {...textReveal}>
                          {section.title}
                        </ScrollReveal>
                      </h2>
                      <ScrollReveal
                        {...unitReveal}
                        className="case__heading-rule-wrap"
                      >
                        <span
                          className="case__heading-rule"
                          aria-hidden="true"
                        />
                      </ScrollReveal>
                      <span
                        className="case__section-number mono-label"
                        aria-hidden="true"
                      >
                        <ScrollReveal {...textReveal}>
                          {section.number}
                        </ScrollReveal>
                      </span>
                    </header>
                    <div className="case__blocks">
                      <CaseBlocks blocks={section.blocks} />
                    </div>
                    {section.subsections?.map((sub) => (
                      <section
                        className="case__subsection"
                        id={`caso-${sub.id}`}
                        key={sub.id}
                        aria-labelledby={`caso-${sub.id}-title`}
                      >
                        <h3
                          className="case__subsection-title"
                          id={`caso-${sub.id}-title`}
                        >
                          <span className="case__subsection-label">
                            <ScrollReveal {...textReveal}>
                              {sub.title}
                            </ScrollReveal>
                          </span>
                          <ScrollReveal
                            {...unitReveal}
                            className="case__heading-rule-wrap"
                          >
                            <span
                              className="case__heading-rule"
                              aria-hidden="true"
                            />
                          </ScrollReveal>
                          <span
                            className="case__subsection-number mono-label"
                            aria-hidden="true"
                          >
                            <ScrollReveal {...textReveal}>
                              {sub.number}
                            </ScrollReveal>
                          </span>
                        </h3>
                        <div className="case__blocks">
                          <CaseBlocks blocks={sub.blocks} />
                        </div>
                      </section>
                    ))}
                    </section>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {(study.repo || study.demo || study.api) && (
        <div className="case__floats">
          {study.repo ? (
            <a
              className="case__float case__float--repo"
              href={study.repo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t("repoAria", { title: study.title })}
            >
              <GithubLogo />
            </a>
          ) : null}
          {study.demo ? (
            <a
              className="case__float case__float--demo"
              href={study.demo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t("demoAria", { title: study.title })}
            >
              <MonitorPlay size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : null}
          {study.api ? (
            <a
              className="case__float case__float--api"
              href={study.api}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t("apiAria", { title: study.title })}
            >
              <Braces size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      )}

      {overlay && (
        <span
          className={`case__curtain${
            !adoptedCurtain &&
            (phase === "covering" || phase === "covered")
              ? " is-covering"
              : ""
          }${!adoptedCurtain && phase === "leaving" ? " is-leaving" : ""}${
            phase === "closing" ? " is-closing" : ""
          }`}
          onTransitionEnd={onCurtainTransitionEnd}
          aria-hidden="true"
        >
          <span className="case__curtain-logo">
            <LogoAnim variant="black" />
          </span>
        </span>
      )}
    </article>
  );
}
