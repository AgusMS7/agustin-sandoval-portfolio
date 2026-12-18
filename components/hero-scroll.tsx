"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/site";
import { Icon } from "@/components/icon";
import {
  LOGO_CYCLE_MS,
  MOTION_QUERY,
  REDUCED_MOTION_QUERY,
  SCROLL_SCRUB,
  SNAP_DELAY,
  SNAP_DURATION,
  SNAP_EASE,
  SNAP_EPS,
  headerHeight,
} from "@/components/motion-config";
import {
  CASE_EXIT_FLAG,
  findCaseCurtain,
  startCaseCurtain,
} from "@/components/case-curtain";
import { logoAnimHtml } from "@/components/logo-anim";
import { Marquee } from "@/components/proof-band";
import { createResizeAnchor, isResizeSuppressed, keepProgressOnResize } from "@/components/resize-anchor";
import { createDebugPainter } from "@/components/debug-paint";
import { setRevealLineDriver } from "@/components/ui/scroll-reveal";
import { scrollToY } from "@/lib/scroll";

type HeroScrollProps = {
  projects: Project[];
  hero: ReactNode;
  intro: ReactNode;
  historyIntro: ReactNode;
  timelineIntro: ReactNode;
  aboutIntro: ReactNode;
};

const MILESTONE_GAP = 24;
const DEFAULT_NODE_WIDTH = 360;
const HEADER_OFFSET = 96;
const TITLE_FINAL_SCALE = 0.62;
const SHIP_FINAL_SCALE = 0.6;

