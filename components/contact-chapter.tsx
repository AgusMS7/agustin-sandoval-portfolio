"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { StrokeTextHandle } from "@/components/ui/stroke-text";
import { MOTION_QUERY, SNAP_DELAY, SNAP_DURATION, SNAP_EASE, SNAP_EPS, headerHeight } from "@/components/motion-config";
import { createResizeAnchor, isResizeSuppressed, keepProgressOnResize } from "@/components/resize-anchor";

type ContactChapterProps = {
  children: ReactNode;
  terminal?: ReactNode;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);
const easeInOutCubic = (value: number) =>
  value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

// Todos los valores son fracciones de la ventana en que el stage está fijo
// (q = 0 al pegarse, q = 1 al final del capítulo). Todo corre con scroll: la
// vuelta es exactamente la inversa.

// ── 09 → 10: formado ─────────────────────────────────────────────────────
// Todo el formado (outline → wipe → retiro) y la formación completa del ícono
// ocurren con el scroll y terminan en la parada de 10. La vuelta es la inversa.
const FORM_PREROLL = 0; // arranca apenas el stage se pega
const LEAD_START = 0; // desde dónde arranca el formado dentro de q
const FORM_SPAN = 0.5; // tramo de q que dura el outline + ícono: la mitad del pin, una pantalla por página
const APPEAR_SPAN = 0.1; // tramo del fade + escala inicial (menor = más rápido)
// La segunda página (dock del H2 + apertura de la terminal) arranca donde
// termina la formación: media pantalla cada una, sin zona muerta entre las dos.
const DOCK_AT = FORM_SPAN;

// Animación con tiempo (no atada al scroll): wipe del relleno + retiro del
// outline. Valores editables.
const FINISH_DURATION = 2; // segundos
const FINISH_EASE = "power1.out";

// Formación del ícono dentro del tramo de scroll (fracciones de drawQ/iconT).
const ICON_START = 0.25; // punto de drawQ donde arranca el ícono
const ICON_BAR = 0.3; // barra del título
const ICON_WINDOW = 0.55; // contorno de la ventana
const ICON_PROMPT = 0.4; // prompt, al final

/**
 * Top del elemento en coordenadas de documento, por cadena de `offsetTop`.
 * Ojo: si un ancestro es sticky, su `offsetTop` incluye el desplazamiento del
 * sticky, así que la cadena sola no es invariante (ver `stopAt`, que lo
 * descuenta). `rect + scrollY` tampoco sirve: con la sección pegada el rect
 * viene desplazado y la parada cae antes de tiempo.
 */
const layoutTop = (element: HTMLElement) => {
  let top = 0;
  let node: HTMLElement | null = element;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
};

/**
 * Escena 10: llegada de la preview de Contacto al salir de 09.
 *
 * El capítulo mide 150svh y la escena queda sticky 100svh. Un único
 * ScrollTrigger cubre desde la parada de 05 (el final del recorrido del
 * sticky de 09, donde la sección se libera) hasta el final del capítulo: 09 se
 * desvanece en el lugar y el H2 de Contacto se forma centrado (outline con
 * scroll; después relleno wipe y retiro del trazo como animación con tiempo).
 *
 * El snap tiene dos paradas (05 y 10) con estado asentado: bajando se cae
 * primero en 05 aunque haya overshoot y, con 05 asentado, el gesto siguiente
 * pasa a 10; subiendo desde 10 se vuelve exactamente a 05. Las paradas son
 * progresos del mismo trigger, así que se recalculan solas al refrescar en
 * cualquier tamaño de ventana.
 *
 * En mobile o reduced motion no se anima: queda el contenido en flujo.
 */
