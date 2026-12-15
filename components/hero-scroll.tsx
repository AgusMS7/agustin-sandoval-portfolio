"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { Icon } from "@/components/icon";
import {
  MOTION_QUERY,
  REDUCED_MOTION_QUERY,
  SCROLL_SCRUB,
  SNAP_DELAY,
  SNAP_DURATION,
  SNAP_EASE,
  SNAP_EPS,
  headerHeight,
} from "@/components/motion-config";
import { Marquee } from "@/components/proof-band";
import { setRevealLineDriver } from "@/components/ui/scroll-reveal";

type HeroScrollProps = {
  hero: ReactNode;
  intro: ReactNode;
  historyIntro: ReactNode;
  timelineIntro: ReactNode;
  aboutIntro: ReactNode;
};

const displayProjects = projects.slice(0, 4);

const MILESTONE_GAP = 24;
const DEFAULT_NODE_WIDTH = 360;
const HEADER_OFFSET = 108;
const TITLE_FINAL_SCALE = 0.62;
const SHIP_FINAL_SCALE = 0.6;

export function HeroScroll({
  hero,
  intro,
  historyIntro,
  timelineIntro,
  aboutIntro,
}: HeroScrollProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(MOTION_QUERY, () => {
        const acid = stage.querySelector<HTMLElement>(".hero-acid");
        const heroTexts = stage.querySelectorAll<HTMLElement>("[data-hero-text]");
        const heroCta = stage.querySelector<HTMLElement>("[data-hero-cta]");
        const nextScene = stage.querySelector<HTMLElement>(".hero-scene--next");
        const introCopy = stage.querySelector<HTMLElement>(".intro-copy");
        const projectsScene = stage.querySelector<HTMLElement>(
          ".hero-scene--projects",
        );
        const historyScene = stage.querySelector<HTMLElement>(
          ".hero-scene--history",
        );
        const historyTitle = stage.querySelector<HTMLElement>(
          ".history-intro__title",
        );
        const historyArrow = stage.querySelector<HTMLElement>(".history-arrow");
        const timelineScene = stage.querySelector<HTMLElement>(
          ".hero-scene--timeline",
        );
        const aboutScene = stage.querySelector<HTMLElement>(
          ".hero-scene--about",
        );
        const aboutTitle =
          aboutScene?.querySelector<HTMLElement>(".about-title") ?? null;
        const aboutPortrait =
          aboutScene?.querySelector<HTMLElement>(".about-intro__portrait") ??
          null;
        const aboutStory =
          stage.ownerDocument.querySelector<HTMLElement>("#sobre-mi");
        const aboutHeads = aboutStory
          ? Array.from(
              aboutStory.querySelectorAll<HTMLElement>(".about-block__head"),
            )
          : [];

        const timelineNodes = Array.from(
          stage.querySelectorAll<HTMLElement>("[data-timeline-node]"),
        );
        const timelineStatus = stage.ownerDocument.querySelector<HTMLElement>(
          "[data-timeline-status]",
        );
        const timelineTrack = stage.querySelector<HTMLElement>(
          "[data-timeline-track]",
        );
        const track = stage.querySelector<HTMLElement>(".projects-track");
        const panels = Array.from(
          stage.querySelectorAll<HTMLElement>(".project-panel--project"),
        );
        const fill = stage.querySelector<HTMLElement>(".projects-progress__fill");
        const label = stage.querySelector<HTMLElement>(
          ".projects-progress__label",
        );
        const headerInfo = gsap.utils.toArray<HTMLElement>("[data-header-info]");
        const headerLinks = gsap.utils.toArray<HTMLElement>("[data-header-links]");

        // Declarada antes de los callbacks: ScrollTrigger puede invocar
        // onRefresh/onUpdate durante la creación del timeline.
        // eslint-disable-next-line prefer-const
        let tl!: gsap.core.Timeline;

        // Modo debug (?debug=1): markers de ScrollTrigger y una caja con
        // progreso, estado, settled, largo del pin y tabla de labels.
        const debug =
          new URLSearchParams(window.location.search).get("debug") === "1";
        let debugEl: HTMLElement | null = null;
        if (debug) {
          debugEl = document.createElement("div");
          debugEl.className = "scroll-debug";
          debugEl.setAttribute("aria-hidden", "true");
          document.body.appendChild(debugEl);
        }
        let lastDebugPaint = 0;
        function paintDebug(extra?: string) {
          if (!debug || !debugEl || !tl) return;
          const now = performance.now();
          if (!extra && now - lastDebugPaint < 100) return;
          lastDebugPaint = now;
          const total = tl.duration() || 1;
          const labels = Object.entries(tl.labels)
            .sort((a, b) => a[1] - b[1])
            .map(([name, time]) => `${name} ${(time / total).toFixed(3)}`)
            .join(" · ");
          const st = tl.scrollTrigger;
          debugEl.textContent =
            `A · pin ${st ? Math.round(st.end - st.start) : 0}px · progress ${(st?.progress ?? 0).toFixed(3)} · state ${stage?.dataset.state ?? "hero"} · settled ${settledProgress.toFixed(3)}` +
            `\n${labels}` +
            (extra ? `\n${extra}` : "");
        }

        let proofVisible = false;
        let lastPlayhead = 0;
        let scrollProgress = 0;
        // Última parada asentada. Vive acá (controller), no en la closure del
        // snap: las ramas especiales y el refresh lo leen y lo corrigen.
        let settledProgress = 0;
        // Skip del próximo snap (navegación programática o vuelta de un caso).
        // Es un token con posición: se consume una sola vez y solo si el gesto
        // evaluado sigue cerca de la posición que lo pidió (P16).
        let skipSnapAt: number | null = null;
        // Progreso guardado antes de un refresh: al cambiar el viewport el pin
        // mide otra cantidad de pantallas y la misma posición de scroll caía
        // en otra escena. Se restaura el progreso equivalente al terminar.
        let refreshProgress: number | null = null;
        // Último estado real del scroll (el refresh lo resetea a 0 mientras
        // recalcula, por eso no sirve leerlo dentro del refresh).
        let lastProgress = 0;
        let lastScrollY = 0;
        // Durante el re-mapeo de un resize no se snapea: el snap pelearía con
        // la restauración del progreso.
        let suppressSnapUntil = 0;
        let resizeTimer: ReturnType<typeof setTimeout> | undefined;
        let particlesActive = false;
        let heroVisible = true;
        // Medidas cacheadas en refresh: el onUpdate no lee layout (P10).
        let cachedTrackWidth = 0;
        let lastPainted = -1;
        let activePanelIndex = -2;
        let headsTransparent = false;
        let ctaInert = false;
        let storyLocked = false;
        let casePaused = false;
        let motionTimer: ReturnType<typeof setTimeout> | undefined;
        const milestoneStates = timelineNodes.map(() => false);
        // Arrancan fuera del árbol: solo el hito activo se expone (P30).
        timelineNodes.forEach((node) => {
          node
            .querySelector<HTMLElement>(".timeline-milestones")
            ?.toggleAttribute("inert", true);
        });

        const setParticles = (visible: boolean) => {
          if (visible === particlesActive) return;
          particlesActive = visible;
          window.dispatchEvent(
            new CustomEvent("history:visibility", {
              detail: { visible },
            }),
          );
        };

        const setIntroVisible = (visible: boolean) => {
          if (visible === proofVisible) return;
          proofVisible = visible;
          window.dispatchEvent(
            new CustomEvent("intro:visibility", { detail: { visible } }),
          );
        };

        const distance = () =>
          track ? Math.max(0, track.scrollWidth - stage.clientWidth) : 0;
        // Una pantalla = alto del stage (100svh). Es la unidad del pin:
        // 1 unidad de timeline = 1 pantalla de scroll, así cada vista de
        // pantalla completa dura exactamente una pantalla.
        const screen = () => Math.max(1, stage.clientHeight);
        const travel = () =>
          Math.max(1, distance() * 0.9 + window.innerHeight * 0.5);
        const travelScreens = () => travel() / screen();
        // Una pantalla por vista: hero 1, intro 1, un proyecto por pantalla
        // (trackDuration = paneles - 1) y recorrido 1.
        const trackDuration = Math.max(1, panels.length - 1);
        const historyDuration = 1;
        const holdDuration = 0.25;
        const transitionDuration = 0.75;
        const exitDuration = 0.5;
        const clearDuration = 0.2;
        // Choreografía interna de cada vista, en fracciones de pantalla. Las
        // duraciones se pensaron como proporción de la vista, no como px
        // absolutos: con 1 unidad = 1 pantalla, cada valor es una fracción.
        const panelInDuration = 0.4;
        const panelContentDuration = 0.25;
        const panelStagger = 0.025;
        const historyCrossfadeDuration = 0.5;
        // Entrada del copy de intro: empieza esta fracción antes de su label
        // y el typewriter/proof arranca con ella (la vista “entra” ahí).
        const introInDuration = 0.45;
        // Hero + intro = 2 pantallas antes de la primera parada de proyectos.
        const baseDuration = 2 + trackDuration + historyDuration;
        // Duración del timeline hasta la preview (sin la revelación). Se
        // fija al construir el segmento final y la usa el `end` del trigger
        // para que el pin mida siempre: hasta la preview + el recorrido de
        // revelación, en cualquier tamaño de pantalla (ver `end` abajo).
        let previewDuration = baseDuration;
        // Tramo de revelación (preview → 1). Su duración se recalcula en cada
        // refresh para que mida exactamente `stageH − header` en px, en
        // cualquier viewport y después de un resize (P33). Los tweens quedan
        // registrados para reescalarse in place.
        let revealDuration = 0;
        const revealTweens: {
          tween: gsap.core.Tween;
          at: number;
          span: number;
        }[] = [];
        const revealLen = () =>
          Math.max(0, Math.round(stage.clientHeight) - headerHeight());
        const computeRevealDuration = () => revealLen() / screen();
        function syncRevealDuration() {
          if (!tl || !revealTweens.length) return;
          const next = computeRevealDuration();
          // Se reaplica siempre: la invalidación del refresh devuelve los
          // tweens a su duración de construcción y hay que recomponerlos.
          const previewTime = tl.labels.preview ?? 0;
          revealTweens.forEach(({ tween, at, span }) => {
            tween.startTime(previewTime + at * next);
            tween.duration(span * next);
          });
          revealDuration = next;
        }
        const step =
          panels.length > 1 ? trackDuration / (panels.length - 1) : trackDuration;

        const sceneNames = (): (string | number)[] => [
          0,
          "intro",
          ...panels.map((_, index) => `project-${index}`),
          "history",
          "timeline",
          "painted",
          "preview",
          1,
        ];

        const lastPanelLabel = () => `project-${panels.length - 1}`;

        const snapTargets = () => {
          const total = tl.duration() || 1;
          const values = sceneNames()
            .map((name) =>
              typeof name === "number"
                ? name
                : (tl.labels[name] ?? 0) / total,
            )
            .filter((value) => value >= 0 && value <= 1)
            .sort((a, b) => a - b);
          // Sin redondeo: cada target es la posición exacta del label (un
          // redondeo a milésimas dejaba la vista hasta 6px antes de la
          // parada). Solo se deduplican los labels que coinciden.
          return values.filter(
            (value, index) => index === 0 || value - values[index - 1] > SNAP_EPS,
          );
        };

        // Parada más cercana al progreso dado: se usa para re-derivar el
        // ancla después de un refresh (los targets cambian con el viewport).
        const nearestTarget = (progress: number) => {
          const targets = snapTargets();
          if (!targets.length) return progress;
          return targets.reduce((best, target) =>
            Math.abs(target - progress) < Math.abs(best - progress)
              ? target
              : best,
          );
        };

        const nodeStep = (node: HTMLElement) =>
          (Number(node.dataset.width) || DEFAULT_NODE_WIDTH) + MILESTONE_GAP;

        // Posiciones de los nodos en el track: dependen solo de los anchos de
        // los datos, así que se calculan una vez y no se leen por frame.
        const nodePositions = (() => {
          let cursor = timelineNodes[0] ? nodeStep(timelineNodes[0]) : 384;
          return timelineNodes.map((node) => {
            const position = cursor;
            cursor += nodeStep(node);
            return position;
          });
        })();
        const trailingGap = timelineNodes[timelineNodes.length - 1]
          ? nodeStep(timelineNodes[timelineNodes.length - 1])
          : 384;
        const travelDistance = () =>
          nodePositions.length
            ? nodePositions[nodePositions.length - 1] + trailingGap
            : stage.getBoundingClientRect().width * 0.45;
        const trackWidth = () => {
          const stageRect = stage.getBoundingClientRect();
          return (
            stageRect.right -
            (stageRect.left + stageRect.width / 2) +
            travelDistance() +
            trailingGap +
            48
          );
        };

        const hitoProgress = (id: string) => {
          const index = timelineNodes.findIndex(
            (node) => node.dataset.hitoId === id,
          );
          if (index < 0) return null;
          const leading = timelineNodes[0] ? nodeStep(timelineNodes[0]) : 384;
          const positions = timelineNodes.map(
            (_, position) => leading + position * nodeStep(timelineNodes[position]),
          );
          const nodeTravel =
            positions[positions.length - 1] +
            nodeStep(timelineNodes[timelineNodes.length - 1]);
          const time =
            (tl.labels.timeline ?? 0) +
            travelScreens() * (positions[index] / nodeTravel);
          return time / (tl.duration() || 1);
        };

        // Driver del reveal: barre la línea de 0 a 1 durante la transición.
        // Durante un refresh global GSAP pone el scroll en 0 y la timeline se
        // reevalúa en 0: no se escribe el driver en ese momento (dejaría la
        // página oculta al terminar). Al final del refresh se reafirma con el
        // progreso real, así funciona igual bajando o volviendo a subir.
        const applyRevealDriver = (playhead: number) => {
          if (!tl) return;
          const duration = tl.duration() || 1;
          const previewAt = (tl.labels.preview ?? duration) / duration;
          // Sin umbral: la fórmula es continua (en 0 el tope ya es 1). El fade
          // del intro dura 0.8 del tramo (ver sus tweens), así el driver no
          // necesita acotarse leyendo la opacidad del título por frame (P11).
          const driver =
            playhead >= 1
              ? 1
              : playhead <= previewAt
                ? 0
                : (playhead - previewAt) / Math.max(0.0001, 1 - previewAt);
          setRevealLineDriver(driver >= 1 ? null : driver);
        };

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            // Pin = duración total del timeline (en pantallas) × una
            // pantalla: 1 unidad = 1 pantalla. La revelación se recalcula en
            // refresh para que su tramo mida `stageH − header` exactos (P33).
            end: () =>
              `+=${Math.round((previewDuration + revealDuration) * screen())}`,
            pin: stage,
            pinSpacing: true,
            scrub: SCROLL_SCRUB,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            markers: debug,
            snap: {
              snapTo: (value, self) => {
                if (!tl) return value;
                if (performance.now() < suppressSnapUntil) return value;
                // Sin desplazamiento desde el ancla no hay snap: el refresh
                // inicial y la animación del propio snap vuelven a evaluar el
                // callback y empujaban a la parada siguiente (la home
                // arrancaba en intro y el preview se saltaba a veces).
                if (Math.abs(value - settledProgress) <= SNAP_EPS) return value;
                if (skipSnapAt !== null) {
                  const at = skipSnapAt;
                  skipSnapAt = null;
                  // Si el gesto se alejó de la posición programática, el skip
                  // quedó viejo: se descarta y el snap normal decide.
                  if (Math.abs(value - at) <= 0.05) return value;
                }
                const targets = snapTargets();
                if (!targets.length) return value;
                // Parado exactamente sobre una parada no hay a dónde ir: un
                // refresh (p. ej. al re-habilitar el trigger al cerrar un
                // caso) puede dejar el ancla atrás y el gesto siguiente
                // empujaba a la parada siguiente o a la anterior.
                const parked = targets.find(
                  (target) => Math.abs(target - value) <= SNAP_EPS,
                );
                if (parked !== undefined) {
                  settledProgress = parked;
                  return parked;
                }
                const total = tl.duration() || 1;
                const timelineAt = (tl.labels.timeline ?? 0) / total;
                const paintedAt = (tl.labels.painted ?? 0) / total;
                const previewAt = (tl.labels.preview ?? total) / total;
                const direction = self?.direction ?? 1;

                // Regreso desde la información: primera detención en la
                // preview y, en la siguiente vuelta, en el anclaje posterior
                // al último hito (timeline completa, título visible).
                if (direction < 0 && value > previewAt + SNAP_EPS) {
                  settledProgress = previewAt;
                  return previewAt;
                }
                if (direction < 0 && value > paintedAt + SNAP_EPS) {
                  settledProgress = paintedAt;
                  return paintedAt;
                }
                // Avance: dos paradas seguidas — primero la preview y, con el
                // siguiente empuje, la información revelada.
                if (direction > 0 && value >= previewAt - SNAP_EPS) {
                  settledProgress = 1;
                  return 1;
                }
                if (direction > 0 && value >= paintedAt - SNAP_EPS) {
                  settledProgress = previewAt;
                  return previewAt;
                }

                // Zona libre del viaje horizontal: no snapea en ninguna
                // dirección. El ancla se fija al borde por el que se va a
                // salir para que el gesto siguiente caiga en la parada
                // contigua (timeline bajando hacia ella, painted subiendo) y
                // nunca salte a project-3.
                if (
                  value >= timelineAt - SNAP_EPS &&
                  value <= paintedAt + SNAP_EPS
                ) {
                  settledProgress =
                    direction > 0 ? timelineAt : paintedAt;
                  return value;
                }

                const next =
                  direction > 0
                    ? targets.find(
                        (target) => target > settledProgress + SNAP_EPS,
                      )
                    : [...targets]
                        .reverse()
                        .find(
                          (target) => target < settledProgress - SNAP_EPS,
                        );
                const target =
                  next ??
                  (direction > 0
                    ? targets[targets.length - 1]
                    : targets[0]);
                settledProgress = target;
                return target;
              },
              duration: SNAP_DURATION,
              delay: SNAP_DELAY,
              ease: SNAP_EASE,
              directional: false,
              inertia: false,
            },
            onSnapComplete: () => {
              // `settledProgress` lo administra snapTo: onSnapComplete también
              // corre cuando no hubo animación (zona libre) y pisarlo dejaba el
              // ancla en un valor que no era parada.
              const index = Math.round(
                projectProgress(tl.progress()) * (panels.length - 1),
              );
              renderLabel(index);
            },
            onUpdate: (self) => {
              if (!tl) return;
              scrollProgress = self.progress;
              if (performance.now() >= suppressSnapUntil) {
                lastProgress = self.progress;
                lastScrollY = window.scrollY;
              }
              if (self.progress <= 0.001) setIntroVisible(false);
            },
            onRefresh: (self) => {
              // El refresh termina con el scroll real restaurado: se
              // reafirma el driver según el progreso verdadero. Primero se
              // recompone el tramo de revelación con las medidas nuevas.
              syncRevealDuration();
              cachedTrackWidth = trackWidth();
              applyRevealDriver(self.progress);
              // Los targets cambian con el viewport: si no se re-deriva el
              // ancla, el primer gesto después de un resize puede saltar
              // paradas (P8).
              if (!tl) return;
              const total = tl.duration() || 1;
              const timelineAt = (tl.labels.timeline ?? 0) / total;
              const paintedAt = (tl.labels.painted ?? 0) / total;
              const previewAt = (tl.labels.preview ?? total) / total;
              if (self.progress >= previewAt) {
                settledProgress = self.progress >= 0.999 ? 1 : previewAt;
              } else if (
                self.progress >= timelineAt &&
                self.progress <= paintedAt
              ) {
                settledProgress =
                  self.direction > 0 ? timelineAt : paintedAt;
              } else {
                settledProgress = nearestTarget(self.progress);
              }
              paintDebug();
            },
            onLeaveBack: () => setRevealLineDriver(null),
          },
        });

        // Al cambiar el viewport el mismo scroll cae en otra escena: se
        // re-mapea al progreso guardado cuando el resize se asienta, después
        // del refresh interno de ScrollTrigger. Corre en captura para leer el
        // último scroll real antes de que el refresh lo re-mapee.
        const onWindowResize = () => {
          if (refreshProgress === null) {
            const trigger = tl.scrollTrigger;
            if (
              trigger &&
              lastScrollY >= trigger.start - 1 &&
              lastScrollY <= trigger.end + 1
            ) {
              refreshProgress = lastProgress;
              suppressSnapUntil = performance.now() + 1200;
            }
          }
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            const progress = refreshProgress;
            refreshProgress = null;
            if (progress === null) return;
            const trigger = tl.scrollTrigger;
            if (!trigger || !(trigger.end > trigger.start)) return;
            const y = trigger.start + progress * (trigger.end - trigger.start);
            if (Math.abs(window.scrollY - y) < 2) return;
            const html = document.documentElement;
            const previousBehavior = html.style.scrollBehavior;
            html.style.scrollBehavior = "auto";
            window.scrollTo(0, y);
            html.style.scrollBehavior = previousBehavior;
            settledProgress = nearestTarget(progress);
            skipSnapAt = progress;
            ScrollTrigger.update();
          }, 250);
        };
        window.addEventListener("resize", onWindowResize, { capture: true });

        const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
        const labelProgress = (name: string) =>
          (tl.labels[name] ?? 0) / (tl.duration() || 1);
        const projectProgress = (progress: number) => {
          const startAt = labelProgress("project-0");
          const endAt = labelProgress(lastPanelLabel());
          return clamp01((progress - startAt) / (endAt - startAt || 1));
        };
        const setFill = fill ? gsap.quickSetter(fill, "scaleX") : null;
        if (fill) gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });
        let currentLabelIndex = -1;
        const renderLabel = (index: number) => {
          if (!label || index === currentLabelIndex) return;
          currentLabelIndex = index;
          const current = Math.min(panels.length, Math.max(1, index + 1));
          label.textContent = `${String(current).padStart(2, "0")} / ${String(panels.length).padStart(2, "0")}`;
        };

        const syncIntroState = () => {
          const playhead = tl.progress();
          const duration = tl.duration() || 1;
          const introTime = tl.labels.intro ?? 0;
          // La ventana sigue a la entrada del copy (introInDuration antes del
          // label): con el margen de 0.001 el typewriter no arrancaba si la
          // vista se asentaba justo en la parada.
          const ready = (introTime - introInDuration) / duration;
          const gone = (tl.labels.hero ?? 0) / duration;
          const out = (introTime + 0.8) / duration;
          const projectsAt = labelProgress("projects");
          const down = playhead >= lastPlayhead;

          if (scrollProgress <= 0.001 || scrollProgress >= projectsAt - 0.001) {
            setIntroVisible(false);
            lastPlayhead = playhead;
            return;
          }

          if (!proofVisible) {
            if (down && playhead >= ready && playhead <= out) {
              setIntroVisible(true);
            } else if (!down && playhead <= out && playhead > gone) {
              setIntroVisible(true);
            }
          } else {
            if (down && playhead >= out) setIntroVisible(false);
            else if (!down && playhead <= gone + 0.001) setIntroVisible(false);
          }
          lastPlayhead = playhead;
        };

        tl.eventCallback("onUpdate", () => {
          const playhead = tl.progress();
          const duration = tl.duration() || 1;
          const refreshing = (
            ScrollTrigger as unknown as { isRefreshing?: boolean }
          ).isRefreshing;

          // La transición de cortinas pinta la info con el mismo sistema de
          // reveal: la línea barre desde arriba hasta su posición final a
          // medida que el pin avanza, así al terminar el estado coincide
          // exactamente con el pintado posicional de la lectura. Durante un
          // refresh no se escribe: GSAP tiene el scroll en 0 y el playhead no
          // refleja la posición real (se reafirma en onRefresh).
          if (!refreshing) {
            applyRevealDriver(playhead);
            // El typewriter y los números siguen al playhead real: el scrub
            // termina de moverse en el ticker, cuando ya no hay scroll events.
            syncIntroState();
          }

          // Mientras dura la transición el fondo de los títulos no se ve; al
          // asentarse la sección vuelve el fondo normal para tapar el texto
          // que pasa por debajo de los encabezados sticky.
          const transparentHeads = playhead < 1;
          if (transparentHeads !== headsTransparent) {
            headsTransparent = transparentHeads;
            aboutHeads.forEach((head) => {
              head.style.backgroundColor = transparentHeads
                ? "transparent"
                : "";
            });
          }

          // Mientras dura el pin, la sección está detrás del stage: si
          // intercepta el mouse no se puede seleccionar la escena abierta.
          // `inert` cubre mouse, foco y teclado a la vez.
          const lockedStory = playhead < 1;
          const storyLock = aboutStory?.parentElement ?? null;
          if (lockedStory !== storyLocked && storyLock) {
            storyLocked = lockedStory;
            storyLock.toggleAttribute("inert", lockedStory);
          }
          const historyProgress = (tl.labels.history ?? duration) / duration;
          const timelineProgress = (tl.labels.timeline ?? duration) / duration;
          const nextHistoryActive = playhead >= historyProgress - 0.001;
          const nextTimelineActive = playhead >= timelineProgress - 0.01;

          if (motionTimer) clearTimeout(motionTimer);
          if (nextHistoryActive && !nextTimelineActive) {
            setParticles(true);
          } else if (nextTimelineActive) {
            setParticles(true);
            motionTimer = setTimeout(() => setParticles(false), 140);
          } else {
            setParticles(false);
          }

          if (historyArrow) {
            if (nextHistoryActive) historyArrow.dataset.docking = "true";
            else delete historyArrow.dataset.docking;
          }

          const introProgress = (tl.labels.intro ?? duration) / duration;
          const projectsProgress = (tl.labels.projects ?? duration) / duration;
          const paintedProgress = (tl.labels.painted ?? duration) / duration;
          const clearedProgress = (tl.labels.cleared ?? duration) / duration;

          // Estado único del stage: el CSS y `useActiveSection` derivan de
          // acá, sin clases `is-*` paralelas.
          const nextState =
            playhead < introProgress - 0.001
              ? "hero"
              : playhead < projectsProgress - 0.001
                ? "intro"
                : playhead < historyProgress - 0.001
                  ? "projects"
                  : playhead < timelineProgress - 0.01
                    ? "history"
                    : playhead < paintedProgress - 0.001
                      ? "timeline"
                      : playhead < clearedProgress - 0.001
                        ? "outro"
                        : playhead < 0.999
                          ? "about"
                          : "revealed";
          if (stage.dataset.state !== nextState) {
            stage.dataset.state = nextState;
          }

          // El CTA del hero se desvanece al salir de A0: si sigue focusable
          // queda un link invisible en el orden de tabulación (P26).
          const nextCtaInert = nextState !== "hero";
          if (nextCtaInert !== ctaInert) {
            ctaInert = nextCtaInert;
            heroCta?.toggleAttribute("inert", nextCtaInert);
          }

          // A0 es la única escena donde el WebGL del hero está a la vista:
          // fuera de ella se pausa el render del canvas (P27).
          const nextHeroVisible = nextState === "hero";
          if (nextHeroVisible !== heroVisible) {
            heroVisible = nextHeroVisible;
            window.dispatchEvent(
              new CustomEvent("hero:visibility", {
                detail: { visible: nextHeroVisible },
              }),
            );
          }

          // Medidas cacheadas: el x del track es la única lectura por frame.
          const rawX = timelineTrack ? gsap.getProperty(timelineTrack, "x") : 0;
          const trackX =
            typeof rawX === "number"
              ? rawX
              : Number.parseFloat(String(rawX)) || 0;
          if (timelineTrack) {
            const painted = Math.min(
              cachedTrackWidth,
              Math.max(0, -trackX),
            );
            if (Math.abs(painted - lastPainted) > 0.5) {
              lastPainted = painted;
              timelineTrack.style.setProperty("--painted", `${painted}px`);
            }
          }
          timelineNodes.forEach((node, index) => {
            // Pasado `painted` la escena sale: sus hitos dejan de ser
            // focusables aunque el último nodo siga marcado como activo.
            const nextMilestoneActive =
              playhead < paintedProgress &&
              nodePositions[index] + trackX <= -0.5;
            if (nextMilestoneActive !== milestoneStates[index]) {
              milestoneStates[index] = nextMilestoneActive;
              node.classList.toggle("is-active", nextMilestoneActive);
              // Solo el hito activo queda en el árbol de accesibilidad y en
              // el orden de tabulación (P30).
              node
                .querySelector<HTMLElement>(".timeline-milestones")
                ?.toggleAttribute("inert", !nextMilestoneActive);
              if (nextMilestoneActive && timelineStatus) {
                const title = node
                  .querySelector(".timeline-milestone__title")
                  ?.textContent?.trim();
                if (title && timelineStatus.textContent !== title) {
                  timelineStatus.textContent = title;
                }
              }
            }
          });

          // Solo el panel al frente recibe foco: los demás siguen en el DOM
          // apilados pero no son alcanzables por teclado (P26).
          const nextPanelIndex =
            nextState === "projects"
              ? Math.round(projectProgress(playhead) * (panels.length - 1))
              : -1;
          if (nextPanelIndex !== activePanelIndex) {
            activePanelIndex = nextPanelIndex;
            panels.forEach((panel, index) => {
              panel.toggleAttribute("inert", index !== nextPanelIndex);
            });
          }
          const progress = projectProgress(playhead);
          if (setFill) setFill(progress);
          renderLabel(Math.round(progress * (panels.length - 1)));
          paintDebug();
        });
        renderLabel(0);
        requestAnimationFrame(syncIntroState);

        const goToProgress = (progress: number) => {
          const trigger = tl.scrollTrigger;
          if (!trigger) return;
          const spacer = stage.parentElement;
          const spacerRect = spacer?.getBoundingClientRect();
          const stageRect = stage.getBoundingClientRect();
          const fallbackStart = spacerRect ? spacerRect.top + window.scrollY : 0;
          const fallbackEnd = spacerRect
            ? fallbackStart + spacerRect.height - stageRect.height
            : window.innerHeight;
          const start = Number.isFinite(trigger.start) ? trigger.start : fallbackStart;
          const end = Number.isFinite(trigger.end) ? trigger.end : fallbackEnd;
          const y = start + (end - start) * progress;
          settledProgress = progress;
          skipSnapAt = progress;
          const html = document.documentElement;
          const previousBehavior = html.style.scrollBehavior;
          html.style.scrollBehavior = "auto";
          window.scrollTo(0, y);
          html.style.scrollBehavior = previousBehavior;
          ScrollTrigger.update();
        };

        tl.addLabel("hero")
          .to(
            heroTexts,
            { x: -96, opacity: 0, ease: "none", duration: 0.3 },
            "hero+=0.03",
          )
          .to(
            heroCta,
            { y: 120, scaleX: 1.12, opacity: 0, ease: "none", duration: 0.32 },
            "hero+=0.08",
          )
          .to(
            acid,
            { opacity: 0, scale: 1.06, ease: "none", duration: 0.3 },
            "hero",
          )
          .to(
            headerInfo,
            { x: -18, opacity: 0, ease: "none", duration: 0.16 },
            "hero+=0.05",
          )
          .fromTo(
            headerLinks,
            {
              opacity: 0,
              y: -8,
              visibility: "hidden",
              pointerEvents: "none",
            },
            {
              opacity: 1,
              y: 0,
              visibility: "visible",
              pointerEvents: "auto",
              ease: "none",
              duration: 0.2,
            },
            "hero+=0.15",
          )
          .addLabel("intro", "hero+=1")
          .set(nextScene, { opacity: 1 }, `intro-=${introInDuration}`)
          .fromTo(
            introCopy,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              duration: introInDuration,
            },
            `intro-=${introInDuration}`,
          )
          .to(
            introCopy,
            {
              opacity: 0,
              y: -60,
              scale: 0.92,
              ease: "none",
              duration: 0.2,
            },
            "intro+=0.8",
          )
          .fromTo(
            projectsScene,
            { opacity: 0 },
            { opacity: 1, ease: "none", duration: 0.2 },
            "intro+=0.8",
          )
          .addLabel("projects", "hero+=2")
          .addLabel("project-0", "projects")
          .to(
            track,
            { x: () => -distance(), ease: "none", duration: trackDuration },
            "projects",
          );

        const panelContent = (panel: HTMLElement) =>
          panel.querySelectorAll<HTMLElement>(
            ".project-panel__image-label, .project-panel__head, .project-panel__name, .project-panel__description, .proof-band--stack, .project-panel__actions",
          );
        const panelMedia = (panel: HTMLElement) =>
          panel.querySelector<HTMLElement>(".project-panel__media");

        // Misma regla que los demás paneles: la entrada termina en la parada,
        // no empieza ahí. Antes, en project-0 el contenido y la media recién
        // arrancaban y la parada se veía vacía.
        const firstPanelAt = `projects-=${panelInDuration}`;
        tl.fromTo(
          panelContent(panels[0]),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: panelStagger,
            duration: panelContentDuration,
            ease: "none",
          },
          firstPanelAt,
        );

        const firstMedia = panelMedia(panels[0]);
        if (firstMedia) {
          tl.fromTo(
            firstMedia,
            { scale: 1.06, opacity: 0 },
            { scale: 1, opacity: 1, duration: panelInDuration, ease: "none" },
            firstPanelAt,
          );
        }

        panels.forEach((panel, index) => {
          if (index === 0) return;
          const at = `projects+=${step * index}`;
          const transitionAt = `projects+=${step * index - panelInDuration}`;

          tl.addLabel(`project-${index}`, at)
            .fromTo(
              panel,
              { scale: 0.92, x: 48 },
              { scale: 1, x: 0, ease: "none", duration: panelInDuration },
              transitionAt,
            )
            .to(
              panels[index - 1],
              { scale: 0.96, x: -32, ease: "none", duration: panelInDuration },
              transitionAt,
            )
            .fromTo(
              panelContent(panel),
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                stagger: panelStagger,
                duration: panelContentDuration,
                ease: "none",
              },
              transitionAt,
            );

          const media = panelMedia(panel);
          if (media) {
            tl.fromTo(
              media,
              { scale: 1.06, opacity: 0 },
              { scale: 1, opacity: 1, duration: panelInDuration, ease: "none" },
              transitionAt,
            );
          }
          const previousMedia = panelMedia(panels[index - 1]);
          if (previousMedia) {
            tl.to(
              previousMedia,
              {
                scale: 1.04,
                opacity: 0.4,
                duration: panelInDuration,
                ease: "none",
              },
              transitionAt,
            );
          }
        });

        tl.addLabel(
          "history",
          `projects+=${trackDuration + historyDuration}`,
        )
          .fromTo(
            historyScene,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: historyCrossfadeDuration, ease: "none" },
            // Crossfade en la última media pantalla del proyecto 4, no
            // durante toda su vista.
            `history-=${historyCrossfadeDuration}`,
          )
          .to(
            projectsScene,
            { opacity: 0, duration: historyCrossfadeDuration, ease: "none" },
            `history-=${historyCrossfadeDuration}`,
          );

        tl.addLabel("depart", `history+=${holdDuration}`);
        tl.addLabel("timeline", `depart+=${transitionDuration}`);
        tl.addLabel("painted", `timeline+=${travelScreens()}`);
        tl.addLabel("outro", `painted+=${exitDuration}`);
        tl.addLabel("cleared", `outro+=${clearDuration}`);

        if (historyTitle) {
          gsap.set(historyTitle, { transformOrigin: "center center" });
          tl.to(
            historyTitle,
            {
              x: () => {
                const wrap = historyTitle.closest<HTMLElement>(".wrap");
                const wrapRect = wrap?.getBoundingClientRect();
                if (!wrapRect) return 0;
                return (
                  wrapRect.left +
                  (historyTitle.offsetWidth * TITLE_FINAL_SCALE) / 2 -
                  (wrapRect.left +
                    historyTitle.offsetLeft +
                    historyTitle.offsetWidth / 2)
                );
              },
              y: () => {
                const wrap = historyTitle.closest<HTMLElement>(".wrap");
                const wrapRect = wrap?.getBoundingClientRect();
                const stageRect = stage.getBoundingClientRect();
                if (!wrapRect) return 0;
                return (
                  stageRect.top +
                  HEADER_OFFSET +
                  (historyTitle.offsetHeight * TITLE_FINAL_SCALE) / 2 -
                  (wrapRect.top +
                    historyTitle.offsetTop +
                    historyTitle.offsetHeight / 2)
                );
              },
              scale: TITLE_FINAL_SCALE,
              duration: transitionDuration,
              ease: "none",
            },
            "depart",
          );
        }

        if (historyArrow) {
          gsap.set(historyArrow, { transformOrigin: "center center" });
          tl.fromTo(
            historyArrow,
            { "--ship-angle": "45deg" },
            {
              "--ship-angle": "90deg",
              duration: transitionDuration,
              ease: "none",
            },
            "depart",
          );
          tl.to(
            historyArrow,
            {
              scale: SHIP_FINAL_SCALE,
              x: () => {
                const wrap = historyArrow.closest<HTMLElement>(".wrap");
                const wrapRect = wrap?.getBoundingClientRect();
                const stageRect = stage.getBoundingClientRect();
                if (!wrapRect) return 0;
                return (
                  stageRect.left +
                  stageRect.width / 2 -
                  (wrapRect.left +
                    historyArrow.offsetLeft +
                    historyArrow.offsetWidth / 2)
                );
              },
              y: () => {
                const wrap = historyArrow.closest<HTMLElement>(".wrap");
                const wrapRect = wrap?.getBoundingClientRect();
                const stageRect = stage.getBoundingClientRect();
                if (!wrapRect) return 0;
                return (
                  stageRect.top +
                  stageRect.height * 0.78 -
                  (wrapRect.top +
                    historyArrow.offsetTop +
                    historyArrow.offsetHeight / 2)
                );
              },
              duration: transitionDuration,
              ease: "none",
            },
            "depart",
          );
        }

        if (timelineTrack) {
          const timelineWrap = timelineScene?.querySelector<HTMLElement>(".wrap");
          const shipCenterX = () => {
            const stageRect = stage.getBoundingClientRect();
            return stageRect.left + stageRect.width / 2;
          };
          const shipCenterY = () => {
            const stageRect = stage.getBoundingClientRect();
            return stageRect.top + stageRect.height * 0.78;
          };
          // `nodePositions`, `travelDistance`, `trailingGap` y `trackWidth`
          // viven en el scope del motor: el onUpdate y el refresh los reusan
          // sin volver a medir.

          tl.set(
            timelineTrack,
            {
              left: () => {
                const wrapRect = timelineWrap?.getBoundingClientRect();
                if (!wrapRect) return 0;
                return shipCenterX() - wrapRect.left;
              },
              top: () => {
                const wrapRect = timelineWrap?.getBoundingClientRect();
                if (!wrapRect) return 0;
                return shipCenterY() - wrapRect.top;
              },
              width: trackWidth,
            },
            "depart",
          );

          timelineNodes.forEach((node, index) => {
            tl.set(node, { left: nodePositions[index] }, "depart");
          });

          tl.fromTo(
            timelineTrack,
            { x: 0 },
            {
              x: () => -travelDistance(),
              duration: travelScreens(),
              ease: "none",
            },
            "timeline",
          );
        }

        if (timelineScene) {
          tl.fromTo(
            timelineScene,
            { opacity: 0 },
            {
              opacity: 1,
              duration: transitionDuration * 0.8,
              ease: "none",
            },
            "depart",
          );
        }

        // Salida de la nave con extra paint; en simultáneo se arma la vista
        // previa "Sobre mí" como última escena del stage.
        if (timelineTrack) {
          const lastNode = timelineNodes[timelineNodes.length - 1];
          const extraPaint = lastNode ? nodeStep(lastNode) : 384;
          tl.to(
            timelineTrack,
            {
              x: `-=${extraPaint}`,
              duration: exitDuration,
              ease: "none",
            },
            "painted",
          );
        }

        if (historyArrow) {
          tl.to(
            historyArrow,
            {
              x: () => {
                const stageRect = stage.getBoundingClientRect();
                const wrap = historyArrow.closest<HTMLElement>(".wrap");
                const wrapRect = wrap?.getBoundingClientRect();
                if (!wrapRect) return 0;
                return (
                  stageRect.right +
                  200 -
                  (wrapRect.left +
                    historyArrow.offsetLeft +
                    historyArrow.offsetWidth / 2)
                );
              },
              duration: exitDuration,
              ease: "none",
            },
            "painted",
          );
        }

        // El título sale junto con la escena del timeline (integrado),
        // no queda flotando sobre la vista previa.
        if (historyTitle) {
          tl.to(
            historyTitle,
            {
              opacity: 0,
              duration: exitDuration + clearDuration,
              ease: "none",
            },
            "painted",
          );
        }

        if (timelineScene) {
          tl.to(
            timelineScene,
            {
              opacity: 0,
              duration: exitDuration + clearDuration,
              ease: "none",
            },
            "painted",
          );
        }

        if (aboutScene) {
          tl.fromTo(
            aboutScene,
            { opacity: 0 },
            {
              opacity: 1,
              duration: exitDuration + clearDuration,
              ease: "none",
            },
            "painted",
          );
        }

        tl.to({}, { duration: holdDuration }, "cleared");
        previewDuration = tl.duration();

        // Revelación de la información: último segmento del mismo timeline.
        // El pin se extiende el alto del stage menos el header, así durante
        // este segmento el stage queda fijo y el H2 y la foto solo se abren a
        // los costados, sin movimiento vertical ni compensaciones. La sección
        // queda fija bajo el header con CSS sticky (ver el wrapper en
        // about-story.module.css): el compositor la mantiene en su lugar sin
        // depender de correcciones JS por frame, que pintaban un frame corrido
        // al aparecer y desaparecer. La sección arranca bajo el header (76px)
        // con su cabecera a 76 + 72 = 148, el mismo margen que separa los
        // bloques entre sí. La duración se calcula para que la extensión del
        // pin (proporcional a la duración total, ver la config del trigger)
        // sea ese recorrido.
        revealDuration = computeRevealDuration();
        const curtainShift = () => Math.round(stage.clientWidth * 0.2);
        const aboutRail =
          aboutStory?.querySelector<HTMLElement>("[data-about-rail]") ?? null;

        tl.addLabel("preview");
        if (aboutTitle) {
          tl.to(
            aboutTitle,
            {
              x: curtainShift,
              opacity: 0,
              ease: "none",
              duration: revealDuration * 0.8,
            },
            "preview",
          );
          revealTweens.push({
            tween: tl.recent() as gsap.core.Tween,
            at: 0,
            span: 0.8,
          });
        }
        if (aboutPortrait) {
          tl.to(
            aboutPortrait,
            {
              x: () => -curtainShift(),
              opacity: 0,
              ease: "none",
              duration: revealDuration * 0.8,
            },
            "preview",
          );
          revealTweens.push({
            tween: tl.recent() as gsap.core.Tween,
            at: 0,
            span: 0.8,
          });
        }
        if (aboutRail) {
          tl.fromTo(
            aboutRail,
            { opacity: 0 },
            { opacity: 1, ease: "none", duration: revealDuration * 0.4 },
            `preview+=${revealDuration * 0.6}`,
          );
          revealTweens.push({
            tween: tl.recent() as gsap.core.Tween,
            at: 0.6,
            span: 0.4,
          });
        }

        // El tramo final ya tiene sus duraciones: se recalcula el pin con la
        // fórmula completa (la primera evaluación del trigger fue parcial,
        // antes de construir la revelación).
        tl.scrollTrigger?.refresh();

        // El fondo opaco de los títulos queda transparente durante toda la
        // transición (se veía como barras negras sobre el retrato) y vuelve al
        // terminar, cuando la sección ya se lee normalmente.

        const advance = (direction: 1 | -1) => {
          const positions = snapTargets();
          const current = tl.progress();
          const target =
            direction === 1
              ? positions.find((position) => position > current + 0.01)
              : [...positions]
                  .reverse()
                  .find((position) => position < current - 0.01);
          if (target === undefined) return false;
          goToProgress(target);
          return true;
        };

        const ignoreKeys =
          'input, textarea, select, [contenteditable], [role="textbox"], a, button, [role="button"], [role="link"], iframe, video[controls], audio[controls], [data-scroll-ignore]';
        const onKeyDown = (event: KeyboardEvent) => {
          if (casePaused) return;
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          const isSpace = event.code === "Space";
          const isPrev =
            event.key === "ArrowLeft" || (isSpace && event.shiftKey);
          const isNext = event.key === "ArrowRight" || isSpace;
          if (!isPrev && !isNext) return;

          const target = event.target as HTMLElement | null;
          if (target?.closest(ignoreKeys)) return;
          const trigger = tl.scrollTrigger;
          if (
            !trigger ||
            window.scrollY < trigger.start - 1 ||
            window.scrollY > trigger.end + 1
          ) {
            return;
          }

          if (advance(isPrev ? -1 : 1)) event.preventDefault();
        };

        const ctaLink = heroCta as HTMLAnchorElement | null;
        const goToProjects = (event: Event) => {
          event.preventDefault();
          goToProgress((tl.labels.projects ?? 0) / (tl.duration() || 1));
        };

        // Único handler de anclas del sitio (fase de captura): mapea los
        // destinos del header a paradas del pin, delega Contacto a su región
        // y deja el scroll nativo como fallback.
        const onInternalLink = (event: Event) => {
          if (event.defaultPrevented) return;
          if (event instanceof MouseEvent) {
            if (event.button !== 0) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
              return;
            }
          }
          const anchor = (event.target as HTMLElement | null)?.closest("a");
          if (!anchor) return;
          // Los anclas del caso navegan su propio scroller: no se tocan.
          if (anchor.closest(".case")) return;

          const section = anchor.dataset.targetSection;
          if (section === "contact") {
            // Contacto aterriza en el H2 formado (preview de B). La región
            // de contacto cancela el evento si está activa; si no (mobile o
            // reduced motion), cae al ancla nativa.
            const request = new CustomEvent("contact:goto", {
              detail: { stop: "preview" },
              cancelable: true,
            });
            if (!window.dispatchEvent(request) || request.defaultPrevented) {
              event.preventDefault();
            }
            return;
          }
          const sectionLabel =
            section === "projects"
              ? "projects"
              : section === "experience"
                ? "timeline"
                : section === "about"
                  ? "preview"
                  : null;
          if (sectionLabel && tl.labels[sectionLabel] !== undefined) {
            event.preventDefault();
            goToProgress(tl.labels[sectionLabel] / (tl.duration() || 1));
            return;
          }

          // "Sobre mí" aterriza en la preview (última escena del stage), no
          // directo en la sección de información: así entra por la misma
          // transición de cortinas que el scroll.
          if (anchor.dataset.targetAbout !== undefined) {
            event.preventDefault();
            goToProgress(
              (tl.labels.preview ?? tl.duration()) / (tl.duration() || 1),
            );
            return;
          }

          const project = anchor.dataset.targetProject;
          if (project) {
            const label = `project-${Number(project) - 1}`;
            if (tl.labels[label] !== undefined) {
              event.preventDefault();
              goToProgress(tl.labels[label] / (tl.duration() || 1));
            }
            return;
          }

          const hito = anchor.dataset.targetHito;
          if (hito) {
            const progress = hitoProgress(hito);
            if (progress !== null) {
              event.preventDefault();
              goToProgress(progress);
            }
            return;
          }

          // Anclas internas restantes: scroll suave sin crear entrada de
          // historial (una entrada de ancla deja el slot del modal sin
          // restaurar y el caso queda montado sobre la home).
          const href = anchor.getAttribute("href");
          if (!href || !href.startsWith("#") || href === "#") return;
          const target = document.getElementById(href.slice(1));
          if (!target) return;
          event.preventDefault();
          target.scrollIntoView({
            behavior: window.matchMedia(REDUCED_MOTION_QUERY).matches
              ? "auto"
              : "smooth",
          });
          window.history.replaceState(window.history.state, "", href);
        };

        // Mientras el caso de estudio está abierto como overlay, el pin queda
        // pausado: el snap no puede mover el home por debajo y al volver la
        // posición es exactamente la misma. Al cerrar se restaura el scroll
        // guardado y se anula el primer snap: re-habilitar el trigger con el
        // `settledProgress` viejo empujaba la vista al siguiente target.
        let caseScrollY = 0;
        const onCaseOpen = () => {
          casePaused = true;
          // Un skip pendiente de antes de abrir no debe comerse el gesto
          // posterior a la vuelta.
          skipSnapAt = null;
          caseScrollY = window.scrollY;
          tl.scrollTrigger?.disable(false);
        };
        const onCaseClose = () => {
          casePaused = false;
          const trigger = tl.scrollTrigger;
          if (!trigger) return;
          // Primero se re-habilita el trigger: su refresh interno re-deriva el
          // ancla desde el progreso (y puede hacerlo con el scroll temporal en
          // 0). El ancla y el skip se fijan después, sobre el estado final.
          trigger.enable(false);
          ScrollTrigger.update();
          const html = document.documentElement;
          const previousBehavior = html.style.scrollBehavior;
          html.style.scrollBehavior = "auto";
          window.scrollTo(0, caseScrollY);
          html.style.scrollBehavior = previousBehavior;
          const restored = Math.min(
            1,
            Math.max(
              0,
              (caseScrollY - trigger.start) /
                Math.max(1, trigger.end - trigger.start),
            ),
          );
          settledProgress = restored;
          skipSnapAt = restored;
        };

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("case:open", onCaseOpen);
        window.addEventListener("case:close", onCaseClose);
        document.addEventListener("click", onInternalLink, true);
        ctaLink?.addEventListener("click", goToProjects);
        return () => {
          if (motionTimer) clearTimeout(motionTimer);
          if (resizeTimer) clearTimeout(resizeTimer);
          window.removeEventListener("resize", onWindowResize, { capture: true });
          window.removeEventListener("keydown", onKeyDown);
          window.removeEventListener("case:open", onCaseOpen);
          window.removeEventListener("case:close", onCaseClose);
          document.removeEventListener("click", onInternalLink, true);
          ctaLink?.removeEventListener("click", goToProjects);
          aboutStory?.parentElement?.removeAttribute("inert");
          aboutHeads.forEach((head) => {
            head.style.backgroundColor = "";
          });
          setRevealLineDriver(null);
          setIntroVisible(false);
          setParticles(false);
          window.dispatchEvent(
            new CustomEvent("hero:visibility", { detail: { visible: true } }),
          );
          debugEl?.remove();
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="hero-stage" data-state="hero" ref={stageRef}>
      <div className="hero-scene hero-scene--hero" data-scene="hero">
        {hero}
      </div>

      <div className="hero-scene hero-scene--next" data-scene="intro">
        {intro}
      </div>

      <div
        className="hero-scene hero-scene--projects"
        data-scene="projects"
        id="proyectos"
      >
        <div className="projects-viewport">
          <div className="projects-track">
            {displayProjects.map((project) => (
              <article
                key={project.index}
                className={`project-panel project-panel--project${
                  project.image ? " project-panel--image" : ""
                }${
                  project.imageSide === "right"
                    ? " project-panel--image-right"
                    : ""
                }`}
                id={`proyecto-${project.index}`}
              >
                {project.image && (
                  <>
                    <div
                      className="project-panel__media"
                      aria-hidden="true"
                      data-project-media={project.index}
                      style={{ backgroundImage: `url("${project.image}")` }}
                    />
                    <span className="project-panel__image-label mono-label">
                      Hero / {project.title}
                    </span>
                  </>
                )}

                <div className="wrap project-panel__inner">
                  <header className="project-panel__head mono-label">
                    <span className="project-panel__status">
                      <i aria-hidden="true" />
                      {project.statusLabel}
                    </span>
                    <span className="project-panel__year">{project.year}</span>
                  </header>

                  <div className="project-panel__body">
                    <div className="project-panel__main">
                      <h3 className="project-panel__name">{project.title}</h3>
                      <p className="project-panel__description">
                        {project.description}
                      </p>
                      <Marquee
                        className="proof-band--stack mono-label"
                        label={`Stack: ${project.stack.join(", ")}`}
                        renderGroup={() =>
                          project.stack.map((tech) => (
                            <span className="proof-band__item" key={tech}>
                              {tech}
                            </span>
                          ))
                        }
                      />

                      <div className="project-panel__actions mono-label">
                        {project.external ? (
                          <span className="project-panel__case">
                            Caso de estudio
                          </span>
                        ) : (
                          <Link
                            className="project-panel__case project-panel__case--link"
                            href={project.href}
                            prefetch={false}
                          >
                            Ver caso
                            <span
                              className="project-panel__case-arrow"
                              aria-hidden="true"
                            >
                              <Icon icon={ArrowRight} size={14} />
                            </span>
                          </Link>
                        )}
                        {project.external && (
                          <a
                            className="nav-link project-panel__demo"
                            href={project.href}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            {project.linkLabel ?? "Demo"}
                            <span className="inline-icon" aria-hidden="true">
                              <Icon icon={ArrowUpRight} size={14} />
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="projects-progress" aria-hidden="true">
          <span className="projects-progress__label mono-label">01 / 04</span>
          <span className="projects-progress__track">
            <span className="projects-progress__fill" />
          </span>
        </div>
      </div>

      <div
        className="hero-scene hero-scene--history"
        data-scene="history"
        aria-labelledby="history-title"
      >
        {historyIntro}
      </div>

      <div
        className="hero-scene hero-scene--timeline"
        data-scene="timeline"
        id="experiencia"
        aria-label="Experiencia y formación"
      >
        {timelineIntro}
      </div>

      <div
        className="hero-scene hero-scene--about"
        data-scene="about"
        aria-labelledby="about-title"
      >
        {aboutIntro}
      </div>
    </div>
  );
}