export function HeroScroll({
  projects,
  hero,
  intro,
  historyIntro,
  timelineIntro,
  aboutIntro,
}: HeroScrollProps) {
  const t = useTranslations();
  const displayProjects = projects.slice(0, 4);
  const stageRef = useRef<HTMLDivElement>(null);

  // La descripción absorbe el alto disponible: se recorta con ellipsis
  // según las líneas que entran en su caja (medido por ResizeObserver),
  // para que banda + botones nunca queden fuera de la card.
  useEffect(() => {
    const descs = Array.from(
      document.querySelectorAll<HTMLElement>(".project-panel__description"),
    );
    if (!descs.length || typeof ResizeObserver === "undefined") return;

    const apply = (el: HTMLElement) => {
      const lh =
        Number.parseFloat(getComputedStyle(el).lineHeight) ||
        (Number.parseFloat(getComputedStyle(el).fontSize) || 17) * 1.55;
      if (!lh) return;
      const band = el.parentElement?.querySelector<HTMLElement>(
        ".proof-band--stack",
      );
      // Natural: sin clamp y sin crecer, el scrollHeight es el contenido
      // real (con la caja crecida daría el alto asignado, no el texto).
      el.style.webkitLineClamp = "";
      el.style.maxHeight = "";
      el.style.flexGrow = "0";
      if (band) band.style.marginTop = "24px";
      const total = Math.ceil(el.scrollHeight / lh);
      // Asignado: con la caja crecida y la banda sin margen extra.
      el.style.flexGrow = "1";
      if (band) band.style.marginTop = "";
      const lines = Math.max(1, Math.floor(el.clientHeight / lh));
      // Completa solo si entra con la banda en su lugar (margen 24px ya
      // descontado); si no, se recorta al alto anclado (sin ese margen).
      const completeLines = Math.max(
        1,
        Math.floor((el.clientHeight - 24) / lh),
      );
      const truncated = total > completeLines;
      // Si entra completa, sin ellipsis: el límite es la banda, no antes.
      el.style.webkitLineClamp = truncated ? String(lines) : "";
      // Tope físico de la caja: tras los … no asoma ningún texto.
      el.style.maxHeight = truncated ? `${lines * lh}px` : "";
      // Texto completo: la banda (y los botones) suben hasta el final de
      // la descripción. Recortado: la banda queda anclada abajo.
      el.style.flexGrow = truncated ? "1" : "0";
      if (band) band.style.marginTop = truncated ? "" : "24px";
    };

    const ro = new ResizeObserver((entries) => {
      entries.forEach((entry) => apply(entry.target as HTMLElement));
    });
    descs.forEach((el) => {
      apply(el);
      ro.observe(el);
    });
    // La fuente web cambia anchos/altos: re-medir al terminar de cargar.
    document.fonts?.ready
      .then(() => descs.forEach(apply))
      .catch(() => undefined);
    return () => ro.disconnect();
  }, []);

  // Vuelta con navegación de documento completo (back entre cargas): la
  // cortina de salida murió con el documento anterior. Si quedó la marca,
  // se recrea cubierta y barre su salida acá. Con navegación suave ya hay
  // una cortina viva en el body y esta no interviene.
  useEffect(() => {
    let flag = false;
    try {
      flag = sessionStorage.getItem(CASE_EXIT_FLAG) === "1";
      if (flag) sessionStorage.removeItem(CASE_EXIT_FLAG);
    } catch {
      // Sin storage (bloqueado): no hay marca que leer, pero una cortina
      // exit-home viva en el DOM se adopta igual abajo. Sin marca ni
      // cortina, este efecto no interviene y manda el loader inicial.
      flag = false;
    }
    const existing = findCaseCurtain();
    const mine =
      existing?.dataset.caseCurtain === "exit-home" ? existing : null;
    if (!flag && !mine) return;
    if (!mine && existing) return;

    const curtain =
      mine ??
      (() => {
        const el = document.createElement("span");
        el.className = "case__curtain is-covering";
        el.dataset.caseCurtain = "exit-home";
        el.innerHTML = `<span class="case__curtain-logo">${logoAnimHtml(
          "black",
          "as-curtain-logo-home",
        )}</span>`;
        el.setAttribute("aria-hidden", "true");
        document.body.appendChild(el);
        return el;
      })();

    let removeTimer = 0;
    // Mínimo un ciclo completo del logo: si la cortina ya venía viva, el
    // ciclo arrancó en su creación; si se recrea acá, arranca ahora.
    const swapDelay = mine
      ? Math.max(
          140,
          LOGO_CYCLE_MS -
            (performance.now() - Number(mine.dataset.startedAt ?? 0)),
        )
      : LOGO_CYCLE_MS;
    const swap = window.setTimeout(() => {
      curtain.classList.remove("is-covering");
      curtain.classList.add("is-leaving");
      removeTimer = window.setTimeout(() => curtain.remove(), 800);
    }, swapDelay);
    return () => {
      window.clearTimeout(swap);
      window.clearTimeout(removeTimer);
    };
  }, []);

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
        const languageSwitches = gsap.utils.toArray<HTMLElement>(
          "[data-language-switch]",
        );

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
        // Throttle con borde de salida compartido con la región B: sin él,
        // el último paint tras un asentamiento podía perderse y la caja
        // quedaba con el progreso anterior. `extra` fuerza la escritura
        // inmediata y se agrega como línea final de la caja.
        let pendingDebugExtra: string | undefined;
        const debugPainter = createDebugPainter(() => {
          if (!debugEl || !tl) return;
          const extra = pendingDebugExtra;
          pendingDebugExtra = undefined;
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
        });
        function paintDebug(extra?: string) {
          if (!debug || !debugEl || !tl) return;
          pendingDebugExtra = extra;
          debugPainter.paint(Boolean(extra));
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
        // Conserva el progreso al redimensionar (ver resize-anchor.ts).
        const resizeAnchor = createResizeAnchor();
        let particlesActive = false;
        let heroVisible = true;
        // Medidas cacheadas en refresh: el onUpdate no lee layout (P10).
        let cachedTrackWidth = 0;
        // Centro de la nave en layout menos el centro del stage: en el
        // dock vale el opuesto del x de la nave, y en la salida crece con
        // él. Ver el cálculo de `--painted` en syncIntroState.
        let cachedShipLead = 0;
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
        const screen = () => Math.max(1, window.innerHeight);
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
          Math.max(0, Math.round(window.innerHeight) - headerHeight());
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

        // Posición de layout dentro del stage, solo con offset*: los rects
        // oscilan durante el refresh del resize (pin revertido contra
        // aplicado: el wrap medía 76px en un estado y 136px en el otro) y
        // el valor-función del dock quedaba registrado con el transitorio
        // (el título corría hasta 60px tras un resize). La cadena de
        // offset* hasta el stage es invariante en ambos estados.
        const layoutOffsetWithinStage = (
          el: HTMLElement,
          axis: "offsetLeft" | "offsetTop",
        ) => {
          let sum = 0;
          let node: HTMLElement | null = el;
          while (node && node !== stage) {
            sum += node[axis];
            node = node.offsetParent as HTMLElement | null;
          }
          return sum;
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
            : stage.offsetWidth * 0.45;
        const trackWidth = () =>
          stage.offsetWidth / 2 +
          travelDistance() +
          trailingGap +
          48;

        // Fuente del título ya dockeado en timeline: va en una sola línea
        // con el mayor tamaño que entra en el stage (medido con sonda), en
        // cualquier alto; la preview previa no se toca.
        const dockedTitleFont = () => {
          if (!historyTitle) return 85;
          const displayFont =
            Number.parseFloat(getComputedStyle(historyTitle).fontSize) || 85;
          if (window.innerHeight > 820) return displayFont;
          const probe = document.createElement("span");
          probe.style.cssText =
            "position:absolute;left:-9999px;top:-9999px;visibility:hidden;white-space:nowrap;font-weight:600;letter-spacing:-0.06em;font-size:100px";
          probe.textContent = historyTitle.textContent ?? "";
          document.body.appendChild(probe);
          const emWidth = probe.offsetWidth / 100 || 23;
          probe.remove();
          const avail = stage.offsetWidth - HEADER_OFFSET - 24;
          return Math.min(
            displayFont,
            Math.max(24, avail / (TITLE_FINAL_SCALE * emWidth)),
          );
        };

        // Alto final del H2 dockeado: centrado entre el header y el
        // límite de los bloques (mismo margen de ambos lados).
        let dockTopValue = HEADER_OFFSET;
        // Corrección medida al entrar a timeline: el tween la reaplica en
        // cada frame (si no, su propio render la pisa).
        let dockCorrY = 0;
        let dockCorrApplied = 0;

        // Zona de hitos: nunca pisa el H2. El tope es la distancia entre
        // la base del título dockeado y el riel (78% del stage, menos el
        // offset inferior de la columna); si el contenido desborda, la
        // columna se desplaza en vertical adentro de su campo.
        const measureMilestones = () => {
          const stageRect = stage.getBoundingClientRect();
          if (!stageRect.height) return;
          const railY = stage.offsetHeight * 0.78;
          // Base dockeada del título: alto ya escalado con descendentes
          // incluidos, no su caja en preview (centrada, mucho más abajo).
          // El top se centra entre el header y el límite de los bloques:
          // mismo margen de ambos lados (mínimo 20px del lado del header).
          const headerBottom = headerHeight() + 1;
          const dockedTitleH =
            (window.innerHeight <= 820
              ? dockedTitleFont() * 0.94
              : (historyTitle?.offsetHeight ?? 0)) *
            TITLE_FINAL_SCALE;
          // Las palabras sobresalen por arriba de la caja (offset negativo).
          const inkTopOff = -dockedTitleFont() * 0.12 * TITLE_FINAL_SCALE;
          const contentH = Math.max(
            0,
            ...timelineNodes.map(
              (node) =>
                node.querySelector<HTMLElement>(".timeline-milestones__inner")
                  ?.scrollHeight ?? 0,
            ),
          );
          const naturalTop = railY - 32 - contentH;
          dockTopValue = Math.max(
            headerBottom + 24 - inkTopOff,
            (naturalTop + headerBottom - inkTopOff - dockedTitleH) / 2,
          );
          const titleBottom = dockTopValue + dockedTitleH;
          const cap = Math.max(0, railY - 32 - (titleBottom + 24));
          timelineNodes.forEach((node) => {
            const box =
              node.querySelector<HTMLElement>(".timeline-milestones");
            const inner = box?.querySelector<HTMLElement>(
              ".timeline-milestones__inner",
            );
            if (!box || !inner) return;
            box.style.maxHeight = `${Math.round(cap)}px`;
            const overflow = inner.scrollHeight - box.clientHeight;
            if (overflow > 4) {
              inner.style.setProperty(
                "--milestones-shift",
                `${Math.round(overflow)}px`,
              );
              inner.style.animationDuration = `${Math.max(4, overflow / 30)}s`;
              inner.classList.add("timeline-milestones__inner--band");
            } else {
              inner.classList.remove("timeline-milestones__inner--band");
            }
          });
        };

        // La fuente web puede cambiar los altos después del primer refresh:
        // re-medir al cargar para que la banda se active con el contenido real.
        document.fonts?.ready
          .then(() => measureMilestones())
          .catch(() => undefined);

        // Apertura de un hito: el nodo se abre cuando su posición cruza el
        // centro (nodePositions[index] + trackX <= -0.5 en syncIntroState).
        // El destino es ese cruce más un buffer corto: justo abierto, sin
        // llegar al nodo siguiente, y del lado correcto del umbral para que
        // el scrub/snap no lo deje cerrado a mitad de camino.
        const HITO_OPEN_BUFFER_PX = 64;
        const hitoProgress = (id: string) => {
          const index = timelineNodes.findIndex(
            (node) => node.dataset.hitoId === id,
          );
          if (index < 0) return null;
          const total = travelDistance();
          if (!total) return null;
          const fraction =
            (nodePositions[index] + HITO_OPEN_BUFFER_PX) / total;
          const time =
            (tl.labels.timeline ?? 0) + travelScreens() * fraction;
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
                if (isResizeSuppressed(resizeAnchor)) return value;
                // Fuera del tramo del trigger no hay snap: un refresh estando
                // más abajo (Sobre mí, Contacto) no debe arrastrar la vista al
                // final del pin.
                const st = tl.scrollTrigger;
                if (st && (window.scrollY < st.start - 1 || window.scrollY > st.end + 1)) return value;
                // Sin desplazamiento desde el ancla no hay snap: el refresh
                // inicial y la animación del propio snap vuelven a evaluar el
                // callback y empujaban a la parada siguiente (la home
                // arrancaba en intro y el preview se saltaba a veces). Se
                // devuelve el ancla exacta, no el valor, para no dejar un
                // resto de hasta SNAP_EPS entre progress y settled.
                if (Math.abs(value - settledProgress) <= SNAP_EPS) {
                  return settledProgress;
                }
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
                    ? targets.find((target) => target > value + SNAP_EPS)
                    : [...targets]
                        .reverse()
                        .find((target) => target < value - SNAP_EPS);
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
              if (self.progress <= 0.001) setIntroVisible(false);
            },
            onRefreshInit: () => {
              // Antes de que ScrollTrigger recalcule `end`: el pin usa la
              // duración del reveal, y recomputarla en onRefresh llegaba
              // tarde (el pin quedaba una vuelta atrás, ±9px tras un resize).
              syncRevealDuration();
            },
            onRefresh: (self) => {
              // El refresh termina con el scroll real restaurado: se
              // reafirma el driver según el progreso verdadero.
              cachedTrackWidth = trackWidth();
              measureMilestones();
              cachedShipLead = historyArrow
                ? layoutOffsetWithinStage(historyArrow, "offsetLeft") +
                  historyArrow.offsetWidth / 2 -
                  stage.offsetWidth / 2
                : 0;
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

        // Al cambiar el viewport el mismo scroll cae en otra escena: el helper
        // compartido con contacto conserva el progreso y re-deriva el ancla.
        const stopResizeAnchor = keepProgressOnResize(
          resizeAnchor,
          () => tl.scrollTrigger,
          (progress) => {
            settledProgress = nearestTarget(progress);
            skipSnapAt = progress;
          },
        );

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
            if (nextState === "timeline" && historyTitle) {
              // El scrub puede seguir acomodándose: medir y corregir recién
              // asentado; el onUpdate del dock lo mantiene sin acumular.
              window.setTimeout(() => {
                if (stage.dataset.state !== "timeline" || !historyTitle) return;
                const rect = historyTitle.getBoundingClientRect();
                dockCorrY = dockTopValue - rect.top;
                if (Math.abs(dockCorrY) > 0.5) {
                  gsap.set(historyTitle, { y: `+=${dockCorrY.toFixed(2)}` });
                  dockCorrApplied = dockCorrY;
                }
              }, 400);
            } else if (nextState !== "timeline") {
              dockCorrY = 0;
              dockCorrApplied = 0;
            }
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

          // Medidas cacheadas: los x del track y de la nave son las únicas
          // lecturas por frame (son transforms, sin layout).
          const rawX = timelineTrack ? gsap.getProperty(timelineTrack, "x") : 0;
          const trackX =
            typeof rawX === "number"
              ? rawX
              : Number.parseFloat(String(rawX)) || 0;
          if (timelineTrack) {
            // El extremo pintado sigue a la nave, no al track: con la nave
            // dockeada al centro ambos coinciden, pero en la salida la nave
            // se despega hacia el borde y la línea debe seguir pintándose
            // con ella hasta el fin del track. Antes esta cuenta salía del
            // rect de la nave por frame; ahora sale de su x cacheado.
            const rawShipX = historyArrow
              ? gsap.getProperty(historyArrow, "x")
              : 0;
            const shipX =
              typeof rawShipX === "number"
                ? rawShipX
                : Number.parseFloat(String(rawShipX)) || 0;
            const painted = Math.min(
              cachedTrackWidth,
              Math.max(0, cachedShipLead + shipX - trackX),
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
              // Al activarse, el desplazamiento (si lo hay) arranca de
              // arriba: el primer bloque se lee entero desde el inicio.
              if (nextMilestoneActive) {
                // Medición fresca al activar (fuentes y layout ya estables):
                // activa el desplazamiento solo si este nodo llega al límite.
                measureMilestones();
                const inner = node.querySelector<HTMLElement>(
                  ".timeline-milestones__inner",
                );
                if (inner?.classList.contains("timeline-milestones__inner--band")) {
                  // El shorthand al reiniciar borra el duration inline recién
                  // medido: se preserva para que el arrastre sea suave.
                  const duration = inner.style.animationDuration;
                  inner.style.animation = "none";
                  void inner.offsetWidth;
                  inner.style.animation = "";
                  inner.style.animationDuration = duration;
                }
              }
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
          scrollToY(y, { instant: true });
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
          // El selector de idioma vive solo en la primera vista del hero,
          // junto a Contacto: se apaga en el mismo tramo en que entran los
          // links de navegación. El scrub lo vuelve a encender al subir.
          .fromTo(
            languageSwitches,
            {
              opacity: 1,
              x: 0,
              visibility: "visible",
              pointerEvents: "auto",
              immediateRender: false,
            },
            {
              opacity: 0,
              x: 24,
              visibility: "hidden",
              pointerEvents: "none",
              ease: "none",
              duration: 0.16,
            },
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
          // Pantallas bajas: solo durante esta transformación la segunda
          // línea (el <em> accent) se corre junto a la primera, como el
          // tspan de contacto; la preview anterior queda intacta y al
          // volver se restaura sola.
          const accentEl = historyTitle.querySelector<HTMLElement>("em");
          if (accentEl) {
            tl.to(
              accentEl,
              {
                display: "inline-block",
                y: () =>
                  window.innerHeight <= 820 ? -dockedTitleFont() * 0.94 : 0,
                x: () => {
                  if (window.innerHeight > 820) return 0;
                  const ctx = document.createElement("canvas").getContext("2d");
                  if (!ctx) return 0;
                  const cs = getComputedStyle(historyTitle);
                  const target = dockedTitleFont();
                  ctx.font = `${cs.fontWeight} ${target}px ${cs.fontFamily}`;
                  ctx.letterSpacing = `${target * -0.06}px`;
                  const prefixText = [...historyTitle.childNodes]
                    .filter((n) => n !== accentEl)
                    .map((n) => n.textContent ?? "")
                    .join("");
                  return ctx.measureText(prefixText).width;
                },
                duration: transitionDuration,
                ease: "none",
              },
              "depart",
            );
          }
          tl.to(
            historyTitle,
            {
              x: () => {
                const wrap = historyTitle.closest<HTMLElement>(".wrap");
                if (!wrap) return 0;
                return (
                  layoutOffsetWithinStage(wrap, "offsetLeft") +
                  (historyTitle.offsetWidth * TITLE_FINAL_SCALE) / 2 -
                  (layoutOffsetWithinStage(historyTitle, "offsetLeft") +
                    historyTitle.offsetWidth / 2)
                );
              },
              y: () => {
                // La caja no cambia de alto con el join (es transform del
                // <em>): aterrizaje clásico sobre el top centrado.
                const fullH = historyTitle.offsetHeight;
                return (
                  dockTopValue +
                  (fullH * TITLE_FINAL_SCALE) / 2 -
                  (layoutOffsetWithinStage(historyTitle, "offsetTop") +
                    fullH / 2)
                );
              },
              fontSize: () =>
                window.innerHeight <= 820
                  ? `${dockedTitleFont()}px`
                  : window.getComputedStyle(historyTitle).fontSize,
              scale: TITLE_FINAL_SCALE,
              duration: transitionDuration,
              ease: "none",
              onUpdate: () => {
                if (!dockCorrY) return;
                const tweenY =
                  (gsap.getProperty(historyTitle, "y") as number) -
                  dockCorrApplied;
                gsap.set(historyTitle, { y: tweenY + dockCorrY });
                dockCorrApplied = dockCorrY;
              },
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
              scale: () =>
                window.innerHeight <= 820
                  ? SHIP_FINAL_SCALE * 0.65
                  : SHIP_FINAL_SCALE,
              x: () =>
                stage.offsetWidth / 2 -
                (layoutOffsetWithinStage(historyArrow, "offsetLeft") +
                  historyArrow.offsetWidth / 2),
              y: () =>
                stage.offsetHeight * 0.78 -
                (layoutOffsetWithinStage(historyArrow, "offsetTop") +
                  historyArrow.offsetHeight / 2),
              duration: transitionDuration,
              ease: "none",
            },
            "depart",
          );
        }

        if (timelineTrack) {
          const timelineWrap = timelineScene?.querySelector<HTMLElement>(".wrap");
          // Centros de la nave en coordenadas de layout del stage (ver
          // layoutOffsetWithinStage): sin rects, el origen no depende del
          // estado del pin durante el refresh.
          const shipCenterX = () => stage.offsetWidth / 2;
          const shipCenterY = () => stage.offsetHeight * 0.78;
          // `nodePositions`, `travelDistance`, `trailingGap` y `trackWidth`
          // viven en el scope del motor: el onUpdate y el refresh los reusan
          // sin volver a medir.

          tl.set(
            timelineTrack,
            {
              left: () =>
                timelineWrap
                  ? shipCenterX() -
                    layoutOffsetWithinStage(timelineWrap, "offsetLeft")
                  : 0,
              top: () =>
                timelineWrap
                  ? shipCenterY() -
                    layoutOffsetWithinStage(timelineWrap, "offsetTop")
                  : 0,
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
              x: () =>
                stage.offsetWidth +
                200 -
                (layoutOffsetWithinStage(historyArrow, "offsetLeft") +
                  historyArrow.offsetWidth / 2),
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

        // Paradas de teclado (Space / flechas): las paradas del snap más la
        // apertura de cada hito del timeline. Sin esto, en la zona libre del
        // timeline Space saltaba de «timeline» a «painted» sin parar en
        // ningún hito abierto. El umbral es SNAP_EPS (no 0.01): las
        // aperturas están más juntas que las paradas de escena y un umbral
        // mayor las salteaba.
        const advance = (direction: 1 | -1) => {
          const hitoStops = timelineNodes
            .map((node) => hitoProgress(node.dataset.hitoId ?? ""))
            .filter((value): value is number => value !== null);
          const positions = [...snapTargets(), ...hitoStops]
            .filter((value) => value >= 0 && value <= 1)
            .sort((a, b) => a - b)
            .filter(
              (value, index, all) =>
                index === 0 || value - all[index - 1] > SNAP_EPS,
            );
          const current = tl.progress();
          const target =
            direction === 1
              ? positions.find((position) => position > current + SNAP_EPS)
              : [...positions]
                  .reverse()
                  .find((position) => position < current - SNAP_EPS);
          if (target === undefined) {
            // En «revealed» (progreso 1) ya no quedan paradas de esta
            // región: las siguientes son los bloques del índice de Sobre
            // mí y la Región B, que tienen su propio avance por teclado.
            // Se le delega la próxima parada en vez de dejar el scroll
            // nativo a mitad de Sobre mí.
            if (direction === 1 && current >= 1 - SNAP_EPS) {
              window.dispatchEvent(
                new CustomEvent("contact:goto", {
                  detail: { stop: "next" },
                }),
              );
              return true;
            }
            return false;
          }
          goToProgress(target);
          return true;
        };

        const ignoreKeys =
          'input, textarea, select, [contenteditable], [role="textbox"], a, button, [role="button"], [role="link"], iframe, video[controls], audio[controls], [data-scroll-ignore]';
        const onKeyDown = (event: KeyboardEvent) => {
          if (casePaused) return;
          if (event.defaultPrevented) return;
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
        // El CTA del hero entra por la vista de presentación («Te presento
        // mis proyectos»), la misma a la que aterriza el nav.
        const goToProjects = (event: Event) => {
          event.preventDefault();
          goToProgress((tl.labels.intro ?? 0) / (tl.duration() || 1));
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
          if (section === "hero") {
            // La marca vuelve al hero: progreso 0 del pin, la misma parada
            // en la que arranca el sitio.
            event.preventDefault();
            goToProgress(0);
            return;
          }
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
          // Cada destino aterriza en la parada exacta donde el snap se
          // asienta («Proyectos» en la presentación intro, «Experiencia» en
          // la escena “Un recorrido…” previa a la timeline, «Sobre mí» en
          // su preview con foto y título); son los mismos labels que
          // alimentan snapTargets(), sin posiciones intermedias.
          const sectionLabel =
            section === "projects"
              ? "intro"
              : section === "experience"
                ? "history"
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
          scrollToY(caseScrollY, { instant: true });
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

        // Vuelta desde la Región B: su primera parada para atrás es
        // «revealed» (progreso 1 de este pin).
        const onHeroGoto = (event: Event) => {
          const detail = (event as CustomEvent<{ stop?: string }>).detail;
          if (detail?.stop !== "revealed") return;
          goToProgress(1);
        };

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("hero:goto", onHeroGoto);
        window.addEventListener("case:open", onCaseOpen);
        window.addEventListener("case:close", onCaseClose);
        document.addEventListener("click", onInternalLink, true);
        ctaLink?.addEventListener("click", goToProjects);
        return () => {
          if (motionTimer) clearTimeout(motionTimer);
          stopResizeAnchor();
          window.removeEventListener("keydown", onKeyDown);
          window.removeEventListener("hero:goto", onHeroGoto);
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
          debugPainter.dispose();
          debugEl?.remove();
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="hero-stage" data-state="hero" ref={stageRef}>
      <div className="hero-scene hero-scene--hero">
        {hero}
      </div>

      {/* El ancla #proyectos marca el inicio de la sección: la vista de
          presentación. En mobile/reduced-motion, sin pin, es el fallback
          nativo de los links a proyectos. */}
      <div className="hero-scene hero-scene--next" id="proyectos">
        {intro}
      </div>

      <div className="hero-scene hero-scene--projects">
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
                <div className="project-panel__card">
                {project.image && (
                  <>
                    <div
                      className="project-panel__media"
                      aria-hidden="true"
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
                            {t("projectsPanel.caseStudy")}
                          </span>
                        ) : (
                          <Link
                            className="project-panel__case project-panel__case--link"
                            href={{
                              pathname: "/projects/[slug]",
                              params: {
                                slug: project.href.split("/").pop() ?? "",
                              },
                            }}
                            prefetch={false}
                            onClick={(event) => {
                              // El primer barrido arranca en el clic, sin
                              // esperar a que monte el caso: la carga va en
                              // el medio, con la pantalla cyan (desktop y
                              // mobile comparten este link). Con
                              // modificadores se abre en otra pestaña y en
                              // esta vista no debe aparecer ninguna cortina.
                              if (
                                event.button !== 0 ||
                                event.metaKey ||
                                event.ctrlKey ||
                                event.shiftKey ||
                                event.altKey
                              ) {
                                return;
                              }
                              startCaseCurtain();
                            }}
                          >
                            {t("projectsPanel.viewCase")}
                            <span
                              className="project-panel__case-arrow"
                              aria-hidden="true"
                            >
                              <Icon icon={ArrowRight} size={14} />
                            </span>
                          </Link>
                        )}
                        {project.demo ? (
                          <a
                            className="project-panel__demo-btn"
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={t("projectsPanel.demoAria", { title: project.title })}
                          >
                            {t("projectsPanel.viewDemo")}
                            <span className="inline-icon" aria-hidden="true">
                              <Icon icon={ArrowUpRight} size={14} />
                            </span>
                          </a>
                        ) : null}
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

      {/* Sin pin (mobile/reduced), el nav de Experiencia aterriza en esta
          escena —la misma parada «history» a la que va en desktop— y el de
          Sobre mí en su preview, igual que en desktop. */}
      <div
        className="hero-scene hero-scene--history"
        id="experiencia"
        aria-labelledby="history-title"
      >
        {historyIntro}
      </div>

      <div
        className="hero-scene hero-scene--timeline"
        role="region"
        aria-label={t("timeline.experienceAria")}
      >
        {timelineIntro}
      </div>

      <div
        className="hero-scene hero-scene--about"
        id="sobre-mi-preview"
        aria-labelledby="about-title"
      >
        {aboutIntro}
      </div>
    </div>
  );
}