export function ContactChapter({ children, terminal }: ContactChapterProps) {
  const chapterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chapter = chapterRef.current;
    if (!chapter) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERY, () => {
        gsap.registerPlugin(ScrollTrigger);

        // Limpieza de triggers viejos sobre el capítulo o la sección 09: con
        // HMR quedan instancias de versiones anteriores conviviendo y ganando
        // la pelea de snap. Se eliminan antes de crear los nuestros.
        ScrollTrigger.getAll().forEach((trigger) => {
          const el = trigger.trigger as HTMLElement | undefined;
          if (
            el &&
            (el === chapter ||
              chapter.contains(el) ||
              el.closest("#sobre-mi") ||
              el.classList.contains("about-block"))
          ) {
          trigger.kill();
          pinTrigger?.kill();
          stopResizeAnchor();
          }
        });

        const lead = chapter.querySelector<HTMLElement>("[data-preview-lead]");
        // Stage fijado con pin de GSAP (mismo mecanismo que el hero): el
        // capítulo ya reserva el recorrido, así que el pin no agrega espaciado.
        const stageEl =
          chapter.querySelector<HTMLElement>(".contact-chapter__stage");
        const strokeTexts = lead
          ? Array.from(
              lead.querySelectorAll<HTMLElement & StrokeTextHandle>(
                "[data-stroke-text]",
              ),
            )
          : [];

        // Terminal de 11 montada en el mismo stage y el ícono de 10 que se
        // dibuja durante el formado (09→10).
        const terminalEl = chapter.querySelector<HTMLElement>("[data-terminal]");
        const footerScene =
          chapter.querySelector<HTMLElement>("[data-footer-scene]");
        const terminalContent = terminalEl
          ? Array.from(
              terminalEl.querySelectorAll<HTMLElement>("[data-terminal-content]"),
            )
          : [];
        const iconEl =
          chapter.querySelector<SVGElement>("[data-terminal-icon]") ?? null;
        const barPath =
          iconEl?.querySelector<SVGPathElement>("[data-terminal-bar]") ?? null;
        const windowPath =
          iconEl?.querySelector<SVGPathElement>("[data-terminal-window]") ?? null;
        const promptPath =
          iconEl?.querySelector<SVGPathElement>("[data-terminal-prompt]") ?? null;
        const windowLength = windowPath?.getTotalLength() ?? 0;
        const promptLength = promptPath?.getTotalLength() ?? 0;
        if (barPath) barPath.style.transformOrigin = "left center";
        if (windowPath) windowPath.style.strokeDasharray = `${windowLength}`;
        if (promptPath) promptPath.style.strokeDasharray = `${promptLength}`;

        // Medidas del morph 10→11.
        let dockScale = 0.5;
        let dockX = 0;
        let dockY = 0;
        // Inset inicial del clip = bounds exactos del ícono dentro de la
        // terminal (container transform de Material).
        let clipTop = 50;
        let clipRight = 50;
        let clipBottom = 50;
        let clipLeft = 50;
        let lastDock = 0;

        const blocks = document.querySelectorAll<HTMLElement>(".about-block");
        const lastBlock = blocks[blocks.length - 1] ?? null;
        const aboutStory =
          document.querySelector<HTMLElement>("#sobre-mi") ?? null;
        const storyWrap = aboutStory?.parentElement ?? null;
        // Contenido de 09: se congela entero con `position: fixed` durante el
        // handoff. El alto de la sección se fija al mismo valor para que el
        // flujo no cambie y el sticky no se entere.
        const aboutInner =
          aboutStory?.querySelector<HTMLElement>(":scope > .wrap") ?? null;

        // Recorrido máximo del sticky de 09 (el spacer del wrapper). Se mide
        // del DOM para no acoplarse a los svh del CSS; el fallback replica el
        // diseño actual (100svh - header).
        const stickyTravel = () =>
          storyWrap && aboutStory
            ? Math.max(0, storyWrap.offsetHeight - aboutStory.offsetHeight)
            : Math.max(0, window.innerHeight - headerHeight());

        // Parada 05: el bloque 05 justo debajo del header una vez liberado el
        // sticky (la misma posición a la que llega el click en el último item
        // del índice del rail).
        //
        // En desktop la sección de 09 es sticky y su `offsetTop` incluye el
        // desplazamiento del sticky. Ese desplazamiento entra en la cadena del
        // bloque, así que se descuenta para obtener la posición natural
        // (invariante: no depende de dónde esté pegada la sección al
        // refrescar). Después se suma el recorrido del sticky para quedar en
        // la posición liberada.
        const stopAt = () => {
          if (!lastBlock) return layoutTop(chapter);
          const naturalTop =
            layoutTop(lastBlock) - (aboutStory?.offsetTop ?? 0);
          return naturalTop + stickyTravel() - headerHeight();
        };

        // Última parada asentada. `null` = todavía no hubo snap desde que se
        // entró al rango: el primer gesto hacia abajo cae en 05 (gracia ante
        // overshoot) y no salta directo a 10.
        let settled: number | null = null;
        // Skip del próximo snap para la navegación programática del header:
        // mismo contrato que la región A (una vez, cerca de la posición).
        let skipSnapAt: number | null = null;
        // Conserva el progreso al redimensionar (mismo helper que el hero).
        const resizeAnchor = createResizeAnchor();
        // Modo debug (?debug=1): markers y una caja con progreso, settled y
        // la parada de preview.
        const debug =
          new URLSearchParams(window.location.search).get("debug") === "1";
        let debugEl: HTMLElement | null = null;
        if (debug) {
          debugEl = document.createElement("div");
          debugEl.className = "scroll-debug scroll-debug--b";
          debugEl.setAttribute("aria-hidden", "true");
          document.body.appendChild(debugEl);
        }
        let lastDebugPaint = 0;
        let debugTimer: ReturnType<typeof setTimeout> | undefined;
        // `trigger` se declara después: la caja recién pinta cuando existe.
        let triggerReady = false;
        const paintDebug = () => {
          if (!debug || !debugEl || !triggerReady) return;
          const now = performance.now();
          const remaining = 100 - (now - lastDebugPaint);
          if (remaining > 0) {
            // Borde de salida del throttle: sin él, el último paint de un
            // tween de snap que cae dentro de los 100ms del anterior se
            // pierde y, como en reposo nadie vuelve a pintar, la caja queda
            // con el progreso de hasta 100ms antes del asentamiento
            // (progress ≠ settled y el start derivado, falso). El timer
            // repinta una sola vez con los valores ya asentados.
            debugTimer ??= setTimeout(() => {
              debugTimer = undefined;
              paintDebug();
            }, remaining);
            return;
          }
          lastDebugPaint = now;
          debugEl.textContent = `B · pin ${Math.round(trigger.end - trigger.start)}px · progress ${trigger.progress.toFixed(3)} · settled ${settled === null ? "null" : settled.toFixed(3)} · preview ${previewAt().toFixed(3)} · stage ${stageAt.toFixed(3)}`;
        };
        // Ventana de asentamiento al tocar un acordeón: su alto cambia, el
        // refresh recalcula las paradas y GSAP reinicia su snap aunque no haya
        // gesto del usuario. Mientras dura, snapTo devuelve el progreso tal
        // cual: nunca se anima hacia medidas viejas ni se interrumpe un tween
        // a mitad de camino (eso dejaba la vista varada entre paradas).
        const SETTLE_AFTER_TOGGLE_MS = 1200;
        const SETTLE_AFTER_REFRESH_MS = 400;
        let settleUntil = 0;
        const settle = (ms: number) => {
          settleUntil = Math.max(settleUntil, performance.now() + ms);
        };
        let refreshing = false;
        // Progreso del trigger en el que el stage queda fijo: el formado corre
        // de ahí al final, así el texto se arma centrado en pantalla.
        let stageAt = 0;

        // Progreso exacto donde termina el formado: misma normalización que
        // usa `paint` (formBase → q → drawQ). Así el snap siempre cae con el
        // texto y el ícono al 100%, en cualquier tamaño de ventana.
        const previewAt = () => {
          const formBase = Math.max(0, stageAt - FORM_PREROLL);
          return formBase + FORM_SPAN * (1 - formBase);
        };
        // Ventana del handoff de 09. Es solo lectura: no crea triggers, no
        // pinea y no toca el snap. El contramovimiento por transform no altera
        // offsetTop, así que las medidas existentes quedan intactas.
        let handoffAt = 0;
        let handoffSpan = 0.0001;
        let handoffApplied = false;
        let handoffTouched = false;
        // Posición a la que se congela el bloque y distancia entre ese scroll
        // real y la parada 05: el desfase a corregir al volver.
        let holdTop = 0;
        let holdCorrection = 0;
        const painted = { lead: -1, appear: -1 };

        let movingDown = true;
        let lastProgress = 0;
        const setLead = (value: number) => {
          strokeTexts.forEach((el) => el.strokeTextSetProgress?.(clamp01(value)));
        };

        // Segunda parte del formado: ya con el outline completo, el wipe del
        // relleno y el retiro del trazo corren con tiempo propio.
        let outlineEnd = 0.5;
        let finishMode: "idle" | "running" | "done" | "back" = "idle";
        const finishState = { p: 0.5 };
        let finishTween: gsap.core.Tween | null = null;

        const playFinish = () => {
          if (!finishTween) {
            finishTween = gsap.to(finishState, {
              p: 1,
              duration: FINISH_DURATION,
              ease: FINISH_EASE,
              paused: true,
              onUpdate: () => setLead(finishState.p),
              onComplete: () => {
                finishMode = "done";
              },
              onReverseComplete: () => {
                finishMode = "idle";
                painted.lead = -1;
              },
            });
          }
          finishTween.play();
          finishMode = "running";
        };

        const resetFinish = () => {
          finishTween?.kill();
          finishTween = null;
          finishMode = "idle";
          finishState.p = outlineEnd;
          painted.lead = -1;
        };



        const clearContentHold = () => {
          if (aboutInner) {
            aboutInner.style.position = "";
            aboutInner.style.top = "";
            aboutInner.style.left = "";
            aboutInner.style.width = "";
            aboutInner.style.margin = "";
          }
          if (aboutStory) aboutStory.style.height = "";
          handoffApplied = false;
        };

        const clearHandoff = () => {
          if (!aboutStory) return;
          aboutStory.style.opacity = "";
          aboutStory.removeAttribute("inert");
          clearContentHold();
        };

        const applyHandoff = (progress: number) => {
          if (!aboutStory) return;
          const t = clamp01((progress - handoffAt) / handoffSpan);
          if (t <= 0) {
            if (handoffTouched) {
              clearHandoff();
              handoffTouched = false;
            }
            return;
          }
          handoffTouched = true;
          // Invisible deja de interceptar clicks sobre lo que viene y sale
          // del orden de foco mientras está tapado.
          aboutStory.toggleAttribute("inert", true);
          aboutStory.style.opacity = t >= 1 ? "0" : (1 - t).toFixed(3);
          if (t >= 1) return;
          if (!movingDown) {
            // El enganche ocurre uno o dos px después de la parada 05. Al
            // volver, se corrige ese resto en el último tramo (con la vista
            // ya casi opaca) para que la liberación coincida con la posición
            // natural y no se vea el salto.
            if (handoffApplied && aboutInner) {
              // Reparte la corrección en el último 20% del regreso, ya con la
              // opacidad alta pero sin un desplazamiento perceptible.
              const correction = clamp01((0.2 - t) / 0.2);
              aboutInner.style.top = `${(
                holdTop +
                holdCorrection * correction
              ).toFixed(2)}px`;
            }
            return;
          }
          // Se congela en el lugar y así queda también al volver: en t = 0 la
          // posición fija coincide con la natural y se libera sin salto.
          // Misma lógica que el encabezado y el índice (el navegador mantiene
          // el `fixed` sin repintado por frame); el alto fijado conserva el
          // layout original.
          if (!handoffApplied && aboutInner && movingDown) {
            handoffApplied = true;
            const rect = aboutInner.getBoundingClientRect();
            holdTop = rect.top;
            holdCorrection = window.scrollY - stopAt();
            // Alto fraccionario exacto: redondear a entero movía el layout
            // (y la parada del sticky) hasta 1px.
            const lockHeight = aboutStory.getBoundingClientRect().height;
            aboutStory.style.height = `${lockHeight}px`;
            aboutInner.style.position = "fixed";
            // Sin redondeo: un decimal de diferencia se ve como desfase.
            aboutInner.style.top = `${rect.top}px`;
            aboutInner.style.left = `${rect.left}px`;
            aboutInner.style.width = `${rect.width}px`;
            aboutInner.style.margin = "0";
          }
        };

        const paint = (progress: number) => {
          const delta = progress - lastProgress;
          if (Math.abs(delta) > 0.0002) movingDown = delta > 0;
          lastProgress = progress;
          // `FORM_PREROLL` corre el inicio del formado unos píxeles antes de
          // que el stage termine de pegarse.
          const formBase = Math.max(0, stageAt - FORM_PREROLL);
          // Si el documento ya no puede scrollear más, la página final está
          // completa: el end del capítulo puede quedar unos px más allá del
          // máximo alcanzable (medido: 28px) y el dock nunca llegaría a 1,
          // dejando la terminal en `inert`.
          const atDocumentEnd =
            progress > 0.5 &&
            window.scrollY >=
              document.documentElement.scrollHeight - window.innerHeight - 1;
          const q = atDocumentEnd
            ? 1
            : clamp01(
                (progress - formBase) / Math.max(0.0001, 1 - formBase),
              );
          const drawQ = clamp01((q - LEAD_START) / FORM_SPAN);
          if (finishMode === "idle") {
            // El scroll dibuja solo el outline; el ícono se completa acá.
            const lead = drawQ * outlineEnd;
            if (lead !== painted.lead) {
              painted.lead = lead;
              setLead(lead);
            }
            if (drawQ >= 1 && movingDown) playFinish();
          } else if (finishMode === "running" || finishMode === "done") {
            // Solo se deshace al volver hacia 09. Entre 10 y 11 el texto
            // queda formado aunque suba el scroll.
            if (!movingDown && q < FORM_SPAN) {
              finishTween?.reverse();
              finishMode = "back";
            }
          } else if (finishMode === "back") {
            if (movingDown || q >= FORM_SPAN) {
              finishTween?.play();
              finishMode = "running";
            }
          }
          // Aparece desde el centro: escala sutil con el origen del título.
          const appear = clamp01(q / APPEAR_SPAN);
          if (appear !== painted.appear && lead) {
            painted.appear = appear;
            lead.style.opacity = appear.toFixed(3);
            lead.style.transform = `scale(${(0.9 + 0.1 * appear).toFixed(4)})`;
          }

          // Formación del ícono: ocurre dentro de 09→10, cuando el texto ya
          // está casi formado.
          // El ícono se forma completo dentro del tramo de scroll.
          const iconT = clamp01((drawQ - ICON_START) / (1 - ICON_START));
          const barT = clamp01(iconT / ICON_BAR);
          const windowT = clamp01((iconT - ICON_BAR * 0.5) / ICON_WINDOW);
          const promptT = clamp01(
            (iconT - (1 - ICON_PROMPT)) / ICON_PROMPT,
          );
          if (barPath) {
            barPath.style.transform = `scaleX(${barT.toFixed(4)})`;
          }
          if (windowPath) {
            windowPath.style.strokeDashoffset = `${(windowLength * (1 - windowT)).toFixed(2)}`;
          }
          if (promptPath) {
            promptPath.style.strokeDashoffset = `${(promptLength * (1 - promptT)).toFixed(2)}`;
          }

          // 10→11: el mismo H2 se achica y se ubica arriba a la izquierda; la
          // terminal se abre desde el centro y queda operativa.
          const dockT = clamp01((q - DOCK_AT) / (1 - DOCK_AT));
          const dockEase = easeInOutCubic(dockT);
          const openT = easeOutCubic(dockT);

          if (lead) {
            if (dockT > 0) {
              const scale = 1 - (1 - dockScale) * dockEase;
              lead.style.transformOrigin = "left top";
              lead.style.transform = `translate(${(dockX * dockEase).toFixed(2)}px, ${(dockY * dockEase).toFixed(2)}px) scale(${scale.toFixed(4)})`;
            } else if (lastDock > 0 && appear >= 1) {
              lead.style.transformOrigin = "";
              lead.style.transform = "scale(1)";
            }
          }

          if (iconEl) {
            if (dockT > 0) {
              // El ícono hace un micro "press" y se apaga en el primer 30%;
              // el contenido de la terminal entra después (crossfade).
              const fade = 1 - clamp01(dockT / 0.3);
              const press =
                1 + 0.1 * Math.sin(Math.PI * clamp01(dockT / 0.35));
              iconEl.style.transformOrigin = "center";
              iconEl.style.transform = `scale(${press.toFixed(4)})`;
              iconEl.style.opacity = fade.toFixed(3);
            } else if (lastDock > 0) {
              iconEl.style.transform = "";
              iconEl.style.opacity = "";
            }
          }

          if (terminalEl) {
            const visible = dockT > 0;
            terminalEl.style.visibility = visible ? "visible" : "hidden";
            terminalEl.style.pointerEvents = visible ? "" : "none";
            terminalEl.dataset.open = visible ? "true" : "false";
            if (visible) {
              // La ventana nace de los bounds del ícono y se expande con
              // ease-out; el contenido hace crossfade recién en la segunda
              // mitad (container transform).
              const remain = 1 - openT;
              terminalEl.style.clipPath =
                dockT >= 1
                  ? "inset(0% 0% 0% 0%)"
                  : `inset(${(clipTop * remain).toFixed(2)}% ${(clipRight * remain).toFixed(2)}% ${(clipBottom * remain).toFixed(2)}% ${(clipLeft * remain).toFixed(2)}%)`;
              const contentT = clamp01((dockT - 0.45) / 0.4);
              terminalContent.forEach((el) => {
                el.style.opacity = contentT.toFixed(3);
                el.style.transform = `translateY(${((1 - contentT) * 8).toFixed(2)}px)`;
              });
              // Umbral casi final: el snap no da exactamente 1 por milésimas.
              terminalEl.toggleAttribute("inert", dockT < 0.98);
            } else {
              terminalEl.toggleAttribute("inert", true);
            }
          }
          // El footer es parte de 11: lo revela el CSS (data-ready) cuando la
          // terminal terminó de abrirse.
          if (terminalEl) {
            terminalEl.dataset.ready = dockT >= 0.85 ? "true" : "false";
            // El footer es parte de 11: mientras está oculto no es
            // focusable (P18).
            footerScene?.toggleAttribute("inert", dockT < 0.85);
          }
          lastDock = dockT;
          applyHandoff(progress);
          paintDebug();
        };

        const trigger = ScrollTrigger.create({
          trigger: chapter,
          start: () => stopAt(),
          end: "bottom bottom",
          invalidateOnRefresh: true,
          markers: debug,
          // El pin vive en su propio trigger (abajo): acá solo se pinta.
          // Pinneado desde `stopAt()` el stage quedaba fijo 610px abajo y las
          // dos páginas de contacto se veían corridas.
          onRefreshInit: () => {
            // Se suelta el hold del handoff ANTES de que ScrollTrigger
            // recalcule start/end: `stopAt()` depende del layout de Sobre mí
            // y con el alto fijado el pin quedaba desviado.
            clearHandoff();
          },
          onRefresh: (self) => {
            const span = Math.max(1, self.end - self.start);
            const top = layoutTop(chapter);
            stageAt = clamp01((top - self.start) / span);
            // El corte entre outline y wipe lo informa StrokeText según sus
            // duraciones editables (drawDuration, fillDelay, stagger).
            outlineEnd = strokeTexts[0]?.strokeTextOutlineEnd ?? 0.5;
            if (finishMode === "idle") finishState.p = outlineEnd;
            // Handoff: desde la parada 05, 60% de viewport como máximo (o el
            // pin del stage si está más cerca).
            const base = stopAt();
            handoffAt = clamp01((base - self.start) / span);
            handoffSpan = Math.max(
              0.0001,
              Math.min(stageAt, handoffAt + (window.innerHeight * 0.6) / span) -
                handoffAt,
            );
            // Medidas del dock: el H2 de preview se achica hasta el tamaño H2
            // y se ubica en el borde superior izquierdo del wrap.
            const wrapEl = lead?.closest<HTMLElement>(".wrap");
            const displaySize = lead
              ? Number.parseFloat(getComputedStyle(lead).fontSize)
              : 0;
            const probe = document.createElement("span");
            probe.style.cssText =
              "position:absolute;left:-9999px;visibility:hidden;font-size:var(--fs-h2)";
            chapter.appendChild(probe);
            const h2Size = Number.parseFloat(getComputedStyle(probe).fontSize);
            probe.remove();
            dockScale = displaySize && h2Size ? h2Size / displaySize : 0.5;
            dockX = (wrapEl?.offsetLeft ?? 0) - (lead?.offsetLeft ?? 0);
            dockY = 108 - (lead?.offsetTop ?? 0);
            // Se mide el ícono sin el pulso de la apertura.
            if (iconEl) iconEl.style.transform = "";
            if (terminalEl) {
              const terminalRect = terminalEl.getBoundingClientRect();
              const iconRect = iconEl?.getBoundingClientRect() ?? terminalRect;
              const width = terminalRect.width || 1;
              const height = terminalRect.height || 1;
              clipTop =
                clamp01((iconRect.top - terminalRect.top) / height) * 100;
              clipLeft =
                clamp01((iconRect.left - terminalRect.left) / width) * 100;
              clipRight =
                100 -
                clamp01((iconRect.right - terminalRect.left) / width) * 100;
              clipBottom =
                100 -
                clamp01((iconRect.bottom - terminalRect.top) / height) * 100;
            }
            painted.lead = -1;
            painted.appear = -1;
            paint(self.progress);
          },
          onUpdate: (self) => paint(self.progress),
          // Al salir hacia arriba se vuelve a entrar desde afuera: el primer
          // gesto hacia abajo debe caer otra vez en 05.
          onLeaveBack: () => {
            settled = null;
            clearHandoff();
            resetFinish();
            setLead(0);
          },
          snap: {
            snapTo: (value, self) => {
              if (refreshing || performance.now() < settleUntil) {
                return value;
              }
              if (isResizeSuppressed(resizeAnchor)) return value;
              // Fuera del tramo del trigger no hay snap (mismo criterio que
              // el hero): evita que un refresh arrastre la vista a una parada.
              const st = self ?? null;
              if (
                st &&
                (window.scrollY < st.start - 1 || window.scrollY > st.end + 1)
              ) {
                return value;
              }
              const preview = previewAt();
              const targets = [0, preview, 1];
              const direction = self?.direction ?? 1;
              const current = self?.progress ?? value;

              if (skipSnapAt !== null) {
                const at = skipSnapAt;
                skipSnapAt = null;
                if (Math.abs(current - at) <= 0.05) return value;
              }

              // Parado en el ancla: el refresh y la animación del snap vuelven
              // a evaluar el callback; sin este corte empujaban a la parada
              // siguiente sin gesto del usuario. Se devuelve el ancla exacta
              // para que progress y settled no queden con un resto.
              if (settled !== null && Math.abs(current - settled) <= SNAP_EPS) {
                return settled;
              }

              if (direction < 0) {
                settled =
                  [...targets]
                    .reverse()
                    .find((target) => target < current - SNAP_EPS) ?? 0;
                return settled;
              }

              // Bajando: con ninguna parada asentada se cae en 05 (gracia
              // ante overshoot); después avanza parada por parada.
              if (settled === null) {
                settled = 0;
                return 0;
              }
              settled = targets.find((target) => target > current + SNAP_EPS) ?? 1;
              return settled;
            },
            duration: SNAP_DURATION,
            delay: SNAP_DELAY,
            ease: SNAP_EASE,
            directional: false,
            inertia: false,
          },
          onSnapComplete: (self) => {
            const targets = [0, previewAt(), 1];
            settled = targets.reduce(
              (best, target) =>
                Math.abs(target - self.progress) <
                Math.abs(best - self.progress)
                  ? target
                  : best,
              0,
            );
          },
        });

        // Pin del stage: arranca cuando el stage toca el top y se libera
        // junto con el final del capítulo (el mismo `end` del paint). Así el
        // contenido fijo ocupa la pantalla completa y no queda corrido hacia
        // abajo. Mismo mecanismo que el hero (pin de GSAP), sin pinSpacing
        // porque el capítulo ya reserva el recorrido.
        const pinTrigger = stageEl
          ? ScrollTrigger.create({
              trigger: stageEl,
              start: "top top",
              end: () => trigger.end,
              pin: stageEl,
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            })
          : null;

        // Mismo sistema que el hero: al redimensionar se conserva el progreso
        // y el ancla del snap se re-deriva sobre la parada más cercana.
        const stopResizeAnchor = keepProgressOnResize(
          resizeAnchor,
          () => trigger,
          (progress) => {
            const targets = [0, previewAt(), 1];
            settled = targets.reduce(
              (best, target) =>
                Math.abs(target - progress) < Math.abs(best - progress)
                  ? target
                  : best,
              0,
            );
            skipSnapAt = progress;
          },
        );

        triggerReady = true;
        paintDebug();

        // Navegación del header hacia esta región: "Contacto" aterriza en la
        // parada preview (H2 formado), no en el tope del capítulo.
        const onContactGoto = (event: Event) => {
          const detail = (event as CustomEvent<{ stop?: string }>).detail;
          if (!detail?.stop) return;
          const progress =
            detail.stop === "terminal"
              ? 1
              : detail.stop === "preview"
                ? previewAt()
                : 0;
          settled = progress;
          skipSnapAt = progress;
          const y = trigger.start + (trigger.end - trigger.start) * progress;
          const html = document.documentElement;
          const previousBehavior = html.style.scrollBehavior;
          html.style.scrollBehavior = "auto";
          window.scrollTo(0, y);
          html.style.scrollBehavior = previousBehavior;
          ScrollTrigger.update();
          event.preventDefault();
        };
        window.addEventListener("contact:goto", onContactGoto);

        // Un click en el índice no debe ser absorbido por el snap: se llega
        // al bloque elegido y el estado queda neutro.
        const onRailClick = (event: Event) => {
          const target = event.target as HTMLElement | null;
          if (target?.closest("[data-about-rail]")) settled = null;
          if (target?.closest(".about-question__summary")) {
            settle(SETTLE_AFTER_TOGGLE_MS);
          }
        };
        document.addEventListener("click", onRailClick, true);

        // Los acordeones de 09 cambian el alto de la sección (y con eso la
        // parada 05 y el capítulo entero). Se observa el tamaño y se refresca
        // el trigger cuando el layout se asienta: así la parada sigue al
        // contenido en vivo, sin quedar vieja hasta el próximo resize.
        let refreshTimer: ReturnType<typeof setTimeout> | undefined;
        let lastHeight = aboutStory?.offsetHeight ?? 0;
        let lastRefreshY = window.scrollY;
        let refreshWaits = 0;
        const runRefresh = () => {
          const y = window.scrollY;
          // Un refresh a mitad de un scroll suave (click en el índice y
          // acordeón enseguida) descuadra las mediciones y el estado del
          // reveal del hero: se espera a que el scroll esté quieto.
          if (Math.abs(y - lastRefreshY) > 1 && refreshWaits < 20) {
            lastRefreshY = y;
            refreshWaits += 1;
            refreshTimer = setTimeout(runRefresh, 100);
            return;
          }
          refreshTimer = undefined;
          refreshWaits = 0;
          refreshing = true;
          // Refresh SOLO de esta instancia: el global revierte todos los
          // pins (hero incluido) y resetea el scroll a 0, dejando la página
          // en un estado inconsistente (contenido oculto, pointer-events
          // bloqueado). La instancia recalcula su start desde el layout real
          // sin tocar el resto.
          trigger.refresh();
          refreshing = false;
          lastRefreshY = window.scrollY;
          settle(SETTLE_AFTER_REFRESH_MS);
          // Al cerrar un acordeón arriba del bloque 05 la parada baja y la
          // vista quedaría entre paradas (el snap parece moverse). Si estábamos
          // asentados en 05 se re-ancla a la nueva parada, conservando el
          // bloque bajo el header. Abriendo no se toca: el panel se lee y el
          // próximo gesto vuelve a caer en 05.
          const stop = stopAt();
          const settledY = window.scrollY;
          if (Math.abs(settledY - trigger.end) <= 6) {
            settled = 1;
          } else if (Math.abs(settledY - stop) <= 6) {
            settled = 0;
          } else if (
            settled === 0 &&
            settledY > stop &&
            settledY - stop <= window.innerHeight
          ) {
            window.scrollTo(0, stop);
            settled = 0;
          } else if (settled === 0 && settledY < stop) {
            settled = null;
          }
        };
        const scheduleRefresh = () => {
          if (refreshTimer) clearTimeout(refreshTimer);
          refreshWaits = 0;
          lastRefreshY = window.scrollY;
          refreshTimer = setTimeout(runRefresh, 220);
        };
        const onStoryResize = () => {
          // El handoff fija el alto de la story: ese cambio no es contenido
          // nuevo y no debe programar un refresh (el refresh medía con el
          // layout congelado y movía el start del pin en cada ciclo).
          if (handoffApplied) return;
          const height = aboutStory?.offsetHeight ?? 0;
          if (height === lastHeight) return;
          lastHeight = height;
          scheduleRefresh();
        };
        const resizeObserver =
          typeof ResizeObserver !== "undefined" && aboutStory
            ? new ResizeObserver(onStoryResize)
            : null;
        if (aboutStory) resizeObserver?.observe(aboutStory);

        return () => {
          if (refreshTimer) clearTimeout(refreshTimer);
          if (debugTimer) clearTimeout(debugTimer);
          resizeObserver?.disconnect();
          document.removeEventListener("click", onRailClick, true);
          window.removeEventListener("contact:goto", onContactGoto);
          clearHandoff();
          resetFinish();
          footerScene?.removeAttribute("inert");
          debugEl?.remove();
          if (lead) {
            lead.style.opacity = "";
            lead.style.transform = "";
            lead.style.transformOrigin = "";
          }
          if (iconEl) {
            iconEl.style.opacity = "";
            iconEl.style.transform = "";
            iconEl.style.transformOrigin = "";
          }
          terminalContent.forEach((el) => {
            el.style.opacity = "";
            el.style.transform = "";
          });
          trigger.kill();
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="contact-chapter" id="contacto" ref={chapterRef}>
      <div className="contact-chapter__stage">
        <div className="contact-chapter__scene contact-chapter__preview">
          {children}
        </div>
        {terminal ? (
          <div className="contact-chapter__scene contact-chapter__terminal">
            {terminal}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default ContactChapter;
